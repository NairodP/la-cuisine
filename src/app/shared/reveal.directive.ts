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
 * Anime l'apparition de l'élément au défilement. Sans JavaScript, ou si l'utilisateur
 * préfère moins d'animations, le contenu reste visible sans transition.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly delai = input(0);

  private readonly hote = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly plateforme = inject(PLATFORM_ID);
  private observateur?: IntersectionObserver;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.plateforme) || !('IntersectionObserver' in window)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.hote.classList.add('reveal--pret');
    this.hote.style.setProperty('--reveal-delai', `${this.delai()}ms`);

    this.observateur = new IntersectionObserver(
      (entrees, observateur) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            entree.target.classList.add('reveal--visible');
            observateur.unobserve(entree.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    this.observateur.observe(this.hote);
  }

  ngOnDestroy(): void {
    this.observateur?.disconnect();
  }
}
