import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects"; // Fichier de données à créer

const categories = ["Tous", "Web", "Mobile", "Design", "API"];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Projects() {
  const [filter, setFilter] = useState("Tous");
  const filtered = useMemo(
    () => (filter === "Tous" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  return (
    <main className="min-h-screen bg-gray-950 text-white pt-28 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]"
        >
          Nos projets
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-center mb-10 max-w-xl mx-auto"
        >
          Découvrez quelques-unes de nos réalisations récentes, conçues avec passion.
        </motion.p>

        {/* Filtres */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-cyan-500 text-white shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grille avec animation */}
        <motion.section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filtered.length > 0 ? (
              filtered.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))
            ) : (
              <motion.p
                className="col-span-full text-center text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Aucun projet dans cette catégorie.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.section>
      </div>
    </main>
  );
}