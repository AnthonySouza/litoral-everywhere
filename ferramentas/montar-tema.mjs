// Monta litoral-theme/assets/theme.css a partir do CSS do site + complementos do tema.
// Uso: node montar-tema.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
let css = readFileSync(join(here, '..', 'site-html', 'css', 'style.css'), 'utf8');
const a = css.indexOf(':root {'), b = css.indexOf('}', a) + 1;
css = css.slice(0, a) + `:root {
  /* cores, fontes e raio vêm das configurações do tema (layout/theme.liquid) */
  --white: #FFFFFF;
  --wrap: none;
  --gutter: clamp(16px, 2.6vw, 56px);
  --rail-col: calc(31.25% - 8px);
  --ease: cubic-bezier(.2, .7, .2, 1);
  /* cores de swatch por nome da variante (handle) */
  --c-off-white: #F7F3EC; --c-branca: #FFFFFF; --c-branco: #FFFFFF; --c-areia: #E6D5B8; --c-driftwood: #C9B08A; --c-cru: #EDE3CF;
  --c-azul-mar: #1E4D5C; --c-azul-ceu: #8EC3DB; --c-verde-restinga: #3E5A3A; --c-verde: #3E5A3A; --c-preta: #1B1B1B; --c-preto: #1B1B1B; --c-sortido: #E6D5B8;
}` + css.slice(b);
const rep = (x, y) => { if (!css.includes(x)) throw new Error('não achei: ' + x.slice(0, 60)); css = css.replace(x, y); };
rep('font: 700 clamp(34px, 5.4vw, 76px)/1 var(--font-head);', 'font: var(--font-head-weight, 700) clamp(34px, 5.4vw, 76px)/1 var(--font-head);');
rep('object-fit: cover; object-position: 70% center; transform: scale(1.06);', 'object-fit: cover; object-position: var(--pos, 70% center); transform: scale(1.06);');
rep('animation: marquee 38s linear infinite;', 'animation: marquee var(--speed, 38s) linear infinite;');
rep('.header {\n  position: sticky; top: 0;', '.header {\n  position: relative;');
rep('.newsletter form { display: flex;', '.newsletter__field { display: flex;');
css += '\n' + readFileSync(join(here, 'tema-extra.css'), 'utf8');
writeFileSync(join(here, '..', 'litoral-theme', 'assets', 'theme.css'), css);
console.log('theme.css', css.length, 'bytes');
