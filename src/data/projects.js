export const projects = [
  {
    id: 1,
    title: "Portfolio Professionnel Full-Stack",
    description: "Application web moderne de portfolio avec React, Node.js et Tailwind CSS. Interface utilisateur dynamique avec thème clair/sombre et animations 3D.",
    longDescription: "Ce portfolio professionnel a été développé pour présenter notre équipe, nos compétences et nos réalisations. Il intègre des fonctionnalités avancées comme le routage avec React Router v6, la gestion d'état global avec Context API, et un serveur Express pour la gestion des messages du formulaire de contact.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "Express", "Tailwind CSS", "Vite"],
    github: "https://github.com/votre-username/portfolio",
    demo: "https://portfolio-pro.com",
    category: "Full-Stack",
    team: ["Ralph Platel", "Gay Virgille Michelle Junior", "Elysée Samuel"],
    year: "2026"
  },
  {
    id: 2,
    title: "Application de Gestion de Tâches",
    description: "Application collaborative de gestion de tâches avec authentification et synchronisation en temps réel.",
    longDescription: "Une application complète de gestion de projets permettant aux équipes de créer, assigner et suivre des tâches. Dotée d'un système d'authentification sécurisé, de notifications en temps réel et d'un tableau de bord analytique.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop",
    technologies: ["React", "Firebase", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/votre-username/task-manager",
    demo: "https://task-manager-demo.com",
    category: "Web App",
    team: ["Ralph Platel", "Elysée Samuel"],
    year: "2026"
  },
  {
    id: 3,
    title: "Plateforme E-commerce",
    description: "Plateforme e-commerce avec panier d'achat, paiement sécurisé et gestion de produits.",
    longDescription: "Une solution e-commerce complète avec catalogue de produits, système de panier, intégration de paiement Stripe, et tableau de bord administrateur pour la gestion des produits et commandes.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/votre-username/ecommerce",
    demo: "https://ecommerce-demo.com",
    category: "Full-Stack",
    team: ["Gay Virgille Michelle Junior", "Elysée Samuel"],
    year: "2025"
  },
  {
    id: 4,
    title: "Application Météo",
    description: "Application météo interactive avec API en temps réel et visualisation graphique.",
    longDescription: "Une application météo intuitive qui affiche les prévisions en temps réel avec des graphiques interactifs. Intègre la géolocalisation, la recherche de villes et des alertes météo personnalisées.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop",
    technologies: ["React", "API REST", "Chart.js", "Tailwind CSS"],
    github: "https://github.com/votre-username/weather-app",
    demo: "https://weather-app-demo.com",
    category: "Frontend",
    team: ["Ralph Platel"],
    year: "2025"
  },
  {
    id: 5,
    title: "Blog Technologique",
    description: "Blog collaboratif avec système de publication, commentaires et catégories.",
    longDescription: "Une plateforme de blog moderne permettant aux auteurs de publier des articles, d'interagir via des commentaires et de gérer des catégories. Interface d'administration complète pour la gestion du contenu.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "CKEditor"],
    github: "https://github.com/votre-username/tech-blog",
    demo: "https://tech-blog-demo.com",
    category: "Full-Stack",
    team: ["Gay Virgille Michelle Junior", "Ralph Platel"],
    year: "2025"
  },
  {
    id: 6,
    title: "Application Fitness",
    description: "Suivi d'entraînement avec plans personnalisés et statistiques de progression.",
    longDescription: "Une application de fitness complète avec création de plans d'entraînement personnalisés, suivi des performances, statistiques de progression et système de badges de motivation.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    technologies: ["React Native", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/votre-username/fitness-app",
    demo: "https://fitness-app-demo.com",
    category: "Mobile",
    team: ["Elysée Samuel"],
    year: "2024"
  }
];

// Fonction utilitaire pour récupérer un projet par son ID
export function getProjectById(id) {
  return projects.find(project => project.id === parseInt(id));
}

// Fonction utilitaire pour récupérer les projets par catégorie
export function getProjectsByCategory(category) {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
}

// Fonction utilitaire pour récupérer les catégories uniques
export function getUniqueCategories() {
  const categories = projects.map(project => project.category);
  return ['all', ...new Set(categories)];
}

// Fonction utilitaire pour récupérer les technologies uniques
export function getUniqueTechnologies() {
  const technologies = projects.flatMap(project => project.technologies);
  return [...new Set(technologies)];
}

// Statistiques des projets
export const projectStats = {
  total: projects.length,
  categories: getUniqueCategories().length - 1, // -1 pour 'all'
  technologies: getUniqueTechnologies().length,
  teamMembers: [...new Set(projects.flatMap(p => p.team))].length
};