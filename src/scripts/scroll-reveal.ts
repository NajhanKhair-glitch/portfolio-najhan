import type { MotionCleanup } from './motion-settings';
import { canUseMotion, getScrollStart, revealInstantly } from './motion-settings';
import { registerGsap } from './gsap';

const getRevealVars = (type: string | undefined) => {
  switch (type) {
    case 'left':
      return { x: -24, y: 0, scale: 1, clipPath: undefined };
    case 'right':
      return { x: 24, y: 0, scale: 1, clipPath: undefined };
    case 'scale':
      return { x: 0, y: 10, scale: 0.96, clipPath: undefined };
    case 'mask':
      return { x: 0, y: 0, scale: 1, clipPath: 'inset(0 100% 0 0)' };
    case 'up':
    default:
      return { x: 0, y: 24, scale: 1, clipPath: undefined };
  }
};

export const initScrollReveal = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseMotion()) {
    revealInstantly();
    return () => undefined;
  }

  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal-group])').forEach((element) => {
      const type = element.dataset.reveal || 'up';
      const vars = getRevealVars(type);
      const fromVars: gsap.TweenVars = {
        autoAlpha: 0,
        x: vars.x,
        y: vars.y,
        scale: vars.scale,
      };
      const toVars: gsap.TweenVars = {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: type === 'mask' ? 0.9 : 0.72,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: getScrollStart(),
          once: true,
        },
        onStart: () => {
          element.style.willChange = 'transform, opacity';
        },
        onComplete: () => {
          element.classList.add('is-visible');
          element.style.willChange = '';
        },
      };

      if (vars.clipPath) {
        fromVars.clipPath = vars.clipPath;
        toVars.clipPath = 'inset(0 0% 0 0)';
      }

      gsap.fromTo(
        element,
        fromVars,
        toVars,
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
      const children = Array.from(group.children).filter((child): child is HTMLElement => child instanceof HTMLElement);

      gsap.fromTo(
        children,
        {
          autoAlpha: 0,
          y: 24,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: Number(group.dataset.revealStagger ?? 0.1),
          scrollTrigger: {
            trigger: group,
            start: getScrollStart('top 88%'),
            once: true,
          },
          onStart: () => {
            group.classList.add('is-visible');
          },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-mask-reveal]').forEach((element) => {
      gsap.fromTo(
        element,
        {
          autoAlpha: 0,
          clipPath: 'inset(0 100% 0 0)',
        },
        {
          autoAlpha: 1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: element,
            start: getScrollStart('top 84%'),
            once: true,
          },
          onComplete: () => element.classList.add('is-visible'),
        },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-title-mask]').forEach((title) => {
      const titleInner = title.querySelector<HTMLElement>('span');

      if (!titleInner) {
        return;
      }

      gsap.to(titleInner, {
        y: 0,
        duration: 0.78,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: title,
          start: getScrollStart('top 88%'),
          once: true,
        },
        onComplete: () => title.classList.add('is-visible'),
      });
    });
  });

  return () => context.revert();
};
