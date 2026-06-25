import React, { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Dcharcha",
    date: "Jul 2025 - Jan 2026",
    location: "Remote",
    description: [
      "Developed and deployed full-stack web and mobile application features using React, FastAPI and AWS within a startup environment.",
      "Designed RESTful backend services supporting application workflows, data processing and scalable integrations.",
      "Collaborated directly with stakeholders to convert product requirements into production-ready software solutions.",
    ],
  },
  {
    role: "Software Engineering Trainee",
    company: "Infosys Springboard",
    date: "Feb 2026 - Apr 2026",
    location: "Remote",
    description: [
      "Contributed to a real-world full-stack capstone project involving user management, workflow automation and role-based access control.",
      "Participated in backend API development, database schema design and frontend implementation.",
      "Strengthened software engineering fundamentals through milestone-driven application development and system design practices.",
    ],
  },
];

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="mb-28 px-4 relative z-10" ref={containerRef}>
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500"
        >
          Work Experience
        </motion.h2>

        <div className="space-y-8 relative">
          {/* Static Timeline Background */}
          <div className="absolute left-[20px] md:left-1/2 -translate-x-px md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-neutral-800" />
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Timeline marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-neutral-700 bg-neutral-950 text-neutral-400 group-hover:text-white group-hover:border-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-all duration-500 relative z-10">
                <Briefcase className="w-4 h-4" />
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-neutral-950/60 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:shadow-2xl group-hover:bg-neutral-900/60">
                <div className="flex flex-col mb-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all">{exp.role}</h3>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center text-sm gap-2 mt-1">
                    <span className="text-neutral-300 font-semibold">{exp.company}</span>
                    <span className="hidden sm:block text-neutral-600">•</span>
                    <span className="text-neutral-400 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {exp.date}
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-neutral-400 text-sm flex items-start group/item hover:text-neutral-300 transition-colors">
                      <span className="text-neutral-600 mr-2 mt-0.5 group-hover/item:text-white transition-colors">▹</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
