import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function TeamCard({ member, index }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: y * -15, y: x * 15 }); // -15 à 15 degrés
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(600px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.1s ease-out",
      }}
      className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-shadow duration-300"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Bordure animée subtile */}
      <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-br from-cyan-400/50 to-purple-500/50 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", maskComposite: "exclude", padding: "1px" }} />

      {/* Photo avec bordure néon */}
      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.6)] mb-4 transform transition-transform duration-300 group-hover:scale-105">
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

      {/* Compétences */}
      <div className="flex flex-wrap justify-center gap-1.5 mb-3">
        {member.skills?.slice(0, 3).map((skill) => (
          <span key={skill} className="bg-gray-800 text-cyan-300 text-xs px-2.5 py-1 rounded-full border border-cyan-500/30">
            {skill}
          </span>
        ))}
        {member.skills?.length > 3 && (
          <span className="text-xs text-gray-400">+{member.skills.length - 3}</span>
        )}
      </div>

      {/* Liens sociaux */}
      <div className="flex gap-3 text-gray-400">
        {member.github && (
          <a href={member.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-transform hover:scale-110">
            <FaGithub size={18} />
          </a>
        )}
        {member.linkedin && (
          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-transform hover:scale-110">
            <FaLinkedin size={18} />
          </a>
        )}
        {member.twitter && (
          <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-transform hover:scale-110">
            <FaTwitter size={18} />
          </a>
        )}
      </div>
    </motion.div>
  );
}