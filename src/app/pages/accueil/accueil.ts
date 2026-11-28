import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PHOTOS } from '../../core/photos';
import { DONNEES_STRUCTUREES_ENTREPRISE, SITE } from '../../core/site.config';
import { SeoService } from '../../core/seo.service';
import { Photo } from '../../shared/photo';
import { RetoursDefilants } from '../../shared/retours-defilants';
import { RevealDirective } from '../../shared/reveal.directive';
import { TypewriterDirective } from '../../shared/typewriter.directive';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, Photo, RetoursDefilants, RevealDirective, TypewriterDirective],
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil {
  protected readonly site = SITE;
  protected readonly photos = PHOTOS;

  constructor() {
    inject(SeoService).definir({
      titre: 'Traiteur à Cheveuges, dans les Ardennes',
      description: SITE.description,
      chemin: '/',
      donneesStructurees: DONNEES_STRUCTUREES_ENTREPRISE,
    });
  }
}
