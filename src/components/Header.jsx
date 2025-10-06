import React from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ onMenuToggle, isMenuOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider">
              INK MASTER
            </h1>
            <span className="ml-3 text-gray-400 text-sm hidden md:block">
              Professional Tattoo Artist
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#portfolio" className="text-white hover:text-gray-300 transition-colors font-medium">
              PORTFOLIO
            </a>
            <a href="#about" className="text-white hover:text-gray-300 transition-colors font-medium">
              ABOUT
            </a>
            <a href="#contact" className="text-white hover:text-gray-300 transition-colors font-medium">
              CONTACT
            </a>
            <button className="bg-white text-black px-6 py-2 font-medium hover:bg-gray-200 transition-colors">
              BOOK NOW
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={onMenuToggle}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4 mt-4">
              <a href="#portfolio" className="text-white hover:text-gray-300 transition-colors font-medium">
                PORTFOLIO
              </a>
              <a href="#about" className="text-white hover:text-gray-300 transition-colors font-medium">
                ABOUT
              </a>
              <a href="#contact" className="text-white hover:text-gray-300 transition-colors font-medium">
                CONTACT
              </a>
              <button className="bg-white text-black px-6 py-3 font-medium hover:bg-gray-200 transition-colors w-fit">
                BOOK NOW
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;