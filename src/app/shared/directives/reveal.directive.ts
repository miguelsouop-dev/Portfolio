import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

export type RevealDirection = 'up' | 'left' | 'right' | 'zoom' | 'fade';

/**
 * Révèle l'élément avec une animation quand il entre dans la fenêtre au scroll.
 * Usage : <div appReveal="left" [revealDelay]="150"> … </div>
 * Les styles sont dans styles.css (.reveal, .reveal-*).
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  /** Direction d'arrivée de l'élément (par défaut : du bas vers le haut). */
  readonly appReveal = input<RevealDirection | ''>('up');
  /** Délai en ms avant le début de l'animation (utile pour décaler une liste). */
  readonly revealDelay = input<number>(0);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const el = this.el;

    // Pas d'observer (vieux navigateur) : on laisse l'élément visible tel quel.
    if (typeof IntersectionObserver === 'undefined') return;

    const direction = this.appReveal() || 'up';
    el.classList.add('reveal', `reveal-${direction}`);
    el.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);

    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.add('reveal-visible');
        this.observer?.disconnect();

        // Animation finie : on retire les classes pour rendre la main aux
        // transitions propres de l'élément (survol, etc.).
        const cleanup = () => {
          el.classList.remove('reveal', `reveal-${direction}`, 'reveal-visible');
          el.style.removeProperty('--reveal-delay');
        };
        const onEnd = (event: TransitionEvent) => {
          if (event.target !== el || event.propertyName !== 'opacity') return;
          el.removeEventListener('transitionend', onEnd);
          cleanup();
        };
        el.addEventListener('transitionend', onEnd);
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
