import { Component, computed, input } from '@angular/core';

/**
 * Affiche une photo optimisée (WebP 640 et 1200 px) à partir de son nom dans le dossier images.
 */
@Component({
  selector: 'app-photo',
  template: `
    <img
      [src]="base() + '-1200.webp'"
      [srcset]="base() + '-640.webp 640w, ' + base() + '-1200.webp 1200w'"
      [sizes]="tailles()"
      [alt]="alt()"
      width="1200"
      height="1590"
      [attr.loading]="prioritaire() ? 'eager' : 'lazy'"
      [attr.fetchpriority]="prioritaire() ? 'high' : null"
      decoding="async"
    />
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      aspect-ratio: 3 / 4;
      overflow: hidden;
    }

    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
})
export class Photo {
  readonly nom = input.required<string>();
  readonly alt = input.required<string>();
  readonly tailles = input('100vw');
  readonly prioritaire = input(false);

  // Chemin relatif : il est résolu depuis le <base href>, ce qui permet un hébergement dans un sous-dossier (GitHub Pages).
  protected readonly base = computed(() => `images/${this.nom()}`);
}
