import { Component, inject, RESPONSE_INIT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-page-introuvable',
  imports: [RouterLink],
  templateUrl: './page-introuvable.html',
})
export class PageIntrouvable {
  constructor() {
    inject(Title).setTitle('Page introuvable | LA Cuisine');

    const reponse = inject(RESPONSE_INIT, { optional: true });
    if (reponse) {
      reponse.status = 404;
    }
  }
}
