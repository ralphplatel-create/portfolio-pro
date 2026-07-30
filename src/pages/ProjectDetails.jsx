import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";

// Données factices (à remplacer par un appel API ou import)
const projectsData = [
  {
    id: "1",
    title: "E-commerce Moderne",
    description: "Plateforme complète de vente en ligne avec panier, paiement Stripe et dashboard administrateur.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
    technologies: ["React", "Node.js", "Stripe", "MongoDB"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    details: "Ce projet a été réalisé pour un client dans le retail. Il inclut une gestion des stocks, un suivi des commandes et une interface responsive.",
  },
  {
    id: "2",
    title: "Dashboard Analytics",
    description: "Tableau de bord interactif pour le suivi des KPIs en temps réel.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    technologies: ["React", "D3.js", "Firebase", "Tailwind"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    details: "Application de visualisation de données avec filtres dynamiques et exports PDF.",
  },
];

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p>Projet introuvable.</p>
      </div>
    );
  }

  return (
    <motion.main
      className="min-h-screen bg-gray-950 text-white pt-28 pb-16 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Bouton retour */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            to="/projets"
            className="inline-flex items-center gap-2 text-cyan-400 hover:underline mb-8"
          >
            <FiArrowLeft /> Retour aux projets
          </Link>
        </motion.div>

        {/* Image principale */}
        <motion.div
          className="rounded-2xl overflow-hidden mb-10 border border-white/10 shadow-2xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img src={project.image} alt={project.title} className="w-full h-64 md:h-96 object-cover" />
        </motion.div>

        {/* Détails */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div
            className="md:col-span-2"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-gray-300 text-lg mb-6">{project.details}</p>
            <h3 className="text-xl font-semibold mb-3 text-white">Technologies utilisées</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-gray-800 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/30 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Liens */}
          <motion.div
            className="space-y-4"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition"
              >
                <FiExternalLink /> Voir le site
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 border border-white/20 text-white px-5 py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                <FiGithub /> Code source
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.main>
  );
}