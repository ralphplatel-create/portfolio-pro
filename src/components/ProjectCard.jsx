import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-shadow duration-500"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Image avec zoom au survol */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>

      {/* Contenu */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="bg-gray-800 text-cyan-300 text-xs px-2 py-0.5 rounded border border-cyan-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          to={`/projets/${project.id}`}
          className="inline-flex items-center gap-1 text-cyan-400 hover:underline underline-offset-2 text-sm font-medium"
        >
          Voir les détails <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Bordure lumineuse au survol */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/50 pointer-events-none transition-colors duration-500" />
    </motion.article>
  );
}