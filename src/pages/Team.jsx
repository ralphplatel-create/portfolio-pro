import { motion } from "framer-motion";
import TeamCard from "../components/TeamCard";
import { members } from "../data/member";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Team() {
  return (
    <main className="min-h-screen bg-gray-950 text-white pt-28 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]"
        >
          Notre équipe
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-center mb-12 max-w-xl mx-auto"
        >
          Rencontrez les esprits créatifs derrière nos projets. Chacun apporte son expertise unique.
        </motion.p>

        <motion.section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {members.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </motion.section>
      </div>
    </main>
  );
}