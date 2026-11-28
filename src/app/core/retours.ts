export interface Retour {
  readonly texte: string;
  readonly auteur?: string;
  readonly prestation?: string;
}

// Retours reçus, à renseigner avant la mise en ligne. Tant que la liste est vide, la section reste masquée.
export const RETOURS: readonly Retour[] = [
  {
    texte:
      'Nous avons commandé pour l’occasion d’un anniversaire deux pâtes en croûte, un pâté en croûte de canard et la pâte en croûte Le Cheveugus, ainsi que des blinis aux crevettes. Nous avons été agréablement surpris par la présentation, et le goût était lui aussi au rendez-vous. Je recommande vivement LA Cuisine. Merci aux chefs !',
  },
  { texte: 'Validé par toute la famille !!' },
  {
    texte:
      'Bonjour, nous tenions à vous féliciter pour cet excellent repas ! Vraiment bravo ! Tout le monde a été conquis ! Merci encore pour votre disponibilité. À très bientôt.',
  },
  {
    texte:
      'Bonsoir Léa, toutes les familles se sont régalées et vous mettent un 20/20 pour la qualité, la quantité et surtout pour avoir fait un travail remarquable. Merci infiniment et une très bonne année 2025 avec de beaux projets !',
  },
  {
    texte:
      'Coucou Léa ! On s’est régalé avec votre repas, que de compliments ! C’était copieux et délicieux. Mention spéciale pour la crème anglaise !',
  },
  {
    texte:
      'Bonjour ! Désolée, je n’avais pas encore pris le temps de vous envoyer un petit message ! C’était parfait ! Présentation soignée et délicieuse ! Tout le monde a apprécié, merci à tous les deux ! Nous gardons l’adresse. Au plaisir et belle continuation à vous !',
  },
  {
    texte:
      'Bonjour à vous, bravo ! Nous nous sommes régalés à tout niveau. C’était vraiment super bon et en quantité suffisante ! Merci pour les conseils de réchauffage, vraiment bravo, merci ! Je mettrai un avis Google après mon boulot.',
  },
  { texte: 'Bonjour à tous les deux, merci pour les gâteaux, nous nous sommes régalés !' },
  {
    texte:
      'Quel bon repas pour la Saint-Valentin ! Tout était parfait ! On a apprécié les saveurs et la présentation ! « LA Cuisine » est prête à faire exploser les papilles ! C’était trop bon, félicitations à vous !',
  },
  { texte: 'C’était délicieux, merci beaucoup pour ce bon moment !' },
  {
    texte:
      'Un vrai délice pour les papilles ! On s’est régalé en Belgique avec cette tourte ardennaise revisitée. Bonne continuation !',
  },
  {
    texte:
      'Petit retour : c’était très bon, copieux, et quelle présentation soignée ! Merci encore et bonne soirée.',
  },
];
