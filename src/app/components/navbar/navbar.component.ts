import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { ResumeModalService } from '../../services/resume-modal.service';
import { NAV_LINKS, PROFILE } from '../../data/portfolio-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  private readonly themeService = inject(ThemeService);
  private readonly resumeModal = inject(ResumeModalService);

  readonly profile = PROFILE;
  readonly links = NAV_LINKS;
  readonly theme = this.themeService.theme;

  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);
  readonly activeHref = signal(this.links[0]?.href ?? '');

  private sections: HTMLElement[] = [];

  ngOnInit(): void {
    this.sections = this.links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => !!el);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 12);
    this.updateActiveSection();
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  openResume(): void {
    this.resumeModal.open();
  }

  toggleMenu(): void {
    this.isMenuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  private updateActiveSection(): void {
    const scrollPos = window.scrollY + 120;
    for (let i = this.sections.length - 1; i >= 0; i--) {
      const section = this.sections[i];
      if (section.offsetTop <= scrollPos) {
        this.activeHref.set(`#${section.id}`);
        return;
      }
    }
  }
}
