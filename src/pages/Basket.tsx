
import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useBasket } from '../context/BasketContext';
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import EmptyBasket from '../components/basket/EmptyBasket';
import BasketList from '../components/basket/BasketList';
import BasketActions from '../components/basket/BasketActions';
import OrderSummary from '../components/basket/OrderSummary';

const Basket = () => {
  const { items, removeFromBasket, updateQuantity, clearBasket, totalItems } = useBasket();
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);

  const totalPrice = items.reduce((total, item) => {
    // Extract the numeric part of the price string (assuming format like "129.99 €")
    const priceNum = parseFloat(item.price.replace(/[^0-9.,]/g, '').replace(',', '.'));
    return total + (priceNum * item.quantity);
  }, 0);

  const handleQuantityChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      updateQuantity(id, value);
    } else if (e.target.value === '') {
      updateQuantity(id, 1);
    }
  };

  const handleSendOrder = async () => {
    // In a real app, this would connect to a backend service
    setIsSending(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      toast({
        title: "Commande envoyée",
        description: "Votre commande a été envoyée à notre équipe. Nous vous contacterons prochainement.",
      });
      
      // Clear the basket after successful order
      clearBasket();
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de la commande. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-ortho-gray-light">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-ortho-gray-dark mb-6 flex items-center">
            <ShoppingCart className="mr-2" /> Panier
          </h1>
          
          {items.length === 0 ? (
            <EmptyBasket />
          ) : (
            <>
              <BasketList 
                items={items}
                onQuantityChange={handleQuantityChange}
                onRemove={removeFromBasket}
                updateQuantity={updateQuantity}
              />
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-2/3">
                  <BasketActions onClearBasket={clearBasket} />
                </div>
                
                <div className="md:w-1/3">
                  <OrderSummary 
                    totalItems={totalItems}
                    totalPrice={totalPrice}
                    onSendOrder={handleSendOrder}
                    isSending={isSending}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Basket;
