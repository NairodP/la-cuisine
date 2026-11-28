import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { SITE } from '../core/site.config';

interface LienNavigation {
  libelle: string;
  chemin: string;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  protected readonly site = SITE;
  protected readonly liens: readonly LienNavigation[] = [
    { libelle: 'Accueil', chemin: '/' },
    { libelle: 'Qui sommes-nous', chemin: '/qui-sommes-nous' },
    { libelle: 'Prestations', chemin: '/prestations' },
    { libelle: 'Galerie', chemin: '/galerie' },
    { libelle: 'Commander', chemin: '/commander' },
    { libelle: 'Contact', chemin: '/contact' },
  ];

  protected readonly menuOuvert = signal(false);
  protected readonly defile = signal(false);

  @HostListener('window:scroll')
  protected surveillerDefilement(): void {
    this.defile.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  protected fermerAuClavier(): void {
    this.fermerMenu();
  }

  protected basculerMenu(): void {
    this.menuOuvert.update((ouvert) => !ouvert);
  }

  protected fermerMenu(): void {
    this.menuOuvert.set(false);
  }
}
