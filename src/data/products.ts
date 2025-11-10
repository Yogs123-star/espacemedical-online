
import { Product } from "../types/Product";
import { fetchProductsFromSheet } from "../utils/sheetFetcher";

// Initial featured products data
export const initialFeaturedProducts: Product[] = [
  {
    id: 1,
    name: "Matelas à eau anti-escarres",
    description: "Matelas orthopédique à eau pour prévention des escarres.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711154/products/Matelas à eau anti-escarres.jpg",
    price: "Sur demande",
    category: "Matelas médicaux"
  },
  {
    id: 2,
    name: "Matelas à air alternant anti-escarres",
    description: "Matelas en PVC médical avec cellules à gonflage alterné, limite les points de pression.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711155/products/Matelas à air alternant anti-escarres.jpg",
    price: "Sur demande",
    category: "Matelas médicaux"
  },
  {
    id: 3,
    name: "Gants stériles en latex (tailles 7, 7.5, 8)",
    description: "Gants stériles anatomiques en latex naturel, non poudrés, usage médical.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711155/products/Gants stériles en latex %28tailles 7%2C 7.5%2C 8%29.jpg",
    price: "Sur demande",
    category: "Équipements médicaux"
  },
  {
    id: 4,
    name: "Masque aérosol pédiatrique",
    description: "Masque en PVC ergonomique pédiatrique, pour traitements par nébulisation.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711156/products/Masque aérosol pédiatrique.jpg",
    price: "Sur demande",
    category: "Équipements médicaux"
  },
];

// Initial full product catalog
export const initialAllProducts: Product[] = [
  ...initialFeaturedProducts,
  {
    id: 5,
    name: "Masque aérosol adulte",
    description: "Masque adulte en vinyle transparent avec raccord standard pour nébulisation.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711156/products/Masque aérosol adulte.jpg",
    price: "Sur demande",
    category: "Équipements médicaux"
  },
  {
    id: 6,
    name: "Bouillotte thermoplastique 2 litres",
    description: "Bouillotte 2L thermoplastique avec housse lavable, pour douleurs musculaires.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711157/products/Bouillotte thermoplastique 2 litres.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 11,
    name: "Pavelic Blanc (T2,T3)",
    description: "Orthèse poignet légère pour entorses et post-opératoire, tailles T2 et T3.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711158/products/Pavelic Blanc %28T2%2CT3%29.png",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 12,
    name: "Langeage d'abduction (S,M,L)",
    description: "Orthèse d'abduction des hanches, prévention dysplasies chez nourrisson.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711159/products/Langeage d%27abduction %28S%2CM%2CL%29.gif",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 13,
    name: "Écharpe berceau (S,M,L,XL)",
    description: "Écharpe de soutien du bras avec épaulière réglable, confortable.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711160/products/Écharpe berceau %28S%2CM%2CL%2CXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 14,
    name: "Attelle anti-épicondylite (M,L,XL)",
    description: "Coudière pour traitement épicondylite (tennis elbow), efficace et confortable.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711161/products/Attelle anti-épicondylite %28M%2CL%2CXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 15,
    name: "Attelle de nuit pour hallux valgus (D+G)",
    description: "Orthèse nocturne réalignant l'hallux valgus, adaptée aux deux pieds.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711162/products/Attelle de nuit pour hallux valgus %28D%2BG%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 16,
    name: "Hallux valgus articulé universel",
    description: "Orthèse articulée quotidienne pour correction dynamique hallux valgus.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711162/products/Hallux valgus articulé universel.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 17,
    name: "Semelle silicone (XS à XL)",
    description: "Semelles en silicone médical réduisant pression plantaire, confort accru.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711163/products/Semelle silicone %28XS à XL%29.jpg",
    price: "Sur demande",
    category: "Articles en silicone"
  },
  {
    id: 18,
    name: "Talonnettes silicone (M,L)",
    description: "Talonnettes orthopédiques en silicone amortissant chocs, réduisant douleur.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711164/products/Talonnettes silicone %28M%2CL%29.jpg",
    price: "Sur demande",
    category: "Articles en silicone"
  },
  {
    id: 19,
    name: "Short Néoprène Long (S à XXXL)",
    description: "Short médical long en néoprène améliorant circulation et récupération.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711165/products/Short Néoprène Long %28S à XXXL%29.jpg",
    price: "Sur demande",
    category: "Vêtements médicaux"
  },
  {
    id: 20,
    name: "Ceinture Néoprène 20 cm",
    description: "Ceinture abdominale néoprène soutenant lombaires, hauteur 20 cm.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711165/products/Ceinture Néoprène 20 cm.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 21,
    name: "Ceinture Néoprène Large 30 cm",
    description: "Ceinture lombaire large en néoprène avec renfort rigide pour soutien renforcé et soulagement lombaire.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711166/products/Ceinture Néoprène Large 30 cm.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 22,
    name: "Poignet Néoprène (S, M, L)",
    description: "Support poignet en néoprène léger, compression douce, maintien de chaleur, idéal pour récupération musculaire.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711167/products/Poignet Néoprène %28S%2C M%2C L%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 23,
    name: "Bustier Néoprène (M, L, XL)",
    description: "Bustier de soutien en néoprène, maintien thoracique optimal et amélioration de la posture pendant l’effort.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711167/products/Bustier Néoprène %28M%2C L%2C XL%29.jpg",
    price: "Sur demande",
    category: "Vêtements médicaux"
  },
  {
    id: 24,
    name: "Gilet Débardeur Néoprène",
    description: "Débardeur en néoprène médical favorisant maintien musculaire et récupération rapide du torse.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711168/products/Gilet Débardeur Néoprène.jpg",
    price: "Sur demande",
    category: "Vêtements médicaux"
  },
  {
    id: 25,
    name: "Bandoulière à Bretelle",
    description: "Bandoulière orthopédique avec bretelle réglable, soutien post-blessure pour épaule et bras.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711169/products/Bandoulière à Bretelle.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 26,
    name: "Oreiller Ergonomique Classique",
    description: "Oreiller ergonomique avec mousse à mémoire de forme, soutenant cervicales et réduisant douleurs.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711170/products/Oreiller Ergonomique Classique.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 27,
    name: "Coussin Bébé Petit Modèle",
    description: "Coussin adapté aux bébés, soutien doux, favorisant sommeil et position idéale.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711171/products/Coussin Bébé Petit Modèle.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 28,
    name: "Coussin Lombaire Ergonomique",
    description: "Coussin ergonomique pour le bas du dos, adapté au bureau et voiture, soulageant douleurs lombaires.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711171/products/Coussin Lombaire Ergonomique.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 29,
    name: "Coussin Orthopédique",
    description: "Coussin orthopédique multifonction avec mousse mémoire de forme, idéal posture et soulagement des douleurs.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711172/products/Coussin Orthopédique.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 30,
    name: "Oreiller Cervical Viva Santé",
    description: "Oreiller cervical anatomique, favorisant relaxation musculaire et réduction douleurs cervicales.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711173/products/Oreiller Cervical Viva Santé.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 31,
    name: "Oreiller Cervical Haute Résilience",
    description: "Oreiller cervical haute densité, soutien cervical ferme pour soulager tensions musculaires et vertébrales.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711174/products/Oreiller Cervical Haute Résilience.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 32,
    name: "Coussin Anti-Reflux Bébé",
    description: "Plan incliné anti-reflux pour bébés, réduisant régurgitations et améliorant le sommeil.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711176/products/Coussin Anti-Reflux Bébé.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 33,
    name: "Coussin Rond Percé",
    description: "Coussin rond évidé pour soulagement douleurs coccygiennes, hémorroïdes et prévention escarres.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711177/products/Coussin Rond Percé.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 34,
    name: "Coussin Coccyx",
    description: "Coussin orthopédique spécial coccyx, réduit pression en position assise prolongée.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711178/products/Coussin Coccyx.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 35,
    name: "Coussin de Positionnement Entre Jambes",
    description: "Coussin en mousse à mémoire de forme pour alignement du bassin et réduction douleurs nocturnes.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711179/products/Coussin de Positionnement Entre Jambes.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 36,
    name: "Oreiller de Voyage",
    description: "Oreiller cervical compact en mousse à mémoire, soutien optimal lors de déplacements.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743718108/Oreiller_de_Voyage_zk0dbd.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 37,
    name: "Coussin Orthopédique à Ressort",
    description: "Coussin orthopédique renforcé avec ressorts internes, soulageant points de pression en position assise.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711181/products/Coussin Orthopédique à Ressort.png",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 38,
    name: "Coussin BBL Liposuccion",
    description: "Coussin spécifique postopératoire pour lifting brésilien des fesses, évitant pression sur zones traitées.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711182/products/Coussin BBL Liposuccion.jpg",
    price: "Sur demande",
    category: "Confort"
  },
  {
    id: 39,
    name: "Talonnière Anti-Escarre Équinisme",
    description: "Talonnière orthopédique pour prévention escarres et correction équinisme du pied.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711183/products/Talonnière Anti-Escarre Équinisme.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 40,
    name: "Attache Mains Adulte",
    description: "Attaches médicales sécurisées pour mains, immobilisation efficace et confortable.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711184/products/Attache Mains Adulte.jpg",
    price: "Sur demande",
    category: "Équipements médicaux"
  },
  {
    id: 41,
    name: "Attache Pieds Adulte",
    description: "Attaches médicales sécurisées pour pieds, conçues pour immobiliser en douceur lors des soins médicaux.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711184/products/Attache Pieds Adulte.jpg",
    price: "Sur demande",
    category: "Équipements médicaux"
  },
  {
    id: 42,
    name: "Contention Coude au Corps (M, L, XL, XXL)",
    description: "Orthèse de contention immobilisant le coude contre le corps, pour récupération post-opératoire ou traumatique.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711185/products/Contention Coude au Corps %28M%2C L%2C XL%2C XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 43,
    name: "Contention Coude en Abduction 60°",
    description: "Orthèse de coude avec coussin d'abduction à 60°, idéal après chirurgie de l'épaule.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711186/products/Contention Coude en Abduction 60°.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 44,
    name: "Contention Coude en Abduction 30°",
    description: "Orthèse de coude immobilisant à 30° d'abduction pour récupération sécurisée après intervention chirurgicale.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711186/products/Contention Coude en Abduction 30°.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 47,
    name: "Attelle de Stack IPD avec attache",
    description: "Attelle IPD thermoformable avec attache intégrée, pour stabilisation renforcée du doigt.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711187/products/Attelle de Stack IPD avec attache.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 48,
    name: "Attelle de Stack IPP avec attache",
    description: "Attelle IPP rigide avec attache, assurant immobilisation stable et confortable du doigt.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711188/products/Attelle de Stack IPP avec attache.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 49,
    name: "Attelle à Genou Universelle (55 cm, 65 cm)",
    description: "Attelle universelle pour genou, avec ajustements multiples, idéale post-opératoire ou traumatique.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711189/products/Attelle à Genou Universelle %2855 cm%2C 65 cm%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 50,
    name: "Attelle à Genou Courte (S à XXL)",
    description: "Attelle genou courte, stabilisation efficace avec maintien des ligaments latéraux, confortable et discrète.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711190/products/Attelle à Genou Courte %28S à XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 51,
    name: "Attelle de Cheville",
    description: "Attelle rigide pour cheville, soutien post-traumatique, ajustement anatomique confortable.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711191/products/Attelle de Cheville.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 52,
    name: "Attelle Claviculaire en Huit (S à XL)",
    description: "Orthèse claviculaire en forme de huit, ajustement dorsal, soulage douleurs et favorise guérison des fractures claviculaires.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711192/products/Attelle Claviculaire en Huit %28S à XL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 53,
    name: "Attelle de Poignet Velcro (T2, T3, T4)",
    description: "Orthèse de poignet avec fermeture velcro, stabilisation efficace après traumatisme ou tendinite.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711193/products/Attelle de Poignet Velcro %28T2%2C T3%2C T4%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 54,
    name: "Attelle de Pouce (T2 à T5)",
    description: "Orthèse stabilisante pour le pouce, bilatérale (droite et gauche), avec ajustement précis.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711194/products/Attelle de Pouce %28T2 à T5%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 55,
    name: "Attelle Pouce et Poignet Velcro (T2, T3, T4)",
    description: "Orthèse combinée pouce et poignet, fermeture velcro, idéale pour entorses complexes.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711195/products/Attelle Pouce et Poignet Velcro %28T2%2C T3%2C T4%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 56,
    name: "Chaussure de Plâtre (M, L)",
    description: "Chaussure protectrice pour plâtre, facilitant marche avec sécurité et confort.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711196/products/Chaussure de Plâtre %28M%2C L%29.png",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 57,
    name: "Chaussure de Barouk (M, L)",
    description: "Chaussure orthopédique Barouk, réduisant pression avant-pied post-chirurgie.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711198/products/Chaussure de Barouk %28M%2C L%29.png",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 58,
    name: "Chaussure Barouk Décharge Talon (M, L)",
    description: "Chaussure Barouk spéciale pour décharge talon, adaptée récupération postopératoire.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711199/products/Chaussure Barouk Décharge Talon %28M%2C L%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 59,
    name: "Genouillère Rotulienne Anatomic (M à XXL)",
    description: "Genouillère anatomique avec stabilisation rotulienne, support dynamique confortable.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711200/products/Genouillère Rotulienne Anatomic %28M à XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 60,
    name: "Genouillère Ligamentaire Anatomic (M à XXL)",
    description: "Genouillère ligamentaire anatomique renforcée, pour lésions ligamentaires modérées.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711201/products/Genouillère Ligamentaire Anatomic %28M à XXL%29.png",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 61,
    name: "Lombostar D9 (S à XXL)",
    description: "Ceinture dorsolombaire ajustable, offrant un soutien ciblé de la colonne vertébrale en cas de lombalgie.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711201/products/Lombostar D9 %28S à XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 62,
    name: "Ceinture Dorso-lombaire D6 (S à XXL)",
    description: "Orthèse complète pour soutien thoraco-lombaire, idéale pour douleurs chroniques ou post-opératoire.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711202/products/Ceinture Dorso-lombaire D6 %28S à XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 63,
    name: "Ceinture Thoracique (T2, T3, T4)",
    description: "Ceinture rigide pour immobilisation thoracique post-traumatique ou post-chirurgicale.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711203/products/Ceinture Thoracique %28T2%2C T3%2C T4%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 64,
    name: "Redresse Dos (S à XL)",
    description: "Correcteur de posture dorsal, aide à réaligner les épaules et améliorer la posture quotidienne.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711203/products/Redresse Dos %28S à XL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 65,
    name: "Redresse Dos Magnétique (M à XXL)",
    description: "Correcteur de posture magnétique, soutien dorsal avec effets relaxants et circulatoires.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711204/products/Redresse Dos Magnétique %28M à XXL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 66,
    name: "Redresse Dos Standard",
    description: "Correcteur dorsal simple avec sangles réglables, pour une posture améliorée au quotidien.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711205/products/Redresse Dos Standard.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 67,
    name: "Genouillère Universelle Magnétique",
    description: "Genouillère avec aimants intégrés, combinant stabilisation et thérapie magnétique pour douleurs articulaires.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711206/products/Genouillère Universelle Magnétique.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 68,
    name: "Genouillère Universelle",
    description: "Genouillère standard pour compression et maintien du genou lors d'activités physiques ou récupération.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711206/products/Genouillère Universelle.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 69,
    name: "Metacarpien (Standard)",
    description: "Orthèse métacarpienne stabilisant les 4e et 5e doigts, idéale après fracture du métacarpien.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711207/products/Metacarpien %28Standard%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  },
  {
    id: 70,
    name: "Attelle Anti-Épicondylite (M, L, XL)",
    description: "Attelle conçue pour soulager les douleurs liées aux tendinites du coude, avec insert de compression ciblée.",
    image: "https://res.cloudinary.com/dhvrkejt8/image/upload/v1743711208/products/Attelle Anti-Épicondylite %28M%2C L%2C XL%29.jpg",
    price: "Sur demande",
    category: "Orthèses"
  }
];

// Cached products from the Google Sheet
let cachedProducts: Product[] | null = null;
let cachedFeaturedProducts: Product[] | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Helper function to get products with fallback to initial data
async function getProductsWithFallback(): Promise<Product[]> {
  const now = Date.now();
  
  // If we have cached data that's recent enough, use it
  if (cachedProducts && (now - lastFetchTime < CACHE_DURATION)) {
    return cachedProducts;
  }
  
  try {
    const sheetProducts = await fetchProductsFromSheet();
    
    // If we got products from the sheet, update our cache
    if (sheetProducts && sheetProducts.length > 0) {
      cachedProducts = sheetProducts;
      lastFetchTime = now;
      return sheetProducts;
    }
    
    // If we couldn't get products from the sheet, fallback to initial data
    return initialAllProducts;
  } catch (error) {
    console.error("Error fetching products from sheet:", error);
    // On error, fallback to initial data
    return initialAllProducts;
  }
}

// Function to get featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  if (cachedFeaturedProducts && (Date.now() - lastFetchTime < CACHE_DURATION)) {
    return cachedFeaturedProducts;
  }
  
  try {
    const allProducts = await getProductsWithFallback();
    
    // Select featured products (first 4 products)
    cachedFeaturedProducts = allProducts.slice(0, 4);
    return cachedFeaturedProducts;
  } catch (error) {
    console.error("Error getting featured products:", error);
    return initialFeaturedProducts;
  }
}

// Function to get all products
export async function getAllProducts(): Promise<Product[]> {
  return getProductsWithFallback();
}
