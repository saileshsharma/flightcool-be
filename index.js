const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes will be added here
// - /api/auth (login, logout)
// - /api/flights (flight tracker)
// - /api/insurance (quotes, policy holders)

app.listen(PORT, () => {
  console.log(`🚀 FlightCool API running on port ${PORT}`);
});
