import { motion } from 'framer-motion';
import {
  FiUser,
  FiMail,
  FiMessageSquare,
  FiClock,
  FiTrash2,
  FiMapPin,
  FiTag
} from 'react-icons/fi';

/**
 * Carte d'un message avec effet glassmorphism et néon
 */
export default function MessageCard({ message, onDelete, index }) {
  const { id, name, email, subject, message: text, date, ip } = message;

  // Formatage de la date
  const formattedDate = new Date(date).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Badge "Nouveau" si moins de 24h
  const isNew = Date.now() - new Date(date).getTime() < 24 * 60 * 60 * 1000;

  // Masquage partiel de l'IP (ex: 127.0.0.1 → 127.0.0.***)
  const maskedIp = ip ? ip.replace(/\.\d+$/, '.***') : 'N/A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5 shadow-lg hover:shadow-[0_0_25px_rgba(0,255,255,0.15)] transition-all duration-300"
    >
      {/* Effet de bordure lumineuse au survol */}
      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-cyan-400/30 pointer-events-none transition-colors duration-500" />

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Informations principales */}
        <div className="flex-1 space-y-2">
          {/* Nom + badge Nouveau */}
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <FiUser className="text-cyan-400" />
              {name}
            </h3>
            {isNew && (
              <span className="inline-flex items-center gap-1 bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full border border-green-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Nouveau
              </span>
            )}
          </div>

          {/* Email */}
          <p className="text-sm text-gray-300 flex items-center gap-2">
            <FiMail className="text-cyan-400 shrink-0" />
            <a href={`mailto:${email}`} className="hover:text-cyan-400 transition truncate">
              {email}
            </a>
          </p>

          {/* Sujet (affiché seulement s'il est renseigné et différent de la valeur par défaut) */}
          {subject && subject !== 'Sans sujet' && (
            <p className="text-sm text-white font-medium flex items-center gap-2">
              <FiTag className="text-purple-400 shrink-0" />
              {subject}
            </p>
          )}

          {/* Message */}
          <p className="text-sm text-gray-400 flex items-start gap-2">
            <FiMessageSquare className="text-purple-400 mt-1 shrink-0" />
            <span className="whitespace-pre-wrap break-words">{text}</span>
          </p>
        </div>

        {/* Métadonnées et actions */}
        <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-2 sm:gap-3">
          <button
            onClick={() => onDelete(id)}
            className="text-gray-500 hover:text-red-400 transition p-2 hover:bg-red-500/10 rounded-lg order-1 sm:order-2"
            title="Supprimer le message"
            aria-label="Supprimer"
          >
            <FiTrash2 size={18} />
          </button>

          <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <FiClock size={12} />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <FiMapPin size={12} />
              {maskedIp}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}