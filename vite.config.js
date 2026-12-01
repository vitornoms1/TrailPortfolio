import { defineConfig } from 'vite';

// A prévia de link (WhatsApp, LinkedIn) só aceita endereço completo na imagem.
// Na Vercel o domínio vem sozinho; em outro lugar, defina SITE_URL antes do build.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '');

export default defineConfig({
  plugins: [{ name: 'endereco-do-site', transformIndexHtml: (html) => html.replaceAll('__SITE__', site) }],
});
