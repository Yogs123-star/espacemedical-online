
import React from 'react';
import { Link } from "react-router-dom";
import { Facebook, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-ortho-gray-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Company & About */}
          <div>
            <h3 className="text-xl font-bold mb-4">espace medical</h3>
            <p className="text-gray-300 mb-4">
              Votre fournisseur de confiance en matériel orthopédique de qualité pour les professionnels de la santé et revendeurs.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/people/EspaMed/100063707375806/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-ortho-blue-light transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          {/* Legal */}
          <div>
            <h3 className="text-xl font-bold mb-4">Informations légales</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/mentions-legales" className="text-gray-300 hover:text-white transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="text-gray-300 hover:text-white transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link to="/cgv" className="text-gray-300 hover:text-white transition-colors">
                  Conditions de vente
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="mr-3 flex-shrink-0 mt-1" size={18} />
                <span>+216 247 747</span>
              </li>
              <li className="flex items-start">
                <Mail className="mr-3 flex-shrink-0 mt-1" size={18} />
                <span>espamed20800400@gmail.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-3 flex-shrink-0 mt-1" size={18} />
                <span>1 Rue Taieb Charfi <br /> 3000 Sfax</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="pt-8 mt-8 border-t border-gray-700 text-center sm:flex sm:justify-between sm:text-left">
          <p className="text-gray-400">
            © {new Date().getFullYear()} espace medical. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
