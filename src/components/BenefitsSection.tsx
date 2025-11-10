
import React from 'react';
import { Truck, Check, BarChart3, Headset } from "lucide-react";

const BenefitItem = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md transition-transform hover:translate-y-[-5px]">
    <div className="mb-4 text-ortho-blue-dark p-3 bg-ortho-blue-light rounded-full">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-ortho-gray-dark">{title}</h3>
    <p className="text-ortho-gray">{description}</p>
  </div>
);

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <Truck size={32} />,
      title: "Livraison rapide et fiable",
      description: "Délais de livraison optimisés pour les professionnels, suivi en temps réel de vos commandes."
    },
    {
      icon: <Check size={32} />,
      title: "Produits certifiés CE",
      description: "Tous nos produits répondent aux normes médicales européennes et sont certifiés pour usage professionnel."
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Tarifs dégressifs pour les pros",
      description: "Bénéficiez de remises importantes basées sur votre volume d'achats et la fréquence de vos commandes."
    },
    {
      icon: <Headset size={32} />,
      title: "Support client dédié",
      description: "Une équipe de spécialistes à votre disposition pour répondre à toutes vos questions techniques et commerciales."
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-ortho-gray-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Pourquoi nous choisir</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitItem
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
