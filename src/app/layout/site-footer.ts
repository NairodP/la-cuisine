import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../core/site.config';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly site = SITE;
  protected readonly annee = new Date().getFullYear();
}
