import React, { useState } from 'react';

const ThemeToggle = ({ isDark, onToggleTheme }) => (
  <button
    type="button"
    onClick={onToggleTheme}
    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    className="relative w-14 h-7 rounded-full bg-slate-200 dark:bg-white p-1 flex items-center justify-between transition-colors shadow-inner border border-slate-300 dark:border-white/20 shrink-0"
  >
    <svg className="w-3.5 h-3.5 text-amber-500 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
        clipRule="evenodd"
      />
    </svg>
    <svg className="w-3.5 h-3.5 text-slate-700 mr-0.5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
    </svg>
    <span
      className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-primary shadow-md flex items-center justify-center text-white transition-transform duration-300 ${
        isDark ? 'translate-x-7' : 'translate-x-0'
      }`}
    >
      {isDark ? (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </span>
  </button>
);

const Navbar = ({ isDark, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-6xl z-50 bg-white/90 dark:bg-[#0e162b]/95 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-2xl transition-colors duration-300">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-3">
                <img src="/assets/logo.png" alt="AM Logo" className="h-11 w-auto drop-shadow-md" />
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-7 text-sm font-medium">
            <a href="#home" className="text-slate-900 dark:text-white border-b-2 border-primary pb-1 transition-colors">Home</a>
            <a href="#about" className="text-slate-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">About</a>
            <a href="#projects" className="text-slate-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Portfolio</a>
            <a href="#certificates" className="text-slate-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Certificates</a>
            <a href="#contact" className="text-slate-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Contact</a>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact" className="px-5 py-2 border border-primary text-primary text-sm font-semibold rounded-lg hover:bg-primary hover:text-white transition-all">
              Hire Me
            </a>
            <ThemeToggle isDark={isDark} onToggleTheme={onToggleTheme} />
          </div>

          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle isDark={isDark} onToggleTheme={onToggleTheme} />
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#0e162b]/95 backdrop-blur-md rounded-b-2xl border-t border-slate-200 dark:border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-800 dark:text-gray-300 hover:text-primary">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-800 dark:text-gray-300 hover:text-primary">About</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-800 dark:text-gray-300 hover:text-primary">Portfolio</a>
            <a href="#certificates" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-800 dark:text-gray-300 hover:text-primary">Certificates</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-800 dark:text-gray-300 hover:text-primary">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
