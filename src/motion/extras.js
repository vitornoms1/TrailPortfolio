// Animações extras, por cima dos módulos prontos. Nenhuma é dirigida pelo scroll (o scroll só move o mundo):
// entram por tempo, reagem ao ponteiro ou são vida ambiente em loop.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEG_H, BAND } from './cena.js';

const once = (trigger, onEnter, start = 'top 86%') => ScrollTrigger.create({ trigger, start, once: true, onEnter });
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

export function extras({ reduced = false } = {}) {
  decorateFrames();
  demoLinks(reduced);
  if (reduced) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lite = document.documentElement.classList.contains('lite');
  counters();
  entrances();
  ticker();
  if (fine) { tilt(); magnetic(); follow(); }
  sparks();
  replaySelection();
  if (lite) return pauseOffscreen(); // pássaros, borboletas, brilhos e pólen ficam só no computador
  scenery();
  pollen();
}

// alças, brilho e "formigas" dentro dos frames
function decorateFrames() {
  $$('.frame[data-tilt]').forEach((f) => {
    f.insertAdjacentHTML('beforeend', '<span class="glare" aria-hidden="true"></span><span class="handles" aria-hidden="true"><i></i><i></i><i></i><i></i></span>');
  });
  document.querySelector('.plan--cume .plan__card')?.insertAdjacentHTML('beforeend', '<svg class="ants" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" rx="6"/></svg>');
}

// links sem destino na demo avisam, em vez de não fazer nada
function demoLinks(reduced) {
  const toast = document.querySelector('.toast');
  let tl;
  $$('[data-demo]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    toast.textContent = `${a.dataset.demo}: ainda não existe nesta demonstração.`;
    tl?.kill();
    const d = (v) => (reduced ? 0.01 : v);
    tl = gsap.timeline()
      .set(toast, { visibility: 'visible' })
      .fromTo(toast, { y: reduced ? 0 : 30, opacity: 0, scale: reduced ? 1 : 0.94 }, { y: 0, opacity: 1, scale: 1, duration: d(0.6), ease: 'expo.out' })
      .to(toast, { y: reduced ? 0 : 16, opacity: 0, duration: d(0.35), ease: 'power3.in' }, '+=2.6')
      .set(toast, { visibility: 'hidden' });
  }));
}

function counters() {
  const fmt = new Intl.NumberFormat('pt-BR', { useGrouping: 'always' });
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (!end) return;
    const trigger = el.closest('h2, dl, .frame') || el;
    // reserva a largura final para o texto ao lado não andar
    const width = el.getBoundingClientRect().width;
    el.style.display = 'inline-block';
    el.style.minWidth = `${width}px`;
    el.textContent = '0';
    const o = { v: 0 };
    once(trigger, () => {
      gsap.to(o, {
        v: end, duration: 1.7, ease: 'expo.out', delay: 0.15,
        onUpdate: () => (el.textContent = fmt.format(Math.round(o.v))),
        onComplete: () => { el.style.minWidth = ''; el.style.display = ''; },
      });
    });
  });
}

function entrances() {
  // o quadradinho do rótulo gira ao aparecer
  $$('.eyebrow i').forEach((i) => {
    gsap.set(i, { scale: 0, rotation: -180 });
    once(i.parentElement, () => gsap.to(i, { scale: 1, rotation: 0, duration: 1, ease: 'back.out(2.5)', delay: 0.2 }));
  });
  // passos: número e textos em cascata
  $$('.step .frame').forEach((f) => {
    const kids = $$(':scope > .step__n, :scope > h3, :scope > p', f);
    gsap.set(kids, { opacity: 0, y: 18 });
    once(f.parentElement, () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, delay: 0.15 }), 'top 86%');
  });
  // fotos: abrem de baixo para cima, e só depois de decodificadas
  $$('.pf__photo').forEach((box, i) => {
    const img = box.querySelector('img');
    gsap.set(img, { clipPath: 'inset(100% 0% 0% 0%)' });
    once(box, async () => {
      img.loading = 'eager';
      await img.decode().catch(() => {});
      gsap.to(img, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'expo.out', delay: 0.12 + (i % 3) * 0.09, clearProps: 'clipPath' });
    }, 'top 92%');
  });
  // vagas: linha a linha, logo saltando
  const card = document.querySelector('.jobs__card');
  const rows = $$('.job', card);
  const logos = $$('.job__logo', card);
  gsap.set(rows, { opacity: 0, x: 24 });
  gsap.set(logos, { scale: 0 });
  once(card, () => {
    gsap.to(rows, { opacity: 1, x: 0, duration: 1, ease: 'expo.out', stagger: 0.09, delay: 0.2 });
    gsap.to(logos, { scale: 1, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.09, delay: 0.35, clearProps: 'transform,scale,rotate,translate' });
  });
  // depoimentos: palavra por palavra
  $$('[data-words]').forEach((q, i) => {
    if (document.documentElement.classList.contains('lite')) return; // no celular o cartão entra inteiro
    const text = q.textContent;
    q.innerHTML = text.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
    const words = $$('.w', q);
    gsap.set(words, { opacity: 0, y: 10 });
    once(q, () => gsap.to(words, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.022, delay: 0.25 + i * 0.12 }), 'top 88%');
  });
  // preço: os checks se desenham
  $$('.plan__card').forEach((c, i) => {
    const ticks = $$('.check path', c);
    gsap.set(ticks, { strokeDasharray: 1, strokeDashoffset: 1.01 });
    once(c, () => gsap.to(ticks, { strokeDashoffset: 0, duration: 0.55, ease: 'power3.out', stagger: 0.14, delay: 0.45 + i * 0.15 }));
  });
  // rodapé: colunas em cascata
  const links = $$('.island__cols b, .island__cols a');
  gsap.set(links, { opacity: 0, y: 14 });
  once(document.querySelector('.island'), () => gsap.to(links, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.045, delay: 0.25, clearProps: 'transform,translate' }), 'top 92%');
}

function ticker() {
  const box = document.querySelector('.ticker');
  const tw = gsap.to('.ticker__track', { xPercent: -50, duration: 38, ease: 'none', repeat: -1, paused: true });
  ScrollTrigger.create({ trigger: box, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tw.play() : tw.pause()) });
}

// frames inclinam de leve para o ponteiro
function tilt() {
  $$('.frame[data-tilt]').forEach((f) => {
    let rx, ry;
    f.addEventListener('pointermove', (e) => {
      if (!rx) {
        gsap.set(f, { transformPerspective: 900 });
        rx = gsap.quickTo(f, 'rotationX', { duration: 0.5, ease: 'power3.out' });
        ry = gsap.quickTo(f, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      }
      const r = f.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      rx((0.5 - py) * 5);
      ry((px - 0.5) * 6);
      f.style.setProperty('--mx', `${px * 100}%`);
      f.style.setProperty('--my', `${py * 100}%`);
    });
    f.addEventListener('pointerleave', () => { rx?.(0); ry?.(0); });
  });
}

// botões atraídos pelo ponteiro
function magnetic() {
  $$('.btn:not(.btn--block)').forEach((b) => {
    const x = gsap.quickTo(b, 'x', { duration: 0.45, ease: 'power3.out' });
    const y = gsap.quickTo(b, 'y', { duration: 0.45, ease: 'power3.out' });
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.16);
      y((e.clientY - r.top - r.height / 2) * 0.26);
    });
    b.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}

// etiqueta de cursor sobre os portfólios
function follow() {
  const tag = document.querySelector('.follow');
  const x = gsap.quickTo(tag, 'x', { duration: 0.25, ease: 'power3.out' });
  const y = gsap.quickTo(tag, 'y', { duration: 0.25, ease: 'power3.out' });
  let over = null;
  const m = { x: -1, y: -1 };
  const alvo = (el) => {
    const next = el?.closest?.('[data-follow]') || null;
    if (next === over) return;
    const entering = !over;
    over = next;
    if (!next) return gsap.to(tag, { opacity: 0, scale: 0.8, duration: 0.2, overwrite: 'auto' });
    tag.textContent = next.dataset.follow;
    if (entering) { x(m.x + 16, m.x + 16); y(m.y + 18, m.y + 18); }
    gsap.to(tag, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', overwrite: 'auto' });
  };
  document.addEventListener('pointermove', (e) => {
    m.x = e.clientX; m.y = e.clientY;
    alvo(e.target);
    if (over) { x(m.x + 16); y(m.y + 18); }
  }, { passive: true });
  window.addEventListener('scroll', () => alvo(document.elementFromPoint(m.x, m.y)), { passive: true });
  document.addEventListener('click', () => requestAnimationFrame(() => alvo(document.elementFromPoint(m.x, m.y))));
  document.documentElement.addEventListener('pointerleave', () => alvo(null));
  window.addEventListener('blur', () => alvo(null));
}

// clique nos botões solta alças de seleção
function sparks() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.btn, .job__go');
    if (!b || !e.clientX) return;
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('i');
      s.className = 'spark';
      document.body.appendChild(s);
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
      const d = 36 + Math.random() * 44;
      gsap.fromTo(s, { x: e.clientX, y: e.clientY, scale: 1 }, { x: e.clientX + Math.cos(a) * d, y: e.clientY + Math.sin(a) * d, scale: 0, rotation: 180, duration: 0.75, ease: 'power3.out', onComplete: () => s.remove() });
    }
  });
}

// tocar em "ser visto" faz as alças pularem de novo
function replaySelection() {
  const sel = document.querySelector('[data-sel]');
  const handles = $$('.sel__h', sel);
  const bounce = () => {
    if (sel.dataset.state !== 'done' || gsap.isTweening(handles[0])) return;
    gsap.fromTo(handles, { scale: 1.9 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)', stagger: 0.05 });
  };
  sel.addEventListener('pointerenter', bounce);
  sel.addEventListener('click', bounce);
}

// pássaros no céu, brilhos no lago, borboletas no caminho
function scenery() {
  const sky = document.querySelector('.world__sky');
  const flock = [[0, 0.46, 1], [-34, 0.485, 0.8], [-62, 0.45, 0.65], [0, 0.12, 0.55], [-26, 0.135, 0.45]];
  flock.forEach(([dx, yy, s], i) => {
    sky.insertAdjacentHTML('beforeend', '<svg class="bird" viewBox="0 0 22 12"><path d="M1 8Q6 1 11 7Q16 1 21 8"/></svg>');
    const b = sky.lastElementChild;
    b.firstElementChild.style.animationDelay = `${-i * 0.13}s`;
    const group = i < 3 ? 0 : 1;
    gsap.fromTo(b,
      { x: () => -80 + dx, y: () => innerHeight * yy, scale: s },
      { x: () => innerWidth + 90 + dx, y: () => innerHeight * (yy - 0.07), duration: group ? 46 : 32, ease: 'none', repeat: -1 },
    ).progress(group ? 0.62 : 0.12);
    gsap.to(b, { yPercent: 70, duration: 1.6 + i * 0.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });

  const strip = document.querySelector('[data-strip]');
  const passo = SEG_H - BAND;
  // brilhos sobre a água do lago (coordenadas da faixa)
  const agua = [[1230, 220], [1380, 270], [1520, 190], [1300, 360], [1450, 420], [1590, 340], [1180, 450], [1370, 510], [1530, 550], [1260, 300]];
  agua.forEach(([x, y], i) => {
    const g = document.createElement('i');
    g.className = 'glint';
    g.style.cssText = `left:${x}px;top:${passo * 4 + y}px;animation-delay:${-(i * 0.71)}s;animation-duration:${3 + (i % 4) * 0.6}s`;
    strip.appendChild(g);
  });
  // borboletas
  [[640, passo + 420, '#fff5c4'], [1080, passo + 640, '#ffffff'], [610, passo * 2 + 480, '#ffc37a'], [1010, passo * 3 + 300, '#fff5c4'], [980, passo * 5 + 420, '#ffffff']].forEach(([x, y, c], i) => {
    const f = document.createElement('i');
    f.className = 'fly';
    f.style.cssText = `left:${x}px;top:${y}px;--w:${c}`;
    strip.appendChild(f);
    gsap.to(f, { keyframes: { x: [0, 60, 20, -50, 0], y: [0, -40, -90, -30, 0], rotation: [0, 18, -8, -20, 0], easeEach: 'sine.inOut' }, duration: 9 + i * 1.7, ease: 'none', repeat: -1 });
  });
}

// pólen e folhinhas no ar; o ponteiro empurra
function pollen() {
  const cv = document.querySelector('.pollen');
  const ctx = cv.getContext('2d');
  let w, h, dpr;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
  };
  size();
  addEventListener('resize', size);
  const n = w < 760 ? 18 : 40;
  const ps = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 1.6,
    vx: 6 + Math.random() * 14, vy: -4 - Math.random() * 8, ph: Math.random() * 6.28,
    leaf: i % 11 === 0, px: 0, py: 0,
  }));
  const m = { x: -999, y: -999 };
  addEventListener('pointermove', (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  gsap.ticker.add((t, dt) => {
    const s = Math.min(dt, 50) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
      if (d2 < 12000 && d2 > 1) { const f = (1 - d2 / 12000) * 160; p.px += (dx / Math.sqrt(d2)) * f * s; p.py += (dy / Math.sqrt(d2)) * f * s; }
      p.px *= 0.96; p.py *= 0.96;
      p.x += (p.vx + Math.sin(t * 0.9 + p.ph) * 12) * s + p.px * s * 6;
      p.y += (p.vy + Math.cos(t * 0.7 + p.ph) * 9) * s + p.py * s * 6;
      if (p.x > w + 10) p.x = -10; else if (p.x < -10) p.x = w + 10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      ctx.globalAlpha = 0.22 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.ph));
      ctx.fillStyle = p.leaf ? '#d9e58a' : '#fffbe6';
      ctx.beginPath();
      if (p.leaf) ctx.ellipse(p.x, p.y, p.r * 2.6, p.r * 1.1, t * 1.3 + p.ph, 0, 6.28);
      else ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    }
  });
}

// no celular, cursores que flutuam em loop param quando saem da tela
function pauseOffscreen() {
  const groups = [['.hero', '.cursor__arrow, .cursor__tag'], ['.depo__grid', '.mp']];
  groups.forEach(([area, loops]) => {
    new IntersectionObserver(([entry]) => {
      gsap.getTweensOf($$(loops)).filter((tw) => tw.repeat() === -1).forEach((tw) => tw.paused(!entry.isIntersecting));
    }).observe(document.querySelector(area));
  });
}
