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
      {/* Full-bleed code-editor background with a theme-aware overlay */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 dark:opacity-75 transition-opacity duration-300"
          style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/75 to-slate-50 dark:from-[#090d1a]/40 dark:via-[#0d1321]/35 dark:to-[#090d1a]/75 transition-colors duration-300" />
        <div className="absolute bottom-10 -left-10 w-44 h-44 rounded-full bg-sky-500/10 dark:bg-[#133b55]/60" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-none grid-cols-1 items-center gap-5 px-6 pt-24 pb-16 sm:px-8 lg:w-[82%] lg:grid-cols-[minmax(0,1fr)_384px] lg:gap-[50px] lg:px-0 lg:pt-[136px] lg:pb-24 min-[1390px]:grid-cols-[minmax(0,1fr)_444px] min-[1600px]:grid-cols-[644px_596px] min-[1600px]:gap-0 min-[1600px]:justify-between">
        {/* Left Column: Intro Text, CTA Buttons & Social Links */}
        <div data-scroll-reveal="fade-right" className="order-2 flex flex-col items-center text-center lg:order-1 lg:h-[414px] lg:items-start lg:text-left min-[1600px]:relative min-[1600px]:top-8">
          <h1 className="mb-[10px] text-4xl font-bold leading-tight text-primary sm:text-5xl lg:w-full lg:text-[60px] lg:leading-[69px]">
            Hi, I&apos;m Alula Muzey
          </h1>

          {/* Typing Animation */}
          <h2 className="mb-5 flex h-10 items-center justify-center text-2xl font-bold leading-10 text-primary sm:text-3xl lg:mb-[20px] lg:h-[40px] lg:w-full lg:justify-start lg:leading-[40px] lg:text-[32px]">
            {text}
            <span className="inline-block w-[3px] h-7 bg-slate-900 dark:bg-white ml-1 animate-pulse"></span>
          </h2>

          {/* Description */}
          <p className="mb-8 max-w-[600px] text-[15px] leading-relaxed text-slate-600 dark:text-[#cbd5e1] md:text-base lg:mb-[30px] lg:text-[18px] lg:leading-[1.8]">
            I am a passionate Full-Stack Developer focused on building clean, scalable, and user-friendly web applications. I love solving complex real-world problems through elegant code and delivering high-quality digital solutions that create meaningful impact.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-[20px] lg:justify-start min-[1260px]:flex-nowrap">
            <a href="#contact" className="flex h-[47px] items-center justify-center whitespace-nowrap rounded-xl bg-primary px-[30.5px] text-base font-semibold text-white shadow-[0_0_20px_rgba(255,0,0,0.45)] transition-colors hover:bg-red-600">
              Hire Me
            </a>
            <a href="/assets/cv.pdf" download="Alula_Muzey_Resume.pdf" className="flex h-[50px] items-center gap-2 whitespace-nowrap rounded-xl border border-primary px-[26.5px] text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              Resume
            </a>
            <SocialLinks
              className="flex shrink-0 flex-nowrap items-center gap-[15px]"
              itemClassName="flex h-[45px] w-[45px] items-center justify-center rounded-full border border-slate-700 bg-[#1e293b]/80 text-primary transition-all hover:border-primary hover:bg-primary hover:text-white"
            />
          </div>
        </div>

        {/* Right Column: Large Circular Portrait */}
        <div data-scroll-reveal="fade-left" className="relative order-1 aspect-square w-[70vw] flex-shrink-0 justify-self-center min-[481px]:w-[55vw] min-[900px]:w-[58vw] lg:order-2 lg:aspect-[192/205] lg:justify-self-start lg:w-[384px] min-[1390px]:aspect-[444/447] min-[1390px]:w-[444px] min-[1600px]:aspect-square min-[1600px]:w-[596px]">
          <div className="portrait-float relative w-full h-full">
            <div className="relative w-full h-full rounded-full border-8 border-slate-800 shadow-[0_20px_30px_rgba(255,0,0,0.25)] overflow-hidden">
              <img
                src="/assets/alula-hero.png"
                alt="Alula Muzey"
                className="w-full h-full object-contain object-center transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
