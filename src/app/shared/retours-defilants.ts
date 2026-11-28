import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';

import { RETOURS, type Retour } from '../core/retours';

// Nombre minimal de cartes par copie de la liste, pour remplir l'écran même avec peu de retours.
const CARTES_MINIMUM = 8;
// Durée de défilement, en secondes, pour chaque carte.
const SECONDES_PAR_CARTE = 5;

/**
 * Affiche les retours clients en défilement continu. La liste est dupliquée pour boucler sans
 * rupture ; la copie est masquée aux lecteurs d’écran.
 */
@Component({
  selector: 'app-retours-defilants',
  imports: [NgTemplateOutlet],
  templateUrl: './retours-defilants.html',
  styleUrl: './retours-defilants.scss',
})
export class RetoursDefilants {
  readonly retours = input<readonly Retour[]>(RETOURS);

  protected readonly enPause = signal(false);

  protected readonly cartes = computed(() => {
    const liste = this.retours();
    if (liste.length === 0) {
      return [];
    }
    const copies = Math.ceil(CARTES_MINIMUM / liste.length);
    return Array.from({ length: copies }, () => liste).flat();
  });

  protected readonly duree = computed(() => `${this.cartes().length * SECONDES_PAR_CARTE}s`);

  protected basculerPause(): void {
    this.enPause.update((pause) => !pause);
  }
}
