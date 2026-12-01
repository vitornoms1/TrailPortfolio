# Portfólio Vitor Noms — descida de montanha

Experimento separado do portfólio principal. Vite sem framework, GSAP 3.15.0 e Lenis 1.3.26.

```powershell
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## Onde mexer
- Textos, projetos e links: `index.html` (escritos em português; título e prévia do topo do arquivo em inglês)
- Inglês: `src/i18n.js`. Cada frase em português é a chave; se mudar um texto no `index.html`, mude a chave lá também
- Idioma: o site abre em inglês, lembra a escolha feita no botão e aceita `?lang=pt` no endereço. O currículo baixado segue o idioma
- Fotos dos projetos: `public/projetos/`; sua foto: `public/vitor.webp`; currículos: `public/CV_VitorNoms_PT.pdf` e `public/CV_VitorNoms_EN.pdf`
- Estilos: `src/styles/` e `src/sections/`
- Animações extras: `src/motion/extras.js` e `src/sections/fx.css`
- Cenário: `public/img/` + `src/motion/cena.js`
- A demo original da Trilha está em `_demo-original/` (index.html e src)

## Formulário e prévia de link
- O formulário envia pela mesma conta EmailJS do portfólio principal (chaves em `src/motion/ui.js`)
- A imagem de prévia é `public/og-image.jpg`. Na Vercel o endereço completo é preenchido sozinho; em outra hospedagem, defina `SITE_URL` antes do `npm run build`

## O que ainda vem da demo
- Símbolo e favicon (dois picos na caixa de seleção)
- Cenário da montanha (imagens geradas por IA, do pacote)
- Nomes internos de classes e seções (`depo`, `preco`, `vagas`...)

Fonte Satoshi: licença em `public/fonts/Satoshi-LICENSE-FFL.txt`.

## Celular e tablet
Rodam a versão leve (classe `lite` no `<html>`): sem vidro desfocado, grão, pólen, animações de fundo e Lenis. As regras estão em `src/sections/lite.css`.
