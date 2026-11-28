import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PHOTOS } from '../../core/photos';
import { SeoService } from '../../core/seo.service';
import { Photo } from '../../shared/photo';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-prestations',
  imports: [RouterLink, Photo, RevealDirective],
  templateUrl: './prestations.html',
  styleUrl: './prestations.scss',
})
export class Prestations {
  protected readonly photos = PHOTOS;

  constructor() {
    inject(SeoService).definir({
      titre: 'Prestations',
      description:
        'Menus de mariage sur mesure, buffets pour séminaires jusqu’à 200 personnes et formules repas de 10 à 80 personnes.',
      chemin: '/prestations',
    });
  }
}
