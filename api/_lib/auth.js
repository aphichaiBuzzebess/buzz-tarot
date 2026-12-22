// Admin sign-in helpers: a signed cookie, no session storage needed.
const crypto = require('crypto');

const COOKIE = 'bt_admin';
const TTL_MS = 12 * 3600 * 1000;

const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));
const sign = v => crypto.createHmac('sha256', process.env.SESSION_SECRET).update(v).digest('base64url');

function configured() {
  return !!(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}
function checkLogin(user, password) {
  // evaluate both so the time does not reveal which one was wrong
  const a = same(user || '', process.env.ADMIN_USER), b = same(password || '', process.env.ADMIN_PASSWORD);
  return a && b;
}
function cookieHeader(clear) {
  if (clear) return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
  const exp = String(Date.now() + TTL_MS);
  return `${COOKIE}=${exp}.${sign(exp)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${TTL_MS / 1000}`;
}
function isAdmin(req) {
  if (!configured()) return false;
  const m = /(?:^|;\s*)bt_admin=(\d+)\.([\w-]+)/.exec(req.headers.cookie || '');
  if (!m || Number(m[1]) < Date.now()) return false;
  return same(m[2], sign(m[1]));
}
function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
}
module.exports = { configured, checkLogin, cookieHeader, isAdmin, clientIp };
