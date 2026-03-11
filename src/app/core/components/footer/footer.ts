import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, SOCIAL_LINKS, FOOTER_LINKS } from '../../../data/site.data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly company = COMPANY;
  readonly socialLinks = SOCIAL_LINKS;
  readonly footerLinks = FOOTER_LINKS;
  readonly currentYear = new Date().getFullYear();
}
