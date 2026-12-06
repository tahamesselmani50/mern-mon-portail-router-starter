import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/register', { name, email, password });
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de créer le compte.');
    }
  };

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', background: 'white', padding: '26px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px' }}>Créer un compte</h2>
      {erreur && <p role="alert" style={{ background: '#fef2f2', color: '#b91c1c', padding: '10px', borderRadius: '6px', marginBottom: '12px' }}>{erreur}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <label style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
          Nom
          <input type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} style={{ display: 'block', width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        </label>
        <label style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
          Email
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        </label>
        <label style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
          Mot de passe
          <input type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
        </label>
        <button type="submit" className="btn-primary">Créer le compte</button>
      </form>
      <p style={{ marginTop: '16px' }}>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </div>
  );
}
