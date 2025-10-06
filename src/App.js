import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="App min-h-screen bg-black text-white">
      <Header onMenuToggle={toggleMenu} isMenuOpen={isMenuOpen} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider">
            INK MASTER
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Professional tattoo artistry with over 10 years of experience. 
            Specializing in custom designs that tell your unique story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#portfolio" 
              className="px-8 py-4 bg-white text-black font-bold hover:bg-gray-200 transition-colors"
            >
              VIEW PORTFOLIO
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-colors"
            >
              BOOK CONSULTATION
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <Portfolio />
      
      {/* About Section */}
      <About />
      
      {/* Contact Section */}
      <Contact />
      
      {/* Footer */}
      <Footer />
      
      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}

export default App;