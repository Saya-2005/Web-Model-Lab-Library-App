const User = require("../models/User");
exports.register = async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ message: "User Registered" });
};
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.json({ message: "User not found" });

  if (user.password !== password)
    return res.json({ message: "Wrong password" });

  res.json({ message: "Login Success" });
};