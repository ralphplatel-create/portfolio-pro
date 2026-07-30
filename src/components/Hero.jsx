import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ParticlesBackground from "./ParticlesBackground";

// Effet de machine à écrire
function useTypingEffect(text, speed = 50) {
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return displayedText;
}

// Animation des éléments enfants (stagger)
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero() {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const title = "Bienvenue sur notre Portfolio";
  const typedTitle = useTypingEffect(title, 80);

  // Parallaxe souris
  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <motion.section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-950 text-white"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Fond de particules animées */}
      <ParticlesBackground />

      {/* Grille scanner subtile */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      {/* Dégradé animé */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-gradient-xy opacity-30 pointer-events-none" />

      {/* Contenu avec parallaxe */}
      <motion.div
        className="relative z-10 text-center px-4"
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 10}deg) rotateX(${-mousePos.y * 10}deg)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        {/* Titre avec effet néon */}
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
          variants={itemVariants}
        >
          {typedTitle}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="ml-1 inline-block w-[2px] h-[0.8em] bg-cyan-400 align-middle"
          />
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Découvrez notre équipe, nos compétences et nos réalisations dans un
          univers où le code devient art.
        </motion.p>

        {/* Bouton avec effet lumineux */}
        <motion.div variants={itemVariants}>
          <Link
            to="/projets"
            className="group relative inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold overflow-hidden shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,255,0.8)] hover:scale-105"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">Voir les projets</span>
          </Link>
        </motion.div>

        {/* Indicateur de scroll */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-gray-400 animate-bounce"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}