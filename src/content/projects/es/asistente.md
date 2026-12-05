---
titulo: Asistente que responde con la fuente a la vista
categoria: ia
orden: 1
resumen: Preguntas en español normal y te responde mostrando el artículo exacto de donde sacó la respuesta.
contexto: Proyecto propio, con documentos públicos
problema: >-
  Buscar una respuesta en una ley toma tiempo. Y si alguien te la resume, igual quieres ver de dónde la sacó.
hice: >-
  Un asistente que lee los documentos, responde la pregunta y deja cada cita a un toque del texto original.
  Si no encuentra respaldo, lo dice.
tecnologias: [TypeScript, Node.js, Postgres con pgvector, Voyage AI, Gemini]
enlaces:
  - texto: Ver el código en GitHub
    url: https://github.com/thiZguy/rag-banca
nota: >-
  Cubre 4 documentos: las leyes 20.009, 19.496 y 21.521, y el Decreto 41 (Sello SERNAC), descargados el 28 de octubre de 2026.
  Es una demostración y no reemplaza la asesoría legal.
---

Primero separo cada documento por artículos y guardo la página de donde salió cada uno.

Cuando llega una pregunta, el sistema busca los 5 fragmentos que más se le parecen en significado, aunque usen otras palabras. La IA recibe solo esos fragmentos y tiene que citar el que usó.

Después el código revisa que cada cita exista entre los fragmentos entregados.

La misma idea sirve para contratos, manuales o políticas internas de una empresa.
