
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from '@/types/Product';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-ortho-gray-dark">Aucun produit trouvé pour votre recherche.</p>
        <Button 
          variant="link" 
          onClick={() => {
            window.dispatchEvent(new CustomEvent('resetFilters'));
          }}
          className="text-ortho-blue mt-2"
        >
          Réinitialiser les filtres
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:shadow-lg">
          <div className="h-48 bg-ortho-blue-light flex items-center justify-center p-4">
            <img 
              src={product.image} 
              alt={product.name} 
              className="h-full object-contain"
            />
          </div>
          <div className="p-6">
            <Badge variant="outline" className="mb-2 bg-ortho-blue-light text-ortho-blue-dark border-none">
              {product.category}
            </Badge>
            <h3 className="text-xl font-semibold mb-2 text-ortho-gray-dark">{product.name}</h3>
            <p className="text-ortho-gray mb-4 text-sm h-24 overflow-hidden">
              {product.description}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-medium text-ortho-blue-dark">
                {product.price}
              </span>
              <Link to={`/product/${product.id}`}>
                <Button variant="outline" className="text-ortho-blue border-ortho-blue hover:bg-ortho-blue hover:text-white">
                  Détails
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
