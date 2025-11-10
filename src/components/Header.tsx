
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BasketButton from './BasketButton';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold">
              <div className="bg-white flex items-center justify-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className="text-2xl font-bold text-ortho-blue-dark orbitron tracking-wide">
                    ESPAMED
                  </div>
                  <div className="mt-n-10p text-xl text-ortho-blue tracking-wide">
                    Espace medical
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-ortho-gray-dark hover:text-ortho-blue transition-colors">
              Accueil
            </Link>
            <Link to="/products" className="text-ortho-gray-dark hover:text-ortho-blue transition-colors">
              Produits
            </Link>
            <Link to="/about" className="text-ortho-gray-dark hover:text-ortho-blue transition-colors">
              À propos
            </Link>
            <Link to="/contact" className="text-ortho-gray-dark hover:text-ortho-blue transition-colors">
              Contact
            </Link>
            <BasketButton />
          </nav>

          {/* Mobile Menu and Basket Button */}
          <div className="md:hidden flex items-center space-x-2">
            <BasketButton />
            <button
              onClick={toggleMenu}
              className="text-ortho-gray-dark hover:text-ortho-blue transition-colors"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white pt-2 pb-4 px-4">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              className="text-ortho-gray-dark hover:text-ortho-blue transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/products"
              className="text-ortho-gray-dark hover:text-ortho-blue transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Produits
            </Link>
            <Link
              to="/about"
              className="text-ortho-gray-dark hover:text-ortho-blue transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              À propos
            </Link>
            <Link
              to="/contact"
              className="text-ortho-gray-dark hover:text-ortho-blue transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
