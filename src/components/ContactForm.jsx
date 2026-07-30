import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiMail, FiMessageSquare, FiSend, FiCheck, FiAlertCircle } from "react-icons/fi";
import { API_ENDPOINTS } from '../api/config';


// Validation simple
function validateField(name, value) {
  switch (name) {
    case "name":
      return value.trim().length < 2 ? "Le nom doit contenir au moins 2 caractères." : "";
    case "email":
      return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Email invalide." : "";
    case "message":
      return value.trim().length < 10 ? "Le message doit contenir au moins 10 caractères." : "";
    default:
      return "";
  }
}

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validation finale
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((err) => err)) return;

    setStatus("loading");
    try {
      // ✅ Le proxy redirige automatiquement vers http://localhost:3000/api/contact
      const response = await fetch(API_ENDPOINTS.contact, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Erreur serveur");
      }
      
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      // Réinitialiser le statut après 5 secondes
      setTimeout(() => setStatus("idle"), 5000);
      
    } catch (error) {
      console.error("Erreur:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-lg mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      noValidate
    >
      {/* Champ Nom */}
      <div className="mb-6">
        <label htmlFor="name" className="block text-sm text-gray-300 mb-2">Nom complet</label>
        <div className="relative">
          <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            id="name"
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            className={`w-full bg-white/10 border ${
              errors.name ? "border-red-500" : "border-white/20"
            } rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition`}
          />
        </div>
        <AnimatePresence>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-400 text-sm mt-1 flex items-center gap-1"
            >
              <FiAlertCircle /> {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Champ Email */}
      <div className="mb-6">
        <label htmlFor="email" className="block text-sm text-gray-300 mb-2">Email</label>
        <div className="relative">
          <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            id="email"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            className={`w-full bg-white/10 border ${
              errors.email ? "border-red-500" : "border-white/20"
            } rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition`}
          />
        </div>
        <AnimatePresence>
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-400 text-sm mt-1 flex items-center gap-1"
            >
              <FiAlertCircle /> {errors.email}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Champ Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-sm text-gray-300 mb-2">Message</label>
        <div className="relative">
          <FiMessageSquare className="absolute left-3 top-4 text-gray-400" />
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Votre message..."
            value={formData.message}
            onChange={handleChange}
            className={`w-full bg-white/10 border ${
              errors.message ? "border-red-500" : "border-white/20"
            } rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition resize-none`}
          />
        </div>
        <AnimatePresence>
          {errors.message && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-400 text-sm mt-1 flex items-center gap-1"
            >
              <FiAlertCircle /> {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Bouton avec état */}
      <motion.button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className={`w-full py-3.5 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
          status === "success"
            ? "bg-green-500 shadow-[0_0_20px_rgba(0,255,0,0.4)]"
            : status === "loading"
            ? "bg-gray-600 cursor-wait"
            : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-[0_0_25px_rgba(0,255,255,0.6)] hover:scale-105"
        }`}
        whileTap={{ scale: 0.95 }}
      >
        {status === "idle" && (
          <>
            <FiSend /> Envoyer
          </>
        )}
        {status === "loading" && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
          />
        )}
        {status === "success" && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-2"
          >
            <FiCheck size={20} /> Message envoyé !
          </motion.span>
        )}
        {status === "error" && "Erreur, réessayez"}
      </motion.button>
    </motion.form>
  );
}