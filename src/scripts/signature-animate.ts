import { registerGsap } from './gsap';

const signaturePathSelector = '[data-signature-path]';
const signatureSweepSelector = '[data-signature-sweep]';
const signatureFillSelector = '[data-signature-fill]';

type SignatureDrawOptions = {
  duration?: number;
  stagger?: number;
  fillOpacity?: number;
  strokeOpacity?: number;
};

export const prepareSignaturePaths = (signature: HTMLElement) => {
  const paths = signature.querySelectorAll<SVGPathElement>(signaturePathSelector);

  paths.forEach((path) => {
    try {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    } catch {
      path.style.strokeDasharray = '0';
      path.style.strokeDashoffset = '0';
    }
  });
};

export const showSignatureStatically = (signature: HTMLElement) => {
  signature.querySelectorAll<SVGPathElement>(signaturePathSelector).forEach((path) => {
    path.style.strokeDasharray = '0';
    path.style.strokeDashoffset = '0';
    path.style.opacity = '0';
  });

  const sweep = signature.querySelector<SVGPathElement>(signatureSweepSelector);
  const fill = signature.querySelector<HTMLElement>(signatureFillSelector);

  if (sweep) {
    sweep.style.opacity = '0';
  }

  if (fill) {
    fill.style.opacity = '1';
  }
};

export const animateSignatureDraw = (
  signature: HTMLElement,
  options: SignatureDrawOptions = {},
) => {
  const { gsap } = registerGsap();
  const paths = gsap.utils.toArray<SVGPathElement>(
    signature.querySelectorAll<SVGPathElement>(signaturePathSelector),
  );
  const fill = signature.querySelector<HTMLElement>(signatureFillSelector);
  const draw = signature.querySelector<SVGElement>('.signature-mark__draw');
  const duration = options.duration ?? 1.38;
  const stagger = options.stagger ?? 0.08;
  const fillOpacity = options.fillOpacity ?? 1;
  const strokeOpacity = options.strokeOpacity ?? 0.34;

  prepareSignaturePaths(signature);

  if (draw) {
    gsap.set(draw, { opacity: 1 });
  }

  gsap.set(paths, { opacity: 0.92 });

  if (fill) {
    gsap.set(fill, { opacity: 0 });
  }

  if (paths.length === 0) {
    return gsap.timeline();
  }

  const timeline = gsap.timeline().to(paths, {
    strokeDashoffset: 0,
    duration,
    ease: 'power3.out',
    stagger,
  });

  if (fill) {
    timeline.to(
      fill,
      {
        opacity: fillOpacity,
        duration: 0.34,
        ease: 'power2.out',
      },
      '-=0.24',
    );
  }

  timeline.to(
    paths,
    {
      opacity: strokeOpacity,
      duration: 0.28,
      ease: 'power2.out',
    },
    '<',
  );

  return timeline;
};

export const playSignatureSweep = (signature: HTMLElement) => {
  const { gsap } = registerGsap();
  const sweep = signature.querySelector<SVGPathElement>(signatureSweepSelector);

  if (!sweep) {
    return gsap.timeline();
  }

  try {
    const length = sweep.getTotalLength();
    gsap.set(sweep, {
      opacity: 1,
      strokeDasharray: length * 0.18,
      strokeDashoffset: length,
    });

    return gsap
      .timeline()
      .to(sweep, {
        strokeDashoffset: 0,
        duration: 0.48,
        ease: 'power2.out',
      })
      .to(
        sweep,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        '-=0.12',
      );
  } catch {
    return gsap.timeline();
  }
};
