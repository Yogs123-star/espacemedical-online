
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const EmptyBasket = () => {
  return (
    <Card className="bg-white">
      <CardContent className="p-8 text-center">
        <div className="flex justify-center mb-4">
          <ShoppingCart size={64} className="text-ortho-gray" />
        </div>
        <h2 className="text-2xl font-medium mb-4">Votre panier est vide</h2>
        <p className="text-ortho-gray mb-6">
          Vous n'avez pas encore ajouté de produits à votre panier.
        </p>
        <Link to="/products">
          <Button className="bg-ortho-blue hover:bg-ortho-blue-dark">
            Parcourir les produits
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default EmptyBasket;
