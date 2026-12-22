// Entry code for TAROT POK DENG. The admin sets it on /admin and players type it once per device.
//   GET                 (admin)  -> {code}
//   POST {set:"1234"}   (admin)  -> saves a new code
//   POST {code:"1234"}           -> {token} if the code is right
//   POST {token}                 -> {token} if it still matches the current code
// The current code is the newest blob pdcode/<time>-<code> in the private store.
const crypto = require('crypto');
const { put, list, del } = require('@vercel/blob');
const { isAdmin, clientIp } = require('./_lib/auth');

const CODE = /^\d{4,8}$/;
// players at one venue can share an address, so this is looser than the admin login
const MAX_FAILS = 30;

const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));
const tokenFor = path => crypto.createHmac('sha256', process.env.SESSION_SECRET).update('pd:' + path).digest('base64url');

async function saved() {
  const r = await list({ prefix: 'pdcode/', limit: 100 });
  const all = r.blobs.map(b => b.pathname).sort();
  const path = all[all.length - 1];
  return { all, path, code: path ? path.slice(path.indexOf('-') + 1) : null };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).end();
  if (!process.env.SESSION_SECRET) return res.status(503).json({ error: 'not_configured' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b) } catch { b = {} } }
  b = b || {};
  try {
    if (req.method === 'GET' || b.set !== undefined) {
      if (!isAdmin(req)) return res.status(401).json({ error: 'login_required' });
      const cur = await saved();
      if (req.method === 'GET') return res.status(200).json({ code: cur.code });
      const code = String(b.set);
      if (!CODE.test(code)) return res.status(400).json({ error: 'bad_format' });
      const path = `pdcode/${Date.now()}-${code}`;
      await put(path, '1', { access: 'private', addRandomSuffix: false, contentType: 'text/plain' });
      if (cur.all.length) await del(cur.all);
      return res.status(200).json({ code });
    }

    const cur = await saved();
    if (!cur.path) return res.status(503).json({ error: 'not_set' });
    if (b.token !== undefined) {
      const token = tokenFor(cur.path);
      return same(b.token, token) ? res.status(200).json({ token }) : res.status(401).json({ error: 'changed' });
    }
    const ipKey = crypto.createHash('sha256').update(clientIp(req) + process.env.SESSION_SECRET).digest('hex').slice(0, 24);
    const prefix = `rlpd/${Math.floor(Date.now() / 3600000)}/${ipKey}/`;
    const tries = await list({ prefix, limit: MAX_FAILS });
    if (tries.blobs.length >= MAX_FAILS) return res.status(429).json({ error: 'too_many' });
    if (same(b.code || '', cur.code)) return res.status(200).json({ token: tokenFor(cur.path) });
    await put(prefix + crypto.randomBytes(6).toString('hex'), '1', { access: 'private', addRandomSuffix: false, contentType: 'text/plain' });
    await new Promise(r => setTimeout(r, 600));
    return res.status(401).json({ error: 'bad_code' });
  } catch (e) {
    console.error('pdcode failed', e && e.message);
    return res.status(500).json({ error: 'failed' });
  }
};
