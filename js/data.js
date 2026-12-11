/* ============================================================================
 * DONNÉES DU PORTFOLIO — AMADÉO VANMARCKE (BTS SIO OPTION SLAM)
 * Fichier unique à éditer pour ajouter un projet, un stage ou un article de veille.
 * ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    shortName: "Amadéo Vanmarcke",
    rolePill: "BTS SIO 2 SLAM",
    roleSummary:
      "Développement Web, Mobile Android et Logiciel — Recherche de stage à partir du 18 janvier 2027.",
    roleRightMeta: "Mobilité : Paris & Toulon / Var · Permis B",
    headline: "Étudiant en 2e année de BTS SIO option SLAM — Lycée Bonaparte, Toulon",
    bio: "En 2e année de BTS SIO option SLAM après un Bac Pro SN RISC et un an et demi comme Gendarme Adjoint Volontaire à Paris-Balard. Je code surtout du backend (PHP MVC, Python FastAPI), des applis Android en Kotlin et des outils desktop en C#. Je cherche un stage en développement web ou logiciel à compter du 18 janvier 2027.",
    email: "amadeo.vanmarcke83@gmail.com",
    github: "https://github.com/link13alpha140",
    githubHandle: "link13alpha140",
    cvPhotoUrl: "assets/CV_Amadeo_VANMARCKE.pdf",
    cvAtsUrl: "assets/CV_Amadeo_VANMARCKE_ATS.pdf",
    photoUrl: "assets/photoprofil.png",
    languages: [
      { name: "Français", level: "Langue maternelle" },
      { name: "Anglais (B2)", level: "TOEIC Bridge : 97/100 · Lecture de docs techniques" },
    ],
    interests: [
      "Prototypage de jeux vidéo (Lua / Web)",
      "IA exécutée en local (LLM / TTS)",
      "Cybersécurité applicative",
      "Plongée sous-marine & lecture",
    ],
  },

  /* 6 compteurs factuels (0 pourcentage inventé) */
  kpis: [
    { value: "7", label: "PROJETS & AP", accent: "teal", icon: "code", targetTab: "projets" },
    { value: "6 / 6", label: "BLOCS E5 COUVERTS", accent: "cyan", icon: "check", targetTab: "competences" },
    { value: "5", label: "LANGAGES PRATIQUÉS", accent: "amber", icon: "terminal", targetTab: "competences" },
    { value: "5", label: "EXPÉRIENCES & STAGES", accent: "red", icon: "briefcase", targetTab: "parcours" },
    { value: "97/100", label: "TOEIC BRIDGE (B2)", accent: "slate", icon: "globe", targetTab: "contact" },
    { value: "2027", label: "PROMO BTS SIO SLAM", accent: "slate", icon: "git", targetTab: "parcours" },
  ],

  /* Carte gauche : Environnement & Profil */
  serviceSummary: [
    { label: "Formation", value: "BTS SIO 2 · SLAM", tone: "default" },
    { label: "Lycée", value: "Bonaparte, Toulon", tone: "default" },
    { label: "Stage recherché", value: "18 janv. 2027", tone: "emerald" },
    { label: "AP présentés (E6)", value: "GSB · Portfolio", tone: "emerald" },
    { label: "Dernier stage", value: "DSI Compass Group", tone: "default" },
  ],

  /* Carte centre : Domaines pratiqués (compteurs factuels de projets, pas de %) */
  domainCoverage: [
    {
      tag: "WEB & FRONTEND",
      tone: "emerald",
      metric: "5 projets",
      barWidth: 85,
      detail: "HTML5, CSS3, JavaScript ES6, PHP 8, templates MVC",
    },
    {
      tag: "BACKEND & BDD",
      tone: "amber",
      metric: "4 projets",
      barWidth: 70,
      detail: "PHP 8 PDO, Python FastAPI / WebSockets, MySQL, SQLite / Room",
    },
    {
      tag: "MOBILE & DESKTOP",
      tone: "orange",
      metric: "3 projets",
      barWidth: 55,
      detail: "Android Kotlin (Jetpack Compose, Room, Hilt), C# .NET 10 / WebView2",
    },
    {
      tag: "SYSTÈMES & RÉSEAUX",
      tone: "red",
      metric: "Bac RISC + 2",
      barWidth: 48,
      detail: "Linux, VLAN / DHCP / DNS (Cisco), VPN Tailscale, sécurité OWASP",
    },
  ],

  /* Carte droite : Suivi des épreuves BTS */
  examReadiness: {
    rows: [
      { label: "Épreuve E5 (Support & Services)", value: "6/6 blocs", tone: "emerald" },
      { label: "Épreuve E6 (Conception SLAM)", value: "GSB + docs", tone: "default" },
      { label: "Veille technologique", value: "6 fiches", tone: "default" },
    ],
    note: "Basé sur le référentiel BTS SIO SLAM : gestion de version Git, requêtes préparées PDO, tests, documentation technique et veille suivie.",
  },

  /* Barres horizontales bas droite : Répartition factuelle par techno */
  techUsageBars: [
    { name: "Git / GitHub / Actions", count: "7 / 7 projets", pct: 100 },
    { name: "HTML5 / CSS3 / JavaScript", count: "5 / 7 projets", pct: 71 },
    { name: "SQL (MySQL / SQLite / Room)", count: "4 / 7 projets", pct: 57 },
    { name: "Python (FastAPI / Pytest)", count: "2 / 7 projets", pct: 29 },
    { name: "Kotlin / Jetpack Compose", count: "2 / 7 projets", pct: 29 },
    { name: "PHP 8 (POO / MVC / PDO)", count: "1 AP complet", pct: 24 },
    { name: "C# / .NET 10 / WebView2", count: "1 appli PC", pct: 20 },
    { name: "Réseaux (Cisco / Tailscale)", count: "Bac RISC + IA", pct: 34 },
  ],

  /* Projets avec ton direct + difficulté rencontrée + vrai extrait de code */
  projects: [
    {
      id: "AP-01",
      title: "GSB — AppliFrais (Atelier Professionnel E6)",
      shortDesc:
        "Application intranet PHP 8 MVC/POO de saisie et validation des frais des visiteurs médicaux.",
      category: "BTS / E6",
      badgeText: "AP BTS E6",
      badgeTone: "cyan",
      status: "EN COURS",
      date: "2025 – 2026",
      context: "BTS SIO SLAM — Lycée Bonaparte (Atelier Professionnel)",
      overview:
        "Maintenance évolutive et sécurisation de l'application intranet GSB. Les visiteurs médicaux saisissent leurs frais (forfait et hors forfait) chaque mois, puis les comptables vérifient, valident et suivent les remboursements.",
      built: [
        "Architecture MVC en PHP 8 orienté objet avec autoloading Composer (PSR-4)",
        "Connexion MySQL centralisée en Singleton (PdoGsb) avec requêtes préparées PDO",
        "Gestion de deux rôles distincts (visiteur et comptable) réunis dans l'authentification",
        "Script de clôture mensuelle (clotureFiches.php) et génération de doc phpDocumentor",
      ],
      challenge:
        "Faire cohabiter les comptes visiteurs et comptables dans un même flux de connexion sans dupliquer les contrôleurs ni ouvrir de faille SQL : résolu avec une requête préparée UNION renvoyant le rôle et une vérification systématique du hash mot de passe.",
      codeSnippet: {
        file: "src/Modeles/PdoGsb.php",
        lang: "PHP 8 / PDO",
        code: `public function getInfosVisiteur($login, $mdp = '')
{
    $requetePrepare = $this->connexion->prepare(
        'SELECT visiteur.id AS id, visiteur.nom AS nom, '
        . 'visiteur.prenom AS prenom, visiteur.email AS email, "visiteur" AS role '
        . 'FROM visiteur WHERE visiteur.login = :unLogin '
        . 'UNION '
        . 'SELECT comptable.id AS id, comptable.nom AS nom, '
        . 'comptable.prenom AS prenom, comptable.email AS email, "comptable" AS role '
        . 'FROM comptable WHERE comptable.login = :unLogin'
    );
    $requetePrepare->bindParam(':unLogin', $login, PDO::PARAM_STR);
    $requetePrepare->execute();
    return $requetePrepare->fetch(PDO::FETCH_ASSOC);
}`,
      },
      stack: ["PHP 8", "MVC / POO", "MySQL", "PDO", "Composer PSR-4", "phpDocumentor", "Git"],
      e5Blocks: ["B1", "B2", "B4", "B5"],
      links: [{ label: "Voir mon GitHub", url: "https://github.com/link13alpha140" }],
    },
    {
      id: "DEV-02",
      title: "GSBspot — Mini-jeux web multijoueurs en temps réel",
      shortDesc:
        "Serveur FastAPI + WebSockets gérant des salons privés, plusieurs mini-jeux et la validation des scores côté serveur.",
      category: "WEB",
      badgeText: "FASTAPI / WS",
      badgeTone: "cyan",
      status: "FONCTIONNEL",
      date: "2026",
      context: "Projet Web Temps Réel — Client / Serveur",
      overview:
        "Application web de mini-jeux quotidiens jouables à plusieurs dans des salons privés (code à 4 lettres ou lien direct), pensée pour tourner aussi bien en local que sur Render.",
      built: [
        "Serveur Python FastAPI + Uvicorn gérant l'état des parties et les salons en WebSockets",
        "Validation des réponses et calcul des scores uniquement côté serveur (anti-triche)",
        "Middleware HTTP no-cache sur les assets et rooms pour éviter les désynchronisations client",
        "Tests automatisés avec Pytest sur la logique des manches et des scores",
      ],
      challenge:
        "Éviter qu'un joueur qui recharge sa page ou dont le navigateur met le JS en cache ne désynchronise toute la manche : résolu avec un état PlayerState centralisé côté serveur et des en-têtes Cache-Control stricts.",
      codeSnippet: {
        file: "server.py",
        lang: "Python / FastAPI",
        code: `@app.middleware("http")
async def add_no_cache_headers(request: Request, call_next):
    response = await call_next(request)
    path = request.url.path
    if path == "/" or path.startswith("/room/") or path.endswith((".js", ".css", ".html")):
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    return response

@dataclass
class PlayerState:
    player_id: str
    name: str
    color: str
    ws: WebSocket
    total_score: int = 0
    rounds_won: int = 0`,
      },
      stack: ["Python", "FastAPI", "WebSockets", "HTML5 / CSS3", "JavaScript", "Pytest", "Render"],
      e5Blocks: ["B3", "B4", "B5"],
      links: [{ label: "Voir mon GitHub", url: "https://github.com/link13alpha140" }],
    },
    {
      id: "DEV-03",
      title: "AramisScanV2 — Application Android native (Kotlin)",
      shortDesc:
        "Lecteur et gestionnaire de bibliothèque hors-ligne en Kotlin, Jetpack Compose, Room et Hilt.",
      category: "MOBILE",
      badgeText: "ANDROID KOTLIN",
      badgeTone: "emerald",
      status: "APK SIGNÉ v2.0",
      date: "2026",
      context: "Projet Personnel — Développement Mobile Android",
      overview:
        "Application Android native conçue pour gérer une bibliothèque de lecture locale, suivre l'avancement des chapitres et fonctionner proprement hors-ligne.",
      built: [
        "Interface en Jetpack Compose (Material 3) structurée en MVVM",
        "Base de données SQLite locale gérée avec Room (DAO, relations, transactions)",
        "Injection de dépendances via Hilt et opérations asynchrones avec Coroutines / Flow",
        "Build Gradle release et signature d'APK pour déploiement sur téléphone",
      ],
      challenge:
        "Mettre à jour la liste des chapitres d'un titre sans laisser de données orphelines en base ni casser la progression : utilisation de transactions Room (@Transaction) et d'une requête SQL de nettoyage (gc).",
      codeSnippet: {
        file: "core/db/dao/ChaptersDao.kt",
        lang: "Kotlin / Room SQL",
        code: `@Dao
abstract class ChaptersDao {
    @Query("SELECT * FROM chapters WHERE manga_id = :mangaId ORDER BY \`index\` ASC")
    abstract suspend fun findAll(mangaId: Long): List<ChapterEntity>

    @Query("DELETE FROM chapters WHERE manga_id NOT IN " +
           "(SELECT manga_id FROM history WHERE deleted_at = 0) " +
           "AND manga_id NOT IN (SELECT manga_id FROM favourites WHERE deleted_at = 0)")
    abstract suspend fun gc()

    @Transaction
    open suspend fun replaceAll(mangaId: Long, entities: Collection<ChapterEntity>) {
        deleteAll(mangaId)
        insert(entities)
    }
}`,
      },
      stack: ["Kotlin", "Jetpack Compose", "Room SQLite", "Hilt", "Coroutines", "Android SDK"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [{ label: "Voir mon GitHub", url: "https://github.com/link13alpha140" }],
    },
    {
      id: "DEV-04",
      title: "AramisPlay — Appli Windows C# .NET & Extension navigateur",
      shortDesc:
        "Client desktop Windows basse consommation (C# .NET 10 / WebView2) synchronisé avec une extension Chromium Manifest V3.",
      category: "DESKTOP",
      badgeText: "C# / .NET 10",
      badgeTone: "amber",
      status: "COMPILÉ .EXE",
      date: "2026",
      context: "Projet Personnel — Logiciel Windows & Extension Chrome",
      overview:
        "Tableau de bord local Windows pour suivre les sorties d'épisodes VOSTFR et recevoir des notifications système, couplé à une extension navigateur qui remonte automatiquement l'historique visionné.",
      built: [
        "Backend local C# .NET 10 exposant une petite API HTTP locale pour l'interface et l'extension",
        "Mode veille légère dans le tray Windows : la fenêtre WebView2 est détruite à la fermeture (0 % GPU, ~15 Mo RAM)",
        "Extension Chromium Manifest V3 compatible Chrome, Edge, Brave et Opera GX",
        "Sauvegardes JSON automatiques quotidiennes de la bibliothèque locale",
      ],
      challenge:
        "Garder la surveillance active sans monopoliser 300 Mo de RAM comme une appli Electron classique : j'ai séparé le contexte tray Windows (TrayApplicationContext) de la fenêtre WebView2, qui n'est instanciée qu'à la demande.",
      codeSnippet: {
        file: "AramisPlay/TrayApplicationContext.cs",
        lang: "C# / .NET 10",
        code: `_storage = new StorageService();
_aniList = new AniListService(_storage);
_animeSama = new AnimeSamaService(_storage);
_checker = new EpisodeCheckerService(_storage, _animeSama);
_discovery = new DiscoveryService(_storage, _aniList, _animeSama);

_server = new LocalApiServer(
    _storage, _aniList, _animeSama, _checker, _discovery,
    requestQuitApp: () => _uiContext.Post(_ => ExitCompletely(), null),
    requestShowWindow: () => _uiContext.Post(_ => ShowMainWindow(), null));`,
      },
      stack: ["C#", ".NET 10", "WebView2", "JavaScript", "Chrome MV3", "JSON"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [{ label: "Voir mon GitHub", url: "https://github.com/link13alpha140" }],
    },
    {
      id: "DEV-05",
      title: "Azélia — Assistant IA local multi-clients",
      shortDesc:
        "Backend FastAPI avec synthèse vocale fine-tunée en local (LoRA sur GPU), relié à une appli Android et un overlay PC.",
      category: "IA & BACKEND",
      badgeText: "PYTHON / IA",
      badgeTone: "emerald",
      status: "EN USAGE LOCAL",
      date: "2026",
      context: "Projet Personnel — Backend Python, Android & IA Locale",
      overview:
        "Assistant vocal et textuel auto-hébergé sur mon PC (RTX 4060) afin de garder toutes les données en local, accessible aussi bien depuis mon PC que depuis mon téléphone Android en dehors du Wi-Fi.",
      built: [
        "API FastAPI centralisant l'historique de conversation partagé entre le téléphone et l'overlay PC",
        "Entraînement LoRA d'un modèle de synthèse vocale (Qwen3-TTS 1.7B) exécuté en local sur GPU",
        "Client mobile Android (Kotlin) et overlay PC connectés au même backend via VPN mesh Tailscale",
        "Connecteurs vers mes autres projets locaux (AramisScanV2 et AramisPlay)",
      ],
      challenge:
        "Conserver un historique cohérent entre plusieurs appareils sans serveur cloud public et faire tourner le modèle vocal dans les 8 Go de VRAM d'une RTX 4060 : stockage unifié côté FastAPI, optimisation mémoire PyTorch et tunnel privé Tailscale.",
      codeSnippet: null,
      stack: ["Python", "FastAPI", "Kotlin", "PyTorch / LoRA", "Tailscale VPN", "REST API"],
      e5Blocks: ["B1", "B4", "B5", "B6"],
      links: [{ label: "Voir mon GitHub", url: "https://github.com/link13alpha140" }],
    },
    {
      id: "WEB-06",
      title: "Portfolio BTS SIO SLAM (ce site)",
      shortDesc:
        "Site statique en HTML5, CSS3 et JavaScript vanilla déployé par GitHub Actions sur GitHub Pages.",
      category: "BTS / E5",
      badgeText: "GITHUB PAGES",
      badgeTone: "cyan",
      status: "EN LIGNE",
      date: "2025 – 2026",
      context: "Épreuve E5 & Identité Numérique — BTS SIO SLAM",
      overview:
        "Refonte complète de mon portfolio BTS SIO en HTML/CSS/JS pur sans framework lourd, afin de maîtriser tout le code source, garantir un chargement rapide et pouvoir l'ouvrir hors-ligne le jour de l'oral.",
      built: [
        "Séparation claire entre structure (index.html), style (style.css), données (data.js) et rendu (app.js)",
        "Navigation par onglets avec gestion de l'URL (#projets, #competences, #veille…)",
        "Matrice E5 interactive reliant chaque bloc de compétences aux fiches projets",
        "Déploiement automatique à chaque push sur main via GitHub Actions",
      ],
      challenge:
        "Faire un site dynamique (filtres, recherche, modales, onglets) sans dépendre d'un serveur ni de fetch() bloqué par CORS en file:// : chargement des données via un module global js/data.js.",
      codeSnippet: {
        file: ".github/workflows/static.yml",
        lang: "YAML / GitHub Actions",
        code: `on:
  push:
    branches: ["main"]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: "."
      - uses: actions/deploy-pages@v4`,
      },
      stack: ["HTML5", "CSS3", "JavaScript ES6", "Git", "GitHub Actions", "GitHub Pages"],
      e5Blocks: ["B3", "B4", "B5", "B6"],
      links: [
        { label: "Site en ligne", url: "https://link13alpha140.github.io" },
        { label: "Code source", url: "https://github.com/link13alpha140/link13alpha140.github.io" },
      ],
    },
    {
      id: "STG-07",
      title: "Site de recensement des unités — Gendarmerie Maritime",
      shortDesc:
        "Site HTML/CSS réalisé en autonomie lors de mon stage au SSIC (GGMARMEDI, Toulon).",
      category: "STAGE",
      badgeText: "STAGE SSIC",
      badgeTone: "amber",
      status: "LIVRÉ",
      date: "2021",
      context: "Stage Conception Web (SSIC) — Gendarmerie Maritime, Toulon",
      overview:
        "Premier projet web mené en milieu professionnel : recenser et présenter l'ensemble des unités du groupement Gendarmerie Maritime de Méditerranée.",
      built: [
        "Recueil direct des besoins auprès des commandants d'unités (brigades littorales, brigades de recherches, vedettes)",
        "Arborescence multi-pages couvrant les unités de Méditerranée (Toulon, Marseille, Nice, Ajaccio, Hyères…)",
        "Intégration HTML5 et CSS3 en autonomie complète et livraison en fin de stage",
      ],
      challenge:
        "Organiser des informations hétérogènes issues d'une vingtaine d'unités dans une navigation simple et cohérente : création d'une charte CSS commune et d'un gabarit de fiche réutilisable.",
      codeSnippet: null,
      stack: ["HTML5", "CSS3", "Recueil de besoins", "Maquettage"],
      e5Blocks: ["B2", "B3", "B4"],
      links: [],
    },
  ],

  /* 6 Blocs officiels E5 — compteur factuel de réalisations (zéro %) */
  e5Competencies: [
    {
      code: "B1",
      title: "Gérer le patrimoine informatique",
      items: [
        "Recenser et structurer les ressources (bases de données, dépôts Git, environnements locaux)",
        "Respecter les normes et standards (PSR-4, MVC, SQL préparé, HTML sémantique)",
        "Gérer les niveaux d'habilitation (séparation visiteur / comptable sur GSB)",
        "Mettre en place des sauvegardes locales incrémentales (AramisPlay)",
      ],
      projects: ["AP-01", "DEV-03", "DEV-04", "DEV-05"],
    },
    {
      code: "B2",
      title: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
      items: [
        "Recueillir et suivre des demandes utilisateurs (stages DSI Compass Group, MP Technologie, SSIC)",
        "Corriger des anomalies et développer des évolutions fonctionnelles (GSB)",
        "Diagnostiquer des pannes matérielles, logicielles et réseau (Bac Pro SN RISC)",
      ],
      projects: ["AP-01", "STG-07"],
    },
    {
      code: "B3",
      title: "Développer la présence en ligne de l'organisation",
      items: [
        "Concevoir et maintenir un site statique responsive (Portfolio, GGMARMEDI)",
        "Publier et administrer des services web en ligne (GitHub Pages, Render)",
        "Soigner le référencement de base et l'accessibilité (balises sémantiques, métadonnées)",
      ],
      projects: ["DEV-02", "WEB-06", "STG-07"],
    },
    {
      code: "B4",
      title: "Travailler en mode projet",
      items: [
        "Analyser un besoin et modéliser les données (Merise MCD/MLD, UML)",
        "Découper les tâches et suivre l'avancement (méthodes Agiles, backlog)",
        "Versionner le code avec Git / GitHub (branches, commits propres, fusions)",
      ],
      projects: ["AP-01", "DEV-02", "DEV-03", "DEV-04", "DEV-05", "WEB-06"],
    },
    {
      code: "B5",
      title: "Mettre à disposition des utilisateurs un service informatique",
      items: [
        "Écrire et exécuter des tests (Pytest sur GSBspot, jeux d'essais sur GSB)",
        "Déployer sur différentes cibles : GitHub Actions, Render, APK Android signé, .exe Windows",
        "Rédiger la documentation technique et d'installation (README, phpDocumentor)",
      ],
      projects: ["AP-01", "DEV-02", "DEV-03", "DEV-04", "DEV-05", "WEB-06"],
    },
    {
      code: "B6",
      title: "Organiser son développement professionnel",
      items: [
        "Auto-formation continue sur Kotlin / Compose, Python FastAPI, C# .NET 10 et IA locale",
        "Mise en place d'une veille technologique régulière et documentée",
        "Gestion de mon identité professionnelle en ligne (GitHub, portfolio, CV)",
      ],
      projects: ["DEV-03", "DEV-04", "DEV-05", "WEB-06"],
    },
  ],

  /* Bonnes pratiques (E5) */
  goodPractices: [
    {
      title: "Normes & sécurité",
      desc: "Autoloading PSR-4, MVC strict, requêtes SQL préparées (PDO) et échappement des sorties contre XSS.",
    },
    {
      title: "Git & CI/CD",
      desc: "Versioning systématique sur GitHub, branches dédiées et déploiement automatisé avec GitHub Actions.",
    },
    {
      title: "Tests",
      desc: "Tests automatisés Pytest sur la logique serveur (GSBspot) et jeux d'essais fonctionnels sur GSB.",
    },
    {
      title: "Documentation",
      desc: "phpDocumentor sur le code PHP, README clairs pour lancer chaque projet et schémas Merise / UML.",
    },
    {
      title: "Auto-formation",
      desc: "Apprentissage par la pratique en dehors des cours : Android Kotlin, C# .NET 10, WebSockets et IA locale.",
    },
  ],

  /* Groupes de compétences techniques */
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
      title: "Bases de données & Modélisation",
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
        "Pytest",
        "phpDocumentor",
        "Méthodes Agiles",
      ],
    },
    {
      title: "Systèmes, Réseaux & Sécurité",
      items: [
        "Linux & Windows Server",
        "Apache / Uvicorn",
        "IP / VLAN / DHCP / DNS",
        "Routage (Cisco Networking Academy)",
        "Tailscale VPN",
        "Bonnes pratiques OWASP",
      ],
    },
  ],

  /* Expériences & Stages */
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
        "Stage de 1re année de BTS SIO au sein de la Direction des Systèmes d'Information.",
        "Participation aux projets d'innovation numérique, recueil des besoins utilisateurs et suivi de solutions applicatives.",
        "Découverte de l'organisation d'une DSI de grand groupe et du travail collaboratif en mode projet.",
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
        "Membre du Peloton d'Intervention et de Sûreté de la Gendarmerie de l'Air et de l'Espace (formation initiale à Fontainebleau).",
        "Protection du site ministériel de Paris-Balard et des autorités (Chef d'état-major des armées).",
        "Expérience marquante en matière de rigueur, d'esprit d'équipe, de gestion du stress et de respect des procédures de sécurité.",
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
        "Assistance technique et support utilisateurs auprès d'entreprises clientes.",
        "Diagnostic matériel/logiciel et préparation de postes Windows.",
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
        "Accueil client, diagnostic de pannes et devis d'intervention.",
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
        "Recueil des besoins auprès des commandants d'unités.",
        "Conception et réalisation d'un site web en HTML/CSS présentant les unités du groupement.",
      ],
    },
  ],

  /* Formation */
  education: [
    {
      degree: "BTS Services Informatiques aux Organisations (SIO) — Option SLAM",
      school: "Lycée Général et Technologique Bonaparte, Toulon",
      period: "Sept. 2025 – Présent (2e année)",
      badge: "EN COURS",
      details:
        "Développement d'applications métiers : POO (PHP, Java, C#), MVC / Symfony, bases de données relationnelles (MySQL / PostgreSQL), Merise / UML, cybersécurité applicative et conduite de projet.",
    },
    {
      degree: "Bac Pro Systèmes Numériques (Option RISC) — Mention Très Bien",
      school: "Lycée Georges Cisson, Toulon",
      period: "Sept. 2020 – Juil. 2023",
      badge: "MENTION TB",
      details:
        "Réseaux informatiques et systèmes communicants : câblage, configuration switchs/routeurs, VLAN, DHCP, DNS, routage (Cisco Networking Academy) et maintenance postes/serveurs.",
    },
  ],

  /* Veille technologique (E5) */
  veille: {
    topic: "IA locale (Edge AI) & sécurité des applications qui intègrent des modèles",
    problematic:
      "Comment faire tourner des modèles d'IA (LLM, synthèse vocale) sur du matériel local ou en intranet afin de garder la maîtrise des données (RGPD) et limiter la dépendance aux API cloud ?",
    whyThisTopic:
      "J'ai choisi ce sujet parce que je l'applique directement dans mon projet Azélia sur GPU local, et parce que la confidentialité des données est un vrai sujet en DSI.",
    methodology: [
      {
        tool: "Flux RSS (Feedly / Daily.dev)",
        role: "Lecture rapide plusieurs fois par semaine des blogs techniques (Hugging Face, Kotlin, FastAPI).",
      },
      {
        tool: "GitHub Releases",
        role: "Suivi des dépôts clés (llama.cpp, PyTorch, PHP 8.x) pour repérer les optimisations et correctifs.",
      },
      {
        tool: "CERT-FR & OWASP",
        role: "Veille sur les failles applicatives courantes et les risques propres aux applis utilisant des LLM.",
      },
      {
        tool: "Tests pratiques (POC)",
        role: "Validation sur ma machine (mesure VRAM, latence, fine-tuning LoRA) plutôt que de rester sur de la théorie.",
      },
    ],
    entries: [
      {
        id: "VLL-006",
        date: "2026-11",
        tag: "IA LOCALE / TTS",
        tone: "emerald",
        title: "Synthèse vocale neurale compacte et fine-tuning LoRA sur GPU 8 Go",
        source: "Hugging Face / Qwen",
        url: "https://huggingface.co/blog",
        summary:
          "Des modèles TTS autour de 1.7B paramètres tournent désormais localement sur une carte grand public (type RTX 4060) avec adaptation de voix via LoRA, sans rien envoyer sur un serveur externe.",
        impact:
          "Testé et mis en place dans Azélia : coût API nul et aucune donnée audio envoyée dans le cloud.",
      },
      {
        id: "VLL-005",
        date: "2026-10",
        tag: "QUANTIFICATION",
        tone: "cyan",
        title: "Quantification 4-bit (GGUF) : réduire la mémoire nécessaire pour héberger un LLM",
        source: "llama.cpp (GitHub)",
        url: "https://github.com/ggml-org/llama.cpp",
        summary:
          "La quantification en 4 bits divise par 3 à 4 la RAM/VRAM nécessaire avec une perte limitée, ce qui rend l'auto-hébergement envisageable sur un serveur interne modeste.",
        impact:
          "Permet d'envisager des assistants documentaires internes en entreprise sans sortir les fichiers du réseau local.",
      },
      {
        id: "VLL-004",
        date: "2026-09",
        tag: "SÉCURITÉ",
        tone: "red",
        title: "OWASP Top 10 pour les applis LLM : prompt injection et fuite de données",
        source: "OWASP Foundation",
        url: "https://genai.owasp.org/",
        summary:
          "Brancher un LLM sur une base de données ou des API crée des risques précis : détournement d'instructions (prompt injection) et exposition de données non autorisées.",
        impact:
          "Règle appliquée dans mes backends : ne jamais faire confiance aux entrées générées et valider chaque appel côté serveur.",
      },
      {
        id: "VLL-003",
        date: "2026-06",
        tag: "RGPD",
        tone: "amber",
        title: "Recommandations de la CNIL sur l'usage des IA génératives en entreprise",
        source: "CNIL",
        url: "https://www.cnil.fr/fr/intelligence-artificielle",
        summary:
          "La CNIL insiste sur la nécessité de ne pas transmettre de données personnelles ou sensibles à des services IA tiers non encadrés, et d'encadrer les accès.",
        impact:
          "Point important à connaître en BTS SIO pour conseiller une organisation entre API cloud et hébergement privé.",
      },
      {
        id: "VLL-002",
        date: "2026-04",
        tag: "ANDROID",
        tone: "cyan",
        title: "Jetpack Compose + Room : architecture moderne pour clients mobiles hors-ligne",
        source: "Android Developers",
        url: "https://android-developers.googleblog.com/",
        summary:
          "Combiner Compose, Room (SQLite) et Flow permet de construire des applis réactives qui restent utilisables sans connexion avant de se synchroniser.",
        impact:
          "Architecture retenue sur AramisScanV2 et sur le client mobile d'Azélia.",
      },
      {
        id: "VLL-001",
        date: "2026-02",
        tag: "BACKEND",
        tone: "emerald",
        title: "FastAPI et WebSockets asynchrones pour des applis temps réel",
        source: "FastAPI Docs",
        url: "https://fastapi.tiangolo.com/",
        summary:
          "Le typage Pydantic, la documentation Swagger générée automatiquement et l'asynchrone natif rendent FastAPI très pratique pour servir à la fois du temps réel et des scripts Python IA.",
        impact:
          "Utilisé comme serveur sur GSBspot (multijoueur WebSockets) et sur le backend d'Azélia.",
      },
    ],
  },
};
