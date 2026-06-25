import React from "react";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <section id="about" className="mb-32 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Journey Card (Takes up 2 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:bg-neutral-900/60 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <h3 className="text-2xl font-bold mb-6 text-white relative z-10">My Background</h3>
            <p className="text-neutral-400 leading-relaxed mb-4 text-base relative z-10">
              I am a Software Engineer and Computer Science Undergraduate at SRM Institute of Science and Technology (2023–2027). My expertise lies in architecting high-performance full-stack applications and developing autonomous AI systems.
            </p>
            <p className="text-neutral-400 leading-relaxed mb-6 text-base relative z-10">
              Recognized as a Finalist at the HackForge'25 National Hackathon and the Spectrum Hackathon by VIT. Beyond academics, I actively contribute to the design of distributed systems and mentor peers as the Technical Head of the Design and Innovation Club.
            </p>
            
            <div className="flex flex-wrap gap-2 relative z-10">
              {["Full-Stack Engineering", "Agentic AI", "Distributed Systems", "Technical Leadership"].map((tag, i) => (
                <span
                  key={i}
                  className="bg-white/5 border border-white/10 text-neutral-300 px-3 py-1 rounded-full text-xs tracking-wide hover:bg-white/10 transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Side Cards (Takes 1 column) */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex-1 bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:bg-neutral-900/60 flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                  <GraduationCap className="text-neutral-200 w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-white">Education</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-neutral-200 text-sm font-medium">B.Tech CSE @ SRM IST</p>
                  <p className="text-neutral-500 text-xs">CGPA: 9.91/10 (2023–2027)</p>
                </div>
                <div>
                  <p className="text-neutral-200 text-sm font-medium">Everwin Vidhyashram</p>
                  <p className="text-neutral-500 text-xs">Class XII - 86.6% | Class X - 89.6%</p>
                </div>
              </div>
            </motion.div>

            {/* Location & Interests */}
            <div className="grid grid-cols-2 gap-6 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-5 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:bg-neutral-900/60 flex flex-col items-center justify-center text-center"
              >
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 mb-3 group-hover:scale-110 transition-transform">
                  <MapPin className="text-neutral-200 w-5 h-5" />
                </div>
                <p className="text-neutral-300 text-xs">Chennai, India</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-5 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:bg-neutral-900/60 flex flex-col items-center justify-center text-center group"
              >
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 mb-3 group-hover:scale-110 transition-transform">
                  <Sparkles className="text-neutral-200 w-5 h-5" />
                </div>
                <p className="text-neutral-300 text-xs">AI & Web Dev</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
