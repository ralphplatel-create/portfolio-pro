import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { members } from "../data/member";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

// Carte membre avec effet 3D tilt
const MemberCard = ({ member, index }) => {
  const cardRef = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { stiffness: 300, damping: 30 });
  const shineX = useTransform(x, [0, 1], ["0%", "100%"]);
  const shineY = useTransform(y, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const posX = (e.clientX - rect.left) / rect.width;
    const posY = (e.clientY - rect.top) / rect.height;
    x.set(posX);
    y.set(posY);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-shadow duration-300 hover:shadow-[0_8px_32px_rgba(0,255,255,0.3)]"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      {/* Effet de brillance */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${shineX.get()} ${shineY.get()}, rgba(0,255,255,0.2) 0%, transparent 60%)`,
        }}
      />
      <div className="relative z-10">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.5)] mb-4 transform transition-transform duration-300 group-hover:scale-110">
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
        <p className="text-cyan-300 text-sm font-medium mb-2">{member.role}</p>
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">{member.bio}</p>
        <div className="flex flex-wrap justify-center gap-1.5 mb-4">
          {member.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="bg-gray-800 text-cyan-300 text-xs px-2.5 py-1 rounded-full border border-cyan-500/30"
            >
              {skill}
            </span>
          ))}
          {member.skills.length > 3 && (
            <span className="text-xs text-gray-400">+{member.skills.length - 3}</span>
          )}
        </div>
        <div className="flex justify-center gap-3 mb-3">
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition">
              <FaGithub size={18} />
            </a>
          )}
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition">
              <FaLinkedin size={18} />
            </a>
          )}
          {member.twitter && (
            <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition">
              <FaTwitter size={18} />
            </a>
          )}
        </div>
        <Link
          to="/equipe"
          className="text-sm text-cyan-400 hover:underline underline-offset-2"
        >
          Voir le profil
        </Link>
      </div>
    </motion.div>
  );
};

// Compteur animé
const Counter = ({ end, suffix = "", duration = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = (end / (duration * 60)); // 60 fps approx
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(interval);
  }, [isInView, end, duration]);

  return (
    <motion.span ref={ref} className="text-4xl md:text-5xl font-bold text-cyan-400">
      {count}{suffix}
    </motion.span>
  );
};

export default function Home() {
  const stats = useMemo(() => [
    { label: "Membres", value: members.length },
    { label: "Projets", value: 12 },
    { label: "Technologies", value: 25 },
  ], []);

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20 text-center px-4">
        <motion.h1
          className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          Portfolio Professionnel
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8"
        >
          Découvrez notre équipe de développeurs passionnés, nos compétences et nos réalisations.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            to="/projets"
            className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold px-8 py-3 rounded-full shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:shadow-[0_0_40px_rgba(0,255,255,0.8)] hover:scale-105 transition-all duration-300"
          >
            Voir nos projets
          </Link>
        </motion.div>
      </section>

      {/* Statistiques */}
      <section className="py-12 border-t border-white/10">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Counter end={stat.value} />
              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Qui sommes-nous ? */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Qui sommes-nous ?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <MemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}