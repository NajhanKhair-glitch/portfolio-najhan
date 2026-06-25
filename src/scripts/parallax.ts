import type { MotionCleanup } from './motion-settings';
import { canUseHeavyMotion, canUseMotion, desktopQuery, tabletQuery } from './motion-settings';
import { registerGsap, withScrollMatchMedia } from './gsap';

const distances = {
  slow: 54,
  medium: 92,
  fast: 132,
  reverse: -72,
};

const getDistance = (element: HTMLElement, scale = 1) => {
  const key = (element.dataset.parallax || 'slow') as keyof typeof distances;
  const customDistance = Number(element.dataset.parallaxDistance);
  return Number.isFinite(customDistance) && customDistance !== 0 ? customDistance * scale : distances[key] * scale;
};

export const initParallax = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseMotion()) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    withScrollMatchMedia({
      [desktopQuery]: () => {
        if (!canUseHeavyMotion()) {
          return undefined;
        }

        const elements = gsap.utils.toArray<HTMLElement>('[data-parallax]').slice(0, 12);

        elements.forEach((element) => {
          gsap.fromTo(
            element,
            { y: () => -getDistance(element) * 0.28 },
            {
              y: () => getDistance(element),
              ease: 'none',
              scrollTrigger: {
                trigger: element.closest('section') ?? element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        return undefined;
      },
      [tabletQuery]: () => {
        const elements = gsap.utils.toArray<HTMLElement>('[data-parallax="slow"], [data-parallax="reverse"]').slice(0, 5);

        elements.forEach((element) => {
          gsap.fromTo(
            element,
            { y: () => -getDistance(element, 0.35) * 0.2 },
            {
              y: () => getDistance(element, 0.35),
              ease: 'none',
              scrollTrigger: {
                trigger: element.closest('section') ?? element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        return undefined;
      },
    });
  });

  return () => context.revert();
};
