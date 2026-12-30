const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

async function register(req, res) {
  const { name, password } = req.body;
  const email = req.body.email.toLowerCase();

  if (await User.findByEmail(email)) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  const user = await User.create({ name, email, password });
  res.status(201).json({ token: createToken(user), user });
}

async function login(req, res) {
  const { password } = req.body;
  const user = await User.findByEmail(req.body.email.toLowerCase());

  if (!user || !(await User.comparePassword(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const { id, name, email, role } = user;
  res.json({ token: createToken(user), user: { id, name, email, role } });
}

module.exports = { register, login };
