import type { Respuesta } from '../components/Asistente';
import datos from '../data/asistente.json';
import traducciones from '../data/asistente.en.json';

/** Las respuestas en inglés. Corta el build si una original cambió y su traducción quedó vieja. */
export function respuestasEn(): Respuesta[] {
  return datos.respuestas.map((r) => {
    const t = traducciones.find((x) => x.original === r.texto);
    if (!t) throw new Error(`Falta traducir en asistente.en.json: ${r.pregunta}`);
    return { ...r, pregunta: t.pregunta, texto: t.texto };
  });
}
