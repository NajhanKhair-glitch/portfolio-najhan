import Lenis from 'lenis';
import type { MotionCleanup } from './motion-settings';
import { canUseHeavyMotion, canUseMotion, onDocumentEvent } from './motion-settings';
import { registerGsap, refreshScrollTriggers } from './gsap';

export const initSmoothScroll = (): MotionCleanup => {
  const { gsap, ScrollTrigger } = registerGsap();

  if (!canUseMotion()) {
    return () => undefined;
  }

  const cleanup: MotionCleanup[] = [];

  if (canUseHeavyMotion()) {
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      touchMultiplier: 1,
      wheelMultiplier: 0.86,
      lerp: 0.085,
      anchors: false,
    });

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    cleanup.push(() => {
      gsap.ticker.remove(update);
      lenis.destroy();
    });

    (window as typeof window & { lenis?: Lenis }).lenis = lenis;
  }

  cleanup.push(
    onDocumentEvent('click', (event) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) {
        return;
      }

      const id = anchor.getAttribute('href');

      if (!id || id === '#') {
        return;
      }

      const destination = document.querySelector(id);

      if (!destination) {
        return;
      }

      event.preventDefault();

      const lenis = (window as typeof window & { lenis?: Lenis }).lenis;

      if (lenis && canUseHeavyMotion() && destination instanceof HTMLElement) {
        lenis.scrollTo(destination, {
          offset: -84,
          duration: 0.85,
        });
        return;
      }

      destination.scrollIntoView({ behavior: canUseMotion() ? 'smooth' : 'auto', block: 'start' });
    }),
  );

  cleanup.push(
    onDocumentEvent('keydown', (event) => {
      if (event.key === 'Tab') {
        refreshScrollTriggers();
      }
    }),
  );

  return () => cleanup.forEach((dispose) => dispose());
};
