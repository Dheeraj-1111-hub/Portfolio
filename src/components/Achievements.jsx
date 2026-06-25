import React from "react";
import { Trophy, Lightbulb, Medal, Users } from "lucide-react";
import { motion } from "framer-motion";

const achievements = [
  {
    icon: <Trophy size={24} className="text-neutral-300" />,
    title: "Overall Proficiency - First Place",
    subtitle: "SRM Institute of Science and Technology (2026)",
    description: "Awarded for outstanding academic excellence and overall performance.",
  },
  {
    icon: <Medal size={24} className="text-neutral-300" />,
    title: "Overall Proficiency - Second Place",
    subtitle: "SRM Institute of Science and Technology (2025)",
    description: "Awarded for consistent academic excellence and ranked 2nd among peers.",
  },
  {
    icon: <Users size={24} className="text-neutral-300" />,
    title: "Technical Head",
    subtitle: "Design and Innovation Club, SRM IST",
    description: "Lead technical initiatives, mentoring students, and organizing hackathon-focused activities.",
  },
  {
    icon: <Lightbulb size={24} className="text-neutral-300" />,
    title: "Spectrum Hackathon 2025 Finalist",
    subtitle: "among 200+ participating teams",
    description: "Finalist at Spectrum Hackathon, recognized for solving real-world problems.",
  },
  {
    icon: <Lightbulb size={24} className="text-neutral-300" />,
    title: "Hackforge'25 National Hackathon Finalist",
    subtitle: "among 100+ participating teams",
    description: "Selected as a finalist for an innovative technical solution.",
  },
  {
    icon: <Trophy size={24} className="text-neutral-300" />,
    title: "Publication: Secure Multimedia Steganography",
    subtitle: "DWT-SVD Image and Audio Steganography",
    description: "Published research on secure multimedia steganography integrating DWT, SVD and AES encryption.",
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="mb-28 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Achievements & Recognition
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/30 hover:bg-neutral-900/60 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col h-full relative z-10">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 shrink-0 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight mb-1">{item.title}</h3>
                    <p className="text-neutral-500 text-xs font-medium">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed mt-auto">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
