import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="px-4 md:px-8 mb-28 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl md:text-5xl font-extrabold mb-16 text-white tracking-tight"
        >
          Let’s Connect
        </motion.h2>

        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="w-full rounded-3xl bg-neutral-950/60 border border-white/10 backdrop-blur-xl p-10 sm:p-14 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Intro */}
          <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Get In Touch
            </h3>
            <p className="text-neutral-400 text-lg">
              I love connecting with like-minded individuals! Whether it’s a new opportunity, collaboration, or just a quick hello — feel free to reach out ✨
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto relative z-10 text-center">
            {/* Email */}
            <div className="flex flex-col items-center group/item">
              <p className="text-white font-medium mb-1">Email</p>
              <p className="text-neutral-400 text-sm">ysaidheeraj1111@gmail.com</p>
            </div>

            {/* LinkedIn */}
            <div className="flex flex-col items-center group/item">
              <p className="text-white font-medium mb-1">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/sai-dheeraj-74b525291/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 text-sm hover:text-white transition-colors break-all"
              >
                linkedin.com/in/saidheeraj
              </a>
            </div>

            {/* LeetCode */}
            <div className="flex flex-col items-center group/item">
              <p className="text-white font-medium mb-1">LeetCode</p>
              <a
                href="https://leetcode.com/u/saidheeraj1111/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 text-sm hover:text-white transition-colors break-all"
              >
                leetcode.com/u/saidheeraj1111
              </a>
            </div>

            {/* GitHub */}
            <div className="flex flex-col items-center group/item">
              <p className="text-white font-medium mb-1">GitHub</p>
              <a
                href="https://github.com/Dheeraj-1111-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 text-sm hover:text-white transition-colors break-all"
              >
                github.com/Dheeraj-1111-hub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
