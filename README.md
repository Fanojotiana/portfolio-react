# Portfolio — Fanojotiana Randriamitantsoa

Portfolio personnel (React + Vite) au style « plateforme de streaming » : rangées de cartes défilantes, fiches détaillées en fenêtre, navigation mobile en bas d'écran.

## Lancer le projet

```bash
npm install
npm run dev      # développement
npm run build    # version de production dans dist/
npm run preview  # tester la version de production
```

## Modifier le contenu

Tout le texte du site (profil, projets, technos, formations, expériences, services, contact) se trouve dans **`src/data/portfolio.js`**. Il n'y a rien à toucher dans les composants pour ajouter un projet ou changer un texte.

- Image d'une carte : `imageUrl` (URL externe ou fichier placé dans `public/images/`). Sans image, un dégradé de la couleur `color` s'affiche.
- Images des cartes Parcours et Projets professionnels : `public/images/cards/`. Photos issues d'[Unsplash](https://unsplash.com) (licence libre), sauf `winorwin.jpg` (image de partage du site winorwin.fr).
- Photo de profil (haut de page, avatar, fenêtre profil) : `public/images/profil.jpg`.
- Formulaire de contact : identifiants EmailJS dans `contact.emailjs`.

## Pages

| Adresse | Contenu |
|---|---|
| `#/` | Projets |
| `#/technos` | Technologies maîtrisées |
| `#/parcours` | Expériences et formations |
| `#/services` | Services proposés |

Le routage utilise le hash (`#/...`) pour fonctionner sur n'importe quel hébergement statique (GitHub Pages, Netlify, Vercel…) sans configuration.

## Structure

```
src/
  data/portfolio.js     contenu du site
  pages/Pages.jsx       les 4 pages
  components/           header, footer, cartes, rangées, fenêtres, icônes
  hooks/                useIsMobile, useHashRoute, useImage
  styles/style.css      styles
```
