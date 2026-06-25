import React, { useState } from "react";
import img from "../assets/a7330d3a-e254-4e50-94e2-86de9c8a7ebe.jpeg";
import { Menu, X, Home, User, Code2, Briefcase, FolderHeart, Award, Mail } from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#hero", icon: Home, label: "Home" },
    { href: "#about", icon: User, label: "About" },
    { href: "#skills", icon: Code2, label: "Skills" },
    { href: "#experience", icon: Briefcase, label: "Experience" },
    { href: "#projects", icon: FolderHeart, label: "Projects" },
    { href: "#achievements", icon: Award, label: "Achievements" },
    { href: "#contact", icon: Mail, label: "Contact" },
  ];

  return (
    <div className="w-[17%] bg-black border-r border-white/5 min-h-screen text-white overflow-hidden relative">
      {/* Toggle Button (Mobile only) */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-neutral-900/80 p-2 rounded-xl backdrop-blur-md border border-white/10 hover:bg-neutral-800 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="text-white w-5 h-5" /> : <Menu className="text-white w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-neutral-950/80 backdrop-blur-2xl border-r border-white/5 p-6 z-40 transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:block flex flex-col justify-between`}
      >
        <div className="flex flex-col h-full">
          {/* Profile */}
          <div className="flex flex-col items-center mb-10 mt-4 relative group cursor-pointer">
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-500 group-hover:from-neutral-600 group-hover:to-neutral-300 transition-colors duration-500 mb-4 shadow-xl">
              <img
                src={img}
                alt="Sai Dheeraj"
                className="w-20 h-20 rounded-full object-cover border-4 border-black"
              />
            </div>
            <h2 className="text-xl font-bold tracking-wide text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all">Sai Dheeraj</h2>
            <p className="text-neutral-400 text-sm mt-1 font-medium">Software Engineer</p>
          </div>

          {/* Links */}
          <nav className="flex-1 space-y-2 overflow-y-auto scrollbar-hide">
            {links.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-white group-hover:h-1/2 rounded-r-full transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                  <Icon className="w-5 h-5 text-neutral-400 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                  <span className="text-neutral-300 group-hover:text-white font-medium transition-colors">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>
          
          <div className="mt-auto pt-8 pb-4 text-center border-t border-white/5">
            <p className="text-xs text-neutral-600">© 2026 Sai Dheeraj</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
