
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";

const CtaSection = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Demande envoyée",
        description: "Nous vous contacterons très prochainement pour vous donner accès à notre catalogue.",
      });
      setEmail('');
      setName('');
      setCompany('');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section className="py-20 bg-ortho-blue-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Rejoignez notre réseau de détaillants
          </h2>
          <p className="text-xl mb-12">
            Accédez à plus de 300 références orthopédiques de qualité et bénéficiez de conditions avantageuses pour développer votre activité.
          </p>
          
          <div className="bg-white p-8 rounded-lg shadow-lg text-left">
            <h3 className="text-2xl font-semibold mb-6 text-ortho-gray-dark text-center">
              Créer un compte professionnel
            </h3>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-ortho-gray-dark">
                    Nom complet
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    required
                    className="w-full"
                  />
                </div>
                
                <div>
                  <Label htmlFor="company" className="text-ortho-gray-dark">
                    Nom de l'entreprise
                  </Label>
                  <Input
                    id="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nom de votre entreprise"
                    required
                    className="w-full"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-ortho-gray-dark">
                    Email professionnel
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email-pro.com"
                    required
                    className="w-full"
                  />
                </div>
                
                <div className="pt-4">
                  <Button 
                    type="submit" 
                    className="w-full bg-ortho-blue hover:bg-ortho-blue-dark text-white py-6 text-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Envoi en cours..." : "Demander un accès au catalogue"}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
