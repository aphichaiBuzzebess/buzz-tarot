// Connection helpers for the game rooms. Phones on mobile data often cannot reach each other directly,
// so they need a relay (TURN). This hands out short-lived relay logins from Cloudflare Realtime TURN.
//   GET -> {iceServers:[...]}  or  {iceServers:null} when no relay is set up (the game then connects directly only)
// Needs CF_TURN_KEY_ID and CF_TURN_API_TOKEN. The token stays on the server.
const TTL = 6 * 3600; // longer than any play session

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).end();
  // other websites may not borrow the relay through their visitors' browsers
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') return res.status(403).end();
  const id = process.env.CF_TURN_KEY_ID, token = process.env.CF_TURN_API_TOKEN;
  if (!id || !token) return res.status(200).json({ iceServers: null });
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: TTL }),
    });
    if (!r.ok) throw new Error('status ' + r.status);
    const data = await r.json();
    return res.status(200).json({ iceServers: data.iceServers });
  } catch (e) {
    console.error('ice failed', e && e.message);
    return res.status(200).json({ iceServers: null });
  }
};
