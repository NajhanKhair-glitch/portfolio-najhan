export type MotionCleanup = () => void;

export const isMotionDebug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('motionDebug');
export const desktopQuery = '(min-width: 64rem) and (hover: hover) and (pointer: fine)';
export const tabletQuery = '(min-width: 48rem) and (max-width: 63.99rem)';
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const hasReducedMotionOverride = () =>
  import.meta.env.DEV && new URLSearchParams(window.location.search).get('motion') === 'reduce';

export const prefersReducedMotion = () =>
  hasReducedMotionOverride() || window.matchMedia(reducedMotionQuery).matches;
export const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const hasCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches;
export const isDesktopMotion = () => window.matchMedia(desktopQuery).matches && !prefersReducedMotion();
export const isTabletViewport = () => window.matchMedia(tabletQuery).matches;
export const canUseMotion = () => !prefersReducedMotion();
export const canUseHeavyMotion = () => isDesktopMotion() && !hasCoarsePointer();

export const getScrollStart = (fallback = 'top 86%') => fallback;

export const setMotionReady = () => {
  document.documentElement.classList.add('motion-ready');
};

export const revealInstantly = () => {
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group], [data-mask-reveal], [data-heading-mask], [data-title-mask]').forEach((element) => {
    element.classList.add('is-visible');
  });

  document.querySelectorAll<HTMLElement>('[data-skill-progress]').forEach((element) => {
    element.style.transform = 'scaleX(1)';
  });

  document.querySelectorAll<HTMLElement>('[data-skill-count]').forEach((element) => {
    element.textContent = element.dataset.skillTarget ?? element.textContent;
  });
};

export const onWindowEvent = <K extends keyof WindowEventMap>(
  type: K,
  listener: (event: WindowEventMap[K]) => void,
  options?: AddEventListenerOptions,
): MotionCleanup => {
  window.addEventListener(type, listener, options);

  return () => window.removeEventListener(type, listener, options);
};

export const onDocumentEvent = <K extends keyof DocumentEventMap>(
  type: K,
  listener: (event: DocumentEventMap[K]) => void,
  options?: AddEventListenerOptions,
): MotionCleanup => {
  document.addEventListener(type, listener, options);

  return () => document.removeEventListener(type, listener, options);
};

export const prefersFirstVisitPreloader = () => {
  const key = 'najhan-motion-seen';

  try {
    const hasSeen = window.sessionStorage.getItem(key) === 'true';
    window.sessionStorage.setItem(key, 'true');
    return !hasSeen;
  } catch {
    return false;
  }
};
