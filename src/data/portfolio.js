/* =========================================================
   CONTENU DU PORTFOLIO — tout le texte du site est ici.
   ---------------------------------------------------------
   Pour chaque carte, si `imageUrl` est absent ou ne charge
   pas, un dégradé de la couleur `color` s'affiche à la place.
   ========================================================= */

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

export const profile = {
  name: "Fanojotiana R.",
  fullName: "Fanojotiana Randriamitantsoa",
  shortName: "Fano.", // barre de navigation mobile
  logoText: "F",
  role: "Développeur Web Fullstack",
  heroText: {
    before: "Développeur passionné, je crée des applications web modernes et performantes avec",
    highlight: "Laravel, Symfony & React",
    after:
      ". Curieux et orienté solutions, j'aime relever des défis complexes pour offrir des expériences intuitives et innovantes.",
  },
};

export const contact = {
  email: "fanojotiana@gmail.com",
  phoneDisplay: "+261 34 86 177 02",
  phoneShort: "034 86 177 02",
  phoneIntl: "+261348617702",
  location: "Itaosy, Antananarivo, Madagascar",
  country: "Madagascar",
  github: "https://github.com/Fanojotiana",
  linkedin: "https://www.linkedin.com/in/randriamitantsoa-fanojotiana-7522262a3/",
  facebook: "https://www.facebook.com/Fanojo.tiana?locale=fr_FR",
  title: "Travaillons ensemble !",
  text:
    "Vous avez un projet en tête ? Parlons-en ! Je suis toujours ouvert à de nouvelles opportunités. Écrivez-moi via le formulaire ci-dessous ou directement par e-mail.",
  // Identifiants EmailJS (repris de l'ancienne version du portfolio)
  emailjs: {
    serviceId: "service_fdlm1hg",
    templateId: "template_ju60g3j",
    publicKey: "xIVBXXNEe3jrwODZ_",
  },
};

/* ---------- Modale profil (clic sur l'avatar) ---------- */
export const parcoursResume = {
  title: "Mon profil & mon parcours",
  headline: "Développeur Web Fullstack",
  languages: "Français, Anglais (certifié C1)",
};

export const formations = [
  {
    title: "Développement de mini-jeux créatifs",
    school: "Orange Digital Center",
    location: "Antananarivo, Madagascar",
    period: "Novembre 2025",
    description:
      "Formation spécialisée en développement de jeux vidéo avec JavaScript et Phaser 3. Maîtrise du framework Phaser 3 et réalisation de mini-jeux interactifs et créatifs.",
    tags: ["JavaScript", "Phaser 3"],
    color: "#f16e00",
  },
  {
    title: "Développement Web",
    school: "Hopes Formations",
    location: "Antananarivo, Madagascar",
    period: "2024 - 2025",
    description:
      "Formation complète en développement web moderne, technologies front-end et back-end. Maîtrise des technologies web actuelles et réalisation de projets web professionnels.",
    tags: ["Front-end", "Back-end"],
    color: "#0891b2",
  },
  {
    title: "Développement Web",
    school: "Nir'info",
    location: "Antananarivo, Madagascar",
    period: "2024",
    description:
      "Formation intensive en développement web moderne, front-end et back-end. Maîtrise de React.js et des frameworks modernes avec réalisation de projets full-stack.",
    tags: ["React", "Full-stack"],
    color: "#6d28d9",
  },
];

export const experiences = [
  {
    title: "Développeur Junior (stage)",
    company: "I-Numera Corporation",
    period: "2025",
    description:
      "Apprentissage des bonnes pratiques de développement et participation à différents projets web.",
    tags: ["Projets web", "Bonnes pratiques"],
    color: "#059669",
  },
];

/* ---------- Page Projets ----------
   title, description, imageUrl, technologies[], github, note (badge rouge, optionnel), color */
const P = {
  taskList: {
    title: "TaskList",
    imageUrl: "https://i.pinimg.com/736x/8a/b1/16/8ab116dc6875fa277128db80eb116a56.jpg",
    technologies: ["Laravel", "React", "Tailwind", "TypeScript"],
    github: "https://github.com/Fanojotiana/TasksProject",
    description:
      "Application de gestion de tâches pour rester organisé et gagner en productivité : création de tâches, priorités, échéances, catégories par projet, suivi visuel de l'avancement et rappels.",
    color: "#10b981",
  },
  lambake: {
    title: "Lambake",
    imageUrl:
      "https://media.gq.com/photos/676598892ab7540c29ee81f6/16:9/w_2000,h_1125,c_limit/winteressentialslede1220.png",
    technologies: ["React", "Tailwind", "TypeScript", "API OpenWeather"],
    github: "https://github.com/Fanojotiana/lambake",
    description:
      "Application web qui recommande des tenues selon la météo en temps réel, grâce à une API météo externe.",
    color: "#f97316",
  },
  flight: {
    title: "Réservation de vols",
    imageUrl: "https://i.pinimg.com/736x/f5/bc/9e/f5bc9eebec67986b3db1bcfdcda371c0.jpg",
    technologies: ["Symfony", "Tailwind", "JavaScript", "MySQL"],
    github: "https://github.com/Fanojotiana/Site-de-r-servation-de-vol",
    description:
      "Plateforme de réservation de vols : recherche parmi de nombreux vols, comparaison des prix en temps réel, choix des sièges et gestion des réservations, avec une interface intuitive et un paiement sécurisé.",
    color: "#06b6d4",
  },
  school: {
    title: "Gestion d'école",
    imageUrl: "https://i.pinimg.com/736x/bc/2f/c9/bc2fc951e93524dafcd7e1cb1fff14ff.jpg",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap 5", "JavaScript"],
    github: "https://github.com/Fanojotiana/Gestion-d-ecole",
    description:
      "Application complète de gestion scolaire : CRUD des élèves, enseignants, matières et emplois du temps, avec authentification multi-rôles.",
    color: "#3b82f6",
  },
  jobsy: {
    title: "JobSy",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSciC1DjdDVFE1A2Vi38HsubhR8JRdvbIp9A&s",
    technologies: ["PHP", "jQuery", "Bootstrap 5", "JavaScript", "MySQL"],
    github: "https://github.com/Fanojotiana/site-d-emploi-JOBSY",
    description:
      "Réseau social professionnel : création de profil, candidatures aux offres, publication de contenu, messagerie en temps réel et notifications.",
    color: "#a855f7",
  },
};

export const projectRows = [
  { title: "Projets coup de cœur ❤️", projects: [P.taskList, P.lambake, P.flight] },
  { title: "Autres projets", projects: [P.school, P.jobsy] },
];

/* ---------- Page Technos ---------- */
export const technos = {
  title: "Mon stack de combat",
  text:
    "Chaque projet a ses défis, et pour les relever, je m'appuie sur un ensemble de technologies fiables et modernes. Du back-end robuste aux interfaces fluides, voici les outils que j'ai choisis et maîtrisés au fil de mes projets.",
  button: "Accéder au stack",
  rows: [
    {
      title: "Technologie Web",
      items: [
        { name: "HTML", imageUrl: `${DEVICON}/html5/html5-original.svg`, bgColor: "#FFE9F0" },
        { name: "CSS", imageUrl: `${DEVICON}/css3/css3-original.svg`, bgColor: "#183583" },
        { name: "JavaScript", imageUrl: `${DEVICON}/javascript/javascript-original.svg`, bgColor: "#fbffa7" },
        { name: "TypeScript", imageUrl: `${DEVICON}/typescript/typescript-original.svg`, bgColor: "#ffffff" },
        { name: "PHP", imageUrl: `${DEVICON}/php/php-original.svg`, bgColor: "#ffffff", noText: true },
        { name: "MySQL", imageUrl: `${DEVICON}/mysql/mysql-original.svg`, bgColor: "#ffffff", noText: true },
        { name: "jQuery", imageUrl: `${DEVICON}/jquery/jquery-original.svg`, bgColor: "#f5f5f5", noText: true },
      ],
    },
    {
      title: "Framework",
      items: [
        { name: "Laravel", imageUrl: `${DEVICON}/laravel/laravel-original.svg`, bgColor: "#ffffff" },
        { name: "Symfony", imageUrl: `${DEVICON}/symfony/symfony-original.svg`, bgColor: "#ffffff" },
        { name: "React", imageUrl: `${DEVICON}/react/react-original.svg`, bgColor: "#23272f" },
        { name: "Next.js", imageUrl: `${DEVICON}/nextjs/nextjs-original.svg`, bgColor: "#ffffff" },
        { name: "Vue.js", imageUrl: `${DEVICON}/vuejs/vuejs-original.svg`, bgColor: "#1a1a1a" },
        { name: "Phaser 3", bgColor: "#2b1b4a" },
      ],
    },
    {
      title: "Outils & Design",
      items: [
        { name: "Tailwind CSS", imageUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg`, bgColor: "#030712" },
        { name: "Bootstrap", imageUrl: `${DEVICON}/bootstrap/bootstrap-original.svg`, bgColor: "#050606" },
        { name: "Git", imageUrl: `${DEVICON}/git/git-original.svg`, bgColor: "#ffffff" },
        { name: "GitHub", imageUrl: `${DEVICON}/github/github-original.svg`, bgColor: "#ffffff" },
        { name: "Photoshop", imageUrl: `${DEVICON}/photoshop/photoshop-original.svg`, bgColor: "#001e36" },
      ],
    },
  ],
};

/* ---------- Page Parcours ---------- */
export const parcours = {
  title: "Mon parcours",
  text:
    "Formations spécialisées et premières expériences professionnelles : un apprentissage continu pour construire, projet après projet, des compétences solides en développement web.",
  button: "Voir le parcours",
};

/* ---------- Page Services ---------- */
export const services = {
  title: "Mes services",
  list: [
    {
      title: "Développement Web",
      description: "Création d'applications web modernes et responsives avec les technologies les plus récentes.",
      icon: "💻",
      color: "#0891b2",
    },
    {
      title: "Git & GitHub",
      description:
        "Gestion de projet, versionnement et collaboration avec Git et GitHub pour un développement efficace.",
      icon: "github",
      color: "#374151",
    },
    {
      title: "Design graphique",
      description:
        "Création de visuels et de maquettes attractifs avec Photoshop, en soignant l'esthétique et la clarté des interfaces.",
      icon: "🎨",
      color: "#db2777",
    },
    {
      title: "Conseil",
      description: "Accompagnement et conseils pour vos projets numériques et votre stratégie technique.",
      icon: "📊",
      color: "#059669",
    },
  ],
};
