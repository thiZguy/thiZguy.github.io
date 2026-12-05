import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import './asistente.css';

export type Cita = {
  numero: number;
  documento: string;
  seccion: string;
  paginaInicio: number;
  paginaFin: number;
  texto: string;
  url: string;
};
export type Respuesta = { pregunta: string; texto: string; respaldada: boolean; citas: Cita[] };
export type TextosAsistente = {
  elige: string;
  tocaCita: string;
  sinRespaldo: string;
  textoOriginal: string;
  pagina: string;
  paginas: string;
  hasta: string;
  verDocumento: string;
  cerrar: string;
};

const nombre = (c: Cita) => `${c.documento}, ${c.seccion.replace('Art.', 'art.')}`;

export default function Asistente({ respuestas, t }: { respuestas: Respuesta[]; t: TextosAsistente }) {
  const [elegida, setElegida] = useState(0);
  const [abierta, setAbierta] = useState<number | null>(null);
  const id = useId();
  const respuesta = useRef<HTMLDivElement>(null);
  const fuente = useRef<HTMLElement>(null);
  const tocado = useRef(false);
  const r = respuestas[elegida]!;
  const cita = r.citas.find((c) => c.numero === abierta);

  // En celular la respuesta y la fuente quedan bajo lo que se tocó: se acercan solas.
  useEffect(() => {
    if (tocado.current) (fuente.current ?? respuesta.current)?.scrollIntoView({ block: 'nearest' });
  }, [elegida, abierta]);

  return (
    <div className="asistente" onClickCapture={() => { tocado.current = true; }}>
      <p className="as-ayuda" id={`${id}-elige`}>{t.elige}</p>
      <ul className="as-preguntas" aria-labelledby={`${id}-elige`}>
        {respuestas.map((x, i) => (
          <li key={x.pregunta}>
            <button
              type="button"
              aria-pressed={i === elegida}
              onClick={() => {
                setElegida(i);
                setAbierta(null);
              }}
            >
              {x.pregunta}
            </button>
          </li>
        ))}
      </ul>

      <div className="as-respuesta" ref={respuesta} aria-live="polite">
        <h3>{r.pregunta}</h3>
        <p>{conCitas(r, abierta, `${id}-fuente`, (n) => setAbierta(n === abierta ? null : n))}</p>
        <p className="as-ayuda">{r.respaldada ? t.tocaCita : t.sinRespaldo}</p>
      </div>

      {cita && (
        <section className="as-fuente" ref={fuente} id={`${id}-fuente`} aria-label={t.textoOriginal}>
          <header>
            <h3>{nombre(cita)}</h3>
            <button type="button" onClick={() => setAbierta(null)}>{t.cerrar}</button>
          </header>
          <p className="as-ayuda">
            {t.textoOriginal},{' '}
            {cita.paginaInicio === cita.paginaFin
              ? `${t.pagina} ${cita.paginaInicio}`
              : `${t.paginas} ${cita.paginaInicio} ${t.hasta} ${cita.paginaFin}`}
          </p>
          <div className="as-texto" tabIndex={0} role="group" aria-label={nombre(cita)} lang="es" key={cita.numero}>
            {cita.texto.split('\n').map((parrafo, i) => <p key={i}>{parrafo}</p>)}
          </div>
          <a className="enlace" href={cita.url}>{t.verDocumento}</a>
        </section>
      )}
    </div>
  );
}

/** Cambia cada "[1]" o "[1, 2]" por botones con el nombre del artículo. */
function conCitas(r: Respuesta, abierta: number | null, fuente: string, alTocar: (n: number) => void): ReactNode[] {
  return r.texto.split(/(\[\d+(?:\s*,\s*\d+)*\])/).flatMap<ReactNode>((parte, i) => {
    if (!/^\[\d/.test(parte)) return parte;
    return parte.match(/\d+/g)!.map(Number).map((n) => {
      const cita = r.citas.find((c) => c.numero === n)!;
      return (
        <button
          key={`${i}-${n}`}
          type="button"
          className="as-cita"
          aria-expanded={n === abierta}
          aria-controls={n === abierta ? fuente : undefined}
          onClick={() => alTocar(n)}
        >
          {nombre(cita)}
        </button>
      );
    });
  });
}
