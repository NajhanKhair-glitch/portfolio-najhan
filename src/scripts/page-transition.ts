import type { MotionCleanup } from './motion-settings';
import { canUseMotion, onDocumentEvent } from './motion-settings';
import { registerGsap } from './gsap';

const shouldHandleLink = (link: HTMLAnchorElement) => {
  const url = new URL(link.href);

  return (
    url.origin === window.location.origin &&
    url.pathname !== window.location.pathname &&
    !link.hasAttribute('download') &&
    !link.target &&
    !link.href.includes('#')
  );
};

export const initPageTransition = (): MotionCleanup => {
  const { gsap } = registerGsap();
  const transition = document.querySelector<HTMLElement>('[data-page-transition]');

  if (!transition || !canUseMotion()) {
    return () => undefined;
  }

  return onDocumentEvent('click', (event) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const link = target.closest<HTMLAnchorElement>('a[href]');

    if (!link || !shouldHandleLink(link)) {
      return;
    }

    event.preventDefault();
    transition.removeAttribute('hidden');

    gsap.fromTo(
      transition,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.18,
        ease: 'power2.out',
        onComplete: () => {
          window.location.href = link.href;
        },
      },
    );
  });
};
