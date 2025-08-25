
const jwt = require("jsonwebtoken");

module.exports = function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: "giriş yapman gerekli" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // { id, username?, role?, iat, exp }
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Geçersiz / süresi dolmuş token" });
  }
};
