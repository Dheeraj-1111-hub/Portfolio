import React from "react";
import { Code2, Server, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const skillsData = [
  {
    title: "Languages",
    icon: <Code2 className="text-neutral-300 w-6 h-6" />,
    skills: ["Python", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: <Code2 className="text-neutral-300 w-6 h-6" />,
    skills: ["React.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend",
    icon: <Server className="text-neutral-300 w-6 h-6" />,
    skills: ["Node.js & Express", "FastAPI", "MongoDB", "MySQL & Redis"],
  },
  {
    title: "Cloud & DevOps",
    icon: <Settings className="text-neutral-300 w-6 h-6" />,
    skills: ["AWS", "Docker", "Git/GitHub"],
  },
  {
    title: "AI / ML",
    icon: <Settings className="text-neutral-300 w-6 h-6" />,
    skills: ["Gen AI & Agentic AI", "LLMs & RAG", "Computer Vision", "LangChain"],
  },
  {
    title: "Core CS",
    icon: <Settings className="text-neutral-300 w-6 h-6" />,
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "System Design"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="mb-28 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500"
        >
          Skills & Technologies
        </motion.h2>

        <div className="flex flex-col antialiased bg-transparent items-center justify-center relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
          <InfiniteMovingCards
            items={skillsData}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
