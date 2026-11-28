// Réglages de l’envoi des commandes via FormSubmit (https://formsubmit.co), un service gratuit
// qui transforme une requête du site en e-mail, sans serveur à maintenir.
export const COMMANDE_CONFIG = {
  // Adresse de test. À remplacer par l’adresse de LA Cuisine (ou par l’identifiant masqué fourni
  // par FormSubmit après la première activation, pour ne plus afficher l’adresse dans le code).
  destinataire: 'dorianpernot@gmail.com',
  endpoint: 'https://formsubmit.co/ajax/',
} as const;
