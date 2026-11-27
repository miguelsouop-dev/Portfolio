import {
  Component,
  computed,
  inject,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleService } from '../../../core/services/role.service';
import { LanguageService } from '../../../core/services/language.service';
import { HERO_BY_ROLE } from '../../../data/hero.data';
import { RoleType } from '../../../core/models/portfolio.model';
import { WhatsAppFloatComponent } from '../../../shared/components/whatsapp-float/whatsapp-float.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, WhatsAppFloatComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent implements AfterViewInit {
  roleService = inject(RoleService);
  langService = inject(LanguageService);

  @ViewChild('bgVideo') bgVideoElement?: ElementRef<HTMLVideoElement>;

  readonly cvDownloadUrl = 'assets/documents/miguel-souop-cv.pdf';

  private readonly heroVideos: Record<RoleType, string> = {
    'Développeur Fullstack': 'assets/videos/dev.mp4',
    'Ethical Hacker': 'assets/videos/hack.mp4',
    'UI/UX Designer': 'assets/videos/design.mp4',
  };

  heroContent = computed(() => {
    const lang = this.langService.currentLang();
    const role = this.roleService.activeRole();
    return HERO_BY_ROLE[role][lang];
  });

  currentVideoUrl = computed(() => this.heroVideos[this.roleService.activeRole()]);

  ngAfterViewInit(): void {
    this.playVideo();
    this.prefetchOtherVideos();
  }

  /**
   * Lance (ou relance) la lecture. Appelée quand le navigateur signale que la
   * vidéo est prête (événement canplay) : on évite ainsi d'appeler play() avant
   * le chargement, ce qui provoquait des AbortError.
   */
  playVideo(): void {
    const video = this.bgVideoElement?.nativeElement;
    if (!video) return;
    video.muted = true; // Obligatoire pour l'autoplay
    // `play()` peut renvoyer `undefined` (ex: jsdom en tests).
    video.play()?.catch((error: DOMException) => {
      // AbortError = lecture interrompue par un changement de source : sans gravité.
      if (error?.name !== 'AbortError') {
        console.warn('Lecture vidéo impossible :', error);
      }
    });
  }

  /**
   * Précharge en arrière-plan les vidéos des autres casquettes, une fois la page
   * au repos, pour que le changement de rôle soit instantané (fichiers mis en cache).
   */
  private prefetchOtherVideos(): void {
    const warm = () => {
      for (const url of Object.values(this.heroVideos)) {
        if (url !== this.currentVideoUrl()) {
          fetch(url).catch(() => undefined);
        }
      }
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    if (idle) idle(warm);
    else setTimeout(warm, 2000);
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }
}
