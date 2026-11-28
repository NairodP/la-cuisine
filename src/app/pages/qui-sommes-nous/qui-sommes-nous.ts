import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PHOTOS } from '../../core/photos';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Photo } from '../../shared/photo';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-qui-sommes-nous',
  imports: [RouterLink, Photo, RevealDirective],
  templateUrl: './qui-sommes-nous.html',
  styleUrl: './qui-sommes-nous.scss',
})
export class QuiSommesNous {
  protected readonly photos = PHOTOS;
  protected readonly site = SITE;

  constructor() {
    inject(SeoService).definir({
      titre: 'Qui sommes-nous',
      description:
        'Léa et Arnaud, cuisiniers depuis plus de dix ans à Cheveuges. Cuisine faite maison et produits de saison.',
      chemin: '/qui-sommes-nous',
    });
  }
}
