// Proxy opsional (Vercel / Netlify-style serverless) untuk menghindari CORS.
// Endpoint: /api/proxy?url=<link tiktok>
module.exports = async (req, res) => {
  const link = req.query && req.query.url;
  if (!link || !/^https?:\/\/([a-z0-9-]+\.)?tiktok\.com\//i.test(link)) {
    return res.status(400).json({ status: false, message: "Link TikTok tidak valid" });
  }
  try {
    const r = await fetch("https://api.nexadev.my.id/api/snaptik/?url=" + encodeURIComponent(link));
    const data = await r.json();
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({ status: false, message: "Gagal menghubungi API" });
  }
};
