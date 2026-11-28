import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Écrit progressivement le texte de l'élément. Le texte est déjà présent dans le HTML
 * pré-rendu, donc les moteurs de recherche et les lecteurs d'écran le lisent en entier.
 */
@Directive({
  selector: '[appTypewriter]',
})
export class TypewriterDirective implements OnInit, OnDestroy {
  readonly appTypewriter = input.required<string>();
  readonly vitesse = input(110);
  readonly attente = input(400);

  private readonly hote = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly plateforme = inject(PLATFORM_ID);
  private minuteur?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.plateforme)) {
      return;
    }

    const texte = this.appTypewriter();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.hote.textContent = texte;
      return;
    }

    this.hote.textContent = '';
    this.hote.classList.add('typewriter--en-cours');
    let caracteres = 0;
    const ecrire = (): void => {
      caracteres++;
      this.hote.textContent = texte.slice(0, caracteres);
      if (caracteres < texte.length) {
        this.minuteur = setTimeout(ecrire, this.vitesse());
      } else {
        this.hote.classList.replace('typewriter--en-cours', 'typewriter--termine');
      }
    };
    this.minuteur = setTimeout(ecrire, this.attente());
  }

  ngOnDestroy(): void {
    clearTimeout(this.minuteur);
  }
}
