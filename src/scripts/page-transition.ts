import type { MotionCleanup } from './motion-settings';
import { canUseMotion, onDocumentEvent, prefersFirstVisitPreloader, prefersReducedMotion } from './motion-settings';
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
  const loader = document.querySelector<HTMLElement>('[data-page-loader]');
  const transition = document.querySelector<HTMLElement>('[data-page-transition]');
  const line = loader?.querySelector<HTMLElement>('[data-loader-line]');
  const shouldPlayFullLoader = canUseMotion() && prefersFirstVisitPreloader();

  if (loader) {
    const duration = shouldPlayFullLoader ? 0.68 : 0.18;
    const delay = shouldPlayFullLoader ? 0.18 : 0;

    if (line && shouldPlayFullLoader && !prefersReducedMotion()) {
      gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power3.out' });
    }

    gsap.to(loader, {
      autoAlpha: 0,
      duration,
      delay,
      ease: 'power3.out',
      onComplete: () => {
        document.documentElement.classList.remove('is-loading');
        loader.setAttribute('hidden', '');
      },
    });
  }

  if (!transition || !canUseMotion()) {
    return () => undefined;
  }

  return onDocumentEvent('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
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
