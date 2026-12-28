// Vercel par config.js. API same origin (/api/...) se jata hai aur api/proxy.js use Railway tak pahunchata hai,
// isliye yahan Railway URL kabhi nahi likha jata.
//   SYNC_API  (Environment Variable) = bot (Railway) ka https URL  -> sirf proxy.js (server) padhta hai
//   SYNC_MODE = "both" (default) | "home" (sirf Senpai Sync app) | "gate" (sirf link-unlock)
module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  const mode = ['home', 'gate'].includes(process.env.SYNC_MODE) ? process.env.SYNC_MODE : 'both';
  //   BOT_USERNAME (Environment Variable, optional) = bot ka username (bina @) -> browser landing page par "Open in Telegram" button
  const bot = String(process.env.BOT_USERNAME || '').replace(/^@/, '').replace(/[^A-Za-z0-9_]/g, '');
  // Photo seedha Railway se (Vercel function se nahi guzarti -> Fast Origin Transfer bachta hai)
  let img = (process.env.SYNC_API || '').trim().replace(/\/+$/, '');
  if (img && !/^https?:\/\//i.test(img)) img = 'https://' + img;
  img = img.replace(/^http:\/\//i, 'https://');
  res.end('window.IMG_API = ' + JSON.stringify(img) + '; window.SYNC_API = ""; window.SYNC_MODE = ' + JSON.stringify(mode) + '; window.BOT_USERNAME = ' + JSON.stringify(bot) + ';');
};
