import type { MotionCleanup } from './motion-settings';
import { canUseMotion, onWindowEvent, prefersReducedMotion } from './motion-settings';
import { registerGsap } from './gsap';
import {
  animateSignatureDraw,
  playSignatureSweep,
  showSignatureStatically,
} from './signature-animate';

const sessionKey = 'najhan-signature-loader-seen';
const minimumFirstVisitMs = 2800;
const maxWaitMs = 5000;
const reducedMotionMaxWaitMs = 900;
const stageWaitMs = 1100;
const reducedMotionStageWaitMs = 320;

type LoadingStage = {
  key: string;
  label: string;
  weight: number;
  run: () => Promise<void>;
};

type WeightedLoadingStage = LoadingStage & {
  target: number;
};

type LoaderVisualStage = 'intro' | 'draw' | 'archive' | 'final' | 'ready';

const wait = (duration: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, duration);
  });

const waitForAnimationFrames = (count: number) =>
  new Promise<void>((resolve) => {
    const tick = (remaining: number) => {
      if (remaining <= 0) {
        resolve();
        return;
      }

      window.requestAnimationFrame(() => tick(remaining - 1));
    };

    tick(count);
  });

const waitForDomReady = () => {
  if (document.readyState !== 'loading') {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
  });
};

const waitForFonts = async () => {
  if ('fonts' in document) {
    await document.fonts.ready;
  }
};

const getCriticalImages = () =>
  Array.from(document.images)
    .filter((image) => {
      const rect = image.getBoundingClientRect();
      const isNearInitialViewport = rect.top < window.innerHeight * 1.4;

      return (
        image.hasAttribute('data-critical-image') ||
        image.loading === 'eager' ||
        image.closest('[data-hero-system]') ||
        isNearInitialViewport
      );
    })
    .slice(0, 8);

const waitForImages = async (images: HTMLImageElement[]) => {
  if (images.length === 0) {
    return;
  }

  await Promise.all(
    images.map(
      (image) =>
        new Promise<void>((resolve) => {
          if (image.complete) {
            resolve();
            return;
          }

          image.addEventListener('load', () => resolve(), { once: true });
          image.addEventListener('error', () => resolve(), { once: true });
        }),
    ),
  );
};

const markSeen = () => {
  try {
    window.sessionStorage.setItem(sessionKey, 'true');
  } catch {
    // Ignore storage restrictions.
  }
};

const dispatchComplete = () => {
  document.dispatchEvent(new CustomEvent('najhan:preloader:complete'));
};

const createWeightedStages = () => {
  const criticalImages = getCriticalImages();
  const stages: LoadingStage[] = [
    {
      key: 'dom',
      label: 'INITIALISING EXPERIENCE',
      weight: 15,
      run: async () => {
        await waitForDomReady();
        await wait(260);
      },
    },
    {
      key: 'fonts',
      label: 'LOADING TYPOGRAPHY',
      weight: 20,
      run: async () => {
        await waitForFonts();
        await wait(280);
      },
    },
    {
      key: 'images',
      label: 'PREPARING VISUAL SYSTEM',
      weight: 30,
      run: () => waitForImages(criticalImages),
    },
    {
      key: 'motion',
      label: 'LOADING PROJECT ARCHIVE',
      weight: 20,
      run: () => waitForAnimationFrames(1),
    },
    {
      key: 'layout',
      label: 'FINALISING PORTFOLIO',
      weight: 15,
      run: () => waitForAnimationFrames(2),
    },
  ];

  const totalWeight = stages.reduce((total, stage) => total + stage.weight, 0);
  let cumulative = 0;

  return stages.map<WeightedLoadingStage>((stage) => {
    cumulative += stage.weight;

    return {
      ...stage,
      target: Math.min(96, Math.round((cumulative / totalWeight) * 96)),
    };
  });
};

const getVisualStage = (stageKey: string): LoaderVisualStage => {
  if (stageKey === 'fonts') {
    return 'draw';
  }

  if (stageKey === 'images' || stageKey === 'motion') {
    return 'archive';
  }

  if (stageKey === 'layout') {
    return 'final';
  }

  return 'intro';
};

export const initPreloader = (): MotionCleanup => {
  const preloader = document.querySelector<HTMLElement>('[data-preloader]');
  const status = preloader?.querySelector<HTMLElement>('[data-preloader-status]');
  const percent = preloader?.querySelector<HTMLElement>('[data-preloader-percent]');
  const progress = preloader?.querySelector<HTMLElement>('[data-preloader-progress]');
  const signature = preloader?.querySelector<HTMLElement>('[data-signature]');
  const { gsap } = registerGsap();

  if (!preloader || !document.documentElement.classList.contains('is-loading')) {
    markSeen();
    dispatchComplete();
    return () => undefined;
  }

  markSeen();
  document.documentElement.classList.add('preloader-active');
  preloader.dataset.loaderStage = 'intro';

  const isReduced = prefersReducedMotion();
  const fallbackWaitMs = isReduced ? reducedMotionMaxWaitMs : maxWaitMs;
  const perStageWaitMs = isReduced ? reducedMotionStageWaitMs : stageWaitMs;
  const startedAt = window.performance.now();

  let rafId = 0;
  let targetProgress = 0;
  let displayedProgress = 0;
  let isComplete = false;
  let isSignatureStarted = false;

  const setVisualStage = (stage: LoaderVisualStage) => {
    preloader.dataset.loaderStage = stage;
  };

  const startSignature = () => {
    if (!signature || isSignatureStarted) {
      return;
    }

    isSignatureStarted = true;

    if (canUseMotion() && !isReduced) {
      animateSignatureDraw(signature, {
        duration: window.matchMedia('(max-width: 42rem)').matches ? 1 : 1.58,
        stagger: window.matchMedia('(max-width: 42rem)').matches ? 0.045 : 0.075,
        strokeOpacity: 0.22,
      });
    } else {
      showSignatureStatically(signature);
    }
  };

  const setProgress = (value: number) => {
    const safeValue = Math.max(0, Math.min(100, value));
    preloader.style.setProperty('--loader-progress', `${safeValue}%`);

    if (progress) {
      progress.style.transform = `scaleX(${safeValue / 100})`;
    }

    if (percent) {
      percent.textContent = `${Math.round(safeValue)}%`;
    }
  };

  const tick = () => {
    displayedProgress += (targetProgress - displayedProgress) * 0.16;

    if (Math.abs(targetProgress - displayedProgress) < 0.12) {
      displayedProgress = targetProgress;
    }

    setProgress(displayedProgress);

    if (!isComplete || displayedProgress < 99.8) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const finish = async (force = false) => {
    if (isComplete) {
      return;
    }

    isComplete = true;
    setVisualStage('ready');
    targetProgress = 100;

    if (status) {
      status.textContent = 'READY';
    }

    await wait(force || isReduced ? 40 : 180);

    if (!force && signature && canUseMotion() && !prefersReducedMotion()) {
      playSignatureSweep(signature);
    }

    await wait(force || isReduced ? 40 : 120);

    gsap.to(preloader, {
      autoAlpha: 0,
      y: -18,
      duration: force || isReduced ? 0.18 : 0.46,
      ease: 'power3.out',
      onComplete: () => {
        document.documentElement.classList.remove('is-loading', 'preloader-active');
        document.documentElement.classList.add('signature-loader-complete');
        preloader.setAttribute('hidden', '');
        dispatchComplete();
      },
    });
  };

  if (signature && isReduced) {
    showSignatureStatically(signature);
  }

  rafId = window.requestAnimationFrame(tick);

  const timeoutId = window.setTimeout(() => {
    if (status) {
      status.textContent = 'FINALISING PORTFOLIO';
    }

    targetProgress = Math.max(targetProgress, 96);
    setVisualStage('final');
    startSignature();
    finish(true);
  }, fallbackWaitMs);

  void (async () => {
    const stages: WeightedLoadingStage[] = isReduced
      ? [
          {
            key: 'reduced-layout',
            label: 'FINALISING PORTFOLIO',
            weight: 100,
            target: 96,
            run: () => wait(32),
          },
        ]
      : createWeightedStages();

    for (const stage of stages) {
      if (isComplete) {
        return;
      }

      if (status) {
        status.textContent = stage.label;
      }

      setVisualStage(getVisualStage(stage.key));

      await Promise.race([stage.run(), wait(perStageWaitMs)]);
      if (isComplete) {
        return;
      }

      targetProgress = stage.target;

      if (stage.key === 'dom') {
        startSignature();
      }
    }

    window.clearTimeout(timeoutId);
    if (!isReduced) {
      const elapsed = window.performance.now() - startedAt;
      await wait(Math.max(0, minimumFirstVisitMs - elapsed));
    }

    await wait(isReduced ? 20 : 80);
    await finish();
  })();

  const cleanupLoadFallback = onWindowEvent(
    'load',
    () => {
      if (!isComplete && targetProgress < 76) {
        targetProgress = 76;
      }
    },
    { once: true },
  );

  return () => {
    window.cancelAnimationFrame(rafId);
    window.clearTimeout(timeoutId);
    cleanupLoadFallback();
  };
};
