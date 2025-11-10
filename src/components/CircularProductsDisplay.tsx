
import React from 'react';
import { Link } from 'react-router-dom';

interface CircularProductProps {
  products: {
    id: number;
    name: string;
    image: string;
  }[];
}

const CircularProductsDisplay = ({ products }: CircularProductProps) => {
  // Calculate positions in a circle
  const calculatePosition = (index: number, total: number, radius: number) => {
    const angle = (index / total) * 2 * Math.PI;
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    return { x, y };
  };

  const radius = 120; // Slightly smaller radius for half-width display
  const centerX = 150; // Adjusted center coordinates
  const centerY = 150;

  return (
    <div className="w-full overflow-hidden py-12 bg-gradient-to-r from-white to-ortho-blue-light">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-ortho-gray-dark mb-8 text-center">
          Notre Gamme d'Oreillers Orthopédiques
        </h2>
        
        <div className="relative h-[300px] mx-auto" style={{ width: '300px' }}>
          {/* Center hub */}
          <div 
            className="absolute bg-ortho-blue text-white rounded-full flex items-center justify-center text-sm font-medium"
            style={{ 
              width: '70px', 
              height: '70px', 
              top: `${centerY - 35}px`, 
              left: `${centerX - 35}px`,
              zIndex: 10
            }}
          >
            Oreillers
          </div>
          
          {/* Products in a circle */}
          {products.map((product, index) => {
            const position = calculatePosition(index, products.length, radius);
            return (
              <Link 
                to={`/products/${product.id}`} 
                key={product.id} 
                className="absolute hover:scale-110 transition-transform duration-300 hover:shadow-lg"
                style={{ 
                  top: `${centerY + position.y - 30}px`, 
                  left: `${centerX + position.x - 30}px`,
                }}
              >
                <div className="w-[60px] h-[60px] rounded-full bg-white shadow-md overflow-hidden flex items-center justify-center border-2 border-ortho-blue">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </Link>
            );
          })}
          
          {/* SVG Lines connecting all products */}
          <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 1 }}>
            {/* Connecting lines from center to each product */}
            {products.map((product, index) => {
              const position = calculatePosition(index, products.length, radius);
              return (
                <line 
                  key={product.id}
                  x1={centerX} 
                  y1={centerY} 
                  x2={centerX + position.x} 
                  y2={centerY + position.y} 
                  stroke="#4FC3F7"
                  strokeWidth="1.5"
                  strokeDasharray="4"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

export default CircularProductsDisplay;
