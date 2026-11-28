import { Component, inject } from '@angular/core';

import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';

@Component({
  selector: 'app-mentions-legales',
  templateUrl: './mentions-legales.html',
})
export class MentionsLegales {
  protected readonly site = SITE;

  constructor() {
    inject(SeoService).definir({
      titre: 'Mentions légales',
      description: 'Mentions légales et informations sur l’éditeur du site LA Cuisine.',
      chemin: '/mentions-legales',
    });
  }
}
