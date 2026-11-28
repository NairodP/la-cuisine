import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  QUANTITE_MAX,
  Quantites,
  borner,
  formaterPrix,
  formaterTotal,
  libelleLigne,
  lignesCommande,
  nombreArticles,
  totalCommande,
} from '../../core/commande';
import { CommandeService, InfosClient, construireMailto } from '../../core/commande.service';
import { CATALOGUE } from '../../core/produits';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Photo } from '../../shared/photo';
import { RevealDirective } from '../../shared/reveal.directive';

type Statut = 'saisie' | 'envoi' | 'succes' | 'erreur';

const TELEPHONE_FRANCAIS = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;

function dateAVenir(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  const maintenant = new Date();
  const aujourdhui = [
    maintenant.getFullYear(),
    String(maintenant.getMonth() + 1).padStart(2, '0'),
    String(maintenant.getDate()).padStart(2, '0'),
  ].join('-');
  return control.value < aujourdhui ? { datePassee: true } : null;
}

function adresseSiLivraison(groupe: AbstractControl): ValidationErrors | null {
  const { mode, adresse } = groupe.value as { mode: string; adresse: string };
  return mode === 'livraison' && !adresse.trim() ? { adresseRequise: true } : null;
}

@Component({
  selector: 'app-commander',
  imports: [ReactiveFormsModule, RouterLink, Photo, RevealDirective],
  templateUrl: './commander.html',
  styleUrl: './commander.scss',
})
export class Commander {
  private readonly service = inject(CommandeService);
  private readonly document = inject(DOCUMENT);

  protected readonly site = SITE;
  protected readonly catalogue = CATALOGUE;
  protected readonly quantiteMax = QUANTITE_MAX;
  protected readonly formaterPrix = formaterPrix;
  protected readonly libelleLigne = libelleLigne;

  private readonly produits = CATALOGUE.flatMap((categorie) => categorie.produits);

  protected readonly quantites = signal<Quantites>({});
  protected readonly lignes = computed(() => lignesCommande(this.produits, this.quantites()));
  protected readonly nombreArticles = computed(() => nombreArticles(this.lignes()));
  protected readonly totalTexte = computed(() => formaterTotal(totalCommande(this.lignes())));

  protected readonly statut = signal<Statut>('saisie');
  protected readonly tentative = signal(false);
  protected readonly lienSecours = signal('');

  protected readonly formulaire = inject(FormBuilder).nonNullable.group(
    {
      nom: ['', [Validators.required, Validators.maxLength(80)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
      telephone: ['', [Validators.required, Validators.pattern(TELEPHONE_FRANCAIS)]],
      mode: ['retrait' as InfosClient['mode']],
      adresse: ['', Validators.maxLength(200)],
      date: ['', [Validators.required, dateAVenir]],
      commentaire: ['', Validators.maxLength(500)],
      consentement: [false, Validators.requiredTrue],
      piege: [''],
    },
    { validators: adresseSiLivraison },
  );

  protected readonly mode = toSignal(this.formulaire.controls.mode.valueChanges, {
    initialValue: this.formulaire.controls.mode.value,
  });

  constructor() {
    inject(SeoService).definir({
      titre: 'Commander nos incontournables',
      description:
        'Composez votre commande en ligne : sélectionnez vos produits et les quantités, puis envoyez-nous votre demande. Nous revenons vers vous pour la confirmer.',
      chemin: '/commander',
    });
  }

  protected quantite(id: string): number {
    return this.quantites()[id] ?? 0;
  }

  protected ajouter(id: string, delta: number): void {
    this.definir(id, this.quantite(id) + delta);
  }

  protected saisir(id: string, evenement: Event): void {
    const champ = evenement.target as HTMLInputElement;
    const valeur = borner(Number(champ.value));
    this.definir(id, valeur);
    // Réaffiche la valeur retenue (par exemple après une saisie hors limites).
    champ.value = String(valeur);
  }

  protected retirer(id: string): void {
    this.definir(id, 0);
  }

  protected afficherErreur(nom: keyof typeof this.formulaire.controls): boolean {
    const controle = this.formulaire.controls[nom];
    return controle.invalid && (controle.touched || this.tentative());
  }

  protected adresseManquante(): boolean {
    return (
      this.formulaire.hasError('adresseRequise') &&
      (this.formulaire.controls.adresse.touched || this.tentative())
    );
  }

  protected allerAuRecapitulatif(): void {
    this.document.getElementById('recapitulatif')?.scrollIntoView({ behavior: 'smooth' });
  }

  private premierChampInvalide(): string | null {
    if (this.lignes().length === 0) {
      return 'commande-vide';
    }
    const { nom, telephone, email, date, consentement } = this.formulaire.controls;
    const ordre: [string, boolean][] = [
      ['nom', nom.invalid],
      ['telephone', telephone.invalid],
      ['email', email.invalid],
      ['adresse', this.formulaire.hasError('adresseRequise')],
      ['date', date.invalid],
      ['consentement', consentement.invalid],
    ];
    return ordre.find(([, invalide]) => invalide)?.[0] ?? null;
  }

  private montrer(id: string): void {
    const cible = this.document.getElementById(id);
    cible?.focus({ preventScroll: true });
    cible?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  protected async envoyer(): Promise<void> {
    if (this.statut() === 'envoi') {
      return;
    }
    this.tentative.set(true);
    this.formulaire.markAllAsTouched();

    const invalide = this.premierChampInvalide();
    if (invalide) {
      setTimeout(() => this.montrer(invalide));
      return;
    }

    const client: InfosClient = this.formulaire.getRawValue();
    this.statut.set('envoi');
    try {
      await this.service.envoyer(client, this.lignes());
      this.statut.set('succes');
      setTimeout(() => this.document.getElementById('confirmation')?.focus());
    } catch {
      this.lienSecours.set(construireMailto(client, this.lignes()));
      this.statut.set('erreur');
    }
  }

  protected nouvelleCommande(): void {
    this.quantites.set({});
    this.formulaire.reset();
    this.tentative.set(false);
    this.statut.set('saisie');
  }

  private definir(id: string, quantite: number): void {
    const valeur = borner(quantite);
    this.quantites.update((actuelles) => {
      const suivantes = { ...actuelles };
      if (valeur > 0) {
        suivantes[id] = valeur;
      } else {
        delete suivantes[id];
      }
      return suivantes;
    });
  }
}
