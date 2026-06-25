import React from 'react'
import Sidebar from './components/Sidebar'
import MainHero from './components/Hero'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import DownloadResume from './components/resume'
import Contact from './components/Contact'
import Experience from './components/Experience'

function App() {
  return (
    <div className="flex min-h-screen bg-black text-white relative w-full overflow-hidden">
      {/* Aceternity Grid Background */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute inset-0 bg-black/80 mask-image-radial pointer-events-none" />

      {/* Sidebar (occupies fixed width) */}
      <Sidebar />

      {/* Main content (takes remaining space) */}
      <div className="flex-1 ml-0 relative z-10">
        <MainHero />
        <AboutMe />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <DownloadResume />
        <Contact />
      </div>
    </div>
  )
}

export default App
