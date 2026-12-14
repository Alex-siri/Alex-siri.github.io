import React, { useState, useEffect } from 'react';
import SocialLinks from './SocialLinks';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Full-Stack Developer";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Full-bleed blurred code-editor background with theme-aware overlay */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 blur-[2px] opacity-20 dark:opacity-90 transition-opacity duration-300"
          style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/75 to-slate-50 dark:from-[#090d1a]/55 dark:via-[#0d1321]/50 dark:to-[#090d1a] transition-colors duration-300" />
        <div className="absolute bottom-10 -left-10 w-44 h-44 rounded-full bg-sky-500/10 dark:bg-[#133b55]/60" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto pt-32 pb-20 md:pt-36 md:pb-24 px-6 sm:px-8 lg:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-14">
        {/* Left Column: Intro Text, CTA Buttons & Social Links */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold mb-3 tracking-tight leading-tight text-primary animate-fade-in-up">
            Hi, I&apos;m Alula Muzey
          </h1>

          {/* Typing Animation */}
          <h2 className="text-2xl sm:text-3xl text-primary font-bold mb-5 h-9 animate-fade-in-up delay-100 flex items-center justify-center md:justify-start">
            {text}
            <span className="inline-block w-[3px] h-7 bg-slate-900 dark:bg-white ml-1 animate-pulse"></span>
          </h2>

          {/* Description */}
          <p className="text-slate-600 dark:text-[#cbd5e1] text-[15px] md:text-base max-w-[540px] mb-8 leading-relaxed animate-fade-in-up delay-200">
            I am a passionate Full-Stack Developer focused on building clean, scalable, and user-friendly web applications. I love solving complex real-world problems through elegant code and delivering high-quality digital solutions that create meaningful impact.
          </p>

          {/* Buttons & Social Media Row */}
          <div className="flex flex-wrap lg:flex-nowrap justify-center md:justify-start items-center gap-2.5 animate-fade-in-up delay-300">
            <a href="#contact" className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition-colors shadow-[0_0_20px_rgba(255,0,0,0.45)] whitespace-nowrap">
              Hire Me
            </a>
            <a href="/assets/cv.pdf" download="Alula_Muzey_Resume.pdf" className="px-6 py-2.5 border border-primary text-primary text-sm font-semibold rounded-lg hover:bg-primary/10 transition-colors flex items-center gap-2 whitespace-nowrap">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              Resume
            </a>
            <SocialLinks
              className="flex flex-wrap justify-center md:justify-start items-center gap-2"
              itemClassName="w-10 h-10 bg-white dark:bg-[#0e162b]/90 border border-slate-200 dark:border-white/15 rounded-full flex items-center justify-center text-slate-600 dark:text-gray-300 hover:text-white dark:hover:text-white hover:bg-primary dark:hover:bg-primary hover:border-primary dark:hover:border-primary transition-all shadow-sm dark:shadow-none"
            />
          </div>
        </div>

        {/* Right Column: Large Circular Portrait */}
        <div className="flex-shrink-0 relative w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[420px] lg:h-[420px] xl:w-[460px] xl:h-[460px] animate-fade-in">
          <div className="w-full h-full rounded-full bg-white/85 dark:bg-[#091426]/45 backdrop-blur-[2px] border border-slate-200 dark:border-white/10 shadow-[0_0_55px_rgba(255,0,0,0.25)] dark:shadow-[0_0_55px_rgba(255,0,0,0.35)] overflow-hidden">
            <img
              src="/assets/alula-hero.png"
              alt="Alula Muzey"
              className="w-full h-full object-cover object-top scale-105 -translate-x-[2%] hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
