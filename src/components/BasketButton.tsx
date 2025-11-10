
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBasket } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useBasket } from '../context/BasketContext';

const BasketButton = () => {
  const { totalItems } = useBasket();
  
  return (
    <Link to="/basket">
      <Button 
        variant="ghost" 
        size="icon" 
        className="relative text-ortho-blue hover:bg-ortho-blue-light"
        aria-label="Panier"
      >
        <ShoppingBasket size={22} />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-ortho-blue text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </Button>
    </Link>
  );
};

export default BasketButton;
