import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext"; // optionnel

const socialLinks = [
  { icon: FaGithub, url: "https://github.com" },
  { icon: FaLinkedin, url: "https://linkedin.com" },
  { icon: FaTwitter, url: "https://twitter.com" },
];

const footerLinks = [
  { to: "/", label: "Accueil" },
  { to: "/equipe", label: "Équipe" },
  { to: "/projets", label: "Projets" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const { theme } = useTheme(); // ex.

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gray-950 border-t border-white/10 mt-1 overflow-hidden">
      {/* Ligne animée supérieure */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo et description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">
            Portfolio Pro
          </h3>
          <p className="text-gray-400 text-sm">
            Développé avec passion en utilisant React, Node.js & Tailwind CSS.
            Design futuriste pour des expériences immersives.
          </p>
        </motion.div>

        {/* Liens rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h4 className="text-white font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-cyan-400 rounded-full" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social & retour en haut */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-start md:items-end justify-between"
        >
          <div>
            <h4 className="text-white font-semibold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, url }, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition text-2xl transform hover:scale-110 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Bouton retour en haut */}
          <button
            onClick={scrollToTop}
            className="mt-6 p-3 rounded-full bg-white/10 text-gray-400 hover:text-cyan-400 hover:bg-white/20 transition shadow-lg hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
            aria-label="Retour en haut"
          >
            <FaArrowUp size={18} />
          </button>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-4 text-center text-gray-500 text-sm">
        © {year} Portfolio Professionnel — Tous droits réservés.
      </div>
    </footer>
  );
}