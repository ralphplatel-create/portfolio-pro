import { motion } from 'framer-motion';
import { FiMail, FiClock, FiAlertCircle } from 'react-icons/fi';

/**
 * Affichage du compteur et d'éventuelles statistiques simples
 */
export default function MessageStats({ total, newCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6"
    >
      <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
        <FiMail className="text-cyan-400" />
        <span>
          <strong className="text-white">{total}</strong> message{total > 1 ? 's' : ''}
        </span>
      </div>
      {newCount > 0 && (
        <div className="flex items-center gap-2 bg-green-500/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-green-500/20">
          <FiClock className="text-green-400" />
          <span>
            <strong className="text-green-400">{newCount}</strong> non lu{newCount > 1 ? 's' : ''}
          </span>
        </div>
      )}
    </motion.div>
  );
}