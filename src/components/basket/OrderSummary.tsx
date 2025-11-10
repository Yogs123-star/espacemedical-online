
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail } from "lucide-react";

interface OrderSummaryProps {
  totalItems: number;
  totalPrice: number;
  onSendOrder: () => void;
  isSending: boolean;
}

const OrderSummary = ({
  totalItems,
  totalPrice,
  onSendOrder,
  isSending
}: OrderSummaryProps) => {
  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <h3 className="text-lg font-medium mb-4">Récapitulatif</h3>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span>Nombre d'articles:</span>
            <span>{totalItems}</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
            <span>Total:</span>
            <span>{totalPrice.toFixed(2)} €</span>
          </div>
        </div>
        <Button 
          className="w-full bg-ortho-blue hover:bg-ortho-blue-dark flex items-center justify-center"
          disabled={isSending}
          onClick={onSendOrder}
        >
          {isSending ? 'Envoi en cours...' : (
            <>
              <Mail size={18} className="mr-2" />
              Commander
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default OrderSummary;
