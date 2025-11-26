import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-pink-600">PUMBAYA</h1>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-pink-600 font-medium">Inicio</a>
            <a href="#productos" className="text-gray-700 hover:text-pink-600 font-medium">Productos</a>
            <a href="#testimonios" className="text-gray-700 hover:text-pink-600 font-medium">Testimonios</a>
            <a href="#ubicacion" className="text-gray-700 hover:text-pink-600 font-medium">Ubicación</a>
            <a href="#contacto" className="text-gray-700 hover:text-pink-600 font-medium">Contacto</a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-pink-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#inicio" className="block px-3 py-2 text-gray-700 hover:text-pink-600">Inicio</a>
              <a href="#productos" className="block px-3 py-2 text-gray-700 hover:text-pink-600">Productos</a>
              <a href="#testimonios" className="block px-3 py-2 text-gray-700 hover:text-pink-600">Testimonios</a>
              <a href="#ubicacion" className="block px-3 py-2 text-gray-700 hover:text-pink-600">Ubicación</a>
              <a href="#contacto" className="block px-3 py-2 text-gray-700 hover:text-pink-600">Contacto</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;