import { Component } from '@angular/core';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../../data/portfolio-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly profile = PROFILE;
  readonly links = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;
  readonly year = new Date().getFullYear();
}
