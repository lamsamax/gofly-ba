'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
// Ease in-out for programmatic (nav) scrolls — no abrupt start, no long tail.
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Smoothly scroll to an element, selector or Y position through Lenis. */
export function smoothScrollTo(target: HTMLElement | string | number, opts: { immediate?: boolean } = {}) {
  const lenis = lenisInstance;
  if (!lenis) {
    if (typeof target === 'number') window.scrollTo(0, target);
    else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
    return;
  }

  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null;
  if (typeof target === 'string' && !el) return;
  const resolved = el ?? (target as HTMLElement | number);

  // Duration scales with distance so short hops don't crawl and long jumps
  // (e.g. back up through the pinned hero) don't feel like a teleport.
  const destY =
    typeof resolved === 'number'
      ? resolved
      : resolved.getBoundingClientRect().top + window.scrollY;
  const distance = Math.abs(destY - window.scrollY);
  const duration = Math.min(2.2, Math.max(0.9, distance / 2500));

  lenis.scrollTo(resolved, {
    immediate: opts.immediate,
    duration,
    easing: easeInOutCubic,
    force: true,
  });
}

function reveal() {
  document.documentElement.classList.remove('hash-jump');
}

/** Parses an href and returns the in-page hash target if it points at the current page. */
function samePageTarget(anchor: HTMLAnchorElement): string | 'top' | null {
  if (anchor.target && anchor.target !== '_self') return null;
  const raw = anchor.getAttribute('href');
  if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:')) return null;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname !== window.location.pathname) return null;

  if (url.hash && url.hash.length > 1) return url.hash;
  return 'top';
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    const lenis = new Lenis({
      duration: 1.4,
      easing: easeOutExpo,
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisInstance = lenis;

    // Keep GSAP's pinned ScrollTrigger animations (e.g. the hero) in sync
    // with Lenis's smoothed scroll position.
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => { lenis.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Intercept same-page links (navbar, logo, footer) in the capture phase,
    // before Next's <Link> handler, so the jump goes through Lenis instead of
    // a native instant scroll that desyncs Lenis and the pinned hero.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.('a');
      if (!anchor) return;
      const target = samePageTarget(anchor as HTMLAnchorElement);
      if (!target) {
        // Navigating to another page's #section (e.g. /destinacije -> /#benefits):
        // hide until we've jumped there, so the hero doesn't flash first.
        const url = new URL((anchor as HTMLAnchorElement).href, window.location.href);
        if (url.origin === window.location.origin && url.hash.length > 1 && !(anchor as HTMLAnchorElement).target) {
          document.documentElement.classList.add('hash-jump');
          window.setTimeout(reveal, 2000); // safety net
        }
        return;
      }

      e.preventDefault();
      if (target === 'top') {
        smoothScrollTo(0);
        if (window.location.hash) history.replaceState(history.state, '', window.location.pathname);
      } else if (document.querySelector(target)) {
        smoothScrollTo(target);
        history.replaceState(history.state, '', target);
      }
    };
    document.addEventListener('click', onClick, true);

    return () => {
      document.removeEventListener('click', onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // After a route change (e.g. /destinacije -> /#benefits) the pinned hero's
  // spacer is created only after mount, so Next's own hash scroll lands on
  // the wrong spot (inside the clouds). Re-measure, then scroll to the hash.
  useEffect(() => {
    const lenis = lenisInstance;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        lenis?.resize();
        const hash = window.location.hash;
        if (hash.length > 1 && document.querySelector(hash)) {
          smoothScrollTo(hash, { immediate: true });
          // One more frame so the pinned hero / ScrollTrigger settle at the new
          // position before the page fades back in.
          requestAnimationFrame(() => { ScrollTrigger.update(); reveal(); });
        } else {
          lenis?.scrollTo(0, { immediate: true, force: true });
          reveal();
        }
      });
    });
    const safety = window.setTimeout(reveal, 2000);
    return () => {
      window.clearTimeout(safety);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname]);

  return <>{children}</>;
}
