import type { MotionCleanup } from './motion-settings';
import { canUseMotion, revealInstantly } from './motion-settings';
import { registerGsap, refreshScrollTriggers } from './gsap';

export const initSkillsMotion = (): MotionCleanup => {
  const { gsap, Flip } = registerGsap();
  const cleanup: MotionCleanup[] = [];
  const systems = gsap.utils.toArray<HTMLElement>('[data-skill-system]');

  systems.forEach((system) => {
    const filterButtons = system.querySelectorAll<HTMLButtonElement>('[data-skill-filter]');
    const viewButtons = system.querySelectorAll<HTMLButtonElement>('[data-skill-view-trigger]');
    const categorySections = system.querySelectorAll<HTMLElement>('[data-skill-category]');
    const viewPanels = system.querySelectorAll<HTMLElement>('[data-skill-view-panel]');

    const setCategory = (button: HTMLButtonElement) => {
      const selectedCategory = button.dataset.skillFilter ?? 'all';
      const state = canUseMotion() ? Flip.getState(categorySections) : undefined;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle('is-active', isActive);
        filterButton.setAttribute('aria-pressed', String(isActive));
      });

      categorySections.forEach((section) => {
        const shouldShow = selectedCategory === 'all' || section.dataset.skillCategory === selectedCategory;
        section.hidden = !shouldShow;
      });

      if (state && canUseMotion()) {
        Flip.from(state, {
          duration: 0.42,
          ease: 'power3.out',
          absolute: false,
          nested: true,
          onComplete: refreshScrollTriggers,
        });
      } else {
        refreshScrollTriggers();
      }
    };

    const setView = (button: HTMLButtonElement) => {
      const selectedView = button.dataset.skillViewTrigger;
      const state = canUseMotion() ? Flip.getState(viewPanels) : undefined;

      viewButtons.forEach((viewButton) => {
        const isActive = viewButton === button;
        viewButton.classList.toggle('is-active', isActive);
        viewButton.setAttribute('aria-pressed', String(isActive));
      });

      viewPanels.forEach((panel) => {
        panel.hidden = panel.dataset.skillViewPanel !== selectedView;
      });

      if (state && canUseMotion()) {
        Flip.from(state, {
          duration: 0.46,
          ease: 'power3.out',
          absolute: false,
          nested: true,
          onComplete: refreshScrollTriggers,
        });
      } else {
        refreshScrollTriggers();
      }
    };

    filterButtons.forEach((button) => {
      const listener = () => setCategory(button);
      button.addEventListener('click', listener);
      cleanup.push(() => button.removeEventListener('click', listener));
    });

    viewButtons.forEach((button) => {
      const listener = () => setView(button);
      button.addEventListener('click', listener);
      cleanup.push(() => button.removeEventListener('click', listener));
    });
  });

  if (!canUseMotion()) {
    revealInstantly();
    return () => cleanup.forEach((dispose) => dispose());
  }

  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-skill-progress]').forEach((bar) => {
      gsap.to(bar, {
        scaleX: 1,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 92%',
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-skill-count]').forEach((counter) => {
      const target = Number(counter.dataset.skillTarget ?? counter.textContent ?? 0);
      const state = { value: Number(counter.textContent ?? 0) };

      gsap.fromTo(
        state,
        { value: 0 },
        {
          value: target,
          duration: 0.95,
          ease: 'power3.out',
          snap: { value: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = String(Math.round(state.value));
          },
        },
      );
    });
  });

  cleanup.push(() => context.revert());

  return () => cleanup.forEach((dispose) => dispose());
};
