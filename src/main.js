import './styles/tokens.css';
import './styles/base.css';
import './styles/buttons.css';
import './sections/world.css';
import './sections/hero.css';
import './sections/nav.css';
import './sections/como.css';
import './sections/portfolios.css';
import './sections/vagas.css';
import './sections/depoimentos.css';
import './sections/preco.css';
import './sections/final.css';
import './sections/fx.css';
import './sections/ui.css';
import './sections/lite.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createWorld } from './motion/world.js';
import { carregamento } from './motion/carregamento.js';
import { intro } from './motion/intro.js';
import { selecao } from './motion/selecao.js';
import { multiplayer } from './motion/multiplayer.js';
import { reveals } from './motion/reveals.js';
import { nav } from './motion/nav.js';
import { smoothScroll } from './motion/smooth.js';
import { extras } from './motion/extras.js';
import { i18n } from './i18n.js';
import { ui } from './motion/ui.js';

gsap.registerPlugin(ScrollTrigger);
// a barra de endereço do celular aparece e some durante a rolagem: não recalcular tudo por causa disso
ScrollTrigger.config({ ignoreMobileResize: true });
history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function start() {
  i18n({ reduced }); // antes de tudo: as animações medem e quebram os textos já no idioma certo
  const world = createWorld({ reduced });
  const assets = Promise.race([
    Promise.all([
      document.fonts.load('400 100px Satoshi'),
      document.fonts.load('500 100px Satoshi'),
      ...world.firstImages.map((img) => img.decode().catch(() => {})),
    ]),
    new Promise((r) => setTimeout(r, 4000)),
  ]);
  const ld = carregamento({ target: '.nav__brand', ready: assets });
  await assets;

  reveals({ reduced });
  multiplayer({ reduced });
  extras({ reduced });
  ui({ reduced });
  const sel = selecao({ reduced });

  let lenis = null;
  const lite = document.documentElement.classList.contains('lite');
  if (!reduced && !lite) {
    lenis = smoothScroll();
    lenis.stop();
    ld.done.then(() => lenis.start());
  }
  const navTick = nav();
  world.measure();
  gsap.ticker.add(() => { world.tick(); navTick(); });
  ScrollTrigger.refresh();

  await ld.reveal;
  const tl = intro({ world, reduced });
  if (reduced) { world.loadAll(); return; }
  tl.add(() => sel.play(), 1.55);
  tl.eventCallback('onComplete', () => world.loadAll());
}

start();
