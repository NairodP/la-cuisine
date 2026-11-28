import { Component, inject } from '@angular/core';

import { PHOTOS } from '../../core/photos';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Photo } from '../../shared/photo';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Photo, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly photos = PHOTOS;
  protected readonly site = SITE;

  constructor() {
    inject(SeoService).definir({
      titre: 'Demander un devis',
      description:
        'Demandez votre devis gratuit pour votre mariage ou votre événement : message Instagram, e-mail ou téléphone.',
      chemin: '/contact',
    });
  }
}
