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
import SocialLinks from './components/SocialLinks';

function App() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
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

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]');
    const revealImmediately = () => {
      revealElements.forEach((element) => element.classList.add('is-visible'));
    };

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealImmediately();
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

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
        <Contact
          isFeedbackOpen={isFeedbackOpen}
          onOpenFeedback={() => setIsFeedbackOpen(true)}
          onCloseFeedback={() => setIsFeedbackOpen(false)}
        />
      </main>
      
      <Chatbot />
      
      {/* Footer */}
      <footer data-scroll-reveal="fade-up" className="py-12 px-6 text-slate-600 border-t border-slate-200 bg-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 text-center md:text-left">
            <div>
              <h2 className="text-xl font-bold text-primary mb-3">Alula Muzey</h2>
              <p className="max-w-md mx-auto md:mx-0">
                I build useful, responsive web experiences with a focus on clean design and reliable code.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-primary mb-3">Quick Links</h2>
              <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2 max-w-sm mx-auto md:mx-0">
                {[
                  ['Home', 'home'],
                  ['About', 'about'],
                  ['Skills', 'skills'],
                  ['Projects', 'projects'],
                  ['Certificates', 'certificates'],
                  ['Services', 'services'],
                  ['Contact', 'contact']
                ].map(([label, section]) => (
                  <a key={section} href={`#${section}`} className="hover:text-primary transition-colors">
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <h2 className="text-xl font-bold text-primary mb-3">Contact Info</h2>
              <address className="not-italic space-y-2">
                <p>Addis Ababa, Ethiopia</p>
                <p><a href="mailto:alulamuzey@gmail.com" className="hover:text-primary transition-colors">alulamuzey@gmail.com</a></p>
                <p><a href="tel:+251963512932" className="hover:text-primary transition-colors">+251 963 512 932</a></p>
              </address>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-300 pt-6 flex flex-col items-center">
            <SocialLinks
              className="flex justify-center gap-3"
              itemClassName="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors shadow-sm"
            />
            <button
              type="button"
              onClick={() => setIsFeedbackOpen(true)}
              title="Share your experience"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,0,0,0.3)] hover:bg-red-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 18s-6.5-3.8-8.5-7.5C-.7 6.4 1.4 2.5 5.3 2.5c2 0 3.6 1.2 4.7 2.6 1.1-1.4 2.7-2.6 4.7-2.6 3.9 0 6 3.9 3.8 8C16.5 14.2 10 18 10 18z" />
              </svg>
              Share your feedback
            </button>
            <p className="mt-3 text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Alula Muzey. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
