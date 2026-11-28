export const SITE = {
  nom: 'LA Cuisine',
  // Domaine de production à renseigner avant la mise en ligne.
  url: 'https://www.la-cuisine.fr',
  ville: 'Cheveuges',
  departement: 'Ardennes',
  description:
    'Traiteur à Cheveuges dans les Ardennes : cuisine faite maison, produits locaux et de saison, pour vos mariages, séminaires et repas d’entreprise.',
  telephoneAffiche: '06.09.63.10.19',
  telephoneLien: '+33609631019',
  email: 'laqc.cuisine08@gmail.com',
  instagramPseudo: '@la.cuisine08',
  instagramUrl: 'https://www.instagram.com/la.cuisine08/',
  rayonLivraisonKm: 45,
} as const;

export const DONNEES_STRUCTUREES_ENTREPRISE = {
  '@context': 'https://schema.org',
  '@type': 'Caterer',
  name: SITE.nom,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/images/hero-paysage-1200.webp`,
  logo: `${SITE.url}/images/logo-la-cuisine.webp`,
  telephone: SITE.telephoneLien,
  email: SITE.email,
  sameAs: [SITE.instagramUrl],
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.ville,
    addressRegion: SITE.departement,
    addressCountry: 'FR',
  },
  areaServed: {
    '@type': 'GeoCircle',
    name: `Rayon de ${SITE.rayonLivraisonKm} km autour de ${SITE.ville}`,
    geoRadius: SITE.rayonLivraisonKm * 1000,
  },
} as const;
