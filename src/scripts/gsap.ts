import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMotionDebug } from './motion-settings';

let registered = false;

export const registerGsap = () => {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, Flip);
    registered = true;
  }

  ScrollTrigger.defaults({
    markers: isMotionDebug,
  });

  return { gsap, ScrollTrigger, Flip };
};

export const refreshScrollTriggers = () => {
  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
};

export const withScrollMatchMedia = (vars: Record<string, () => void | undefined>) => {
  const scrollTriggerApi = ScrollTrigger as unknown as {
    matchMedia: (conditions: Record<string, () => void | undefined>) => void;
  };
  scrollTriggerApi.matchMedia(vars);
};

export { gsap, ScrollTrigger, Flip };
