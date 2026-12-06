import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();
const users = [{
  id: 'u1',
  name: 'Etudiant Polytech',
  email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10),
  role: 'author'
}];

router.post('/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = users.find((entry) => entry.email === email);
  if (!user || !bcrypt.compareSync(req.body.password || '', user.passwordHash)) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '2h' }
  );
  const { passwordHash, ...publicUser } = user;
  return res.status(200).json({ token, user: publicUser });
});

router.post('/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Le nom, l’email et le mot de passe sont obligatoires.' });
  }
  if (users.some((user) => user.email === email)) {
    return res.status(409).json({ message: 'Un compte existe déjà avec cet email.' });
  }

  const user = {
    id: `u${users.length + 1}`,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'author'
  };
  users.push(user);

  const token = jwt.sign(
    { id: user.id, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '2h' }
  );
  const { passwordHash, ...publicUser } = user;
  return res.status(201).json({ token, user: publicUser });
});

export default router;
