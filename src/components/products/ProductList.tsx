
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from '@/types/Product';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProductListProps {
  products: Product[];
}

const ProductList: React.FC<ProductListProps> = ({ products }) => {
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
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Image</TableHead>
            <TableHead>Produit</TableHead>
            <TableHead>Catégorie</TableHead>
            <TableHead>Prix</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div className="h-16 w-16 bg-ortho-blue-light rounded flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="h-12 w-12 object-contain" />
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-ortho-gray truncate max-w-md">{product.description}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="bg-ortho-blue-light text-ortho-blue-dark border-none">
                  {product.category}
                </Badge>
              </TableCell>
              <TableCell>{product.price}</TableCell>
              <TableCell className="text-right">
                <Link to={`/product/${product.id}`}>
                  <Button variant="outline" size="sm" className="text-ortho-blue border-ortho-blue hover:bg-ortho-blue hover:text-white">
                    Détails
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductList;
