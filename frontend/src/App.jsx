import React from 'react';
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
  return (
    <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-[#D4AF37] selection:text-black">
      <ParticlesBackground />
      <Navbar />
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
      <footer className="py-12 text-center text-gray-500 border-t border-white/10 mt-10 bg-black">
        <p>&copy; {new Date().getFullYear()} Alula Muzey. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
