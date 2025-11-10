
import React from 'react';
import { ArrowLeft, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const MentionsLegales = () => {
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
          <h1 className="text-3xl font-bold mb-2">Mentions Légales</h1>
          <div className="h-1 w-20 bg-ortho-blue-light mb-8"></div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Informations légales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Raison sociale</h3>
                  <p>Espace Médical SARL</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Siège social</h3>
                  <p>1 Rue Taieb Charfi, 3000 Sfax, Tunisie</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Directeur de la publication</h3>
                  <p>Lotfi CHAABOUNI</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-ortho-blue" />
                Hébergement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Ce site est hébergé par :</p>
              <div className="space-y-2">
                <p><strong>HOSTINGER operations, UAB</strong></p>
                <p>Švitrigailos str.</p>
                <p>34, Vilnius 03230 Lithuania</p>
                <p>Tél: +37064503378</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-ortho-blue" />
                Conditions d'utilisation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                L'utilisation du site espace-medical.com implique l'acceptation pleine et entière des conditions générales d'utilisation décrites ci-après.
              </p>
              <p className="mb-4">
                Ces conditions d'utilisation sont susceptibles d'être modifiées ou complétées à tout moment, les utilisateurs du site sont donc invités à les consulter de manière régulière.
              </p>
              <p>
                Ce site est normalement accessible à tout moment aux utilisateurs. Une interruption pour raison de maintenance technique peut être toutefois décidée par ESPACE MEDICAL.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-ortho-blue" />
                Propriété intellectuelle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                ESPACE MEDICAL est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes, sons, logiciels, etc.
              </p>
              <p>
                Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable d'ESPACE MEDICAL.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MentionsLegales;
