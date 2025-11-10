
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Clock, Award, Shield, Truck, Building, Users, FileText, Phone } from "lucide-react";

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-ortho-blue-light/10 py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-ortho-blue-dark mb-6">À propos d'espace medical</h1>
              <p className="text-xl text-ortho-gray-dark">
                Votre partenaire de confiance en matériel orthopédique professionnel depuis plus de 30 ans.
              </p>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-ortho-blue-dark mb-6">Notre Histoire</h2>
                <p className="text-ortho-gray-dark mb-4">
                Espace Médical est une entreprise tunisienne spécialisée dans la distribution en gros d'articles orthopédiques. 
                Fondée en 1995 par M. Lotfi Chaabouni, la société s'est imposée comme un acteur majeur dans le domaine de l'orthopédie 
                en Tunisie. <br /><br />
                Depuis sa création, Espace Médical s'est engagée à fournir des produits orthopédiques de haute qualité, 
                répondant aux normes internationales et aux besoins spécifiques des professionnels de santé et des patients. <br /><br />
                Grâce à une expertise approfondie et une connaissance pointue du secteur, l'entreprise propose une large gamme de dispositifs orthopédiques, incluant des prothèses, 
                des orthèses, des attelles et divers équipements de rééducation.<br /><br />
                L'entreprise collabore étroitement avec des fabricants renommés et des professionnels de la santé pour 
                assurer une sélection rigoureuse des produits, garantissant ainsi efficacité et confort aux utilisateurs finaux. <br /><br />
                Cette approche centrée sur la qualité et l'innovation a permis à Espace Médical de bâtir une réputation solide et 
                de fidéliser une clientèle diversifiée, composée d'hôpitaux, de cliniques, de cabinets médicaux et de pharmacies à 
                travers tout le pays. <br /><br />
                Consciente des évolutions technologiques et des besoins croissants du marché, Espace Médical envisage d'étendre ses activités en lançant prochainement une plateforme e-commerce dédiée aux articles orthopédiques. Cette initiative vise à faciliter l'accès aux produits pour les professionnels de santé et les particuliers, en offrant une expérience d'achat en ligne simple, sécurisée et efficace.
                Espace Médical se distingue par son engagement envers la qualité, son expertise sectorielle et sa volonté constante d'innover pour mieux servir ses clients et contribuer au bien-être des patients en Tunisie. 
                </p>
                <p className="text-ortho-gray-dark mb-4">
                  Depuis notre création, nous avons grandi pour devenir un leader dans la distribution de matériel orthopédique pour les professionnels de santé et les revendeurs à travers toute la France et l'Europe.
                </p>
                <p className="text-ortho-gray-dark">
                  Notre engagement envers l'excellence, l'innovation et le service client exceptionnel reste au cœur de tout ce que nous faisons.
                </p>
              </div>
              <div className="bg-ortho-blue-light/10 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-ortho-blue-dark mb-6 flex justify-center">Nos Chiffres Clés</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-ortho-blue">5000+</p>
                    <p className="text-ortho-gray-dark">Clients satisfaits</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-ortho-blue">1500+</p>
                    <p className="text-ortho-gray-dark">Produits disponibles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-ortho-gray-light py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-ortho-blue-dark mb-6">Nos Valeurs</h2>
              <p className="text-ortho-gray-dark">
                Chez espace medical, nos valeurs guident chacune de nos actions et décisions. Nous sommes fiers de bâtir notre entreprise sur ces principes fondamentaux.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-ortho-blue-light/20 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Award className="text-ortho-blue h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-ortho-blue-dark mb-2">Excellence</h3>
                <p className="text-ortho-gray-dark">
                  Nous nous engageons à fournir uniquement des produits et services de la plus haute qualité.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-ortho-blue-light/20 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Shield className="text-ortho-blue h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-ortho-blue-dark mb-2">Intégrité</h3>
                <p className="text-ortho-gray-dark">
                  Nous agissons avec honnêteté, transparence et respect dans toutes nos interactions.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-ortho-blue-light/20 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Users className="text-ortho-blue h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-ortho-blue-dark mb-2">Collaboration</h3>
                <p className="text-ortho-gray-dark">
                  Nous travaillons en étroite collaboration avec les professionnels de santé pour répondre à leurs besoins.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-ortho-blue-light/20 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Truck className="text-ortho-blue h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-ortho-blue-dark mb-2">Fiabilité</h3>
                <p className="text-ortho-gray-dark">
                  Nous tenons nos promesses et livrons toujours à temps avec un service irréprochable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team/Company Info */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-ortho-blue-dark mb-6">Notre Entreprise</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-ortho-blue-light/20 p-2 rounded-full mr-4 mt-1">
                      <Building className="text-ortho-blue h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-ortho-blue-dark mb-1">Siège Social</h3>
                      <p className="text-ortho-gray-dark">
                        1 Rue Taieb Charfi <br />
                        3000 Sfax, Tunisie
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-ortho-blue-light/20 p-2 rounded-full mr-4 mt-1">
                      <Phone className="text-ortho-blue h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-ortho-blue-dark mb-1">Contact</h3>
                      <p className="text-ortho-gray-dark">
                        Téléphone: +216 247 747<br />
                        Email: espamed20800400@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-ortho-blue-light/20 p-2 rounded-full mr-4 mt-1">
                      <Clock className="text-ortho-blue h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-ortho-blue-dark mb-1">Horaires</h3>
                      <p className="text-ortho-gray-dark">
                        Lundi - Vendredi: 8h00 - 17h00<br />
                        Samedi: 8h00 - 13h00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-ortho-blue-dark mb-6">Notre Engagement</h2>
                <p className="text-ortho-gray-dark mb-4">
                  espace medical s'engage à fournir aux professionnels de la santé et aux revendeurs des produits orthopédiques qui répondent aux normes de qualité les plus élevées. Nous sélectionnons méticuleusement chaque article de notre catalogue pour garantir sa durabilité, son efficacité et sa conformité aux réglementations européennes en vigueur.
                </p>
                <p className="text-ortho-gray-dark mb-4">
                  Notre équipe d'experts travaille en étroite collaboration avec les fabricants pour assurer l'innovation constante et l'amélioration de nos produits. Nous nous tenons informés des dernières avancées technologiques dans le domaine orthopédique pour vous offrir des solutions à la pointe.
                </p>
                <p className="text-ortho-gray-dark">
                  Votre satisfaction est notre priorité absolue. Nous nous efforçons de fournir un service client exceptionnel, des conseils personnalisés et une livraison rapide pour vous permettre de vous concentrer sur ce qui compte le plus : la santé et le bien-être de vos patients.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
