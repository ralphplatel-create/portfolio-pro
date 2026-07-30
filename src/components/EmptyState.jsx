import { motion } from 'framer-motion';
import { FiInbox } from 'react-icons/fi';

export default function EmptyState({
  icon: Icon = FiInbox,
  title = 'Aucune donnée',
  description = ''
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-16 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
    >
      <Icon className="text-6xl text-gray-600 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-gray-300 mb-2">{title}</h3>
      {description && <p className="text-gray-500">{description}</p>}
    </motion.div>
  );
}