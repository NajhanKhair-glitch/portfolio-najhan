import type { MotionCleanup } from './motion-settings';
import { canUseMotion, isDesktopMotion } from './motion-settings';
import { registerGsap } from './gsap';
import { prepareSignaturePaths, showSignatureStatically } from './signature-animate';

const pathSelector = '[data-signature-path]';
const fillSelector = '[data-signature-fill]';

const getSignatureOpacity = (element: HTMLElement) => {
  if (element.classList.contains('signature-scroll--signoff')) {
    return 1;
  }

  const placement = element.dataset.signaturePlacement;

  if (placement === 'hero') {
    return 0.16;
  }

  if (placement === 'contact' || placement === 'case') {
    return 0.14;
  }

  if (placement === 'about') {
    return 0.12;
  }

  return 0.1;
};

const getScrollEnd = (element: HTMLElement) => {
  const placement = element.dataset.signaturePlacement;

  if (placement === 'hero') {
    return 'bottom 28%';
  }

  if (placement === 'contact') {
    return 'bottom 62%';
  }

  return 'bottom 42%';
};

const revealStaticSignature = (element: HTMLElement) => {
  const signature = element.querySelector<HTMLElement>('[data-signature]');

  if (signature) {
    showSignatureStatically(signature);
  }

  element.style.opacity = String(getSignatureOpacity(element));
  element.style.visibility = 'visible';
};

export const initSignatureScroll = (): MotionCleanup => {
  const signatures = Array.from(document.querySelectorAll<HTMLElement>('[data-signature-scroll]'));

  if (signatures.length === 0) {
    return () => undefined;
  }

  if (!canUseMotion()) {
    signatures.forEach(revealStaticSignature);
    return () => undefined;
  }

  const { gsap } = registerGsap();
  const context = gsap.context(() => {
    signatures.forEach((element) => {
      const signature = element.querySelector<HTMLElement>('[data-signature]');
      const trigger = element.closest<HTMLElement>('[data-signature-section]') ?? element;
      const paths = signature
        ? gsap.utils.toArray<SVGPathElement>(signature.querySelectorAll(pathSelector))
        : [];
      const fill = signature?.querySelector<HTMLElement>(fillSelector);
      const draw = signature?.querySelector<SVGElement>('.signature-mark__draw');
      const targetOpacity = getSignatureOpacity(element);

      if (!signature || paths.length === 0) {
        return;
      }

      prepareSignaturePaths(signature);
      if (draw) {
        gsap.set(draw, { opacity: 1 });
      }
      gsap.set(paths, { opacity: 0.76 });
      if (fill) {
        gsap.set(fill, { opacity: 0 });
      }
      gsap.set(element, { autoAlpha: 0 });

      if (!isDesktopMotion()) {
        showSignatureStatically(signature);
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: targetOpacity,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger,
              start: 'top 84%',
              once: true,
            },
          },
        );
        return;
      }

      const timeline = gsap
        .timeline({
          scrollTrigger: {
            trigger,
            start: 'top 84%',
            end: getScrollEnd(element),
            scrub: 1.1,
          },
        })
        .to(element, { autoAlpha: targetOpacity, duration: 0.18, ease: 'none' }, 0)
        .to(
          paths,
          {
            strokeDashoffset: 0,
            ease: 'none',
            stagger: 0.035,
          },
          0,
        );

      if (fill) {
        timeline.to(fill, { opacity: 1, duration: 0.22, ease: 'none' }, 0.68);
      }

      timeline.to(paths, { opacity: 0.12, duration: 0.24, ease: 'none' }, 0.76);
    });
  });

  return () => context.revert();
};
