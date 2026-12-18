import React, { useState } from 'react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      icon: <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>,
      description: "Building responsive, modern, and high-performance websites and web applications using the latest technologies like React, Next.js, and Node.js."
    },

    {
      title: "UI/UX Design",
      icon: <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>,
      description: "Creating intuitive, engaging, and beautiful user interfaces with a focus on user experience and modern design principles."
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-slate-50 dark:bg-[#090d1a] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <p data-scroll-reveal="fade-up" className="text-primary uppercase tracking-widest text-sm font-semibold mb-2 text-center">What I Do</p>
        <h2 data-scroll-reveal="fade-up" className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-slate-900 dark:text-white">
          My <span className="text-primary">Services</span>
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Visual Image Section */}
          <div data-scroll-reveal="fade-right" className="relative rounded-2xl overflow-hidden group border border-slate-200 dark:border-white/10 shadow-[0_0_30px_rgba(255,0,0,0.12)] hover:shadow-[0_0_40px_rgba(255,0,0,0.3)] hover:border-primary/40 transition-all duration-500">
            <div className="absolute inset-0 bg-black/10 dark:bg-[#090d1a]/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
            <img src="/assets/services.png" alt="Web Development and UI/UX Design" className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105" />
          </div>

          {/* Services Cards Section */}
          <div className="flex flex-col gap-6">
            {services.map((service, idx) => (
              <div key={idx} data-scroll-reveal="fade-up" style={{ '--reveal-delay': `${idx * 100}ms` }} className="bg-white dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 p-8 rounded-xl hover:-translate-x-2 hover:shadow-[0_10px_30px_rgba(255,0,0,0.2)] hover:border-primary/40 transition-all duration-300 flex items-start gap-6 group">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex-shrink-0 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
