import { Router } from 'express';
import { Livro } from '../models/Livro.js';

export const livrosRoutes = Router();

const NAO_ENCONTRADO = { erro: 'Livro não encontrado.' };

livrosRoutes.get('/', async (req, res) => {
  const livros = await Livro.findAll({ order: [['createdAt', 'DESC']] });
  res.json(livros);
});

livrosRoutes.post('/', async (req, res) => {
  const { titulo, autor } = req.body;
  const livro = await Livro.create({ titulo, autor });
  res.status(201).json(livro);
});

livrosRoutes.patch('/:id/lido', async (req, res) => {
  const livro = await Livro.findByPk(req.params.id);
  if (!livro) return res.status(404).json(NAO_ENCONTRADO);
  livro.lido = !livro.lido;
  await livro.save();
  res.json(livro);
});

livrosRoutes.delete('/:id', async (req, res) => {
  const apagados = await Livro.destroy({ where: { id: req.params.id } });
  if (apagados === 0) return res.status(404).json(NAO_ENCONTRADO);
  res.status(204).end();
});

