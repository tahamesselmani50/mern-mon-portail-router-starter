import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();

router.post('/draft', protect, async (req, res) => {
  const titre = typeof req.body.titre === 'string' ? req.body.titre.trim() : '';
  if (titre.length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caractères minimum).' });
  }

  try {
    const brouillon = await genererBrouillon(titre);
    return res.status(200).json({ brouillon });
  } catch (error) {
    console.error('Erreur de génération Gemini :', error);
    return res.status(502).json({ message: 'Erreur lors de la génération Gemini.' });
  }
});

router.post('/summarize', async (req, res) => {
  const titre = typeof req.body.titre === 'string' && req.body.titre.trim()
    ? req.body.titre.trim()
    : 'Article MERN';
  const contenu = typeof req.body.contenu === 'string' ? req.body.contenu.trim() : '';

  if (contenu.length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un résumé.' });
  }

  try {
    const synthese = await resumerArticle(titre, contenu);
    return res.status(200).json(synthese);
  } catch (error) {
    console.error('Erreur de synthèse Gemini :', error);
    return res.status(502).json({ message: 'Erreur lors de la synthèse Gemini.' });
  }
});

export default router;
