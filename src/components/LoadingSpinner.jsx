import { motion } from 'framer-motion';

export default function LoadingSpinner({ text = 'Chargement...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
      <p className="mt-4 text-gray-400 text-sm">{text}</p>
    </div>
  );
}