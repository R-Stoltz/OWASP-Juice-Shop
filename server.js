const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Demo account. In a real app, store this in a database.
const demoUser = {
  email: 'admin@juice-sh.op',
  passwordHash: bcrypt.hashSync('StrongerPass123!', 10)
};

app.post('/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Invalid request format.' });
  }

  if (!email.trim() || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  if (!email.includes('@') || password.length < 8) {
    return res.status(400).json({ message: 'Invalid email or password format.' });
  }

  if (email !== demoUser.email) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const passwordMatches = await bcrypt.compare(password, demoUser.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  return res.json({ message: 'Login successful.' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
