import type { MotionCleanup } from './motion-settings';
import { canUseMotion, isDesktopMotion, onDocumentEvent, onWindowEvent } from './motion-settings';
import { registerGsap } from './gsap';

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export const initPremiumMenu = (): MotionCleanup => {
  const { gsap } = registerGsap();
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const overlay = document.querySelector<HTMLElement>('[data-premium-menu]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-menu-link]'));
  const visual = document.querySelector<HTMLElement>('[data-menu-visual]');

  if (!header || !overlay || !toggle) {
    return () => undefined;
  }

  let isOpen = false;
  let previousFocus: HTMLElement | null = null;
  let closeTimer = 0;

  const setOverlayInert = (value: boolean) => {
    (overlay as HTMLElement & { inert?: boolean }).inert = value;

    if (value) {
      overlay.setAttribute('inert', '');
      return;
    }

    overlay.removeAttribute('inert');
  };

  const setHeaderState = () => {
    header.dataset.scrolled = String(window.scrollY > 12);
  };

  const focusFirstMenuItem = () => {
    if (links[0]) {
      links[0].focus();
      return;
    }

    const focusables = Array.from(overlay.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) => !element.hasAttribute('disabled') && element.tabIndex !== -1,
    );

    focusables[0]?.focus();
  };

  const setClosedState = (returnFocus: boolean) => {
    isOpen = false;
    overlay.dataset.open = 'false';
    overlay.classList.remove('is-open');
    overlay.style.removeProperty('opacity');
    overlay.style.removeProperty('visibility');
    overlay.setAttribute('aria-hidden', 'true');
    setOverlayInert(true);
    overlay.setAttribute('hidden', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    header.dataset.menuOpen = 'false';
    document.documentElement.classList.remove('premium-menu-open');

    if (returnFocus) {
      previousFocus?.focus();
    }
  };

  const openMenu = () => {
    if (isOpen) {
      return;
    }

    window.clearTimeout(closeTimer);
    isOpen = true;
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    overlay.removeAttribute('hidden');
    setOverlayInert(false);
    overlay.dataset.open = 'true';
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    header.dataset.menuOpen = 'true';
    document.documentElement.classList.add('premium-menu-open');
    focusFirstMenuItem();
    window.requestAnimationFrame(focusFirstMenuItem);
    window.setTimeout(focusFirstMenuItem, 80);

    if (!canUseMotion()) {
      return;
    }

    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: focusFirstMenuItem,
    });
    const signature = overlay.querySelector<HTMLElement>('[data-signature]');
    const socials = Array.from(overlay.querySelectorAll<HTMLElement>('[data-menu-social]'));

    if (signature) {
      timeline.fromTo(signature, { y: 10 }, { y: 0, duration: 0.42, clearProps: 'transform' });
    }

    if (links.length > 0) {
      timeline.fromTo(
        links,
        { y: 24, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.58,
          stagger: 0.05,
          clearProps: 'transform,clipPath',
        },
        '<0.04',
      );
    }

    if (visual) {
      timeline.fromTo(
        visual,
        { clipPath: 'inset(0 0 0 18%)', x: 18 },
        {
          clipPath: 'inset(0 0 0 0%)',
          x: 0,
          duration: 0.58,
          clearProps: 'transform,clipPath',
        },
        '<0.12',
      );
    }

    if (socials.length > 0) {
      timeline.fromTo(
        socials,
        { y: 10 },
        { y: 0, duration: 0.32, stagger: 0.04, clearProps: 'transform' },
        '-=0.22',
      );
    }
  };

  const closeMenu = (returnFocus = true) => {
    if (!isOpen) {
      return;
    }

    if (!canUseMotion()) {
      setClosedState(returnFocus);
      return;
    }

    overlay.dataset.open = 'false';
    overlay.classList.remove('is-open');
    closeTimer = window.setTimeout(() => setClosedState(returnFocus), 240);
  };

  const trapFocus = (event: KeyboardEvent) => {
    if (!isOpen || event.key !== 'Tab') {
      return;
    }

    const focusables = Array.from(overlay.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) => !element.hasAttribute('disabled') && element.offsetParent !== null,
    );

    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusables.at(0);
    const last = focusables.at(-1);

    if (!first || !last) {
      event.preventDefault();
      return;
    }

    if (!overlay.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  setHeaderState();
  setClosedState(false);

  const cleanups: MotionCleanup[] = [
    onWindowEvent('scroll', setHeaderState, { passive: true }),
    onWindowEvent('resize', setHeaderState),
    onDocumentEvent('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }

      trapFocus(event);
    }),
    onDocumentEvent('click', (event) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      if (target.closest('[data-menu-toggle]')) {
        if (isOpen) {
          closeMenu();
        } else {
          openMenu();
        }

        return;
      }

      if (target.closest('[data-menu-close]')) {
        closeMenu();
        return;
      }

      const menuLink = target.closest<HTMLAnchorElement>('[data-menu-link]');

      if (menuLink && menuLink.href === window.location.href) {
        event.preventDefault();
        closeMenu();
      }
    }),
  ];

  if (isDesktopMotion() && visual) {
    links.forEach((link) => {
      const enter = () => {
        gsap.to(visual, {
          x: 8,
          y: -6,
          duration: 0.34,
          ease: 'power3.out',
        });
      };

      const leave = () => {
        gsap.to(visual, {
          x: 0,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
        });
      };

      link.addEventListener('pointerenter', enter);
      link.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        link.removeEventListener('pointerenter', enter);
        link.removeEventListener('pointerleave', leave);
      });
    });
  }

  cleanups.push(() => {
    window.clearTimeout(closeTimer);
    document.documentElement.classList.remove('premium-menu-open');
    gsap.killTweensOf([overlay, ...links, ...(visual ? [visual] : [])]);
  });

  return () => cleanups.forEach((dispose) => dispose());
};
