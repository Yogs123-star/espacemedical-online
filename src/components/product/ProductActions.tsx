
import React from 'react';
import { Button } from "@/components/ui/button";
import { Phone, Mail, ShoppingCart } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ProductActionsProps {
  onAddToBasket: () => void;
}

const ProductActions = ({ onAddToBasket }: ProductActionsProps) => {
  return (
    <div className="flex flex-col gap-4">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              className="bg-ortho-blue hover:bg-ortho-blue-dark text-white flex items-center gap-2 w-full transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Phone size={18} />
              Contacter un commercial
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Parler directement avec notre équipe commerciale</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="outline" 
              className="border-ortho-blue text-ortho-blue hover:bg-ortho-blue hover:text-white flex items-center gap-2 w-full transition-all duration-200"
            >
              <Mail size={18} />
              Demander un devis
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Recevoir un devis personnalisé par email</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="secondary" 
              className="flex items-center gap-2 w-full hover:bg-green-100 transition-all duration-200 border border-transparent hover:border-green-300"
              onClick={onAddToBasket}
            >
              <ShoppingCart size={18} />
              Ajouter au panier
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Ajouter ce produit à votre panier</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export default ProductActions;
