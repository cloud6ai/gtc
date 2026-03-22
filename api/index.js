const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sendEmailRoute = require('./api/send-email');

const app = express();

// Middleware - Allow all origins for production
app.use(cors({
  origin: '*',
  methods: ['POST', 'GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.post('/api/send-email', sendEmailRoute);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Email API is running' });
});

// For Vercel serverless
module.exports = app;
