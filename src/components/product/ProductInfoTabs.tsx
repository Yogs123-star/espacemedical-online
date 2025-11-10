
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProductInfoTabs = () => {
  return (
    <div className="mt-8">
      <Tabs defaultValue="specifications" className="bg-white rounded-lg shadow-md">
        <TabsList className="w-full border-b">
          <TabsTrigger value="specifications" className="flex-1">Spécifications</TabsTrigger>
          <TabsTrigger value="usage" className="flex-1">Mode d'emploi</TabsTrigger>
        </TabsList>
        <TabsContent value="specifications" className="p-6">
          <h3 className="text-xl font-medium mb-4">Caractéristiques techniques</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Matériau de haute qualité approuvé pour usage médical</li>
            <li>Design ergonomique pour un confort maximal</li>
            <li>Ajustable pour s'adapter à différentes morphologies</li>
            <li>Conforme aux normes médicales européennes</li>
            <li>Disponible en plusieurs tailles sur demande</li>
          </ul>
        </TabsContent>
        <TabsContent value="usage" className="p-6">
          <h3 className="text-xl font-medium mb-4">Mode d'emploi</h3>
          <p className="mb-4">
            Ce dispositif médical doit être utilisé conformément aux prescriptions d'un professionnel de santé.
            Suivez attentivement les instructions ci-dessous pour une utilisation optimale:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Assurez-vous que le dispositif est de la bonne taille</li>
            <li>Nettoyez la zone d'application avant utilisation</li>
            <li>Positionnez le dispositif selon les recommandations</li>
            <li>Ajustez les sangles ou éléments de fixation sans trop serrer</li>
            <li>Vérifiez régulièrement l'état de la peau sous le dispositif</li>
          </ol>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductInfoTabs;
