# Portail MERN — Séances 8 et 9

Application React/Vite avec API Express, authentification JWT et assistant Gemini.

## Démarrage local

1. Installer les dépendances : `npm install`
2. Copier `.env.example` vers `.env`, puis renseigner `GEMINI_API_KEY` pour activer Gemini. Sans clé, l’assistant fonctionne en mode démo hors ligne.
3. Dans un terminal, lancer l’API : `npm run server`
4. Dans un autre terminal, lancer React : `npm run dev`
5. Se connecter avec `etudiant@polytecsousse.tn` / `mern2026`.

L’API locale écoute sur le port 5001. `GET /api/health` retourne son état.

## Fonctionnalités

- `POST /api/ai/draft` : génère un brouillon avec Gemini derrière Express et exige un jeton JWT.
- `POST /api/ai/summarize` : retourne trois points clés et un temps de lecture estimé au format JSON.
- L’interface de création permet de générer puis modifier le brouillon avant publication.
- La page de détail permet de demander la synthèse d’un article.
- La clé Gemini reste côté serveur. Ne la préfixez jamais par `VITE_`.
- `VITE_API_URL` configure l’URL de l’API côté client; sa valeur locale par défaut est `http://localhost:5001/api`.
- `CORS_ORIGINS`, `PORT`, `JWT_SECRET` et `MONGO_URI` sont configurables dans l’environnement serveur.
- `vercel.json` redirige les routes React profondes vers `index.html`.

Les articles et les comptes de démonstration restent en mémoire, conformément au projet de départ; ils ne sont donc pas persistés dans Atlas.

## Déploiement

1. Vérifier que `.env` est ignoré par Git et ne jamais y enregistrer une clé dans le dépôt. `.env.example` ne contient que des valeurs factices.
2. Créer une base MongoDB Atlas et définir `MONGO_URI` dans l’environnement Render.
3. Déployer l’API sur Render avec `npm install` comme commande de build et `node server/server.js` comme commande de démarrage. Configurer `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `MONGO_URI` et `CORS_ORIGINS`. Render fournit automatiquement `PORT`.
4. Déployer le client sur Vercel avec `npm run build`, le dossier de sortie `dist` et `VITE_API_URL=https://<api-render>/api`.
5. Ajouter l’URL Vercel exacte à `CORS_ORIGINS` dans Render, sans slash final, puis vérifier `https://<api-render>/api/health`.
6. Vérifier le rafraîchissement direct de `/articles/1` et `/nouveau` sur Vercel.

## Vérifications rapides

- Sans jeton, `POST /api/ai/draft` doit répondre `401`.
- Avec un jeton et sans `GEMINI_API_KEY`, la génération renvoie le brouillon de démo.
- `POST /api/ai/summarize` exige au moins 30 caractères de contenu.
- `npm run build` valide la compilation du client.
