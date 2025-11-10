
import React from 'react';
import { ArrowLeft, FileText, ShoppingCart, Truck, CreditCard, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const CGV = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="pl-0">
              <ArrowLeft className="mr-2" size={16} />
              Retour à l'accueil
            </Button>
          </Link>
        </div>

        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Conditions Générales de Vente</h1>
          <div className="h-1 w-20 bg-ortho-blue-light mb-8"></div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Préambule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Les présentes conditions générales de vente s'appliquent à toutes les ventes conclues sur le site espace-medical.com.
              </p>
              <p>
                Le site est une vitrine commerciale des produits d'ESPACE MEDICAL, SARL, dont le siège 
                social est situé au 1 Rue Taieb Charfi, 3000 Sfax, Tunisie, immatriculée au Registre du Commerce et des Sociétés. 
                Ces conditions s'appliquent à l'exclusion de toutes autres conditions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="text-ortho-blue" />
                Commandes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Les produits proposés sont ceux qui figurent dans le catalogue publié sur notre site, dans la limite des stocks disponibles.
              </p>
              <p className="mb-4">
                Espace Médical se réserve le droit de modifier à tout moment l'assortiment de produits. Chaque produit est accompagné 
                d'un descriptif établi par le fournisseur. Les photographies sont les plus fidèles possibles mais ne peuvent 
                assurer une similitude parfaite avec le produit.
              </p>
              <p>
                La vente n'est conclue qu'à compter de la confirmation de la commande par Espace Médical et après encaissement par 
                celui-ci de l'intégralité du prix. En cas d'indisponibilité d'un produit commandé, le client en sera informé par 
                courrier électronique. Il aura la possibilité d'annuler sa commande et pourra choisir entre le remboursement des 
                sommes versées ou un avoir sur une prochaine commande.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="text-ortho-blue" />
                Prix et paiement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Les prix figurant sur le site sont des prix TTC en dinars tunisiens tenant compte de la TVA applicable au jour de la 
                commande. Tout changement du taux de la TVA pourra être répercuté sur le prix des produits.
              </p>
              <p className="mb-4">
                Espace Médical se réserve le droit de modifier ses prix à tout moment, étant toutefois entendu que le prix figurant 
                au catalogue le jour de la commande sera le seul applicable à l'acheteur.
              </p>
              <p className="mb-4">
                Le paiement des commandes s'effectue par virement bancaire, carte bancaire ou paiement à la livraison. 
                La commande ne sera considérée comme validée qu'après réception du paiement complet.
              </p>
              <p>
                Pour les professionnels, des modalités de paiement spécifiques peuvent être mises en place après validation 
                par notre service commercial. Une facture sera automatiquement émise et envoyée par email.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="text-ortho-blue" />
                Livraison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Les livraisons sont faites à l'adresse indiquée lors de la commande et couvrent l'ensemble du territoire tunisien.
              </p>
              <p className="mb-4">
                Les délais de livraison sont donnés à titre indicatif ; si ceux-ci dépassent 30 jours à compter de la commande, 
                le contrat de vente pourra être résilié et l'acheteur remboursé.
              </p>
              <p className="mb-4">
                Les frais de livraison sont calculés en fonction du poids du colis et de la destination. Ils sont indiqués au client 
                avant la validation finale de la commande.
              </p>
              <p>
                Espace Médical ne pourra être tenu responsable des conséquences dues à un retard d'acheminement ou à une détérioration 
                imputable au transporteur. En cas de dommages constatés lors de la livraison, le client devra formuler des réserves 
                précises sur le bon de livraison.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RotateCcw className="text-ortho-blue" />
                Retours et garanties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Tous nos produits bénéficient de la garantie légale de conformité et de la garantie contre les vices cachés.
              </p>
              <p className="mb-4">
                Le client dispose d'un délai de 14 jours à compter de la livraison pour retourner, à ses frais, les produits 
                ne lui convenant pas. Les produits doivent être retournés dans leur état d'origine et complets (emballage, accessoires, etc.).
              </p>
              <p className="mb-4">
                Tout produit qui aura été abîmé ou dont l'emballage d'origine aura été détérioré ne sera ni remboursé ni échangé.
              </p>
              <p>
                Les produits sur mesure, personnalisés ou à usage unique ne peuvent faire l'objet d'un retour sauf en cas de défaut de fabrication.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Droit applicable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Les présentes conditions générales de vente sont soumises au droit tunisien. En cas de litige, une solution amiable 
                sera recherchée avant toute action judiciaire. À défaut, les tribunaux de Sfax seront seuls compétents.
              </p>
              <p>
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CGV;
