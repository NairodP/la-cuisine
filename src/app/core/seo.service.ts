import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { SITE } from './site.config';

export interface DonneesSeo {
  titre: string;
  description: string;
  chemin: string;
  donneesStructurees?: object;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titreService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  definir({ titre, description, chemin, donneesStructurees }: DonneesSeo): void {
    const titreComplet = `${titre} | ${SITE.nom}`;
    const url = `${SITE.url}${chemin}`;

    this.titreService.setTitle(titreComplet);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:title', content: titreComplet });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:url', content: url });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:site_name', content: SITE.nom });
    this.metaService.updateTag({ property: 'og:locale', content: 'fr_FR' });
    this.metaService.updateTag({
      property: 'og:image',
      content: `${SITE.url}/images/hero-paysage-1200.webp`,
    });

    this.definirCanonique(url);
    this.definirDonneesStructurees(donneesStructurees);
  }

  private definirCanonique(url: string): void {
    let lien = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!lien) {
      lien = this.document.createElement('link');
      lien.setAttribute('rel', 'canonical');
      this.document.head.appendChild(lien);
    }
    lien.setAttribute('href', url);
  }

  private definirDonneesStructurees(donnees: object | undefined): void {
    const existant = this.document.head.querySelector('script[type="application/ld+json"]');

    if (!donnees) {
      existant?.remove();
      return;
    }

    const script = existant ?? this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(donnees);
    if (!existant) {
      this.document.head.appendChild(script);
    }
  }
}
