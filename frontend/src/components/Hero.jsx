import React, { useState, useEffect } from 'react';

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
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen text-center">
      
      {/* Centered Image without floating stats */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 mb-10 animate-fade-in">
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 shadow-[0_0_40px_rgba(212,175,55,0.2)]"></div>
        <img 
          src="/assets/alula2.png" 
          alt="Alula Muzey" 
          className="w-full h-full object-cover rounded-full p-2 hover:scale-105 transition-transform duration-500" 
        />
      </div>

      {/* Main Text */}
      <h1 className="text-5xl md:text-7xl font-medium mb-4 font-serif text-primary animate-fade-in-up">
        Hi, I'm Alula Muzey
      </h1>
      
      {/* Typing Animation */}
      <h2 className="text-3xl md:text-4xl text-primary font-medium mb-6 h-10 animate-fade-in-up delay-100 flex items-center justify-center">
        {text}
        <span className="inline-block w-[3px] h-8 bg-white ml-1 animate-pulse"></span>
      </h2>
      
      {/* Description */}
      <p className="text-gray-400 text-lg md:text-xl max-w-3xl mb-10 leading-relaxed animate-fade-in-up delay-200">
        I am a passionate Full-Stack Developer focused on building clean, scalable, and user-friendly web applications. I love solving complex real-world problems through elegant code and delivering high-quality digital solutions that create meaningful impact.
      </p>
      
      {/* Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-4 animate-fade-in-up delay-300">
        <a href="#contact" className="px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-yellow-500 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.4)]">
          Hire Me
        </a>
        <a href="/assets/resume.pdf" download="Alula_Muzey_Resume.pdf" className="px-8 py-3 border border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
