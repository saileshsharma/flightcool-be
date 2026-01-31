const bcrypt = require('bcryptjs');

// In-memory user store
// Password for test user: "password123"
const users = [
  {
    id: '1',
    email: 'test@flightcool.com',
    password: bcrypt.hashSync('password123', 10),
    name: 'Test User',
    createdAt: new Date().toISOString()
  }
];

// Blacklisted tokens (for logout)
const tokenBlacklist = new Set();

const findUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

const findUserById = (id) => {
  return users.find(user => user.id === id);
};

const blacklistToken = (token) => {
  tokenBlacklist.add(token);
};

const isTokenBlacklisted = (token) => {
  return tokenBlacklist.has(token);
};

module.exports = {
  users,
  findUserByEmail,
  findUserById,
  blacklistToken,
  isTokenBlacklisted
};
