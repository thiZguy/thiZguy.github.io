// Genera la imagen de vista previa (WhatsApp, LinkedIn) de cada idioma con los textos de la portada.
// Uso: node scripts/generar-og.mjs <carpeta con playwright instalado>
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { textos } from '../src/i18n/ui.ts';

const origen = process.argv[2];
if (!origen) throw new Error('Falta la carpeta con playwright');
const { chromium } = createRequire(join(resolve(origen), 'package.json'))('playwright');

const letra = await readFile(new URL('../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', import.meta.url), 'base64');
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });

for (const idioma of ['es', 'en']) {
  const t = textos(idioma);
  await pagina.setContent(`<!doctype html><html lang="${idioma}"><style>
    @font-face { font-family: Archivo; src: url(data:font/woff2;base64,${letra}) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; background: #fad0df; font-family: Archivo; color: #1c2b8f; overflow: hidden; }
    div { position: absolute; border: 3px solid #1c2b8f; }
    .copia { inset: 72px 40px 40px 88px; background: #fff; }
    .hoja { inset: 40px 72px 72px 56px; background: #c8dcf5; padding: 52px 60px; display: flex; flex-direction: column; justify-content: space-between; }
    .nombre { font-size: 38px; font-weight: 680; font-stretch: 112%; }
    h1 { font-size: 86px; line-height: 1; font-weight: 720; font-stretch: 112%; letter-spacing: -0.03em; text-wrap: balance; }
    .bajada { font-size: 36px; color: #131c5c; }
  </style><div class="copia"></div><div class="hoja"><p class="nombre">Santiago Montero</p><h1>${t.titular}</h1><p class="bajada">${t.bajada}</p></div></html>`);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: new URL(`../public/og-${idioma}.png`, import.meta.url).pathname.replace(/^\/(\w:)/, '$1') });
}
await navegador.close();
