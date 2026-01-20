
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0d0d0d]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-bold text-white tracking-tight">
              Undo<span className="text-primary">AI</span>
            </span>
          </div>
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Pricing</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Log In</a>
            <button className="bg-primary hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(31,173,90,0.3)]">
              Sign Up
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
