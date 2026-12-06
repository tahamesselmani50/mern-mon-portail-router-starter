import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurAI, setErreurAI] = useState('');

  useEffect(() => {
    async function fetchOne() {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setError('Article introuvable.');
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  async function handleDelete() {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      setError('Impossible de supprimer cet article.');
    }
  }

  async function handleResumer() {
    try {
      setErreurAI('');
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu
      });
      setSynthese(res.data);
    } catch (err) {
      setErreurAI(err.response?.data?.message || 'Impossible de résumer cet article.');
    } finally {
      setLoadingAI(false);
    }
  }

  if (loading) return <p>Chargement...</p>;
  if (error || !article) {
    return (
      <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '8px', color: '#b91c1c' }}>
        <h3>{error || `Article #${id} introuvable.`}</h3>
        <Link to="/articles" style={{ color: '#2563eb', display: 'inline-block', marginTop: '10px' }}>&larr; Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <span className="badge">{article.categorie}</span>
      <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>Par <strong>{article.auteur}</strong> &bull; ID #{article.id}</p>
      <p style={{ lineHeight: 1.7, color: '#1e293b' }}>{article.contenu}</p>
      <section style={{ marginTop: '24px', padding: '18px', borderRadius: '8px', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
        <button
          type="button"
          onClick={handleResumer}
          disabled={loadingAI}
          className="btn-primary"
          style={{ background: '#15803d', cursor: loadingAI ? 'wait' : 'pointer' }}
        >
          {loadingAI ? 'Analyse en cours...' : 'Résumer en 3 points clés'}
        </button>
        {erreurAI && <p role="alert" style={{ color: '#b91c1c', marginTop: '12px' }}>{erreurAI}</p>}
        {synthese && (
          <div style={{ marginTop: '14px' }}>
            <h2 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>Synthèse express</h2>
            <ul style={{ paddingLeft: '22px', lineHeight: 1.7 }}>
              {synthese.points.map((point, index) => <li key={`${index}-${point}`}>{point}</li>)}
            </ul>
            <p style={{ marginTop: '8px', color: '#166534' }}>Temps de lecture estimé : {synthese.tempsLecture} min</p>
          </div>
        )}
      </section>
      <div style={{ marginTop: '24px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
        <Link to="/articles" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>&larr; Retour a la liste</Link>
        {user && (
          <button
            type="button"
            onClick={handleDelete}
            style={{ marginLeft: '16px', padding: '8px 12px', borderRadius: '6px', border: 'none', background: '#dc2626', color: 'white', cursor: 'pointer' }}
          >
            Supprimer
          </button>
        )}
      </div>
    </article>
  );
}
