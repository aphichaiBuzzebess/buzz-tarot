// Counts one visit. One tiny private blob per browser session:
//   v/<day>/<visitorId>/<sessionId>
// Unique visitors = distinct visitorId folders, visits = blobs. Writing the same path twice changes nothing,
// so two requests at once can never lose a count.
const { put } = require('@vercel/blob');
const { dayOf } = require('./_lib/day');

const ID = /^[a-z0-9]{10,32}$/;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget/i;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b) } catch { b = {} } }
  const v = b && b.v, s = b && b.s;
  if (!ID.test(v || '') || !ID.test(s || '')) return res.status(400).end();
  if (BOT.test(req.headers['user-agent'] || '')) return res.status(204).end();
  try {
    await put(`v/${dayOf()}/${v}/${s}`, '1', { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'text/plain' });
  } catch (e) {
    console.error('hit failed', e && e.message);
    return res.status(500).end();
  }
  res.status(204).end();
};
