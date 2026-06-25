import type { MotionCleanup } from './motion-settings';
import { canUseHeavyMotion } from './motion-settings';
import { registerGsap } from './gsap';

export const initMagnetic = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseHeavyMotion()) {
    return () => undefined;
  }

  const cleanup: MotionCleanup[] = [];

  gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((element) => {
    const label = element.querySelector<HTMLElement>('[data-magnetic-label]') ?? element;

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        x: x * 0.14,
        y: y * 0.18,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: true,
      });

      if (label !== element) {
        gsap.to(label, {
          x: x * 0.05,
          y: y * 0.05,
          duration: 0.42,
          ease: 'power3.out',
          overwrite: true,
        });
      }
    };

    const leave = () => {
      gsap.to([element, label], {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.42)',
        overwrite: true,
      });
    };

    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);

    cleanup.push(() => {
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
    });
  });

  return () => cleanup.forEach((dispose) => dispose());
};
