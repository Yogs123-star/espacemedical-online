
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-ortho-blue-light to-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-ortho-gray-dark mb-4 leading-tight animate-fade-in">
              Votre fournisseur de confiance en matériel orthopédique professionnel
            </h1>
            <p className="text-lg md:text-xl text-ortho-gray mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Découvrez une gamme complète d'articles de qualité médicale, conçus pour les professionnels de santé et les revendeurs.
            </p>
            <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button 
                className="bg-ortho-blue hover:bg-ortho-blue-dark text-white text-lg py-6 px-8 rounded-md transition-colors shadow-md"
                asChild
              >
                <Link to="/products">
                  Demander un accès au catalogue
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
