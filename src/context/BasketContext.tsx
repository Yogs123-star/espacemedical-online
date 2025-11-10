
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, BasketItem } from '../types/Product';
import { useToast } from "@/hooks/use-toast";

interface BasketContextType {
  items: BasketItem[];
  addToBasket: (product: Product, quantity: number) => void;
  removeFromBasket: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearBasket: () => void;
  totalItems: number;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BasketItem[]>([]);
  const { toast } = useToast();
  
  // Calculate total items in basket
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  // Load basket from localStorage on initial render
  useEffect(() => {
    const savedBasket = localStorage.getItem('basket');
    if (savedBasket) {
      try {
        setItems(JSON.parse(savedBasket));
      } catch (error) {
        console.error('Failed to parse basket from localStorage:', error);
      }
    }
  }, []);

  // Save basket to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('basket', JSON.stringify(items));
  }, [items]);

  const addToBasket = (product: Product, quantity: number) => {
    setItems(currentItems => {
      // Check if product is already in basket
      const existingItemIndex = currentItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        // Update quantity if product already exists
        const updatedItems = [...currentItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity
        };
        
        toast({
          title: "Panier mis à jour",
          description: `${product.name} (${quantity}) ajouté au panier`,
        });
        
        return updatedItems;
      } else {
        // Add new product to basket
        toast({
          title: "Produit ajouté",
          description: `${product.name} ajouté au panier`,
        });
        
        return [...currentItems, { ...product, quantity }];
      }
    });
  };

  const removeFromBasket = (productId: number) => {
    setItems(currentItems => {
      const updatedItems = currentItems.filter(item => item.id !== productId);
      
      toast({
        title: "Produit retiré",
        description: "Produit retiré du panier",
      });
      
      return updatedItems;
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromBasket(productId);
      return;
    }
    
    setItems(currentItems => 
      currentItems.map(item => 
        item.id === productId 
          ? { ...item, quantity } 
          : item
      )
    );
  };

  const clearBasket = () => {
    setItems([]);
    toast({
      title: "Panier vidé",
      description: "Tous les produits ont été retirés du panier",
    });
  };

  return (
    <BasketContext.Provider 
      value={{ 
        items, 
        addToBasket, 
        removeFromBasket, 
        updateQuantity, 
        clearBasket,
        totalItems
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (context === undefined) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
};
