const { cookieHeader } = require('./_lib/auth');
module.exports = (req, res) => {
  res.setHeader('Set-Cookie', cookieHeader(true));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ok: true });
};
