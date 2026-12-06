---
titulo: "RAG bancario: un asistente de IA que cita la normativa"
categoria: ia
orden: 1
resumen: Construí un RAG sobre leyes financieras de Chile. Preguntas en español normal y la IA responde citando el artículo exacto.
contexto: Proyecto propio, con documentos públicos
problema: >-
  Buscar una respuesta en una ley toma tiempo. Y si una IA te la resume, igual quieres ver de dónde la sacó.
hice: >-
  Armé el RAG completo: la carga de los documentos, la búsqueda por significado, la respuesta con citas y el control que revisa esas citas.
  Si los documentos no respaldan una respuesta, el asistente lo dice.
tecnologias: [TypeScript, Node.js, Postgres con pgvector, Voyage AI, Gemini]
enlaces:
  - texto: Ver el código en GitHub
    url: https://github.com/thiZguy/rag-banca
nota: >-
  Cubre 4 documentos: las leyes 20.009, 19.496 y 21.521, y el Decreto 41 (Sello SERNAC), descargados el 28 de octubre de 2026.
  Es una demostración y no reemplaza la asesoría legal.
---

RAG quiere decir que la IA responde a partir de los documentos que le entregas. Así funciona este:

1. **Carga.** Separo cada documento por artículos. Cada artículo se guarda con su número, sus páginas y un embedding, una lista de números que representa su significado.
2. **Búsqueda.** La pregunta también se convierte en embedding, y Postgres devuelve los 5 artículos más parecidos, aunque usen otras palabras.
3. **Respuesta.** Gemini recibe solo esos 5 artículos y tiene que citar cada afirmación.
4. **Control.** El código revisa las citas. Si falta una, o apunta a un artículo que no se entregó, el asistente no responde.

La misma base sirve para que un agente de IA trabaje con los contratos, manuales o políticas internas de una empresa.
