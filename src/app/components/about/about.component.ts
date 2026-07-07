import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { ABOUT_PARAGRAPHS, PROFILE } from '../../data/portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly paragraphs = ABOUT_PARAGRAPHS;
  readonly profile = PROFILE;

  readonly highlights = [
    { icon: 'code', label: 'Clean architecture', desc: 'DDD boundaries & SOLID design' },
    { icon: 'box', label: 'Containerized delivery', desc: 'Docker & Kubernetes native' },
    { icon: 'layers', label: 'Full-stack depth', desc: 'Java backends, Angular front-ends' },
  ];
}
