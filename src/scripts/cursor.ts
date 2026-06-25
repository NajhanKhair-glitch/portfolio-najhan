import type { MotionCleanup } from './motion-settings';
import { canUseHeavyMotion, onDocumentEvent, onWindowEvent } from './motion-settings';
import { registerGsap } from './gsap';

export const initCursor = (): MotionCleanup => {
  const cursor = document.getElementById('cursor-root');
  const { gsap } = registerGsap();

  if (!cursor || !canUseHeavyMotion()) {
    return () => undefined;
  }

  document.documentElement.classList.add('custom-cursor-active');
  cursor.dataset.cursorReady = 'true';
  cursor.dataset.cursorActive = 'false';
  cursor.dataset.cursorMode = 'dot';
  cursor.dataset.cursorLabel = '';

  const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const target = { x: position.x, y: position.y };

  gsap.set(cursor, {
    xPercent: -50,
    yPercent: -50,
    x: position.x,
    y: position.y,
  });

  const ticker = () => {
    position.x += (target.x - position.x) * 0.22;
    position.y += (target.y - position.y) * 0.22;
    gsap.set(cursor, { x: position.x, y: position.y });
  };

  gsap.ticker.add(ticker);

  const cleanup: MotionCleanup[] = [
    () => gsap.ticker.remove(ticker),
    () => document.documentElement.classList.remove('custom-cursor-active'),
  ];

  cleanup.push(
    onDocumentEvent('pointermove', (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
    }),
  );

  cleanup.push(
    onWindowEvent('blur', () => {
      cursor.dataset.cursorActive = 'false';
      cursor.dataset.cursorMode = 'dot';
      cursor.dataset.cursorLabel = '';
    }),
  );

  cleanup.push(
    onDocumentEvent('pointerover', (event) => {
      const targetElement = event.target;

      if (!(targetElement instanceof Element)) {
        return;
      }

      const dragTarget = targetElement.closest<HTMLElement>('[data-cursor-drag]');
      const labelledTarget = targetElement.closest<HTMLElement>('[data-cursor-label]');
      const interactiveTarget = targetElement.closest('a, button, input, textarea, select, [data-magnetic]');

      if (dragTarget) {
        cursor.dataset.cursorActive = 'true';
        cursor.dataset.cursorMode = 'label';
        cursor.dataset.cursorLabel = 'DRAG';
        return;
      }

      if (labelledTarget?.dataset.cursorLabel) {
        cursor.dataset.cursorActive = 'true';
        cursor.dataset.cursorMode = 'label';
        cursor.dataset.cursorLabel = labelledTarget.dataset.cursorLabel;
        return;
      }

      if (interactiveTarget) {
        cursor.dataset.cursorActive = 'true';
        cursor.dataset.cursorMode = 'ring';
        cursor.dataset.cursorLabel = '';
      }
    }),
  );

  cleanup.push(
    onDocumentEvent('pointerout', (event) => {
      const targetElement = event.target;

      if (!(targetElement instanceof Element)) {
        return;
      }

      if (
        targetElement.closest(
          'a, button, input, textarea, select, [data-cursor-label], [data-cursor-drag], [data-magnetic]',
        )
      ) {
        cursor.dataset.cursorActive = 'false';
        cursor.dataset.cursorMode = 'dot';
        cursor.dataset.cursorLabel = '';
      }
    }),
  );

  return () => cleanup.forEach((dispose) => dispose());
};
