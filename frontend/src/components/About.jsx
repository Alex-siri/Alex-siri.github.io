import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-slate-50 dark:bg-[#090d1a] border-t border-slate-200 dark:border-white/5 relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">About Me</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          Passionate about building <span className="text-primary">meaningful products</span>
        </h2>
        
        <div className="max-w-4xl mx-auto text-slate-600 dark:text-gray-400 leading-relaxed space-y-6 text-lg text-left md:text-justify">
          <p data-scroll-reveal="fade-up">
            I’m a full stack developer focused on building modern web applications using both frontend and backend technologies. I continuously improve my skills by working on real-world projects and enjoy solving problems through code.
          </p>
          <p data-scroll-reveal="fade-up" style={{ '--reveal-delay': '80ms' }}>
            My goal is to create clean, efficient, and user-friendly applications that deliver real value, while collaborating closely with designers and stakeholders to keep every experience cohesive.
          </p>
          <p data-scroll-reveal="fade-up" style={{ '--reveal-delay': '160ms' }}>
            My journey in tech started at the Mekelle Institute of Technology, where I built a strong foundation in Information Technology.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
