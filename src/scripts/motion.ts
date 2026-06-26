import type { MotionCleanup } from './motion-settings';
import { canUseMotion, revealInstantly, setMotionReady } from './motion-settings';
import { refreshScrollTriggers, registerGsap, withScrollMatchMedia } from './gsap';
import { initCursor } from './cursor';
import { initMagnetic } from './magnetic';
import { initPremiumMenu } from './menu';
import { initPageTransition } from './page-transition';
import { initParallax } from './parallax';
import { initPreloader } from './preloader';
import { initProjectStory } from './project-story';
import { initScrollReveal } from './scroll-reveal';
import { initSignatureScroll } from './signature-scroll';
import { initSkillsMotion } from './skills-motion';
import { initSmoothScroll } from './smooth-scroll';

declare global {
  interface Window {
    __najhanMotionCleanups?: MotionCleanup[];
  }
}

const cleanupExistingMotion = () => {
  window.__najhanMotionCleanups?.forEach((dispose) => dispose());
  window.__najhanMotionCleanups = [];

  const { ScrollTrigger } = registerGsap();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};

const initHeroMotion = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseMotion()) {
    revealInstantly();
    return () => undefined;
  }

  const context = gsap.context(() => {
    const hero = document.querySelector<HTMLElement>('[data-hero-system]');
    const heading = document.querySelector<HTMLElement>('[data-heading-mask]');
    const lines = heading?.querySelectorAll<HTMLElement>('.hero-title__line > span');
    const signalLines = gsap.utils.toArray<HTMLElement>('[data-signal-line]');
    const heroSupporting = document.querySelector<HTMLElement>('[data-hero-supporting]');
    const heroCtas = document.querySelector<HTMLElement>('[data-hero-ctas]');
    const scrollCue = document.querySelector<HTMLElement>('[data-scroll-cue]');

    const heroIntroTargets = [heroSupporting, heroCtas, scrollCue].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );

    const playHeroIntro = () => {
      if (hero) {
        gsap.fromTo(hero, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' });
      }

      if (lines && lines.length > 0) {
        gsap.to(lines, {
          y: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.12,
          delay: 0.08,
          onComplete: () => heading?.classList.add('is-visible'),
        });
      }

      signalLines.forEach((line) => {
        gsap.to(line, {
          scaleX: 1,
          duration: 0.88,
          ease: 'power3.out',
          delay: 0.36,
        });
      });

      if (heroIntroTargets.length > 0) {
        gsap.fromTo(
          heroIntroTargets,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            stagger: 0.1,
            delay: 0.44,
          },
        );
      }
    };

    if (document.documentElement.classList.contains('is-loading')) {
      document.addEventListener('najhan:preloader:complete', playHeroIntro, { once: true });
    } else {
      playHeroIntro();
    }

    if (hero && heading) {
      gsap.to(heading, {
        y: -28,
        scale: 0.985,
        autoAlpha: 0.82,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      withScrollMatchMedia({
        '(min-width: 64rem)': () => {
          const grid = hero.querySelector<HTMLElement>('[data-hero-grid]');

          if (grid) {
            gsap.to(grid, {
              y: 70,
              ease: 'none',
              scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            });
          }

          return undefined;
        },
      });
    }
  });

  return () => context.revert();
};

export const initPageMotion = () => {
  cleanupExistingMotion();

  setMotionReady();

  const cleanups: MotionCleanup[] = [
    initPreloader(),
    initPremiumMenu(),
    initPageTransition(),
    initSmoothScroll(),
    initHeroMotion(),
    initScrollReveal(),
    initSignatureScroll(),
    initParallax(),
    initCursor(),
    initMagnetic(),
    initSkillsMotion(),
    initProjectStory(),
  ];

  const refreshAfterLoad = () => refreshScrollTriggers();
  window.addEventListener('load', refreshAfterLoad, { once: true });
  cleanups.push(() => window.removeEventListener('load', refreshAfterLoad));

  window.__najhanMotionCleanups = cleanups;
};

const scheduleInit = () => {
  window.requestAnimationFrame(() => {
    window.setTimeout(initPageMotion, 64);
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', scheduleInit, { once: true });
} else {
  scheduleInit();
}
