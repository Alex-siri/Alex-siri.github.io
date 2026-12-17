import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Services from './components/Services';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Skills from './components/Skills';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light';
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090d1a] dark:text-white font-sans selection:bg-[#ff0000] selection:text-white transition-colors duration-300">
      <ParticlesBackground />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Services />
        <Contact />
      </main>
      
      <Chatbot />
      
      {/* Footer */}
      <footer className="py-12 text-center text-slate-500 dark:text-gray-400 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#090d1a] transition-colors duration-300">
        <p>&copy; {new Date().getFullYear()} Alula Muzey. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
