export const CASE_PREFIX = '#/projets/';
const DVF_ROUTE = `${CASE_PREFIX}dvf`;

export const projects = [
  {
    title: 'Pipeline ELT — Données DVF',
    desc: 'Transformer les ventes immobilières brutes de l\'État en prix au m² fiables, mis à jour chaque mois. Ingestion depuis data.gouv.fr, data lake bronze/silver, PostgreSQL et schéma en étoile dbt. Orchestré par Airflow dans Docker, 26 tests automatisés, CI GitHub Actions. Projet personnel, exécuté en local.',
    tech: ['Python', 'dbt', 'Airflow', 'PostgreSQL', 'Parquet', 'Docker'],
    img: './IMG/dvf-pipeline.svg',
    page: DVF_ROUTE,
    link: 'https://github.com/SKGE93/dvf-pipeline',
    color: '#6c4cff',
  },
  {
    title: 'Extraction IA de documents',
    desc: 'POC réalisé chez Twini : les factures et registres de déchets sont extraits par LLM en JSON structuré, qui pré-remplit les formulaires de la plateforme. Benchmark de plusieurs modèles, Mistral via OVH AI Endpoints (~0,0003 €/doc) et validation déterministe (SIRET, codes CED, cohérence TVA). L\'IA extrait, le code prouve.',
    tech: ['Mistral', 'OVH AI', 'Prompt engineering', 'Next.js', 'tRPC', 'Zod'],
    img: './IMG/poc-extraction.svg',
    link: null,
    label: 'Réalisé chez Twini',
    color: '#6c4cff',
  },
  {
    title: 'CinéSearch',
    desc: 'Application React pour parcourir les films populaires, chercher un titre pendant la saisie et consulter sa fiche, à partir de l\'API TMDB. Recherche avec debounce de 500 ms, client Axios partagé, une URL par film avec React Router.',
    tech: ['React', 'Vite', 'React Router', 'Axios', 'TMDB API'],
    img: './IMG/CineSearch.png.png',
    page: '#/projets/cinesearch',
    link: 'https://github.com/SKGE93/cine-search',
    color: '#6c4cff',
  },
  {
    title: 'WeatherDash',
    desc: 'Dashboard météo en Angular : météo actuelle d\'une ville et courbe des températures sur 24 h. Service injecté pour les appels à l\'API, état géré avec les signals, graphique Chart.js reconstruit à chaque recherche.',
    tech: ['Angular 21', 'TypeScript', 'Signals', 'Chart.js', 'OpenWeatherMap'],
    img: './IMG/WeatherDash.png',
    page: '#/projets/weatherdash',
    link: 'https://github.com/SKGE93/weather-dash',
    color: '#4fc3ff',
  },
  {
    title: 'OtakuGo',
    desc: 'Application mobile cross-platform suggérant des contenus selon les préférences utilisateur. Moteur de recommandation, fiches détaillées, persistance JSON locale. Réalisé en équipe de 5.',
    tech: ['Flutter', 'Dart', 'JSON', 'Cross-platform'],
    img: './IMG/AnimeApp.png.png',
    link: 'https://github.com/SKGE93/Application-mobile-de-recommendations-anime',
    color: '#ff7ac6',
  },
  {
    title: 'Application communautaire d\'animés',
    desc: 'Application sociale réalisée en équipe, dont j\'ai conçu le backend de données : modèle relationnel, sécurisation des accès et circulation de la donnée entre profils, publications et abonnements. Supabase / PostgreSQL avec Row-Level Security, fonctions RPC, triggers, migrations SQL versionnées et CI GitHub Actions.',
    tech: ['PostgreSQL', 'Supabase', 'RLS', 'SQL', 'Flutter', 'GitHub Actions'],
    img: null,
    link: null,
    label: 'Projet perso, en équipe',
    color: '#34e0b0',
  },
  {
    title: 'API REST — FastAPI',
    desc: 'API de gestion d\'utilisateurs en Python (TP BUT 3), structurée en couches : elle expose les données via des endpoints REST et les persiste en base avec un ORM. Clean Architecture, mapping modèles / SQL avec SQLAlchemy, validation Pydantic, injection de dépendances, endpoints CRUD.',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'SQL'],
    img: null,
    link: null,
    color: '#6c4cff',
  },
  {
    title: 'Messagerie instantanée',
    desc: 'Messagerie temps réel où chaque utilisateur doit annoter les messages pour continuer à échanger. Échanges via WebSocket (Ratchet), back-end PHP en architecture MVC, interface responsive conçue en équipe.',
    tech: ['PHP', 'WebSocket', 'Ratchet', 'MVC', 'Figma'],
    img: './IMG/message.png',
    link: 'https://github.com/Cheick6/SAE_S4',
    color: '#34e0b0',
  },
  {
    title: 'Basquiat & Warhol',
    desc: 'Site d\'exposition fictive autour des œuvres collaboratives de Basquiat et Warhol. Traduction anglaise dynamique en JavaScript, intégration vidéo immersive. Maquettes UI/UX réalisées sur Figma.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    img: './IMG/expo.png',
    link: 'https://github.com/SKGE93/Expo_Basquiat',
    color: '#ffb14e',
  },
  {
    title: 'Shapes — Dessin Java',
    desc: 'Application graphique Java pour dessiner des formes géométriques (maisons, montagnes, paysages). Modélisation UML des classes, composition de scènes, gestion des exceptions. Premier contact avec la POO.',
    tech: ['Java', 'UML', 'POO'],
    img: './IMG/imgMaison.png',
    link: null,
    color: '#ff5d57',
  },
];

export const experiences = [
  {
    date: 'À partir de nov. 2026',
    title: 'MSc Data Engineering & Cloud Computing — aivancity',
    desc: 'Grande École de l\'IA et de la Data · en alternance · RNCP 37763',
    details: [
      'Titres visés : Data Engineer, Cloud Engineer et Data Platform Engineer',
      'Formation en alternance, dans la continuité de ma double casquette dev full-stack et data / IA',
    ],
  },
  {
    date: 'Juin — Août 2026',
    title: 'Stagiaire Développeur Full-Stack — Twini',
    desc: 'Marketplace B2B de valorisation des déchets industriels · Station F',
    current: true,
    details: [
      'Développement de features sur l\'app en production — front Next.js 16 (App Router), React 19, Tailwind 4, back tRPC 11 + Drizzle ORM sur MySQL 8 (TiDB Cloud)',
      'Auth multi-niveaux (RBAC) via Better-Auth, validation à 3 couches (Zod côté client et serveur, contraintes en base) et emails transactionnels (React Email + Resend)',
      'POC d\'extraction IA de documents (livrable principal) — factures et registres extraits par LLM en JSON, qui pré-remplit les formulaires ; l\'utilisateur n\'a plus qu\'à valider',
      'Benchmark de plusieurs modèles (Mistral, Claude, Gemini, ChatGPT, Qwen) sur de vrais documents, puis stratégie deux tiers — Mistral-Small via OVH AI Endpoints pour les factures (~0,0003 €/doc), modèle plus capable pour les registres complexes',
      'Architecture agnostique (composant DocumentExtractor, provider swappable par variable d\'environnement) et prompt engineering orienté concepts métier',
      'Validation déterministe des extractions (SIRET, code postal, codes CED, cohérence TVA, somme des lignes) — l\'IA extrait, le code prouve',
      'Conclusion : sans fine-tuning ni GPU, un bon prompt, de bons contrôles et le bon modèle rendent l\'extraction rentable dès le premier client',
      'Workflow Git avancé — rebase sur dev, PR, résolution de conflits, push --force-with-lease',
    ],
  },
  {
    date: 'Mars — Mai 2026',
    title: 'Stagiaire IT — IFFP',
    desc: 'Institut Français de Formation Professionnelle · Nanterre',
    details: [
      'KioskSign — borne d\'accueil interactive en Apps Script + HTML/CSS, alimentée par Google Sheets',
      'Signatures Gmail — déploiement automatique de signatures HTML sur tout le domaine Google Workspace (clasp)',
      'Workspace Cleaner & Radar Drive — nettoyage des fichiers orphelins et rapport de conformité des permissions Drive',
      'Dashboard MDP & Onboarding Professeurs — tableaux de bord et automatisation de l\'intégration',
      'Modernisation réseau — segmentation VLAN, sécurité, administration Google Workspace',
      'Refonte du site vitrine sous WordPress / Elementor + documentation technique',
    ],
  },
  {
    date: '2023 — 2026',
    title: 'BUT Informatique (diplômé) — IUT de Villetaneuse',
    desc: 'Développement d\'applications · USPN',
    details: [
      'Développement full-stack — React, Angular, PHP, Java',
      'Bases de données — PostgreSQL, MongoDB, Redis',
      'Algorithmique, structures de données, tests unitaires',
      'Gestion de projet Agile / Scrum, travail en équipe produit',
    ],
  },
  {
    date: 'Fév. — Mars 2025',
    title: 'Stagiaire Informatique & Web — Asso Jean Luc François',
    desc: 'Pantin',
    details: [
      'Refonte et maintenance du site WordPress — thèmes, extensions, performances',
      'Workflows No-Code (Airtable, Zapier) pour réduire les tâches répétitives',
      'Force de proposition technique, adaptabilité',
    ],
  },
  {
    date: 'Juin — Août 2024',
    title: 'Agent SSIAP1 — Jeux Olympiques',
    desc: 'BSL Sécurité · Grand Palais, Paris',
    details: [
      'Gestion du public et communication avec les touristes',
      'Travail en équipe et direction d\'une équipe d\'agents',
      'Gestion du stress, rigueur et sens des responsabilités',
    ],
  },
  {
    date: '2021 — 2022',
    title: 'BAC STI2D — Lycée Le Corbusier',
    desc: 'Aubervilliers',
    details: [
      'Spécialité Systèmes d\'Information et Numérique',
      'Découverte de la programmation et des systèmes informatiques',
    ],
  },
];

export const skillCats = [
  { title: 'Data Engineering', items: 'Python, SQL, Pandas, Parquet, dbt, Apache Airflow, PostgreSQL, data lake S3 (boto3), schéma en étoile, pytest, GitHub Actions' },
  { title: 'Front-end', items: 'React 19, Next.js 16, Angular, TypeScript, Tailwind CSS, React Hook Form, Zod, Vite, JavaScript' },
  { title: 'Back-end & API', items: 'tRPC, Drizzle ORM, Node.js, FastAPI, Pydantic, SQLAlchemy, Clean Architecture, Better-Auth, REST API, PHP (MVC), Java' },
  { title: 'IA & Data', items: 'OVH AI Endpoints, Mistral, prompt engineering, extraction de documents, validation déterministe, benchmark de modèles' },
  { title: 'Bases de données', items: 'MySQL 8, TiDB Cloud, PostgreSQL, Supabase (RLS, RPC, triggers), migrations SQL, MongoDB, Redis' },
  { title: 'Mobile', items: 'Flutter, Dart, JSON, applications cross-platform' },
  { title: 'Outils & DevOps', items: 'Git (rebase workflow), GitHub, GitLab, GitHub Actions, Docker, Docker Compose, Linux, Bash, pnpm, GCP' },
];

export const identity = {
  name: 'Séraphin Eyala',
  role: 'Développeur Full-Stack orienté Data & IA',
  badge: 'En recherche d’alternance · MSc Data Engineering, rentrée nov. 2026',
  subtitle: 'Développeur Full-Stack qui se spécialise en Data & IA. Je construis des applications web propres, du front à l’API, et j’aime rendre l’IA fiable et utile en production.',
  about: [
    'Développeur **full-stack** issu du BUT Informatique de Villetaneuse, avec un vrai intérêt pour la **data et l’IA**. En stage chez **Twini** (marketplace B2B passée par Station F), j’ai développé sur une app en production et conçu un POC d’extraction de documents par IA.',
    'Je cherche une **alternance** pour mon **MSc Data Engineering & Cloud Computing à aivancity** (rentrée novembre 2026). Curieux et autodidacte, j’apprends en continu et je garde un œil critique sur l’IA : l’IA extrait, le code prouve.',
  ],
  hobbies: 'En dehors du code · anime, jeux vidéo, sport, veille tech',
  email: 'eyalas472@gmail.com',
  github: 'https://github.com/SKGE93',
  linkedin: 'https://www.linkedin.com/in/seraphin-eyala-68557b279/',
};

export const certifications = [
  { title: 'AI Literacy', issuer: 'IBM SkillsBuild', year: '2026', href: 'https://www.credly.com/badges/b901991c-8e28-4cdc-be20-88fada58bb4e/public_url' },
  { title: 'Claude 101', issuer: 'Anthropic', year: '2026', href: 'https://verify.skilljar.com/c/oxt2ce3aw22r' },
];
