import type { MotionCleanup } from './motion-settings';
import { canUseHeavyMotion, canUseMotion, desktopQuery } from './motion-settings';
import { registerGsap, refreshScrollTriggers, withScrollMatchMedia } from './gsap';

const initProjectFilters = (): MotionCleanup => {
  const { Flip } = registerGsap();
  const cleanup: MotionCleanup[] = [];
  const systems = document.querySelectorAll<HTMLElement>('[data-project-system]');

  systems.forEach((system) => {
    const filterButtons = system.querySelectorAll<HTMLButtonElement>('[data-project-filter]');
    const projectCards = document.querySelectorAll<HTMLElement>('[data-project-card]');

    filterButtons.forEach((button) => {
      const listener = () => {
        const selectedFilter = button.dataset.projectFilter ?? 'All';
        const state = canUseMotion() ? Flip.getState(projectCards) : undefined;

        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('is-active', isActive);
          filterButton.setAttribute('aria-pressed', String(isActive));
        });

        projectCards.forEach((card) => {
          const filters = card.dataset.projectFilters?.split('|') ?? [];
          const shouldShow = selectedFilter === 'All' || filters.includes(selectedFilter);
          card.hidden = !shouldShow;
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

      button.addEventListener('click', listener);
      cleanup.push(() => button.removeEventListener('click', listener));
    });
  });

  return () => cleanup.forEach((dispose) => dispose());
};

const initProjectCardHover = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseHeavyMotion()) {
    return () => undefined;
  }

  const cleanup: MotionCleanup[] = [];

  gsap.utils.toArray<HTMLElement>('[data-project-card]').forEach((card) => {
    const visual = card.querySelector<HTMLElement>('[data-project-visual]');
    const tags = card.querySelectorAll<HTMLElement>('[data-project-tag]');
    const index = card.querySelector<HTMLElement>('[data-project-index]');
    const arrow = card.querySelector<HTMLElement>('.lucide');

    const enter = () => {
      gsap.to(visual, { scale: 1.025, y: -6, duration: 0.42, ease: 'power3.out', overwrite: true });
      gsap.to(index, { x: 8, duration: 0.38, ease: 'power3.out', overwrite: true });
      gsap.to(tags, {
        y: -4,
        autoAlpha: 1,
        stagger: 0.025,
        duration: 0.28,
        ease: 'power3.out',
        overwrite: true,
      });
      gsap.to(arrow, { x: 4, y: -2, duration: 0.3, ease: 'power3.out', overwrite: true });
    };

    const leave = () => {
      gsap.to([visual, index, arrow], {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: true,
      });
      gsap.to(tags, { y: 0, duration: 0.32, ease: 'power3.out', overwrite: true });
    };

    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    cleanup.push(() => {
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
    });
  });

  return () => cleanup.forEach((dispose) => dispose());
};

const initCaseSequence = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseMotion()) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    withScrollMatchMedia({
      [desktopQuery]: () => {
        if (!canUseHeavyMotion()) {
          return undefined;
        }

        gsap.utils.toArray<HTMLElement>('[data-horizontal-sequence]').forEach((sequence) => {
          const viewport = sequence.querySelector<HTMLElement>('[data-horizontal-viewport]');
          const track = sequence.querySelector<HTMLElement>('[data-horizontal-track]');
          const panels = sequence.querySelectorAll<HTMLElement>('[data-story-panel]');
          const activeLabel = sequence.querySelector<HTMLElement>('[data-case-active-label]');
          const stageFill = sequence.querySelector<HTMLElement>('[data-case-stage-fill]');
          const stageMarkers = sequence.querySelectorAll<HTMLElement>('[data-case-stage-marker]');

          if (!viewport || !track || panels.length === 0) {
            return;
          }

          sequence.dataset.cursorDrag = 'true';

          const progress = document.createElement('span');
          progress.className = 'case-sequence__progress';
          progress.setAttribute('aria-hidden', 'true');
          sequence.append(progress);

          const getDistance = () => {
            const viewportWidth = viewport.clientWidth || window.innerWidth;
            const lastPanel = panels[panels.length - 1];

            if (!lastPanel) {
              return 0;
            }

            const centeredPanelOffset = (viewportWidth - lastPanel.offsetWidth) / 2;
            return Math.max(0, lastPanel.offsetLeft - centeredPanelOffset);
          };

          const getScrollLength = () => Math.max(getDistance() * 1.85, window.innerHeight * 1.6);

          const updateActivePanel = (progressValue: number) => {
            const activeIndex = Math.min(
              panels.length - 1,
              Math.max(0, Math.round(progressValue * (panels.length - 1))),
            );

            panels.forEach((panel, index) => {
              panel.classList.toggle('is-active', index === activeIndex);
            });

            stageMarkers.forEach((marker, index) => {
              marker.classList.toggle('is-active', index === activeIndex);
              marker.classList.toggle('is-past', index < activeIndex);
            });

            if (activeLabel) {
              const activePanel = panels[activeIndex];
              const label =
                activePanel?.dataset.storyLabel ?? String(activeIndex + 1).padStart(2, '0');
              const title = activePanel?.dataset.storyTitle ?? '';
              activeLabel.textContent = `${label} / ${title}`;
            }

            if (stageFill) {
              stageFill.style.transform = `scaleX(${progressValue})`;
            }

            sequence.style.setProperty('--case-active-index', String(activeIndex + 1));
          };

          updateActivePanel(0);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: sequence,
              start: 'top top',
              end: () => `+=${getScrollLength()}`,
              scrub: 1.35,
              pin: sequence,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onEnter: () => gsap.set(progress, { autoAlpha: 1 }),
              onEnterBack: () => gsap.set(progress, { autoAlpha: 1 }),
              onLeave: () => gsap.set(progress, { autoAlpha: 0 }),
              onLeaveBack: () => gsap.set(progress, { autoAlpha: 0 }),
              onUpdate: (self) => {
                progress.style.transform = `scaleX(${self.progress})`;
                updateActivePanel(self.progress);
              },
            },
          });

          gsap.to(track.querySelectorAll<HTMLElement>('[data-story-visual]'), {
            xPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sequence,
              start: 'top top',
              end: () => `+=${getScrollLength()}`,
              scrub: 1.55,
            },
          });

          gsap.to(track.querySelectorAll<HTMLElement>('[data-story-body]'), {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sequence,
              start: 'top top',
              end: () => `+=${getScrollLength()}`,
              scrub: 1.65,
            },
          });
        });

        return undefined;
      },
    });
  });

  return () => {
    context.revert();
    document.querySelectorAll('.case-sequence__progress').forEach((element) => element.remove());
  };
};

const initRoadmapMotion = (): MotionCleanup => {
  const { gsap } = registerGsap();

  if (!canUseMotion()) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-roadmap-section]').forEach((section) => {
      const list = section.querySelector<HTMLElement>('[data-roadmap-list]');
      const stages = section.querySelectorAll<HTMLElement>('[data-roadmap-stage]');

      if (!list || stages.length === 0) {
        return;
      }

      gsap.fromTo(
        list,
        { '--roadmap-progress': 0 },
        {
          '--roadmap-progress': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      );

      stages.forEach((stage, index) => {
        gsap.fromTo(
          stage,
          { autoAlpha: 0.6, x: 16 },
          {
            autoAlpha: index === 0 ? 1 : 0.82,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 88%',
              once: true,
              toggleClass: {
                targets: stage,
                className: index === 0 ? 'is-current' : 'is-visible',
              },
            },
          },
        );
      });
    });
  });

  return () => context.revert();
};

export const initProjectStory = (): MotionCleanup => {
  const cleanup = [
    initProjectFilters(),
    initProjectCardHover(),
    initCaseSequence(),
    initRoadmapMotion(),
  ];

  return () => cleanup.forEach((dispose) => dispose());
};
