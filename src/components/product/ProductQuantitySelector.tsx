
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react";

interface ProductQuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ProductQuantitySelector = ({
  quantity,
  onIncrement,
  onDecrement,
  onChange
}: ProductQuantitySelectorProps) => {
  return (
    <div className="flex items-center mb-6">
      <span className="mr-4 font-medium">Quantité:</span>
      <div className="flex items-center border rounded">
        <Button 
          type="button" 
          variant="ghost" 
          size="icon"
          onClick={onDecrement}
          className="text-ortho-blue"
        >
          <Minus size={18} />
        </Button>
        <Input
          type="number"
          min="1"
          value={quantity}
          onChange={onChange}
          className="w-16 border-0 text-center focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button 
          type="button" 
          variant="ghost" 
          size="icon"
          onClick={onIncrement}
          className="text-ortho-blue"
        >
          <Plus size={18} />
        </Button>
      </div>
    </div>
  );
};

export default ProductQuantitySelector;
