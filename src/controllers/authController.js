const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const signToken = (user) =>
  jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,                       // .env'de var
    { expiresIn: process.env.JWT_EXPIRES || "1d" }
  );

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "username ve password zorunlu" });

    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: "Kullanıcı adı zaten alınmış" });

    const user = await User.create({ username, password }); // düz metin
    const token = signToken(user);

    res.status(201).json({
      token,
      user: { id: user._id, username: user.username }
    });
  } catch (err) {
    res.status(500).json({ message: "kayıt başarısız", error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "username ve password zorunlu" });

    const user = await User.findOne({ username });
    if (!user || user.password !== password)
      return res.status(401).json({ message: "Geçersiz kullanıcı adı/şifre" });

    const token = signToken(user);

    res.json({
      token,
      user: { id: user._id, username: user.username }
    });
  } catch (err) {
    res.status(500).json({ message: "giriş başarısız", error: err.message });
  }
};
