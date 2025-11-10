
import React from 'react';
import { BasketItem as BasketItemType } from '../../types/Product';
import BasketItem from './BasketItem';

interface BasketListProps {
  items: BasketItemType[];
  onQuantityChange: (id: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

const BasketList = ({
  items,
  onQuantityChange,
  onRemove,
  updateQuantity
}: BasketListProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">Articles ({items.length})</h2>
      </div>
      
      <div className="divide-y">
        {items.map((item) => (
          <BasketItem
            key={item.id}
            id={item.id}
            name={item.name}
            category={item.category}
            price={item.price}
            image={item.image}
            quantity={item.quantity}
            onQuantityChange={onQuantityChange}
            onIncrement={(id) => updateQuantity(id, item.quantity + 1)}
            onDecrement={(id) => updateQuantity(id, item.quantity - 1)}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
};

export default BasketList;
