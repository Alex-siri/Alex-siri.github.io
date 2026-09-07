import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-3">
                <img src="/assets/logo.png" alt="AM Logo" className="h-12 w-auto drop-shadow-md" />
            </a>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-300 hover:text-primary transition-colors">Home</a>
            <a href="#about" className="text-gray-300 hover:text-primary transition-colors">About</a>
            <a href="#projects" className="text-gray-300 hover:text-primary transition-colors">Portfolio</a>
            <a href="#certificates" className="text-gray-300 hover:text-primary transition-colors">Certificates</a>
            <a href="#contact" className="text-gray-300 hover:text-primary transition-colors">Contact</a>
          </div>
          
          <div className="hidden md:block">
            <a href="#contact" className="px-6 py-2 border border-primary text-primary rounded hover:bg-primary hover:text-black transition-all">
              Hire Me
            </a>
          </div>

          <div className="md:hidden flex items-center">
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
        <div className="md:hidden bg-black/95 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center border-b border-white/10">
            <a href="#home" className="block px-3 py-2 text-gray-300 hover:text-primary">Home</a>
            <a href="#about" className="block px-3 py-2 text-gray-300 hover:text-primary">About</a>
            <a href="#projects" className="block px-3 py-2 text-gray-300 hover:text-primary">Portfolio</a>
            <a href="#certificates" className="block px-3 py-2 text-gray-300 hover:text-primary">Certificates</a>
            <a href="#contact" className="block px-3 py-2 text-gray-300 hover:text-primary">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
