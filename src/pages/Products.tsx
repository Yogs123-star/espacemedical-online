
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductsFilters from '../components/products/ProductsFilters';
import ProductGrid from '../components/products/ProductGrid';
import ProductList from '../components/products/ProductList';
import ProductsPagination from '../components/products/ProductsPagination';
import { getAllProducts } from '../data/products';
import { Product } from '../types/Product';

const Products = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const productsPerPage = 16;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const allProducts = await getAllProducts();
        setProducts(allProducts);
        
        // Extract unique categories
        const uniqueCategories = Array.from(new Set(allProducts.map(product => product.category)));
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory ? product.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  // Event listener for reset filters from child components
  useEffect(() => {
    const resetFilters = () => {
      setSearchQuery('');
      setActiveCategory(null);
    };
    
    window.addEventListener('resetFilters', resetFilters);
    
    return () => {
      window.removeEventListener('resetFilters', resetFilters);
    };
  }, []);

  const handlePageChange = (page: number) => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
    
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-ortho-blue-light py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ortho-blue-dark mb-4">
              Catalogue de produits orthopédiques
            </h1>
            <p className="text-ortho-gray-dark text-lg md:text-xl max-w-2xl">
              Découvrez notre gamme complète d'articles orthopédiques de qualité médicale, conçus pour les professionnels de santé et les revendeurs.
            </p>
          </div>
        </section>

        <ProductsFilters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          categories={categories}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        <section id="products-section" className="py-12 bg-ortho-gray-light">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-pulse text-ortho-blue">Chargement des produits...</div>
              </div>
            ) : viewMode === 'grid' ? (
              <ProductGrid products={currentProducts} />
            ) : (
              <ProductList products={currentProducts} />
            )}

            {!loading && (
              <ProductsPagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalProducts={totalProducts}
                indexOfFirstProduct={indexOfFirstProduct}
                indexOfLastProduct={indexOfLastProduct > totalProducts ? totalProducts : indexOfLastProduct}
              />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
