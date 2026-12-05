// Copia las respuestas generadas por rag-banca, con lo justo para mostrarlas.
// Uso: node scripts/importar-asistente.mjs <carpeta de rag-banca>
import { readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const origen = process.argv[2];
if (!origen) throw new Error('Falta la carpeta de rag-banca');

const archivo = join(origen, 'demo/respuestas.json');
const respuestas = JSON.parse(await readFile(archivo, 'utf8'));
const { documentos } = JSON.parse(await readFile(join(origen, 'corpus/manifest.json'), 'utf8'));
const urls = new Map(documentos.map((d) => [d.id, d.url]));

const salida = {
  fecha: (await stat(archivo)).mtime.toISOString(),
  respuestas: respuestas.map(({ pregunta, texto, respaldada, citas }) => ({
    pregunta,
    texto,
    respaldada,
    citas: citas.map((c) => ({
      numero: c.posicion,
      documento: c.titulo,
      seccion: c.seccion,
      paginaInicio: c.paginaInicio,
      paginaFin: c.paginaFin,
      texto: c.texto,
      url: urls.get(c.documentoId),
    })),
  })),
};
await writeFile(new URL('../src/data/asistente.json', import.meta.url), `${JSON.stringify(salida, null, 2)}\n`);
console.log(`${salida.respuestas.length} respuestas importadas`);
