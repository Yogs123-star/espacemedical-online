
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface BasketActionsProps {
  onClearBasket: () => void;
}

const BasketActions = ({ onClearBasket }: BasketActionsProps) => {
  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Actions</h3>
        </div>
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-700"
            onClick={onClearBasket}
          >
            <X size={18} className="mr-2" />
            Vider le panier
          </Button>
          <Link to="/products">
            <Button variant="outline" className="border-ortho-blue text-ortho-blue hover:bg-ortho-blue-light">
              Continuer les achats
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default BasketActions;
