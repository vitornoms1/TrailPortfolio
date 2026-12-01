// Menu de seções, detalhes dos projetos, atalho de teclado e formulário de contato.
import { t } from '../i18n.js';
import { gsap } from 'gsap';

const $$ = (s, root = document) => [...root.querySelectorAll(s)];

export function ui({ reduced = false } = {}) {
  menu();
  detalhes();
  atalho();
  contato(reduced);
  chamar(reduced);
}

// janela com os canais de contato, aberta por qualquer botão "Chamar"
function chamar(reduced) {
  const box = document.querySelector('.chamar');
  const copiar = box.querySelector('.chamar__copiar');
  const texto = copiar.textContent;
  const fechar = () => {
    if (!box.open || box.classList.contains('is-closing')) return;
    if (reduced) return box.close();
    box.classList.add('is-closing');
    setTimeout(() => { box.classList.remove('is-closing'); box.close(); }, 260);
  };
  $$('[data-chamar]').forEach((b) => b.addEventListener('click', () => box.showModal()));
  box.querySelector('.chamar__x').addEventListener('click', fechar);
  // com a janela aberta, a página atrás não rola
  ['wheel', 'touchmove'].forEach((type) => box.addEventListener(type, (e) => e.preventDefault(), { passive: false }));
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.chamar__item')) fechar(); });
  box.addEventListener('cancel', (e) => { e.preventDefault(); fechar(); }); // Esc
  box.addEventListener('close', () => (copiar.textContent = texto));
  copiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('vitornoms@gmail.com');
      copiar.textContent = t('E-mail copiado');
    } catch {
      copiar.textContent = 'vitornoms@gmail.com';
    }
  });
}

function menu() {
  const btn = document.querySelector('.menu-btn');
  const box = document.querySelector('.menu');
  let openedAt = 0;
  const set = (open) => {
    box.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    openedAt = window.scrollY;
  };
  btn.addEventListener('click', () => set(!box.classList.contains('is-open')));
  box.addEventListener('click', (e) => e.target.closest('a') && set(false));
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.menu, .menu-btn')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('is-open')) { set(false); btn.focus(); } });
  window.addEventListener('scroll', () => { if (box.classList.contains('is-open') && Math.abs(window.scrollY - openedAt) > 40) set(false); }, { passive: true });
}

function detalhes() {
  const cards = $$('.pf__card');
  const set = (card, open) => {
    card.classList.toggle('is-open', open);
    card.querySelector('.pf__more').setAttribute('aria-expanded', String(open));
    card.querySelector('.pf__link').inert = open;
  };
  cards.forEach((card) => {
    const more = card.querySelector('.pf__more');
    const back = card.querySelector('.pf__close');
    more.addEventListener('click', () => {
      cards.forEach((c) => c !== card && set(c, false));
      set(card, true);
      back.focus({ preventScroll: true });
    });
    back.addEventListener('click', () => { set(card, false); more.focus({ preventScroll: true }); });
    card.addEventListener('keydown', (e) => { if (e.key === 'Escape') back.click(); });
  });
}

// o atalho rola a página (pelo Lenis) e também leva o foco do teclado para o conteúdo
function atalho() {
  document.querySelector('.skip').addEventListener('click', () => {
    const alvo = document.getElementById('sobre');
    alvo.tabIndex = -1;
    alvo.focus({ preventScroll: true });
  });
}

// mesma conta do EmailJS usada no portfólio principal (estas chaves são públicas por natureza)
const EMAILJS = { service_id: 'service_udwawxm', template_id: 'template_zuyanou', user_id: 'vpOjgS6L4VMeTpfcx' };

function contato(reduced) {
  const form = document.querySelector('[data-form]');
  const button = form.querySelector('[type="submit"]');
  const label = form.querySelector('[data-form-label]');
  const status = form.querySelector('.form__status');
  const idle = label.textContent;
  const say = (text, tipo) => {
    status.textContent = text;
    status.dataset.tipo = tipo;
    if (!reduced) gsap.fromTo(status, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' });
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const topics = $$('input[name="topics"]:checked', form).map((i) => i.nextElementSibling.textContent);
    const message = String(data.get('message') || '');
    button.disabled = true;
    form.classList.add('is-sending');
    label.textContent = t('Enviando...');
    say('', '');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...EMAILJS,
          // o modelo do EmailJS só conhece nome, e-mail e mensagem: os assuntos vão dentro da mensagem
          template_params: {
            user_name: data.get('user_name'),
            user_email: data.get('user_email'),
            message: topics.length ? `[${t('Assuntos')}: ${topics.join(', ')}]\n\n${message}` : message,
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(t('Mensagem enviada com sucesso!'), 'ok');
    } catch {
      say(t('Falha ao enviar. Tente de novo ou use o WhatsApp.'), 'erro');
    } finally {
      button.disabled = false;
      form.classList.remove('is-sending');
      label.textContent = idle;
    }
  });
}
