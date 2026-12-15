/**
 * Interactive Concept Filter & Accessible Full-Screen Lightbox
 * - Filters the 73-photo archive smoothly by concept shoot
 * - Supports clicking ANY photo across Hero, Featured Reel, Story Band, or Archive
 * - Full keyboard navigation (Escape, ArrowLeft, ArrowRight), touch swipe, focus restoration
 */

interface LightboxPhoto {
  id: string;
  fullSrc: string;
  thumbSrc: string;
  title: string;
  conceptEn: string;
  conceptVi: string;
  displayDate: string;
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
  width: number;
  height: number;
}

function initGalleryAndLightbox() {
  const dataScript = document.getElementById('vuyfoto-catalog-data');
  if (!dataScript?.textContent) return;

  let catalog: LightboxPhoto[] = [];
  try {
    catalog = JSON.parse(dataScript.textContent) as LightboxPhoto[];
  } catch {
    return;
  }

  const byId = new Map<string, LightboxPhoto>(catalog.map((p) => [p.id, p]));

  // --- Concept Filter & Progressive Show-More Logic ---
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-concept-filter]'));
  const archiveGrid = document.querySelector<HTMLElement>('[data-archive-grid]');
  const archiveItems = Array.from(document.querySelectorAll<HTMLElement>('[data-archive-item]'));
  const conceptNoteEl = document.querySelector<HTMLElement>('[data-concept-note]');
  const conceptCountEl = document.querySelector<HTMLElement>('[data-concept-count]');
  const showAllWrap = document.querySelector<HTMLElement>('[data-archive-more-wrap]');
  const showAllBtn = document.querySelector<HTMLButtonElement>('[data-archive-show-all]');
  const initialLimit = Number(archiveGrid?.dataset.initialLimit || '18');

  let activeConcept = 'all';
  let allExpanded = false;

  const applyFilter = (slug: string) => {
    activeConcept = slug;
    let totalMatching = 0;

    for (const btn of filterBtns) {
      const isMatch = btn.dataset.conceptFilter === slug;
      btn.setAttribute('aria-pressed', String(isMatch));
      btn.classList.toggle('is-active', isMatch);
      if (isMatch && conceptNoteEl) {
        conceptNoteEl.textContent = btn.dataset.conceptDesc || '';
      }
    }

    for (const item of archiveItems) {
      const match = slug === 'all' || item.dataset.concept === slug;
      if (match) {
        totalMatching++;
        const idx = Number(item.dataset.index || '0');
        const shouldHide = slug === 'all' && !allExpanded && idx >= initialLimit;
        item.hidden = shouldHide;
      } else {
        item.hidden = true;
      }
    }

    if (showAllWrap) {
      showAllWrap.hidden = slug !== 'all' || allExpanded || totalMatching <= initialLimit;
    }

    if (conceptCountEl) {
      conceptCountEl.textContent = `${totalMatching} khung hình`;
    }
  };

  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.conceptFilter || 'all';
      applyFilter(slug);
    });
  }

  showAllBtn?.addEventListener('click', () => {
    allExpanded = true;
    applyFilter(activeConcept);
  });

  // --- Lightbox Controller ---
  const dialog = document.getElementById('vuyfoto-lightbox') as HTMLDialogElement | null;
  if (!dialog) return;

  const imgEl = dialog.querySelector<HTMLImageElement>('[data-lb-img]');
  const titleEl = dialog.querySelector<HTMLElement>('[data-lb-title]');
  const conceptEl = dialog.querySelector<HTMLElement>('[data-lb-concept]');
  const exifEl = dialog.querySelector<HTMLElement>('[data-lb-exif]');
  const counterEl = dialog.querySelector<HTMLElement>('[data-lb-counter]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-next]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-close]');

  let currentSequence: LightboxPhoto[] = catalog;
  let currentIndex = 0;
  let lastTrigger: HTMLElement | null = null;

  const renderLightbox = () => {
    const item = currentSequence[currentIndex];
    if (!item || !imgEl) return;

    imgEl.classList.add('is-loading');
    const preloader = new Image();
    preloader.onload = () => {
      imgEl.src = item.fullSrc;
      imgEl.width = item.width;
      imgEl.height = item.height;
      imgEl.alt = `${item.conceptVi} — ${item.title || 'Vuyfoto'}`;
      imgEl.classList.remove('is-loading');
    };
    preloader.onerror = () => {
      imgEl.src = item.thumbSrc;
      imgEl.classList.remove('is-loading');
    };
    preloader.src = item.fullSrc;

    // Show thumb immediately while full-res loads for zero blank flash
    if (imgEl.src !== item.fullSrc) {
      imgEl.src = item.thumbSrc;
      imgEl.alt = `${item.conceptVi} — ${item.title || 'Vuyfoto'}`;
    }

    if (titleEl) {
      titleEl.textContent = item.title || item.conceptVi;
    }
    if (conceptEl) {
      conceptEl.textContent = `${item.conceptEn} · ${item.conceptVi}`;
    }
    if (exifEl) {
      const parts = [
        item.camera,
        item.lens,
        [item.focalLength, item.aperture, item.shutter, item.iso].filter(Boolean).join(' · '),
        item.displayDate,
      ].filter(Boolean);
      exifEl.textContent = parts.join('  /  ');
    }
    if (counterEl) {
      counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentSequence.length).padStart(2, '0')}`;
    }
  };

  const openLightbox = (photoId: string, group?: string, trigger?: HTMLElement) => {
    lastTrigger = trigger ?? null;

    if (group === 'featured') {
      const featuredTriggers = Array.from(document.querySelectorAll<HTMLElement>('[data-photo-group="featured"]'));
      const seq = featuredTriggers
        .map((el) => byId.get(el.dataset.photoId || ''))
        .filter((p): p is LightboxPhoto => Boolean(p));
      currentSequence = seq.length > 0 ? seq : catalog;
    } else if (group === 'archive' && activeConcept !== 'all') {
      currentSequence = catalog.filter((p) => {
        const el = document.querySelector<HTMLElement>(`[data-archive-item][data-photo-id="${p.id}"]`);
        return el && !el.hidden;
      });
      if (currentSequence.length === 0) currentSequence = catalog;
    } else {
      currentSequence = catalog;
    }

    const foundIdx = currentSequence.findIndex((p) => p.id === photoId);
    currentIndex = foundIdx >= 0 ? foundIdx : 0;

    renderLightbox();
    if (!dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    if (dialog.open) {
      dialog.close();
    }
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  const step = (delta: number) => {
    if (currentSequence.length === 0) return;
    currentIndex = (currentIndex + delta + currentSequence.length) % currentSequence.length;
    renderLightbox();
  };

  // Delegate clicks on any photo trigger across the page
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-open-photo]');
    if (!target) return;
    const id = target.dataset.photoId;
    if (!id) return;
    e.preventDefault();
    openLightbox(id, target.dataset.photoGroup, target);
  });

  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));
  closeBtn?.addEventListener('click', closeLightbox);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeLightbox();
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    }
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  dialog.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true },
  );
  dialog.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
      if (Math.abs(dx) > 48) {
        step(dx < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );
}

initGalleryAndLightbox();
