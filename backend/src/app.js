import express from 'express';
import cors from 'cors';
import { livrosRoutes } from './routes/livros.routes.js';

export const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/livros', livrosRoutes);
