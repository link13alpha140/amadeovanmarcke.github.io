/* ============================================================================
 * PORTFOLIO DATA — AMADÉO VANMARCKE (BTS SIO OPTION SLAM)
 * Modifie simplement ce fichier pour ajouter un projet, une expérience,
 * un document E5/E6 ou un nouvel article de veille technologique.
 * ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    fullName: "AMADÉO VANMARCKE",
    shortName: "Amadéo Vanmarcke",
    terminalTag: "PORTFOLIO SLAM",
    subHeader: "BTS SIO 2 SLAM · LYCÉE BONAPARTE TOULON · ÉPREUVES E5 / E6",
    rolePill: "BTS SIO 2 SLAM",
    roleSummary:
      "Développement Web, Mobile Android, Logiciel & IA Locale — Recherche de stage conventionné à partir du 18 janvier 2027.",
    roleRightMeta: "Mobilité : Paris & Toulon / Var · Permis B",
    statusBadge: "STAGE DISPO · JANV. 2027",
    headline: "Développeur Web, Mobile & Logiciel — BTS SIO option SLAM",
    bio: "Étudiant en 2e année de BTS Services Informatiques aux Organisations (option SLAM – Solutions Logicielles et Applications Métiers) au Lycée Bonaparte de Toulon. Fort d'une première expérience en DSI chez Compass Group France et d'un parcours exigeant de Gendarme Adjoint Volontaire au Ministère des Armées (Paris-Balard), j'allie conception logicielle orientée objet, rigueur opérationnelle et capacité d'adaptation.",
    email: "amadeo.vanmarcke83@gmail.com",
    location: "Paris 14e & Toulon (Var)",
    mobility: "Île-de-France (Paris) & PACA (Toulon / Var) — Permis B",
    availability: "Stage conventionné à partir du 18 janvier 2027",
    github: "https://github.com/link13alpha140",
    githubHandle: "link13alpha140",
    portfolioUrl: "https://link13alpha140.github.io",
    cvPhotoUrl: "assets/CV_Amadeo_VANMARCKE.pdf",
    cvAtsUrl: "assets/CV_Amadeo_VANMARCKE_ATS.pdf",
    photoUrl: "assets/photoprofil.png",
    languages: [
      { name: "Français", level: "Langue maternelle", pct: 100 },
      {
        name: "Anglais (B2)",
        level: "TOEIC Bridge : 97/100 · Documentation technique fluide",
        pct: 86,
      },
    ],
    interests: [
      "Développement de jeux vidéo & prototypage",
      "IA locale & modèles embarqués",
      "Veille en cybersécurité applicative",
      "Plongée sous-marine & lecture (manga / web novels)",
    ],
  },

  /* 6 cartes KPI du tableau de bord (bordure gauche colorée façon MDT) */
  kpis: [
    {
      value: "7",
      label: "PROJETS DOCUMENTÉS",
      accent: "teal",
      icon: "folder",
      targetTab: "projets",
    },
    {
      value: "6 / 6",
      label: "BLOCS E5 COUVERTS",
      accent: "cyan",
      icon: "shield",
      targetTab: "competences",
    },
    {
      value: "12+",
      label: "TECHNOS & FRAMEWORKS",
      accent: "amber",
      icon: "cpu",
      targetTab: "competences",
    },
    {
      value: "5",
      label: "EXPÉRIENCES & STAGES",
      accent: "red",
      icon: "briefcase",
      targetTab: "parcours",
    },
    {
      value: "97/100",
      label: "TOEIC BRIDGE (B2)",
      accent: "slate",
      icon: "globe",
      targetTab: "contact",
    },
    {
      value: "2027",
      label: "PROMO BTS SIO SLAM",
      accent: "slate",
      icon: "award",
      targetTab: "parcours",
    },
  ],

  /* Carte gauche : Synthèse profil opérationnel */
  serviceSummary: [
    { label: "Formation actuelle", value: "BTS SIO 2 · SLAM", tone: "default" },
    { label: "Établissement", value: "Lycée Bonaparte", tone: "default" },
    { label: "Disponibilité stage", value: "18 janv. 2027", tone: "emerald" },
    { label: "Ateliers Pro (E6)", value: "GSB · Portfolio", tone: "emerald" },
    { label: "Expérience DSI", value: "Compass Group", tone: "default" },
  ],

  /* Carte centre : Maîtrise par domaine (style barres fines + badges sémantiques) */
  domainMastery: [
    {
      tag: "BACKEND & BDD",
      tone: "emerald",
      score: "88%",
      pct: 88,
      detail: "PHP 8 MVC/POO, Symfony, Python FastAPI, MySQL, PostgreSQL, PDO",
    },
    {
      tag: "WEB FRONTEND",
      tone: "amber",
      score: "85%",
      pct: 85,
      detail: "HTML5, CSS3, JavaScript ES6, Bootstrap, UI responsive",
    },
    {
      tag: "MOBILE & DESKTOP",
      tone: "orange",
      score: "82%",
      pct: 82,
      detail: "Android Kotlin / Jetpack Compose, Room, C# .NET 10 / WebView2",
    },
    {
      tag: "IA & RÉSEAUX",
      tone: "red",
      score: "78%",
      pct: 78,
      detail: "IA locale (TTS/LLM), Cybersécurité OWASP, Cisco RISC (VLAN/IP/DNS)",
    },
  ],

  /* Carte droite : Suivi épreuves E5 / E6 */
  examReadiness: {
    rows: [
      { label: "Épreuve E5 (Support & Services)", value: "6/6 blocs", tone: "emerald" },
      { label: "Épreuve E6 (Conception SLAM)", value: "AP actifs", tone: "default" },
      { label: "Veille Technologique", value: "6 dossiers", tone: "default" },
    ],
    note: "Référentiel BTS SIO SLAM (Lycée Bonaparte) : contrôle de version Git/GitHub, architecture MVC, tests, documentation technique et veille continue.",
  },

  /* Barres horizontales bas droite : Répartition stack technique */
  techUsageBars: [
    { name: "HTML5 / CSS3 / JavaScript ES6", count: "5 projets", pct: 95 },
    { name: "Git / GitHub / CI-CD Pages", count: "7 projets", pct: 100 },
    { name: "Python (FastAPI / Scripts / IA)", count: "3 projets", pct: 78 },
    { name: "SQL (MySQL / PostgreSQL / SQLite)", count: "4 projets", pct: 84 },
    { name: "PHP 8 (POO / MVC / Symfony / PDO)", count: "2 projets", pct: 72 },
    { name: "Kotlin / Jetpack Compose (Android)", count: "2 projets", pct: 70 },
    { name: "C# / .NET 10 / Extension Chromium", count: "1 projet", pct: 58 },
    { name: "Réseaux & Systèmes (Linux / Cisco)", count: "Bac RISC", pct: 66 },
  ],

  /* Projets BTS SIO + Stages + Projets personnels */
  projects: [
    {
      id: "PRJ-007",
      title: "GSB — AppliFrais (Atelier Professionnel E6)",
      shortDesc:
        "Application web métier de gestion et validation des frais des visiteurs médicaux en PHP 8 MVC/POO.",
      category: "BTS / E6",
      badgeText: "AP BTS E6",
      badgeTone: "cyan",
      status: "EN ÉVOLUTION",
      date: "2025 – 2026",
      context: "BTS SIO SLAM — Lycée Bonaparte (Atelier Professionnel)",
      overview:
        "Développement, sécurisation et maintenance évolutive de l'application intranet GSB (Galaxy Swiss Bourdin) permettant aux visiteurs médicaux de saisir leurs fiches de frais et aux comptables de les contrôler, valider et clôturer.",
      architecture:
        "Architecture MVC stricte en PHP 8 orienté objet avec autoloading Composer (PSR-4), couche d'accès aux données MySQL via PDO et requêtes préparées, scripts batch de clôture mensuelle et documentation auto-générée via phpDocumentor.",
      features: [
        "Authentification sécurisée et séparation des rôles (Visiteur médical / Comptable)",
        "Saisie et calcul automatique des frais forfaitisés et hors forfait",
        "Requêtes SQL préparées (PDO) contre les injections SQL et échappement XSS",
        "Script automatisé de clôture de fiches (clotureFiches.php) et jeu d'essai",
        "Documentation technique complète (phpDocumentor) et tests unitaires/fonctionnels",
      ],
      stack: ["PHP 8", "MVC / POO", "MySQL", "PDO", "Composer PSR-4", "phpDocumentor", "Git"],
      e5Blocks: ["B1", "B2", "B4", "B5"],
      links: [
        { label: "Profil GitHub", url: "https://github.com/link13alpha140" },
      ],
    },
    {
      id: "PRJ-006",
      title: "Azélia — Écosystème Compagnon IA Local Full-Stack",
      shortDesc:
        "Plateforme multi-clients (Backend FastAPI, App Android Kotlin, Overlay Desktop) avec synthèse vocale IA fine-tunée en local.",
      category: "IA & FULL-STACK",
      badgeText: "IA FULL-STACK",
      badgeTone: "emerald",
      status: "PRODUCTION LOCALE",
      date: "2026",
      context: "Projet Personnel Avancé — Architecture Distribuée & IA Locale",
      overview:
        "Conception complète d'un assistant IA personnel exécuté localement avec synchronisation temps réel entre un PC fixe (GPU), un PC portable et un smartphone Android via réseau privé sécurisé Tailscale.",
      architecture:
        "Micro-services Python FastAPI (mémoire conversationnelle persistante unifiée, pipeline LLM & synthèse vocale Qwen3-TTS LoRA fine-tunée sur RTX 4060), client mobile natif Android (Kotlin / Jetpack Compose) et overlay desktop léger connecté par API REST.",
      features: [
        "Historique conversationnel unifié et synchronisé entre l'application mobile et l'overlay desktop",
        "Synthèse vocale neurale locale (fine-tuning LoRA, 100 % hors cloud)",
        "Intégration native avec mes autres outils (AramisScanV2 & AramisPlay)",
        "Communication sécurisée à distance hors Wi-Fi local via VPN mesh Tailscale",
        "Gestion de contexte visuel et réponses adaptatives à faible latence",
      ],
      stack: ["Python", "FastAPI", "Kotlin", "Jetpack Compose", "PyTorch / LoRA", "Tailscale", "REST API"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [
        { label: "GitHub", url: "https://github.com/link13alpha140" },
      ],
    },
    {
      id: "PRJ-005",
      title: "GSBspot — Plateforme Web de Mini-Jeux Temps Réel",
      shortDesc:
        "Hub de mini-jeux multijoueurs quotidiens avec salons privés, WebSockets, scores en direct et anti-triche côté serveur.",
      category: "WEB",
      badgeText: "WEB TEMPS RÉEL",
      badgeTone: "cyan",
      status: "DÉPLOYABLE",
      date: "2026",
      context: "Projet Web Temps Réel — Architecture Client/Serveur",
      overview:
        "Application web ludique regroupant plusieurs mini-jeux multijoueurs synchronisés (Borderspot, Moviespot, etc.) jouables en salons privés via codes à 4 lettres et liens d'invitation directs.",
      architecture:
        "Serveur Python FastAPI + Uvicorn gérant les états de parties en temps réel via WebSockets, validation stricte côté serveur (anti-triche), tests automatisés Pytest et déploiement continu prêt pour Render (render.yaml).",
      features: [
        "Création de rooms privées à 4 lettres et synchronisation temps réel par WebSockets",
        "Logique de validation et calcul des scores sécurisés côté serveur",
        "Interface web responsive ultra-rapide en HTML5 / CSS3 / JS Vanilla",
        "Suite de tests automatisés (pytest) couvrant la logique métier des jeux",
      ],
      stack: ["Python", "FastAPI", "WebSockets", "HTML5 / CSS3", "JavaScript", "Pytest", "Render"],
      e5Blocks: ["B3", "B4", "B5"],
      links: [
        { label: "GitHub", url: "https://github.com/link13alpha140" },
      ],
    },
    {
      id: "PRJ-004",
      title: "AramisScanV2 — Application Mobile Android (Kotlin)",
      shortDesc:
        "Application Android native de lecture et gestion de bibliothèque hors-ligne en Kotlin, Jetpack Compose et Room.",
      category: "MOBILE",
      badgeText: "ANDROID KOTLIN",
      badgeTone: "emerald",
      status: "APK SIGNÉ v2.0",
      date: "2026",
      context: "Projet Personnel — Développement Mobile Natif Android",
      overview:
        "Développement complet d'une application Android moderne orientée performance et confort de lecture, avec gestion de bibliothèque locale, suivi de progression et synchronisation cloud/assistant.",
      architecture:
        "Architecture MVVM moderne en Kotlin avec UI déclarative Jetpack Compose (Material 3), base de données locale SQLite via Room, injection de dépendances Hilt, coroutines/Flow et signature d'APK release.",
      features: [
        "Interface Material 3 fluide construite intégralement en Jetpack Compose",
        "Persistance locale structurée (Room / SQLite) avec suivi de progression",
        "Architecture propre MVVM + injection de dépendances (Hilt)",
        "Compilation, signature cryptographique et distribution d'APK versionnés",
      ],
      stack: ["Kotlin", "Jetpack Compose", "Android SDK", "Room SQLite", "Hilt DI", "MVVM", "Gradle"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [
        { label: "GitHub", url: "https://github.com/link13alpha140" },
      ],
    },
    {
      id: "PRJ-003",
      title: "AramisPlay — App Desktop C# .NET & Extension Chromium",
      shortDesc:
        "Tableau de bord Windows basse consommation (C# .NET 10 / WebView2) couplé à une extension navigateur Manifest V3.",
      category: "DESKTOP",
      badgeText: "DESKTOP C#",
      badgeTone: "amber",
      status: "COMPILÉ .EXE",
      date: "2026",
      context: "Projet Personnel — Développement Logiciel Windows & Extension Web",
      overview:
        "Logiciel Windows autonome permettant de suivre un catalogue d'animés VOSTFR, de recevoir des alertes de sorties en temps réel et de synchroniser automatiquement l'historique depuis le navigateur.",
      architecture:
        "Application hybride C# .NET 10 + Microsoft WebView2 avec mode veille ultra-léger (destruction du rendu UI à la fermeture, 0 % GPU, ~15 Mo RAM), sauvegardes JSON automatiques quotidiennes et extension Chromium (Manifest V3) communicant en local.",
      features: [
        "Double mode d'économie de ressources (Veille système 0 % GPU ou Fermeture totale 0 Mo RAM)",
        "Extension navigateur compatible Chrome, Edge, Brave, Opera GX (Manifest V3)",
        "Synchronisation différée automatique dès la réouverture du logiciel",
        "Système de sauvegardes locales incrémentales et cache de métadonnées",
      ],
      stack: ["C#", ".NET 10", "WebView2", "JavaScript", "Chrome Extension MV3", "JSON"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [
        { label: "GitHub", url: "https://github.com/link13alpha140" },
      ],
    },
    {
      id: "PRJ-002",
      title: "Portfolio Numérique BTS SIO (Terminal MDT)",
      shortDesc:
        "Site vitrine professionnel en HTML5/CSS3/JS natif déployé par CI/CD GitHub Actions sur GitHub Pages.",
      category: "BTS / E5",
      badgeText: "IDENTITÉ PRO",
      badgeTone: "cyan",
      status: "EN LIGNE",
      date: "2025 – 2026",
      context: "Épreuve E5 & Identité Numérique — BTS SIO SLAM",
      overview:
        "Conception et refonte complète de mon portfolio BTS SIO sous forme de console tactique sombre (MDT), pensé pour la présentation fluide devant le jury E5/E6 ainsi que pour les recruteurs.",
      architecture:
        "Application statique sans dépendance lourde (HTML5 sémantique, CSS3 custom properties, JS ES6 piloté par un fichier data.js centralisé), utilisable 100 % hors-ligne et déployée automatiquement sur GitHub Pages via GitHub Actions.",
      features: [
        "Navigation instantanée par onglets et raccourcis clavier (touches 1 à 6) idéale pour l'oral",
        "Matrice interactive des 6 blocs de compétences E5 reliée aux fiches projets",
        "Zéro dépendance externe bloquante : fonctionnement garanti même sans Wi-Fi",
        "Déploiement continu automatisé via GitHub Actions (.github/workflows/static.yml)",
      ],
      stack: ["HTML5", "CSS3", "JavaScript ES6", "Git", "GitHub Actions", "GitHub Pages"],
      e5Blocks: ["B3", "B4", "B5", "B6"],
      links: [
        { label: "Site en ligne", url: "https://link13alpha140.github.io" },
        {
          label: "Dépôt GitHub",
          url: "https://github.com/link13alpha140/link13alpha140.github.io",
        },
      ],
    },
    {
      id: "PRJ-001",
      title: "Portail Web de Recensement — Gendarmerie Maritime",
      shortDesc:
        "Conception d'un site web interne de présentation et recensement des unités du groupement GGMARMEDI (Toulon).",
      category: "STAGE",
      badgeText: "STAGE SSIC",
      badgeTone: "amber",
      status: "LIVRÉ",
      date: "2021",
      context: "Stage Conception Web (SSIC) — Gendarmerie Maritime, Toulon",
      overview:
        "Première réalisation web complète en milieu professionnel au sein du Service des Systèmes d'Information et de Communication (SSIC) de la Gendarmerie Maritime de Méditerranée.",
      architecture:
        "Site statique multi-pages structuré en HTML5 et CSS3 sur mesure, élaboré à partir du recueil direct des besoins auprès des commandants d'unités (brigades littorales, brigades de recherches, vedettes et états-majors).",
      features: [
        "Recueil des besoins fonctionnels et éditoriaux auprès des commandants d'unités",
        "Architecture de navigation claire couvrant les unités de Méditerranée (Toulon, Marseille, Nice, Ajaccio, Hyères…)",
        "Intégration HTML5/CSS3 autonome et livraison documentée en fin de stage",
      ],
      stack: ["HTML5", "CSS3", "Recueil de besoins", "Architecture d'information"],
      e5Blocks: ["B2", "B3", "B4"],
      links: [],
    },
  ],

  /* 6 Blocs officiels de compétences BTS SIO (Épreuve E5 - Tableau de Synthèse) */
  e5Competencies: [
    {
      code: "B1",
      title: "Gérer le patrimoine informatique",
      pct: 90,
      items: [
        "Recenser et identifier les ressources numériques (matériel, bases de données, dépôts Git)",
        "Exploiter des référentiels, normes et standards (PSR-4, MVC, SQL, WCAG)",
        "Mettre en place et vérifier les niveaux d'habilitation (rôles Visiteur/Comptable GSB)",
        "Gérer des sauvegardes incrémentales et la continuité de service",
      ],
      projects: ["PRJ-007", "PRJ-006", "PRJ-004", "PRJ-003"],
    },
    {
      code: "B2",
      title: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
      pct: 88,
      items: [
        "Collecter, suivre et orienter des demandes utilisateurs (stages DSI Compass Group & MP Technologie)",
        "Traiter des demandes concernant les applications (correctifs et évolutions GSB)",
        "Diagnostiquer les pannes matérielles, logicielles et réseau (Bac Pro RISC + stages)",
      ],
      projects: ["PRJ-007", "PRJ-001"],
    },
    {
      code: "B3",
      title: "Développer la présence en ligne de l'organisation",
      pct: 92,
      items: [
        "Participer à la valorisation de l'image sur les médias numériques (Portfolio & SEO)",
        "Concevoir et faire évoluer des sites web statiques et dynamiques responsives",
        "Publier et administrer des applications web en ligne (GitHub Pages, Render)",
      ],
      projects: ["PRJ-005", "PRJ-002", "PRJ-001"],
    },
    {
      code: "B4",
      title: "Travailler en mode projet",
      pct: 90,
      items: [
        "Analyser les objectifs et les modalités d'organisation d'un projet (Merise MCD/MLD, UML)",
        "Planifier les activités et découper les livrables (méthodes Agiles, tickets)",
        "Versionner et collaborer avec Git / GitHub (branches, commits atomiques, merges)",
      ],
      projects: ["PRJ-007", "PRJ-006", "PRJ-005", "PRJ-004", "PRJ-003", "PRJ-002"],
    },
    {
      code: "B5",
      title: "Mettre à disposition des utilisateurs un service informatique",
      pct: 88,
      items: [
        "Réaliser les tests d'intégration, unitaires et fonctionnels (Pytest, jeux d'essais GSB)",
        "Déployer un service (CI/CD GitHub Actions, APK signé Android, exécutable Windows .exe)",
        "Accompagner les utilisateurs grâce à une documentation claire (README, phpDocumentor)",
      ],
      projects: ["PRJ-007", "PRJ-006", "PRJ-005", "PRJ-004", "PRJ-003", "PRJ-002"],
    },
    {
      code: "B6",
      title: "Organiser son développement professionnel",
      pct: 95,
      items: [
        "Mettre en place un environnement d'apprentissage personnel (auto-formation Kotlin, FastAPI, IA)",
        "Mettre en œuvre des outils et stratégies de veille informationnelle active",
        "Gérer son identité professionnelle (GitHub, CV ATS/Photo, Portfolio en ligne)",
      ],
      projects: ["PRJ-006", "PRJ-004", "PRJ-003", "PRJ-002"],
    },
  ],

  /* Bonnes pratiques exigées pour l'épreuve E5 (issues du README BTS SIO) */
  goodPractices: [
    {
      title: "Normes & Standards",
      desc: "Respect de PSR-4 / MVC en PHP 8, HTML5 sémantique, séparation stricte données/vues/logique et principes OWASP (PDO préparé, échappement XSS).",
    },
    {
      title: "Versioning & CI/CD",
      desc: "Utilisation systématique de Git & GitHub (branches dédiées, historique propre, déploiement automatisé GitHub Actions).",
    },
    {
      title: "Tests & Qualité",
      desc: "Jeux d'essais métier sur GSB, tests automatisés Pytest sur GSBspot, vérification multi-résolutions et tests hors-ligne.",
    },
    {
      title: "Documentation",
      desc: "Génération phpDocumentor, README structurés orientés installation/usage et schémas de conception Merise (MCD/MLD) & UML.",
    },
    {
      title: "Auto-formation continue",
      desc: "Montée en compétence autonome sur Kotlin / Jetpack Compose, Python FastAPI, C# .NET 10 et l'exécution de modèles d'IA en local.",
    },
  ],

  /* Groupes techniques détaillés */
  skillGroups: [
    {
      title: "Langages & Frameworks",
      items: [
        "PHP 8 (POO / MVC)",
        "Symfony",
        "Python / FastAPI",
        "JavaScript ES6",
        "Kotlin / Compose",
        "C# / .NET 10",
        "Java",
        "HTML5 / CSS3",
        "Bootstrap",
        "VBA / Lua",
      ],
    },
    {
      title: "Bases de données & Conception",
      items: [
        "MySQL",
        "PostgreSQL",
        "SQLite / Room",
        "PDO (requêtes préparées)",
        "Merise (MCD / MLD)",
        "UML",
      ],
    },
    {
      title: "Outils, Tests & Méthodes",
      items: [
        "Git & GitHub",
        "GitHub Actions",
        "Composer",
        "VS Code / Android Studio",
        "NetBeans",
        "Pytest / Tests fonctionnels",
        "phpDocumentor",
        "Méthodes Agiles",
      ],
    },
    {
      title: "Systèmes, Réseaux & Sécurité",
      items: [
        "Linux & Windows Server",
        "Serveurs Web (Apache / Uvicorn)",
        "Adressage IP / VLAN / DHCP / DNS",
        "Routage (Cisco Networking Academy)",
        "VPN Mesh (Tailscale)",
        "Sécurité applicative (OWASP)",
      ],
    },
  ],

  /* Expériences professionnelles & Stages */
  experiences: [
    {
      id: "EXP-05",
      role: "Stagiaire DSI – Équipe Innovation",
      org: "Compass Group France",
      location: "Malakoff (92)",
      period: "Mai 2026 – Juin 2026",
      type: "STAGE BTS SIO 1",
      tone: "emerald",
      highlights: [
        "Stage de 1re année de BTS SIO au sein de la Direction des Systèmes d'Information (DSI).",
        "Participation aux projets d'innovation numérique, analyse des besoins métiers utilisateurs et suivi de solutions applicatives.",
        "Immersion dans les processus IT d'un grand groupe (méthodes collaboratives, cadrage fonctionnel et livrables).",
      ],
    },
    {
      id: "EXP-04",
      role: "Gendarme Adjoint Volontaire (GAV)",
      org: "Ministère des Armées (GSSP / BGAESI)",
      location: "Paris-Balard (75)",
      period: "Nov. 2023 – Juil. 2025",
      type: "EXPÉRIENCE PRO",
      tone: "cyan",
      highlights: [
        "Membre du Peloton d'Intervention et de Sûreté de la Gendarmerie de l'Air et de l'Espace (formation initiale à l'école de Fontainebleau).",
        "Protection du site ministériel de Paris-Balard et des autorités (Chef d'état-major des armées).",
        "Développement d'une rigueur opérationnelle élevée, gestion du stress, sens des responsabilités et respect absolu des protocoles de sécurité.",
      ],
    },
    {
      id: "EXP-03",
      role: "Stagiaire Support Informatique",
      org: "MP Technologie",
      location: "La Valette-du-Var (83)",
      period: "Déc. 2022 – Fév. 2023",
      type: "STAGE BAC PRO",
      tone: "amber",
      highlights: [
        "Assistance technique de niveau 1/2 et support utilisateurs auprès d'entreprises clientes.",
        "Diagnostic matériel et logiciel, préparation et déploiement de postes Windows en environnement professionnel.",
      ],
    },
    {
      id: "EXP-02",
      role: "Stagiaire Technicien Multimédia",
      org: "Repair Tech",
      location: "La Garde (83)",
      period: "Mars 2022 – Juil. 2022",
      type: "STAGE BAC PRO",
      tone: "amber",
      highlights: [
        "Accueil client, recueil des symptômes de panne et conseil technique.",
        "Maintenance matérielle et logicielle sur ordinateurs, smartphones et équipements électroniques.",
      ],
    },
    {
      id: "EXP-01",
      role: "Stagiaire Conception Web (SSIC)",
      org: "Gendarmerie Maritime (GGMARMEDI)",
      location: "Toulon (83)",
      period: "Mai 2021 – Juil. 2021",
      type: "STAGE BAC PRO",
      tone: "amber",
      highlights: [
        "Recueil direct des besoins éditoriaux et structurels auprès des commandants d'unités.",
        "Conception et réalisation en autonomie d'un site web en HTML5/CSS3 présentant les unités du groupement.",
      ],
    },
  ],

  /* Formations */
  education: [
    {
      degree: "BTS Services Informatiques aux Organisations (SIO) — Option SLAM",
      school: "Lycée Général et Technologique Bonaparte, Toulon",
      period: "Sept. 2025 – Présent (2e année)",
      badge: "EN COURS",
      details:
        "Option Solutions Logicielles et Applications Métiers : POO (PHP, Java, C#), architecture MVC/Symfony, bases de données relationnelles (MySQL/PostgreSQL), modélisation Merise/UML, cybersécurité applicative et conduite de projet.",
    },
    {
      degree: "Bac Pro Systèmes Numériques (Option RISC) — Mention Très Bien",
      school: "Lycée Georges Cisson, Toulon",
      period: "Sept. 2020 – Juil. 2023",
      badge: "MENTION TB",
      details:
        "Option Réseaux Informatiques et Systèmes Communicants : infrastructure réseau, câblage, configuration routeurs/switchs, VLAN, DHCP, DNS, routage (Cisco Networking Academy) et maintenance systèmes.",
    },
  ],

  /* Veille Technologique (Épreuve E5 BTS SIO) */
  veille: {
    topic: "L'IA Générative Locale (Edge AI) & Sécurisation des Applications Métiers",
    problematic:
      "Comment intégrer des modèles d'IA (LLM, synthèse vocale, assistants) exécutés localement dans des applications métiers modernes sans compromettre la confidentialité des données (RGPD) ni les performances matérielles ?",
    whyThisTopic:
      "Thème directement connecté à mes réalisations concrètes (Azélia exécutée sur GPU local) et aux enjeux actuels des DSI : souveraineté des données, maîtrise des coûts API cloud et cybersécurité applicative.",
    methodology: [
      {
        tool: "Flux RSS & Agrégateurs (Feedly / Daily.dev)",
        role: "Suivi quotidien automatisé des publications techniques (Hugging Face Blog, FastAPI, Kotlin Blog, CERT-FR).",
      },
      {
        tool: "GitHub Releases & Changelogs",
        role: "Surveillance des sorties majeures (llama.cpp, Qwen, PyTorch, PHP 8.x, Android Jetpack) et des failles CVE.",
      },
      {
        tool: "Alertes & Veille Sécurité (CERT-FR / OWASP)",
        role: "Contrôle des bulletins d'alerte sécurité et bonnes pratiques d'authentification / protection des API.",
      },
      {
        tool: "Expérimentation pratique (POC)",
        role: "Validation concrète des découvertes via des prototypes locaux (quantification GGUF, fine-tuning LoRA, benchmarks VRAM).",
      },
    ],
    entries: [
      {
        id: "VLL-006",
        date: "2026-11",
        tag: "EDGE AI / TTS",
        tone: "emerald",
        title: "Modèles vocaux neuraux compacts et fine-tuning LoRA sur GPU grand public",
        source: "Hugging Face / Qwen Research",
        url: "https://huggingface.co/blog",
        summary:
          "Les architectures TTS récentes (1.7B paramètres) permettent désormais d'obtenir une synthèse vocale expressive et personnalisée sur un GPU 8 Go VRAM (type RTX 4060) via LoRA, évitant tout envoi audio vers des serveurs tiers.",
        impact:
          "Mis en pratique sur mon projet Azélia : entraînement et déploiement local avec zéro coût d'API et confidentialité totale.",
      },
      {
        id: "VLL-005",
        date: "2026-10",
        tag: "QUANTIFICATION",
        tone: "cyan",
        title: "Quantification 4-bit (GGUF / AWQ) : exécuter des LLM performants en intranet",
        source: "llama.cpp / GitHub",
        url: "https://github.com/ggml-org/llama.cpp",
        summary:
          "La quantification en 4 bits divise par 3 à 4 l'empreinte mémoire des modèles de langage avec une perte de qualité minime, rendant possible l'hébergement d'assistants de code ou documentaires sur un serveur d'entreprise modeste.",
        impact:
          "Permet aux PME et DSI d'adopter l'IA générative tout en conservant leurs documents internes derrière leur pare-feu.",
      },
      {
        id: "VLL-004",
        date: "2026-09",
        tag: "CYBERSÉCURITÉ",
        tone: "red",
        title: "OWASP Top 10 pour les applications intégrant des LLM (Prompt Injection & Fuite de données)",
        source: "OWASP Foundation",
        url: "https://genai.owasp.org/",
        summary:
          "L'intégration d'un LLM dans une application métier introduit de nouvelles surfaces d'attaque : injection de prompt indirecte, exfiltration de contexte sensible et exécution non contrôlée d'outils backend.",
        impact:
          "Principe appliqué : validation stricte côté serveur, principe du moindre privilège sur les endpoints API et cloisonnement des données.",
      },
      {
        id: "VLL-003",
        date: "2026-06",
        tag: "RGPD / SOUVERAINETÉ",
        tone: "amber",
        title: "Recommandations de la CNIL sur l'usage professionnel des IA génératives",
        source: "CNIL",
        url: "https://www.cnil.fr/fr/intelligence-artificielle",
        summary:
          "La CNIL rappelle l'interdiction d'injecter des données personnelles ou confidentielles clients dans des services IA publics non encadrés, encourageant le recours à des instances privées ou locales maîtrisées.",
        impact:
          "Argument clé pour les entreprises et administrations (comme la DSI ou les organismes publics) souhaitant déployer des outils IA conformes.",
      },
      {
        id: "VLL-002",
        date: "2026-04",
        tag: "MOBILE / ANDROID",
        tone: "cyan",
        title: "Jetpack Compose & IA embarquée sur Android : vers des clients légers intelligents",
        source: "Android Developers Blog",
        url: "https://android-developers.googleblog.com/",
        summary:
          "L'écosystème Android moderne combine UI déclarative Compose, stockage local Room et connectivité sécurisée vers des backends privés ou des accélérateurs NPU embarqués.",
        impact:
          "Orienté l'architecture de mes applications Android (AramisScanV2 et le client mobile Azélia).",
      },
      {
        id: "VLL-001",
        date: "2026-02",
        tag: "BACKEND / PYTHON",
        tone: "emerald",
        title: "FastAPI & architectures asynchrones pour orchestrer des pipelines IA et temps réel",
        source: "FastAPI Documentation",
        url: "https://fastapi.tiangolo.com/",
        summary:
          "Grâce au typage Pydantic, à la génération automatique OpenAPI/Swagger et au support natif async/WebSockets, FastAPI s'impose comme le pont idéal entre les moteurs IA Python et les frontends Web/Mobile.",
        impact:
          "Adopté comme socle serveur sur GSBspot (WebSockets) et Azélia (API unifiée multi-clients).",
      },
    ],
  },
};
