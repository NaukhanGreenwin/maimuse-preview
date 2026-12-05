import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s) as any) as T[];
const EASE = 'expo.out';

/* ---------- scroll: native (perf pass 2) ----------
   Lenis was removed: native scrolling runs on the compositor thread, so the page keeps moving
   even when the main thread is busy, and there is no 1.35 s input lag. */
const lenis = { stop: () => { document.documentElement.style.overflow = 'hidden'; }, start: () => { document.documentElement.style.overflow = ''; } };
ScrollTrigger.config({ ignoreMobileResize: true });

/* ---------- split text into straight-rising lines ---------- */
function splitLines(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const text = el.textContent!.trim().replace(/\s+/g, ' ');
  el.innerHTML = text.split(' ').map((w) => `<span class="w" aria-hidden="true" style="display:inline-block">${w}</span>`).join(' ');
  const words = $('.w', el);
  const lines: HTMLElement[][] = [];
  let top = -1;
  words.forEach((w) => {
    const t = w.offsetTop;
    if (Math.abs(t - top) > 4) { lines.push([]); top = t; }
    lines[lines.length - 1].push(w);
  });
  el.innerHTML = `<span class="sr-only">${text}</span>` + lines.map((l) => `<span class="line" aria-hidden="true"><span>${l.map((w) => w.textContent).join(' ')}</span></span>`).join('');
}

function boot() {
  document.documentElement.classList.add('ready');
  /* header */
  const hdr = document.querySelector<HTMLElement>('[data-hdr]')!;
  let last = 0;
  const onScroll = (y: number) => {
    hdr.classList.toggle('is-scrolled', y > 10);
    const menuOpen = document.querySelector('[data-menu]:not([hidden])');
    hdr.classList.toggle('is-hidden', !menuOpen && y > last && y > 400);
    last = y;
  };
  let hq = 0;
  addEventListener('scroll', () => { if (!hq) hq = requestAnimationFrame(() => { hq = 0; onScroll(scrollY); }); }, { passive: true });

  /* mobile menu */
  const burger = document.querySelector<HTMLButtonElement>('[data-burger]')!;
  const menu = document.querySelector<HTMLElement>('[data-menu]')!;
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (open) { lenis?.stop(); gsap.fromTo($('a', menu), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE, stagger: 0.06 }); }
    else lenis?.start();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) burger.click(); });

  if (reduce) { $('.fx-up,.fx-clip,.fx-wipe').forEach((e) => e.removeAttribute('style')); filmReduced(); return; }

  /* line reveals */
  $('.reveal-lines').forEach((el) => {
    splitLines(el);
    gsap.to($('.line > span', el), { yPercent: 0, y: 0, duration: 1.4, ease: EASE, stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%' }, onStart() {}, startAt: { yPercent: 105 } });
  });

  /* fade + rise, batched */
  ScrollTrigger.batch('.fx-up', { start: 'top 90%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.4, ease: EASE, stagger: 0.12, overwrite: true }) });

  /* soft clip reveals */
  $('.fx-clip').forEach((el) => gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  $('.fx-wipe').forEach((el) => gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } }));

  /* scroll-scrubbed zooms + parallax */
  $('[data-zoom]').forEach((el) => {
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.28 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $('[data-zoomout]').forEach((el) => {
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1 }, { scale: 1.18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  });
  $('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || '0.15');
    // move the image INSIDE its clipped frame only: the frame never leaves its grid cell, so it can't cover text
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { yPercent: amt * 50, scale: 1 + amt * 1.2 }, { yPercent: -amt * 50, scale: 1 + amt * 1.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $('.rule').forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 92%' } }));

  /* pinned expanding frame */
  $('[data-expand]').forEach((sec) => {
    const fr = sec.querySelector<HTMLElement>('.expand__frame')!;
    const cap = sec.querySelectorAll('.expand__cap');
    const img = fr.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=140%', scrub: 1, pin: true, anticipatePin: 1 } });
    tl.fromTo(fr, { clipPath: 'inset(18% 26% 18% 26% round 2px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut' }, 0);
    if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'power2.inOut' }, 0);
    tl.fromTo(cap, { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.05, ease: 'power2.out', duration: 0.35 }, 0.62);
  });

  /* horizontal pinned gallery (desktop) */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    $('.hgal').forEach((g) => {
      const track = g.querySelector<HTMLElement>('.hgal__track')!;
      const cards = $('.hgal__card', g);
      const dist = () => track.scrollWidth - innerWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: g, start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 } });
      cards.forEach((c) => {
        const f = c.querySelector('.frame');
        gsap.fromTo(f, { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left right', end: 'center center', scrub: true } });
        gsap.fromTo(f, { scale: 1 }, { scale: 0.86, immediateRender: false, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'center center', end: 'right left', scrub: true } });
      });
    });
  });

  /* marquee with scroll velocity */
  $('.marquee__track').forEach((t) => {
    t.innerHTML += t.innerHTML;
    const loop = gsap.to(t, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: t, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()), onUpdate: (s) => { const v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 600); gsap.to(loop, { timeScale: v * (s.direction || 1), duration: 0.3, overwrite: true }); gsap.to(loop, { timeScale: s.direction || 1, duration: 1.2, delay: 0.3 }); } });
  });

  document.addEventListener('visibilitychange', () => (document.hidden ? gsap.ticker.sleep() : gsap.ticker.wake()));
  film();
  cursor();
  magnetic();
  lightbox();
  curtainLinks();
  setTimeout(() => ScrollTrigger.refresh(), 400);
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- hero film: Ken Burns + crossfades of real photos ---------- */
function film() {
  const f = document.querySelector<HTMLElement>('[data-film]');
  if (!f) return;
  const slides = $('.film__slide', f);
  const bars = $('.film__bars b', f);
  const count = f.querySelector('.film__count span');
  const caps = $('[data-cap]', f);
  const D = 6.5;
  const moves = [
    { from: { scale: 1.16, xPercent: -2, yPercent: 1 }, to: { scale: 1.02, xPercent: 1, yPercent: -1 } },
    { from: { scale: 1.04, xPercent: 2, yPercent: 0 }, to: { scale: 1.16, xPercent: -2, yPercent: -1 } },
    { from: { scale: 1.18, xPercent: 0, yPercent: 2 }, to: { scale: 1.04, xPercent: 0, yPercent: -2 } },
    { from: { scale: 1.06, xPercent: -1, yPercent: -1 }, to: { scale: 1.18, xPercent: 2, yPercent: 1 } },
  ];
  const tl = gsap.timeline({ repeat: -1 });
  slides.forEach((s, i) => {
    const img = s.querySelector('img');
    const m = moves[i % moves.length];
    const t0 = i * D;
    tl.set(s, { zIndex: i + 1, visibility: 'visible' }, t0);
    if (i > 0) tl.set(slides[i - 1], { visibility: 'hidden' }, t0 + 1.7);
    if (i > 0) tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, t0);
    tl.fromTo(img, m.from, { ...m.to, duration: D + 1.6, ease: 'none' }, t0);
    tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: D, ease: 'none' }, t0);
    tl.set(bars[i], { scaleX: 0 }, t0 + D);
    tl.call(() => { if (count) count.textContent = String(i + 1).padStart(2, '0'); caps.forEach((c, k) => c.toggleAttribute('hidden', k !== i)); }, undefined, t0 + 0.3);
  });
  // last slide fades back into first
  tl.set(slides[0], { zIndex: slides.length + 1, visibility: 'visible' }, slides.length * D);
  tl.set(slides[slides.length - 1], { visibility: 'hidden' }, slides.length * D + 1.7);
  tl.fromTo(slides[0], { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.inOut', immediateRender: false }, slides.length * D);
  tl.set(slides.slice(1), { opacity: 0 }, slides.length * D + 1.6);
  tl.set(slides[0], { zIndex: 1 }, slides.length * D + 1.6);
  ScrollTrigger.create({ trigger: f, start: 'top top', end: 'bottom top', onLeave: () => { tl.pause(); f.style.visibility = 'hidden'; }, onEnterBack: () => { f.style.visibility = ''; tl.resume(); } });
  // scroll: depth parallax on copy, slight zoom out of the stage
  gsap.to(f.querySelector('.film__copy'), { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: f, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(f.querySelector('.film__stage'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: f, start: 'top top', end: 'bottom top', scrub: true } });
  // intro
  const intro = gsap.timeline({ delay: document.documentElement.classList.contains('seen') ? 0.1 : 1.3 });
  intro.from($('.film__title .line > span', f), { yPercent: 105, duration: 1.6, ease: EASE, stagger: 0.1 }).from($('.film__meta > *', f), { opacity: 0, y: 20, duration: 1.2, ease: EASE, stagger: 0.08 }, '-=1.1');
}
function filmReduced() {
  const f = document.querySelector<HTMLElement>('[data-film]');
  if (f) $('[data-cap]', f).forEach((c, k) => c.toggleAttribute('hidden', k !== 0));
}

/* ---------- cursor ---------- */
function cursor() {
  if (!fine) return;
  const c = document.querySelector<HTMLElement>('.cursor')!;
  const x = gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3' });
  const y = gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3' });
  c.style.opacity = '0';
  addEventListener('pointermove', (e) => { c.style.opacity = '1'; x(e.clientX); y(e.clientY); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement;
    c.classList.toggle('is-view', !!t.closest('[data-view]'));
    c.classList.toggle('is-link', !t.closest('[data-view]') && !!t.closest('a,button'));
  });
}

/* ---------- magnetic buttons ---------- */
function magnetic() {
  if (!fine) return;
  $('.magnetic').forEach((el) => {
    const xT = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1,0.4)' });
    const yT = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1,0.4)' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * 0.3); yT((e.clientY - r.top - r.height / 2) * 0.4); });
    el.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });
}

/* ---------- gallery zoom (FLIP lightbox) ---------- */
function lightbox() {
  const items = $<HTMLButtonElement>('[data-zoomable]');
  if (!items.length) return;
  const box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML = '<button class="lb__close" aria-label="Close image">Close</button><img alt="" />';
  document.body.appendChild(box);
  const big = box.querySelector('img')!;
  let from: HTMLElement | null = null;
  const close = () => {
    if (!from) return;
    const r = from.getBoundingClientRect(); const b = big.getBoundingClientRect();
    gsap.to(big, { x: r.left + r.width / 2 - (b.left + b.width / 2), y: r.top + r.height / 2 - (b.top + b.height / 2), scale: r.width / b.width, duration: 0.8, ease: 'expo.inOut' });
    gsap.to(box, { backgroundColor: 'rgba(246,243,238,0)', duration: 0.8, ease: 'expo.inOut', onComplete: () => { box.classList.remove('is-open'); gsap.set(big, { clearProps: 'all' }); lenis?.start(); from?.focus(); from = null; } });
  };
  items.forEach((btn) => btn.addEventListener('click', () => {
    const img = btn.querySelector('img')!;
    from = btn;
    big.src = img.currentSrc || img.src; big.alt = img.alt;
    box.classList.add('is-open');
    lenis?.stop();
    const r = img.getBoundingClientRect();
    requestAnimationFrame(() => {
      const b = big.getBoundingClientRect();
      gsap.fromTo(big, { x: r.left + r.width / 2 - (b.left + b.width / 2), y: r.top + r.height / 2 - (b.top + b.height / 2), scale: r.width / b.width }, { x: 0, y: 0, scale: 1, duration: 1, ease: 'expo.inOut' });
      gsap.fromTo(box, { backgroundColor: 'rgba(246,243,238,0)' }, { backgroundColor: 'rgba(246,243,238,0.97)', duration: 0.8 });
      (box.querySelector('.lb__close') as HTMLElement).focus();
    });
  }));
  box.addEventListener('click', (e) => { if (e.target === box || (e.target as HTMLElement).closest('.lb__close')) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---------- curtain fallback when cross-document view transitions are unsupported ---------- */
function curtainLinks() {
  if ('onpagereveal' in window) return;
  const cur = document.querySelector<HTMLElement>('.curtain')!;
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a || a.target || e.metaKey || e.ctrlKey || a.origin !== location.origin || a.hash && a.pathname === location.pathname || /^(mailto|tel):/.test(a.href)) return;
    e.preventDefault();
    gsap.fromTo(cur, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'expo.inOut', onComplete: () => { location.href = a.href; } });
  });
  addEventListener('pageshow', () => gsap.set(cur, { yPercent: 100 }));
}

/* ---------- preloader ---------- */
const pre = document.querySelector<HTMLElement>('.preloader');
const seen = document.documentElement.classList.contains('seen');
try { sessionStorage.setItem('mm-seen', '1'); } catch {}
if (pre && !seen && !reduce) {
  setTimeout(() => { pre.classList.add('is-done'); setTimeout(() => pre.remove(), 1200); }, 1300);
} else pre?.remove();
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(() => boot());
