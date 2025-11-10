
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Product } from '../../types/Product';
import ProductQuantitySelector from './ProductQuantitySelector';
import ProductActions from './ProductActions';

interface ProductDetailProps {
  product: Product;
  quantity: number;
  onQuantityChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onIncrementQuantity: () => void;
  onDecrementQuantity: () => void;
  onAddToBasket: () => void;
}

const ProductDetail = ({
  product,
  quantity,
  onQuantityChange,
  onIncrementQuantity,
  onDecrementQuantity,
  onAddToBasket
}: ProductDetailProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="md:flex">
        {/* Product Image */}
        <div className="md:w-1/2 bg-ortho-blue-light p-8 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="max-h-96 object-contain"
          />
        </div>
        
        {/* Product Information */}
        <div className="md:w-1/2 p-8">
          <Badge variant="outline" className="mb-3 bg-ortho-blue-light text-ortho-blue-dark border-none">
            {product.category}
          </Badge>
          <h1 className="text-3xl font-bold text-ortho-gray-dark mb-4">{product.name}</h1>
          <p className="text-lg text-ortho-gray-dark mb-6">{product.description}</p>
          
          <div className="mb-8">
            <p className="text-xl font-medium text-ortho-blue-dark">{product.price}</p>
          </div>
          
          <ProductQuantitySelector
            quantity={quantity}
            onChange={onQuantityChange}
            onIncrement={onIncrementQuantity}
            onDecrement={onDecrementQuantity}
          />
          
          <ProductActions onAddToBasket={onAddToBasket} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
