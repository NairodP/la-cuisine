import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { COMMANDE_CONFIG } from './commande.config';
import {
  LigneCommande,
  formaterPrix,
  formaterTotal,
  libelleLigne,
  nombreArticles,
  totalCommande,
} from './commande';
import { SITE } from './site.config';

export type ModeReception = 'retrait' | 'livraison';

export interface InfosClient {
  nom: string;
  email: string;
  telephone: string;
  mode: ModeReception;
  adresse: string;
  /** Date souhaitée au format AAAA-MM-JJ. */
  date: string;
  commentaire: string;
  /** Champ piège pour les robots : doit rester vide. */
  piege: string;
}

interface ReponseFormSubmit {
  success: boolean | string;
  message?: string;
}

export function formaterDate(dateIso: string): string {
  const date = new Date(`${dateIso}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateIso;
  }
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Construit les champs envoyés à FormSubmit. Le gabarit « table » affiche un champ par ligne :
 * un produit par ligne dans l’e-mail reçu.
 */
export function construireChamps(
  client: InfosClient,
  lignes: readonly LigneCommande[],
): Record<string, string> {
  const total = totalCommande(lignes);
  const champs: Record<string, string> = {
    _subject: `Nouvelle commande de ${client.nom} (${nombreArticles(lignes)} article(s))`,
    _template: 'table',
    _captcha: 'false',
    _honey: client.piege,
    Nom: client.nom,
    // Le champ « email » est utilisé par FormSubmit comme adresse de réponse.
    email: client.email,
    Téléphone: client.telephone,
    'Mode de réception': client.mode === 'livraison' ? 'Livraison' : 'Retrait sur place',
  };

  if (client.mode === 'livraison') {
    champs['Adresse de livraison'] = client.adresse;
  }
  champs['Date souhaitée'] = formaterDate(client.date);
  if (client.commentaire.trim()) {
    champs['Commentaire'] = client.commentaire.trim();
  }

  lignes.forEach((ligne, index) => {
    champs[`${index + 1}. ${ligne.produit.nom}`] =
      `${libelleLigne(ligne)} = ${formaterPrix(ligne.sousTotal)}`;
  });

  champs['Total estimé'] = formaterTotal(total);
  return champs;
}

/** Lien de secours : ouvre le logiciel de messagerie du client avec la commande pré-remplie. */
export function construireMailto(client: InfosClient, lignes: readonly LigneCommande[]): string {
  const detail = lignes
    .map((ligne) => `- ${ligne.produit.nom} : ${libelleLigne(ligne)}`)
    .join('\n');
  const corps = [
    'Bonjour,',
    '',
    'Je souhaite passer la commande suivante :',
    detail,
    '',
    `Total estimé : ${formaterTotal(totalCommande(lignes))}`,
    `Date souhaitée : ${formaterDate(client.date)}`,
    `Réception : ${client.mode === 'livraison' ? `livraison, ${client.adresse}` : 'retrait sur place'}`,
    '',
    `${client.nom} - ${client.telephone}`,
  ].join('\n');

  return `mailto:${SITE.email}?subject=${encodeURIComponent('Commande')}&body=${encodeURIComponent(corps)}`;
}

@Injectable({ providedIn: 'root' })
export class CommandeService {
  private readonly http = inject(HttpClient);

  async envoyer(client: InfosClient, lignes: readonly LigneCommande[]): Promise<void> {
    const reponse = await firstValueFrom(
      this.http.post<ReponseFormSubmit>(
        `${COMMANDE_CONFIG.endpoint}${COMMANDE_CONFIG.destinataire}`,
        construireChamps(client, lignes),
        { headers: { Accept: 'application/json' } },
      ),
    );

    if (reponse.success !== true && reponse.success !== 'true') {
      throw new Error(reponse.message ?? 'Envoi refusé');
    }
  }
}
