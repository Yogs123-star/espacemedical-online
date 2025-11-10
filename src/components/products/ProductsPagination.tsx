
import React from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
} from "@/components/ui/pagination";

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalProducts: number;
  indexOfFirstProduct: number;
  indexOfLastProduct: number;
}

const ProductsPagination: React.FC<ProductsPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalProducts,
  indexOfFirstProduct,
  indexOfLastProduct,
}) => {
  const generatePaginationItems = () => {
    const items: JSX.Element[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink 
              href="#" 
              isActive={currentPage === i} 
              onClick={(e) => { e.preventDefault(); onPageChange(i); }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
      return items;
    }
    
    items.push(
      <PaginationItem key={1}>
        <PaginationLink 
          href="#" 
          isActive={currentPage === 1} 
          onClick={(e) => { e.preventDefault(); onPageChange(1); }}
        >
          1
        </PaginationLink>
      </PaginationItem>
    );
    
    if (currentPage > 3) {
      items.push(
        <PaginationItem key="ellipsis1">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }
    
    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);
    
    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink 
            href="#" 
            isActive={currentPage === i} 
            onClick={(e) => { e.preventDefault(); onPageChange(i); }}
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }
    
    if (currentPage < totalPages - 2) {
      items.push(
        <PaginationItem key="ellipsis2">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }
    
    if (totalPages > 1) {
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink 
            href="#" 
            isActive={currentPage === totalPages} 
            onClick={(e) => { e.preventDefault(); onPageChange(totalPages); }}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }
    
    return items;
  };

  if (totalProducts === 0) {
    return null;
  }

  return (
    <>
      <Pagination className="mt-8">
        <PaginationContent>
          {totalPages > 3 && (
            <PaginationItem>
              <PaginationFirst 
                href="#" 
                onClick={(e) => { e.preventDefault(); onPageChange(1); }}
                className={currentPage === 1 ? "opacity-50 pointer-events-none" : ""}
              />
            </PaginationItem>
          )}
          <PaginationItem>
            <PaginationPrevious 
              href="#" 
              onClick={(e) => { e.preventDefault(); onPageChange(currentPage - 1); }}
              className={currentPage === 1 ? "opacity-50 pointer-events-none" : ""}
            />
          </PaginationItem>
          
          {generatePaginationItems()}
          
          <PaginationItem>
            <PaginationNext 
              href="#" 
              onClick={(e) => { e.preventDefault(); onPageChange(currentPage + 1); }}
              className={currentPage === totalPages ? "opacity-50 pointer-events-none" : ""}
            />
          </PaginationItem>
          {totalPages > 3 && (
            <PaginationItem>
              <PaginationLast 
                href="#" 
                onClick={(e) => { e.preventDefault(); onPageChange(totalPages); }}
                className={currentPage === totalPages ? "opacity-50 pointer-events-none" : ""}
              />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
            
      <div className="text-center mt-4 text-sm text-ortho-gray-dark">
        <p>
          Affichage des produits {indexOfFirstProduct + 1} à {Math.min(indexOfLastProduct, totalProducts)} sur {totalProducts} résultats
        </p>
      </div>
    </>
  );
};

export default ProductsPagination;
