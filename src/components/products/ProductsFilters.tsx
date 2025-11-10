
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, Search, Grid3X3, List } from "lucide-react";

interface ProductsFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string | null;
  setActiveCategory: (category: string | null) => void;
  categories: string[];
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
}

const ProductsFilters: React.FC<ProductsFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categories,
  viewMode,
  setViewMode
}) => {
  return (
    <section className="py-8 bg-white border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="w-full md:w-1/3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ortho-gray" size={18} />
              <Input 
                type="text" 
                placeholder="Rechercher un produit..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter size={16} />
              Filtres
            </Button>
            
            <Button 
              variant={viewMode === 'grid' ? 'default' : 'outline'} 
              size="icon" 
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? 'bg-ortho-blue text-white' : ''}
            >
              <Grid3X3 size={16} />
            </Button>
            
            <Button 
              variant={viewMode === 'list' ? 'default' : 'outline'} 
              size="icon" 
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'bg-ortho-blue text-white' : ''}
            >
              <List size={16} />
            </Button>
          </div>
        </div>
        
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge 
            variant={activeCategory === null ? "default" : "outline"} 
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer ${activeCategory === null ? 'bg-ortho-blue hover:bg-ortho-blue-dark' : 'hover:bg-ortho-blue-light'}`}
          >
            Tous
          </Badge>
          {categories.map((category) => (
            <Badge 
              key={category} 
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer ${activeCategory === category ? 'bg-ortho-blue hover:bg-ortho-blue-dark' : 'hover:bg-ortho-blue-light'}`}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsFilters;
