import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src="/WhatsApp_Image_2025-08-22_at_19.28.31.jpg" alt="3n Connect Logo" className="h-10 w-auto" />
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-800 hover:text-red-600 px-3 py-2 rounded-md font-medium">
              Início
            </Link>
            <Link to="/servicos" className="text-gray-800 hover:text-red-600 px-3 py-2 rounded-md font-medium">
              Serviços
            </Link>
            <Link to="/sobre" className="text-gray-800 hover:text-red-600 px-3 py-2 rounded-md font-medium">
              Sobre Nós
            </Link>
            <Link to="/contato" className="text-gray-800 hover:text-red-600 px-3 py-2 rounded-md font-medium">
              Contato
            </Link>
          </div>
          <div className="flex md:hidden items-center">
            <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-red-600 focus:outline-none">
              {isMenuOpen ? <XIcon className="block h-6 w-6" aria-hidden="true" /> : <MenuIcon className="block h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-red-600" onClick={toggleMenu}>
              Início
            </Link>
            <Link to="/servicos" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-red-600" onClick={toggleMenu}>
              Serviços
            </Link>
            <Link to="/sobre" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-red-600" onClick={toggleMenu}>
              Sobre Nós
            </Link>
            <Link to="/contato" className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:text-red-600" onClick={toggleMenu}>
              Contato
            </Link>
          </div>
        </div>}
    </nav>;
};