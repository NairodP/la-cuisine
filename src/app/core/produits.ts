import { PHOTOS } from './photos';

type Photo = (typeof PHOTOS)[keyof typeof PHOTOS];

export interface Produit {
  id: string;
  nom: string;
  description: string;
  /** Unité de vente affichée sous le nom, par exemple « la pièce ». */
  unite: string;
  /** Prix en euros. `null` tant que le tarif n’est pas défini (affiché « --€ »). */
  prix: number | null;
  photo: Photo;
}

export interface CategorieProduits {
  id: string;
  titre: string;
  produits: readonly Produit[];
}

// Catalogue provisoire : noms, descriptions et prix sont à remplacer par ceux de Léa et Arnaud.
export const CATALOGUE: readonly CategorieProduits[] = [
  {
    id: 'sale',
    titre: 'Salé',
    produits: [
      {
        id: 'terrine-maison',
        nom: 'Terrine maison',
        description: 'Notre terrine du moment, à partager ou à offrir.',
        unite: 'la terrine',
        prix: null,
        photo: PHOTOS.terrines,
      },
      {
        id: 'plateau-canapes',
        nom: 'Plateau de canapés',
        description: 'Une sélection de canapés pour l’apéritif.',
        unite: 'le plateau',
        prix: null,
        photo: PHOTOS.canapes,
      },
      {
        id: 'bouchees-bacon',
        nom: 'Bouchées au bacon',
        description: 'Des bouchées croustillantes, servies sur cuillère.',
        unite: 'le plateau',
        prix: null,
        photo: PHOTOS.bouchees,
      },
      {
        id: 'choux-tartelettes',
        nom: 'Choux et tartelettes',
        description: 'Choux garnis et tartelettes salées pour un buffet.',
        unite: 'le plateau',
        prix: null,
        photo: PHOTOS.choux,
      },
    ],
  },
  {
    id: 'sucre',
    titre: 'Sucré',
    produits: [
      {
        id: 'tarte-fraises',
        nom: 'Tarte fraises et framboises',
        description: 'Une tarte garnie de fruits rouges et de crème fouettée.',
        unite: 'la tarte',
        prix: null,
        photo: PHOTOS.fraises,
      },
      {
        id: 'entremet-pistache',
        nom: 'Entremet chocolat pistache',
        description: 'Un entremet gourmand au chocolat et à la pistache.',
        unite: 'l’entremet',
        prix: null,
        photo: PHOTOS.pistache,
      },
      {
        id: 'tarte-noix',
        nom: 'Tarte aux noix caramélisées',
        description: 'Une tarte aux noix, nappée de caramel.',
        unite: 'la tarte',
        prix: null,
        photo: PHOTOS.noix,
      },
      {
        id: 'verrines-caramel',
        nom: 'Verrines caramel et noisettes',
        description: 'Des verrines gourmandes au caramel et aux noisettes.',
        unite: 'la verrine',
        prix: null,
        photo: PHOTOS.verrines,
      },
    ],
  },
];
