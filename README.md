# Cofandi

Site vitrine pour Cofandi : expérience café premium en libre-service, sur le campus de Concordia, à la Polyclinique Hôpital Maisonneuve-Rosemont et à l’Urgence Hôpital Maisonneuve-Rosemont.

## Stack

- **React** 18 + **TypeScript**
- **Vite** 6
- **React Router** 7
- **Tailwind CSS** 4
- **Motion** (animations)

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

## Scripts

| Commande     | Description                    |
|-------------|--------------------------------|
| `npm run dev`     | Serveur de développement       |
| `npm run build`   | Build de production dans `dist/` |
| `npm run preview` | Prévisualiser le build         |

## Déploiement

### Netlify (gratuit)

1. Crée un compte sur [netlify.com](https://www.netlify.com).
2. **Add new site → Import an existing project** → connecte ton repo Git (GitHub/GitLab/Bitbucket).
3. Netlify détecte Vite : **Build command** = `npm run build`, **Publish directory** = `dist`.
4. Déploie. Le fichier `netlify.toml` configure déjà les redirections SPA et le cache des assets.

Le site sera en `https://<ton-site>.netlify.app`. Le plan gratuit convient pour ce projet.

Le formulaire de contact est compatible **Netlify Forms** : les soumissions apparaissent dans le dashboard Netlify (**Forms**). Le plan gratuit inclut 100 envois/mois.

### GitHub Pages

Le dépôt est aussi configuré pour un déploiement automatique sur GitHub Pages à chaque push sur `main`.

1. Dans le dépôt GitHub : **Settings → Pages**
2. **Source** : GitHub Actions
3. Après un push sur `main`, le workflow **Deploy on GitHub Pages** build et publie le site.

Le site sera accessible à :  
`https://<username>.github.io/<nom-du-repo>/`

## Assets

Les images et la police sont servis depuis le dossier **`public/`**. Fichiers attendus :

| Fichier | Usage |
|---------|--------|
| `logo.png` | Logo (header + footer) |
| `hero-cup1.webp`, `hero-cup2.webp` | Gobelets détourés du hero (accueil) |
| `machine-stand.webp` | Machine détourée (accueil + hero /machines) |
| `machine-touch.webp`, `machine-pay.webp`, `machine-space.webp` | Photos réelles (bande accueil, bloc technologie /machines) |
| `Copperplate Gothic Bold Regular.ttf` | Police de marque (optionnel) |

Couleur principale : `#2A3B8F` (définie dans `src/styles/theme.css`).

## Structure

```
src/
├── app/
│   ├── components/   # Composants réutilisables + layout
│   ├── pages/        # Pages (Accueil, À propos, Machines, etc.)
│   ├── App.tsx
│   └── routes.tsx
├── styles/           # CSS global, thème, polices
└── main.tsx
```

## Licence

Projet privé, Cofandi.
