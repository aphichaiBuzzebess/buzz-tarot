// Calendar day in Bangkok time (UTC+7, no daylight saving), as YYYY-MM-DD.
const dayOf = (t = Date.now()) => new Date(t + 7 * 3600 * 1000).toISOString().slice(0, 10);
module.exports = { dayOf };
