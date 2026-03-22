import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sendEmailHandler from './api/send-email.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API server is running' });
});

// Email endpoint
app.post('/api/send-email', async (req, res) => {
  await sendEmailHandler(req, res);
});

app.listen(PORT, () => {
  console.log(`✅ API server running on http://localhost:${PORT}`);
  console.log(`📧 Email endpoint: http://localhost:${PORT}/api/send-email`);
});
