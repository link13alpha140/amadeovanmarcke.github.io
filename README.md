# Portfolio BTS SIO SLAM — Amadéo VANMARCKE

Portfolio professionnel de **Amadéo Vanmarcke** (BTS SIO option SLAM — Lycée Bonaparte, Toulon), hébergé gratuitement sur **GitHub Pages** : https://link13alpha140.github.io

## Technologies utilisées

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

- **100 % statique & hors-ligne** : aucune dépendance serveur ni étape de build ; fonctionne directement sur GitHub Pages ou en ouvrant `index.html` localement (sécurité lors des oraux BTS).
- **Mise à jour simplifiée** : tout le contenu (projets, blocs E5, stages, veille technologique) est centralisé dans [`js/data.js`](js/data.js).
- **Déploiement continu** : workflow GitHub Actions (`.github/workflows/static.yml`) déclenché automatiquement à chaque `push` sur `main`.

## Structure du projet

```text
.
├── index.html                      # Shell sémantique (en-tête, onglets, modale dossier)
├── css/
│   └── style.css                   # Design System sombre émeraude / obsidienne (MDT Terminal)
├── js/
│   ├── data.js                     # Données centralisées (projets, E5/E6, stages, veille)
│   └── app.js                      # Navigation par onglets, filtres, modales, raccourcis [1-6]
├── assets/
│   ├── CV_Amadeo_VANMARCKE.pdf     # CV téléchargeable (avec photo)
│   ├── CV_Amadeo_VANMARCKE_ATS.pdf # CV téléchargeable (format ATS)
│   ├── photoprofil.png             # Photo de profil
│   └── favicon.svg                 # Icône vectorielle
└── .github/workflows/static.yml    # CI/CD GitHub Pages
```

## Objectifs BTS SIO (Épreuves E5 & E6)

- **Épreuve E5** : présentation du parcours, CV, stages, bonnes pratiques (normes, Git, tests, documentation), matrice des 6 blocs de compétences reliés aux projets et veille technologique (*IA locale & sécurité applicative*).
- **Épreuve E6** : fiches détaillées des Ateliers Professionnels (GSB AppliFrais, Portfolio) et réalisations techniques (GSBspot, AramisScanV2, AramisPlay, IA Locale).
