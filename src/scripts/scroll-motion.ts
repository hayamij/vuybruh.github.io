/**
 * Orchestrated scroll-driven motion for Vuyfoto:
 * 1. Global reading hairline progress (--scroll-progress)
 * 2. Hero layered photographic parallax & gentle scale
 * 3. Opposing-velocity dual-row featured filmstrip bound to scroll progress
 * 4. Opposing-column parallax in the "Let it happen" woodland story band
 * 5. Scroll-triggered entrance glides (IntersectionObserver, always readable)
 *
 * Strictly honors `prefers-reduced-motion: reduce`.
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rootEl = document.documentElement;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function initHeaderScrollState() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const lightSection = document.querySelector<HTMLElement>('#archive');
  if (!header) return;

  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 36);
    if (lightSection) {
      const rect = lightSection.getBoundingClientRect();
      const footer = document.querySelector<HTMLElement>('footer');
      const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
      const inLight = rect.top <= 72 && footerTop > 72;
      header.classList.toggle('is-on-light', inLight);
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initScrollMotion() {
  if (prefersReducedMotion) return;

  rootEl.classList.add('js-motion');

  const heroSection = document.querySelector<HTMLElement>('[data-hero-stage]');
  const heroLayers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-speed]'));

  const reelSection = document.querySelector<HTMLElement>('[data-reel-section]');
  const reelRowLeft = document.querySelector<HTMLElement>('[data-reel-row="left"]');
  const reelRowRight = document.querySelector<HTMLElement>('[data-reel-row="right"]');
  const reelBar = document.querySelector<HTMLElement>('[data-reel-progress]');

  const storySection = document.querySelector<HTMLElement>('[data-story-band]');
  const storyColLeft = document.querySelector<HTMLElement>('[data-story-col="left"]');
  const storyColRight = document.querySelector<HTMLElement>('[data-story-col="right"]');

  let targetScrollY = window.scrollY;
  let currentScrollY = window.scrollY;
  let rafId = 0;

  const isDesktopMotion = () => window.innerWidth >= 900;

  const renderFrame = () => {
    currentScrollY += (targetScrollY - currentScrollY) * 0.14;
    if (Math.abs(targetScrollY - currentScrollY) < 0.2) {
      currentScrollY = targetScrollY;
    }

    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const globalProgress = clamp(currentScrollY / docHeight, 0, 1);
    rootEl.style.setProperty('--scroll-progress', globalProgress.toFixed(4));

    // 1. Hero parallax layers
    if (heroSection && currentScrollY < window.innerHeight * 1.5) {
      const heroProgress = clamp(currentScrollY / Math.max(1, heroSection.offsetHeight), 0, 1.2);
      for (const el of heroLayers) {
        const speed = Number(el.dataset.parallaxSpeed || '0');
        const scaleAmt = Number(el.dataset.parallaxScale || '0');
        const shiftY = heroProgress * speed * 120;
        const scale = 1 + heroProgress * scaleAmt;
        el.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
    }

    // 2. Scroll-driven opposing dual-row featured filmstrip (desktop)
    if (reelSection && reelRowLeft && reelRowRight) {
      const rect = reelSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - rect.top) / (vh + rect.height), 0, 1);

      if (reelBar) {
        reelBar.style.transform = `scaleX(${Math.max(0.08, p).toFixed(4)})`;
      }

      if (isDesktopMotion()) {
        const maxLeft = Math.max(0, reelRowLeft.scrollWidth - window.innerWidth + 48);
        const maxRight = Math.max(0, reelRowRight.scrollWidth - window.innerWidth + 48);
        // Row 1 glides left as user scrolls down; Row 2 starts shifted left and glides right
        const txLeft = -p * Math.min(maxLeft, 680);
        const txRight = -(1 - p) * Math.min(maxRight, 680);
        reelRowLeft.style.transform = `translate3d(${txLeft.toFixed(2)}px, 0, 0)`;
        reelRowRight.style.transform = `translate3d(${txRight.toFixed(2)}px, 0, 0)`;
      } else {
        reelRowLeft.style.transform = '';
        reelRowRight.style.transform = '';
      }
    }

    // 3. Opposing-column parallax in "Let it happen" woodland band
    if (storySection && storyColLeft && storyColRight) {
      const rect = storySection.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 1.15 && rect.bottom > -vh * 0.15) {
        const p = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
        const offset = (p - 0.5) * 56;
        storyColLeft.style.transform = `translate3d(0, ${(-offset).toFixed(2)}px, 0)`;
        storyColRight.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      }
    }

    if (Math.abs(targetScrollY - currentScrollY) >= 0.2) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  };

  const schedule = () => {
    targetScrollY = window.scrollY;
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  // Gentle scroll-triggered glide reveals
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    );

    for (const el of revealEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.setAttribute('data-reveal', 'visible');
      } else {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      }
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });

  renderFrame();
}

initHeaderScrollState();
initScrollMotion();
