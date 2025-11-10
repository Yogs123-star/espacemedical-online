
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Trash2 } from "lucide-react";

interface BasketItemProps {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  quantity: number;
  onQuantityChange: (id: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
}

const BasketItem = ({
  id,
  name,
  category,
  price,
  image,
  quantity,
  onQuantityChange,
  onIncrement,
  onDecrement,
  onRemove
}: BasketItemProps) => {
  return (
    <div className="p-6 flex flex-col md:flex-row">
      <div className="md:w-1/6 flex justify-center mb-4 md:mb-0">
        <div className="h-24 w-24 bg-ortho-blue-light rounded flex items-center justify-center">
          <img src={image} alt={name} className="h-20 w-20 object-contain" />
        </div>
      </div>
      
      <div className="md:w-3/6 md:pl-4">
        <h3 className="text-lg font-medium">{name}</h3>
        <p className="text-ortho-gray text-sm mb-2">{category}</p>
        <p className="text-ortho-blue-dark font-medium">{price}</p>
      </div>
      
      <div className="md:w-1/6 flex items-center justify-center mt-4 md:mt-0">
        <div className="flex items-center border rounded">
          <Button 
            type="button" 
            variant="ghost" 
            size="icon"
            onClick={() => onDecrement(id)}
            className="text-ortho-blue"
          >
            <Minus size={18} />
          </Button>
          <Input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => onQuantityChange(id, e)}
            className="w-16 border-0 text-center focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button 
            type="button" 
            variant="ghost" 
            size="icon"
            onClick={() => onIncrement(id)}
            className="text-ortho-blue"
          >
            <Plus size={18} />
          </Button>
        </div>
      </div>
      
      <div className="md:w-1/6 flex justify-end items-center mt-4 md:mt-0">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onRemove(id)}
          className="text-red-500 hover:bg-red-50"
        >
          <Trash2 size={18} />
        </Button>
      </div>
    </div>
  );
};

export default BasketItem;
