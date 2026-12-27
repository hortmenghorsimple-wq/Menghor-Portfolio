import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language.service';
import { MusicService } from '../../services/music.service';
import { ThemeService } from '../../services/theme.service';
import { scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [IconComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-scrolled]': 'isScrolled()',
  },
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  @ViewChild('navLinks') private navLinksRef?: ElementRef<HTMLElement>;

  readonly theme = inject(ThemeService);
  readonly i18n = inject(LanguageService);
  readonly music = inject(MusicService);
  readonly profile = PROFILE;
  readonly navItems = NAV_ITEMS;

  readonly activeId = signal('home');
  readonly isScrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly scrollProgress = signal(0);
  readonly indicatorLeft = signal(0);
  readonly indicatorTop = signal(0);
  readonly indicatorWidth = signal(0);
  readonly indicatorHeight = signal(0);
  readonly indicatorReady = signal(false);

  private readonly sectionIds = NAV_ITEMS.map((item) => item.id);
  private indicatorFrame = 0;

  /** Below this width the floating pill collapses into the hamburger menu. */
  private readonly menuBreakpoint = 1160;

  ngAfterViewInit(): void {
    this.onScroll();
    this.queueIndicatorUpdate();
    document.fonts?.ready.then(() => this.queueIndicatorUpdate());
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.indicatorFrame);
    document.body.classList.remove('menu-open');
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollY = window.scrollY || window.pageYOffset;
    this.isScrolled.set(scrollY > 24);

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(
      scrollable > 0 ? Math.min(100, Math.max(0, (scrollY / scrollable) * 100)) : 0,
    );

    const probe = scrollY + Math.min(window.innerHeight * 0.38, 300);
    let current = this.sectionIds[0];
    for (const id of this.sectionIds) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top + scrollY <= probe) {
        current = id;
      }
    }

    if (current !== this.activeId()) {
      this.activeId.set(current);
      this.queueIndicatorUpdate();
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > this.menuBreakpoint && this.menuOpen()) {
      this.setMenu(false);
    }
    this.queueIndicatorUpdate();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.setMenu(false);
    }
  }

  navigate(event: Event, id: string): void {
    event.preventDefault();
    this.setMenu(false);

    scrollToSection(id);

    this.activeId.set(id);
    this.queueIndicatorUpdate();
  }

  toggleMenu(): void {
    this.setMenu(!this.menuOpen());
  }

  closeMenu(): void {
    this.setMenu(false);
  }

  private setMenu(open: boolean): void {
    this.menuOpen.set(open);
    document.body.classList.toggle('menu-open', open);
  }

  private queueIndicatorUpdate(): void {
    cancelAnimationFrame(this.indicatorFrame);
    this.indicatorFrame = requestAnimationFrame(() => this.updateIndicator());
  }

  private updateIndicator(): void {
    const container = this.navLinksRef?.nativeElement;
    if (!container) {
      return;
    }

    const link = container.querySelector<HTMLElement>(`[data-section="${this.activeId()}"]`);
    if (!link) {
      this.indicatorReady.set(false);
      return;
    }

    const linkRect = link.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    if (linkRect.width === 0) {
      this.indicatorReady.set(false);
      return;
    }

    this.indicatorLeft.set(linkRect.left - containerRect.left - container.clientLeft);
    this.indicatorTop.set(linkRect.top - containerRect.top - container.clientTop);
    this.indicatorWidth.set(linkRect.width);
    this.indicatorHeight.set(linkRect.height);
    this.indicatorReady.set(true);
  }
}
