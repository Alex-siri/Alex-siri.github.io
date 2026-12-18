import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3 & Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  ];

  const professionalSkills = [
    "Fast Learner", "Problem Solving", 
    "Team Collaboration", "Adaptability",
    "Communication", "Attention to Detail"
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white dark:bg-[#0d1321] border-t border-slate-200 dark:border-white/5 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">My Expertise</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          Technical <span className="text-primary">Skills</span>
        </h2>
        
        {/* Technical Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
          {technicalSkills.map((skill, idx) => (
            <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 50}ms` }} className="bg-slate-50 dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all duration-300 group">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 ${skill.invert ? 'dark:filter dark:invert dark:brightness-0' : ''}`}
                />
              </div>
              <h3 className="text-sm font-bold text-slate-700 dark:text-gray-300 text-center">{skill.name}</h3>
            </div>
          ))}
        </div>

        {/* Bottom Section (Professional Skills & Languages) */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Professional Skills */}
          <div data-scroll-reveal="fade-right" className="bg-slate-50 dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
              Professional Skills
            </h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              {professionalSkills.map((skill, idx) => (
                <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 50}ms` }} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-slate-700 dark:text-gray-300 text-sm md:text-base">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div data-scroll-reveal="fade-left" className="bg-slate-50 dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"></path></svg>
              Languages
            </h3>
            
            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="text-slate-900 dark:text-white font-bold text-lg">Amharic & Tigrigna</h4>
                <p className="text-slate-500 dark:text-gray-400 text-sm">Native</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="text-slate-900 dark:text-white font-bold text-lg">English</h4>
                <p className="text-slate-500 dark:text-gray-400 text-sm">Professional Working Proficiency</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
