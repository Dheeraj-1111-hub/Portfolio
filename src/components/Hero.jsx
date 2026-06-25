import React from "react";
import { Briefcase, Download } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "../assets/a7330d3a-e254-4e50-94e2-86de9c8a7ebe.jpeg";
import resumePDF from "../assets/Resume.pdf";
import { Spotlight } from "./ui/spotlight";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const MainHero = () => {
  return (
    <main className="relative p-4 lg:p-8 rounded-md flex md:items-center justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] overflow-hidden min-h-screen">
      
      <section
        id="hero"
        className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-10"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
          className="relative group"
        >
          <div className="relative rounded-full bg-gradient-to-br from-neutral-700 via-neutral-900 to-black p-1 shadow-xl hover:scale-105 transition-transform duration-500">
            <img
              src={heroImg}
              alt="Sai Dheeraj"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-neutral-800/50 backdrop-blur-md"
            />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-br from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent tracking-tight">
            Sai Dheeraj
          </h1>
          <h2 className="text-xl md:text-2xl lg:text-3xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-500 font-medium tracking-wide">
            Software Engineer & CS Undergraduate
          </h2>
          
          <div className="mb-10 text-neutral-400 text-lg md:text-xl max-w-xl">
            <TextGenerateEffect words="Architecting scalable full-stack applications and AI-driven platforms. Passionate about system design, distributed systems, and building impactful technology." />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
            <a href="#projects" className="text-black">
              <button className="bg-white hover:bg-neutral-200 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl flex items-center justify-center space-x-2">
                <Briefcase className="w-5 h-5" />
                <span>View My Work</span>
              </button>
            </a>

            <a
              href={resumePDF}
              download
              className="border border-white/20 hover:border-white/40 bg-black/50 backdrop-blur-md px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 text-white flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default MainHero;
