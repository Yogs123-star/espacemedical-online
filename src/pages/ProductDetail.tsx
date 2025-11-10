
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { getAllProducts } from '../data/products';
import { Product } from '../types/Product';
import { useBasket } from '../context/BasketContext';
import ProductDetailComponent from '../components/product/ProductDetail';
import ProductInfoTabs from '../components/product/ProductInfoTabs';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToBasket } = useBasket();

  useEffect(() => {
    const fetchProduct = async () => {
      if (id) {
        try {
          const products = await getAllProducts();
          const foundProduct = products.find(p => p.id === parseInt(id));
          setProduct(foundProduct || null);
        } catch (error) {
          console.error("Failed to load product:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchProduct();
  }, [id]);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setQuantity(value);
    } else if (e.target.value === '') {
      setQuantity(1);
    }
  };

  const handleAddToBasket = () => {
    if (product) {
      addToBasket(product, quantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-pulse">Chargement...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
            <p className="mb-8">Le produit que vous recherchez n'existe pas ou a été retiré.</p>
            <Link to="/products">
              <Button className="bg-ortho-blue hover:bg-ortho-blue-dark">
                Retour aux produits
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-ortho-gray-light">
        {/* Breadcrumb navigation */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-3">
            <Link to="/products" className="flex items-center text-ortho-blue hover:text-ortho-blue-dark">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Retour aux produits
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <ProductDetailComponent 
            product={product}
            quantity={quantity}
            onQuantityChange={handleQuantityChange}
            onIncrementQuantity={incrementQuantity}
            onDecrementQuantity={decrementQuantity}
            onAddToBasket={handleAddToBasket}
          />
          
          <ProductInfoTabs />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
