import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Tenaye-info",
      description: "A platform providing safe medicine knowledge for Ethiopians. Features include medicine search, OCR package upload, a pharmacy locator, and an AI health assistant.",
      tags: ["Node.js", "Express", "HTML", "JS", "Tailwind CSS", "MongoDB", "AI ChatBot"],
      img: "/assets/project-images/Tenaye-info.png",
      links: [
        { label: "PrivateCode", url: "#", icon: "github" },
        { label: "Live", url: "#", icon: "live" }
      ]
    },
    {
      title: "AI-Based Vulnerability Prioritization Engine",
      description: "Combines CVSS, asset criticality, exploitability, exposure, business impact and CISA KEV data to rank vulnerabilities into Critical, High, Medium and Low patch priorities.",
      tags: ["Python", "pandas", "Streamlit", "Cybersecurity", "Vulnerability Management", "Risk Scoring"],
      img: null,
      links: [
        { label: "Private code", url: "https://github.com/<my-username>/vuln-priority-engine", icon: "github" }
      ]
    },
    {
      title: "Future Intern Projects",
      description: "A comprehensive one-month internship program where I successfully completed 3 distinctive web development tasks, demonstrating practical problem-solving skills and technical adaptability.",
      tags: ["HTML", "CSS", "JS"],
      img: "/assets/project-images/future-intern.png",
      links: [
        { label: "Task1", url: "https://github.com/Alex-siri/FUTURE_FS_01", icon: "github" },
        { label: "Task2", url: "https://github.com/Alex-siri/FUTURE_FS_02", icon: "github" },
        { label: "Task3", url: "https://github.com/Alex-siri/FUTURE_FS_03", icon: "github" }
      ]
    },
    {
      title: "Python Mini Projects",
      description: "A comprehensive collection of practical Python applications built while learning the language, featuring interactive games, web scrapers, and automation tools.",
      tags: ["Python", "Automation", "Scripting"],
      img: "/assets/project-images/pong game.png",
      links: [
        { label: "Code", url: "https://github.com/Alex-siri", icon: "github" },
        { label: "Live", url: "#", icon: "live" }
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-[#090d1a] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">Portfolio</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          Featured <span className="text-primary">Work</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 100}ms` }} className="relative rounded-2xl overflow-hidden group min-h-[450px] flex items-center justify-center text-center p-8 border border-white/10 hover:shadow-[0_0_40px_rgba(255,0,0,0.4)] hover:border-primary/40 transition-all duration-500">

              {/* Background Image & Overlay */}
              <div className="absolute inset-0 z-0 bg-[#0e162b]">
                {project.img && (
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-80 group-hover:brightness-110 mix-blend-luminosity group-hover:mix-blend-normal" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1a] via-[#090d1a]/80 to-[#090d1a]/60 group-hover:via-[#090d1a]/60 group-hover:to-[#090d1a]/40 transition-all duration-700"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-start w-full h-full justify-between text-left">
                <div>
                  <h3 className="text-3xl font-serif font-bold mb-4 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-gray-300 text-[15px] leading-relaxed mb-6 max-w-sm">{project.description}</p>
                </div>

                <div className="flex flex-col items-center gap-6 mt-auto w-full">
                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-5 py-2 bg-white/5 backdrop-blur-md text-gray-300 text-xs font-medium rounded-full border border-white/10 hover:border-primary/50 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex items-center justify-center gap-6 w-full pt-4">
                    {project.links.map((link, i) => (
                      <a key={i} href={link.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors font-medium text-sm">
                        {link.icon === "github" ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        )}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
