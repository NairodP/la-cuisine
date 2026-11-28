import { LigneCommande, borner, formaterTotal, lignesCommande, totalCommande } from './commande';
import { InfosClient, construireChamps, construireMailto } from './commande.service';
import { CATALOGUE, Produit } from './produits';

const modele = CATALOGUE[0].produits[0];
const avecPrix: Produit = { ...modele, id: 'a', nom: 'Tarte', prix: 10 };
const sansPrix: Produit = { ...modele, id: 'b', nom: 'Terrine', prix: null };

const client: InfosClient = {
  nom: 'Jeanne Martin',
  email: 'jeanne@example.fr',
  telephone: '0612345678',
  mode: 'retrait',
  adresse: '',
  date: '2030-05-17',
  commentaire: '',
  piege: '',
};

describe('commande', () => {
  it('borne les quantités entre 0 et le maximum', () => {
    expect(borner(-3)).toBe(0);
    expect(borner(4.9)).toBe(4);
    expect(borner(1000)).toBe(99);
    expect(borner(Number.NaN)).toBe(0);
  });

  it('ignore les produits sans quantité', () => {
    const lignes = lignesCommande([avecPrix, sansPrix], { a: 2 });
    expect(lignes.map((l) => l.produit.id)).toEqual(['a']);
  });

  it('affiche --€ tant qu’aucun prix n’est connu, puis un total partiel', () => {
    const seulSansPrix = lignesCommande([avecPrix, sansPrix], { b: 1 });
    expect(formaterTotal(totalCommande(seulSansPrix))).toBe('--€');

    const mixte = lignesCommande([avecPrix, sansPrix], { a: 2, b: 1 });
    expect(totalCommande(mixte)).toEqual({ montant: 20, incomplet: true });
    expect(formaterTotal(totalCommande(mixte))).toContain('+');
  });

  describe('e-mail de commande', () => {
    const lignes: LigneCommande[] = lignesCommande([avecPrix, sansPrix], { a: 2, b: 1 });

    it('liste un produit par champ, dans l’ordre', () => {
      const champs = construireChamps(client, lignes);
      const cles = Object.keys(champs);
      expect(cles.indexOf('1. Tarte')).toBeLessThan(cles.indexOf('2. Terrine'));
      expect(cles.at(-1)).toBe('Total estimé');
      expect(champs['email']).toBe(client.email);
      expect(champs['Adresse de livraison']).toBeUndefined();
    });

    it('ajoute l’adresse uniquement pour une livraison', () => {
      const champs = construireChamps({ ...client, mode: 'livraison', adresse: '1 rue X' }, lignes);
      expect(champs['Adresse de livraison']).toBe('1 rue X');
    });

    it('prépare un lien mail de secours contenant la commande', () => {
      const lien = decodeURIComponent(construireMailto(client, lignes));
      expect(lien.startsWith('mailto:')).toBe(true);
      expect(lien).toContain('Tarte');
    });
  });
});
