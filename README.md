# Cabinet Dr Bouchra El Berhichi — Pneumologie & Allergologie

Site vitrine moderne et accessible pour le cabinet médical du **Dr Bouchra El Berhichi**, spécialiste des maladies de l'appareil respiratoire et d'allergologie à **Inezgane, Maroc**.

---

## Aperçu & Fonctionnalités

- **Navigation intelligente (`Navbar`)** : Barre flottante glassmorphism avec détection de section active (`IntersectionObserver`) et menu mobile animé.
- **Section d'accueil (`Hero`)** : Présentation claire, image optimisée et préchargée (`/bg.webp`), appels à l'action directs (Appel & Spécialités).
- **Spécialités médicales (`Specialites`)** : Grille Bento présentant la _Pneumologie_ et l'_Allergologie_, pathologies prises en charge et examens réalisés sur place.
- **Parcours du médecin (`Apropos`)** : Frise chronologique ascendante animée (SVG path draw-on) retraçant le parcours hospitalier et universitaire.
- **Galerie du cabinet (`Cabinet`)** : Grille asymétrique 2×2 avec modale **Lightbox** interactive (navigation clavier `←` `→` `Esc`).
- **Questions fréquentes (`FAQ`)** : Accordéon fluide et accès direct au secrétariat par téléphone ou WhatsApp.
- **Contact & Localisation (`Contact`)** : Formulaire générant un message structuré vers WhatsApp, horaires d'ouverture et carte Google Maps intégrée avec itinéraire.
- **Pied de page (`Footer`)** : Rappel des coordonnées, navigation rapide et retour en haut de page.

---

## Stack Technique

- **Framework :** [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- **Styling :** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Animations :** [GSAP 3](https://gsap.com/) + `ScrollTrigger` (avec respect de `prefers-reduced-motion` via `gsap.matchMedia()`)
- **Icônes :** [Lucide React](https://lucide.dev/) + icônes SVG médicales personnalisées (`Icons.jsx`)
- **Typographie :** `@fontsource-variable/plus-jakarta-sans` (hébergée localement, zéro requête bloquante)

---

## Performance, Accessibilité & SEO

- **Lazy Loading :** Chargement différé des sections sous la ligne de flottaison via `React.lazy()` et `Suspense` dans `App.jsx`.
- **Optimisation médias :** Images converties en `.webp` et image Hero préchargée dans `index.html`.
- **Accessibilité :**
  - Prise en charge complète de `prefers-reduced-motion` (CSS + `gsap.matchMedia()`).
  - Contraste renforcé, navigation au clavier et attributs ARIA (`aria-expanded`, `aria-current`, `role="dialog"`).
- **SEO Local & Partage :**
  - Balises Open Graph (`og:image`, `og:title`, `og:description`) pour un aperçu soigné sur WhatsApp et les réseaux sociaux.
  - Données structurées **Schema.org (`Physician`)** en JSON-LD (adresse, horaires, spécialités, zone géographique).
  - Fichiers `public/robots.txt`, `public/sitemap.xml` et `public/favicon.svg`.
  - Suivi d'audience intégré via **Google Analytics 4**.

---

## Structure du projet

```text
├── public/
│   ├── bg.webp             # Image Hero préchargée
│   ├── favicon.svg         # Icône personnalisée du cabinet
│   ├── og-image.jpg        # Vignette Open Graph (1200×630)
│   ├── robots.txt          # Directives d'indexation
│   └── sitemap.xml         # Plan du site pour Google Search Console
├── src/
│   ├── assets/             # Logo et photos du cabinet (.webp)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Specialites.jsx
│   │   ├── Apropos.jsx
│   │   ├── Cabinet.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Icons.jsx       # Icônes SVG (Pneumologie & Allergologie)
│   ├── utils/
│   │   └── utils.js        # Données centralisées (textes, horaires, coordonnées)
│   ├── App.jsx
│   ├── index.css           # Tokens de thème Tailwind v4 & styles globaux
│   └── main.jsx
├── index.html              # SEO, Open Graph, JSON-LD & GA4
├── wrangler.jsonc          # Configuration Cloudflare Workers (Static Assets)
└── package.json
```

# 1. Cloner le dépôt

git clone https://github.com/Samir-ibourki/Cabinet-Dr-B.git
cd Cabinet-Dr-B

# 2. Installer les dépendances

pnpm install

# 3. Lancer le serveur de développement

pnpm run dev

# 4. Générer le build de production

pnpm run build

# 5. Prévisualiser le build en local

pnpm run preview
