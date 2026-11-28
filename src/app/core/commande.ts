import { Produit } from './produits';

export const QUANTITE_MAX = 99;

export type Quantites = Readonly<Record<string, number>>;

export interface LigneCommande {
  produit: Produit;
  quantite: number;
  /** `null` si le prix du produit n’est pas encore défini. */
  sousTotal: number | null;
}

export interface TotalCommande {
  montant: number;
  /** Vrai si au moins une ligne n’a pas de prix : le montant est alors partiel. */
  incomplet: boolean;
}

export function borner(quantite: number): number {
  if (!Number.isFinite(quantite)) {
    return 0;
  }
  return Math.min(QUANTITE_MAX, Math.max(0, Math.trunc(quantite)));
}

export function formaterPrix(prix: number | null): string {
  if (prix === null) {
    return '--€';
  }
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(prix);
}

export function lignesCommande(
  produits: readonly Produit[],
  quantites: Quantites,
): LigneCommande[] {
  return produits
    .filter((produit) => (quantites[produit.id] ?? 0) > 0)
    .map((produit) => {
      const quantite = quantites[produit.id];
      return {
        produit,
        quantite,
        sousTotal: produit.prix === null ? null : produit.prix * quantite,
      };
    });
}

export function totalCommande(lignes: readonly LigneCommande[]): TotalCommande {
  return lignes.reduce<TotalCommande>(
    (total, ligne) => ({
      montant: total.montant + (ligne.sousTotal ?? 0),
      incomplet: total.incomplet || ligne.sousTotal === null,
    }),
    { montant: 0, incomplet: false },
  );
}

/** Texte du total : « --€ » tant qu’aucun prix n’est connu, sinon le montant (partiel signalé par « + »). */
export function formaterTotal(total: TotalCommande): string {
  if (total.incomplet && total.montant === 0) {
    return '--€';
  }
  return total.incomplet ? `${formaterPrix(total.montant)} + …` : formaterPrix(total.montant);
}

export function nombreArticles(lignes: readonly LigneCommande[]): number {
  return lignes.reduce((somme, ligne) => somme + ligne.quantite, 0);
}

export function libelleLigne(ligne: LigneCommande): string {
  return `${ligne.quantite} × ${formaterPrix(ligne.produit.prix)}`;
}
