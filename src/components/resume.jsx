import React from "react";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import resumePDF from "../assets/Resume.pdf";

const DownloadResume = () => {
  return (
    <section className="mb-24 px-4 relative z-10" id="resume">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-neutral-950/60 backdrop-blur-xl rounded-3xl p-10 border border-white/10 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-50" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white relative z-10">
            Download My Resume
          </h2>
          <p className="text-neutral-400 text-lg mb-8 relative z-10 max-w-2xl mx-auto">
            Get a comprehensive overview of my skills, projects, and experiences in a professionally crafted PDF resume.
          </p>

          <motion.a
            href={resumePDF}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative z-10 inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-xl hover:bg-neutral-200"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume (PDF)</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadResume;
