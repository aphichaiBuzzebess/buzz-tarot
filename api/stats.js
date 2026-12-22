// GET -> daily numbers for the last N days (admin only).
const { list } = require('@vercel/blob');
const { isAdmin } = require('./_lib/auth');
const { dayOf } = require('./_lib/day');

async function oneDay(day) {
  const seen = new Set();
  let visits = 0, cursor;
  do {
    const r = await list({ prefix: `v/${day}/`, limit: 1000, cursor });
    for (const bl of r.blobs) { visits++; seen.add(bl.pathname.split('/')[2]) }
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return { day, visitors: seen.size, visits };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ error: 'login_required' });
  const n = Math.min(90, Math.max(1, parseInt(req.query && req.query.days, 10) || 30));
  const days = [];
  for (let i = n - 1; i >= 0; i--) days.push(dayOf(Date.now() - i * 86400000));
  try {
    const rows = await Promise.all(days.map(oneDay));
    res.status(200).json({ days: rows, today: days[days.length - 1] });
  } catch (e) {
    console.error('stats failed', e && e.message);
    res.status(500).json({ error: 'stats_failed' });
  }
};
