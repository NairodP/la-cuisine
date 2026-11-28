import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PHOTOS } from '../../core/photos';
import { SeoService } from '../../core/seo.service';
import { Photo } from '../../shared/photo';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-galerie',
  imports: [RouterLink, Photo, RevealDirective],
  templateUrl: './galerie.html',
  styleUrl: './galerie.scss',
})
export class Galerie {
  protected readonly photos = PHOTOS;

  constructor() {
    inject(SeoService).definir({
      titre: 'Galerie',
      description: 'Apéritifs, buffets, pâtisseries et terrines de LA Cuisine, en photos.',
      chemin: '/galerie',
    });
  }
}
