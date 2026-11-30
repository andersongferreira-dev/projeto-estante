import { Router } from 'express';
import { Livro } from '../models/Livro.js';

export const livrosRoutes = Router();

livrosRoutes.get('/', async (req, res) => {
  const livros = await Livro.findAll({ order: [['createdAt', 'DESC']] });
  res.json(livros);
});

livrosRoutes.post('/', async (req, res) => {
  const { titulo, autor } = req.body;
  const livro = await Livro.create({ titulo, autor });
  res.status(201).json(livro);
});
