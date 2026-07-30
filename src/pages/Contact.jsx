import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-950 text-white pt-28 pb-16 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={item}
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]"
        >
          Contact
        </motion.h1>
        <motion.p
          variants={item}
          className="text-gray-300 text-center mb-12 max-w-xl mx-auto"
        >
          Une question, un projet ? N’hésitez pas à nous écrire. Nous répondons dans les plus brefs délais.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Informations de contact */}
          <motion.div variants={item} className="space-y-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 flex items-center gap-4">
              <FiMail className="text-cyan-400 text-2xl" />
              <div>
                <h3 className="font-semibold text-white">Email</h3>
                <p className="text-gray-300 text-sm">contact@portfolio-pro.fr</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 flex items-center gap-4">
              <FiPhone className="text-cyan-400 text-2xl" />
              <div>
                <h3 className="font-semibold text-white">Téléphone</h3>
                <p className="text-gray-300 text-sm">+33 1 23 45 67 89</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 flex items-center gap-4">
              <FiMapPin className="text-cyan-400 text-2xl" />
              <div>
                <h3 className="font-semibold text-white">Adresse</h3>
                <p className="text-gray-300 text-sm">123 Rue de l’Innovation, 75000 Paris</p>
              </div>
            </div>
          </motion.div>

          {/* Formulaire */}
          <motion.div variants={item}>
            <ContactForm />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}