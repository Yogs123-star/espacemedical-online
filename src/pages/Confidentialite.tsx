
import React from 'react';
import { ArrowLeft, Shield, Lock, FileText, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const Confidentialite = () => {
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
          <h1 className="text-3xl font-bold mb-2">Politique de Confidentialité</h1>
          <div className="h-1 w-20 bg-ortho-blue-light mb-8"></div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-ortho-blue" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Chez Espace Médical, nous accordons une grande importance à la protection de vos données personnelles. 
                Notre politique de confidentialité décrit la manière dont nous collectons, utilisons et protégeons vos informations 
                lorsque vous utilisez notre site web.
              </p>
              <p>
                Cette politique s'applique à tous les visiteurs et utilisateurs de notre site espace-medical.com.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Données collectées
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Nous pouvons collecter les types d'informations suivants :</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Informations personnelles</strong> : nom, prénom, adresse e-mail, numéro de téléphone, adresse postale 
                  lorsque vous passez une commande ou nous contactez.
                </li>
                <li>
                  <strong>Informations de connexion</strong> : adresse IP, type de navigateur, pages visitées, temps passé sur le site,
                  et autres statistiques similaires.
                </li>
                <li>
                  <strong>Cookies</strong> : nous utilisons des cookies pour améliorer votre expérience sur notre site.
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="text-ortho-blue" />
                Utilisation des données
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Les informations que nous collectons sont utilisées pour :</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Traiter vos commandes et fournir nos services</li>
                <li>Améliorer notre site web et l'expérience utilisateur</li>
                <li>Communiquer avec vous concernant vos commandes ou demandes</li>
                <li>Vous envoyer des informations sur nos produits, services ou promotions (si vous y avez consenti)</li>
                <li>Se conformer aux obligations légales et réglementaires</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="text-ortho-blue" />
                Protection des données
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre tout 
                accès non autorisé, modification, divulgation ou destruction.
              </p>
              <p className="mb-4">
                Vos données personnelles sont conservées pendant la durée nécessaire à la réalisation des finalités pour 
                lesquelles elles ont été collectées, sauf si une durée de conservation plus longue est requise ou autorisée par la loi.
              </p>
              <p>
                Nous ne partageons pas vos données avec des tiers, sauf lorsque cela est nécessaire pour traiter vos commandes 
                (prestataires de paiement, transporteurs) ou si nous y sommes légalement tenus.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-ortho-blue" />
                Vos droits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Conformément à la législation applicable, vous disposez des droits suivants :</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Droit d'accès à vos données personnelles</li>
                <li>Droit de rectification des données inexactes</li>
                <li>Droit à l'effacement de vos données (droit à l'oubli)</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit d'opposition au traitement de vos données</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, veuillez nous contacter à l'adresse e-mail suivante : 
                <a href="mailto:espamed20800400@gmail.com" className="text-ortho-blue hover:underline">
                  espamed20800400@gmail.com
                </a>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Modifications de notre politique
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. 
                Toute modification sera publiée sur cette page avec une date de mise à jour.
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

export default Confidentialite;
