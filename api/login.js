// POST {user,password} -> sets the admin cookie. Failed tries are counted per address per hour.
const crypto = require('crypto');
const { put, list } = require('@vercel/blob');
const { configured, checkLogin, cookieHeader, clientIp } = require('./_lib/auth');

const MAX_FAILS = 8;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!configured()) return res.status(503).json({ error: 'not_configured' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b) } catch { b = {} } }
  b = b || {};
  const hour = Math.floor(Date.now() / 3600000);
  const ipKey = crypto.createHash('sha256').update(clientIp(req) + process.env.SESSION_SECRET).digest('hex').slice(0, 24);
  const prefix = `rl/${hour}/${ipKey}/`;
  try {
    const r = await list({ prefix, limit: MAX_FAILS });
    if (r.blobs.length >= MAX_FAILS) return res.status(429).json({ error: 'too_many' });
  } catch (e) { console.error('rate check failed', e && e.message) }
  if (checkLogin(String(b.user || ''), String(b.password || ''))) {
    res.setHeader('Set-Cookie', cookieHeader());
    return res.status(200).json({ ok: true });
  }
  try { await put(prefix + crypto.randomBytes(6).toString('hex'), '1', { access: 'private', addRandomSuffix: false, contentType: 'text/plain' }) } catch {}
  await new Promise(r => setTimeout(r, 600));
  res.status(401).json({ error: 'bad_login' });
};
