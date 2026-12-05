import { existsSync } from 'node:fs';
import type { Idioma } from '../i18n/ui';
import { ruta } from './rutas';

/** Enlace al CV, o null mientras el PDF no exista (así nunca queda un botón roto). */
export function enlaceCv(idioma: Idioma): string | null {
  const archivo = `/cv/santiago-montero-${idioma}.pdf`;
  return existsSync(`public${archivo}`) ? ruta(archivo) : null;
}
