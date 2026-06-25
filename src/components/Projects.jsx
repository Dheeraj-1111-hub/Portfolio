import React, { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

import eyeqImg from "../assets/eyeq.png";
import hireiqImg from "../assets/hireiq.png";
import devlensImg from "../assets/devlens.png";

const projects = [
  {
    name: "EYEQ: Autonomous Video Intelligence Forensic Platform",
    image: eyeqImg,
    description: "Distributed AI-powered video intelligence platform with a multi-agent reasoning system and Person Re-Identification pipeline.",
    tags: ["React", "Node.js", "FastAPI", "MongoDB", "Groq LLMs", "TorchReID"],
    live: "#",
    code: "https://github.com/Dheeraj-1111-hub/eyeq-video-intelligence",
  },
  {
    name: "HireIQ: Agentic AI Interview Preparation Platform",
    image: hireiqImg,
    description: "Microservices-based platform integrating concurrent multi-agent evaluation for scalable interview assessment and PR analysis.",
    tags: ["React", "FastAPI", "Redis", "MongoDB", "BullMQ"],
    live: "https://ai-powered-mock-interview-platform-peach.vercel.app/",
    code: "https://github.com/Dheeraj-1111-hub",
  },
  {
    name: "DevLens: AI Code Review and Optimization Platform",
    image: devlensImg,
    description: "Full-stack platform using Groq LLMs to automate code review, with a deterministic Career Readiness Engine and adaptive mock interviews.",
    tags: ["React", "Node.js", "FastAPI", "Groq LLMs"],
    live: "https://ai-code-review-optimization-platfor.vercel.app/",
    code: "https://github.com/Dheeraj-1111-hub",
  },
];

const ProjectCard = ({ project, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col justify-between bg-neutral-950/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 h-full"
    >
      <div className="relative overflow-hidden w-full h-48 z-10">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
      </div>
      
      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all">{project.name}</h3>
        <p className="text-neutral-400 mb-6 text-sm leading-relaxed flex-grow">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="bg-white/5 border border-white/10 text-neutral-300 px-3 py-1 rounded-full text-xs font-medium shadow-inner"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-6">
          {project.live !== "#" && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group/link"
            >
              <ExternalLink size={16} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
              <span className="text-sm font-semibold">Live</span>
            </a>
          )}
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group/link"
          >
            <Github size={16} className="group-hover/link:scale-110 transition-transform" />
            <span className="text-sm font-semibold">Code</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="mb-28 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500"
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
