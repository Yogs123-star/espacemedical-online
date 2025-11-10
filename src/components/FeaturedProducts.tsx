
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { getFeaturedProducts } from '../data/products';
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Product } from '../types/Product';

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const featuredProducts = await getFeaturedProducts();
        setProducts(featuredProducts);
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProducts();
  }, []);

  return (
    <section id="products" className="container-section">
      <h2 className="section-title">Produits en vedette</h2>
      
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-pulse text-ortho-blue">Chargement des produits...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
      )}
      
      <div className="mt-16 text-center">
        <Link to="/products">
          <Button className="bg-ortho-blue hover:bg-ortho-blue-dark text-white px-8 py-6 text-lg">
            Voir tous les produits
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProducts;
