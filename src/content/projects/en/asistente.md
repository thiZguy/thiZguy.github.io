---
titulo: An assistant that shows its sources
categoria: ia
orden: 1
resumen: Ask in plain Spanish and it answers with the exact article the answer came from.
contexto: My own project, with public documents
problema: >-
  Finding an answer in a law takes time. And if someone sums it up for you, you still want to see where it came from.
hice: >-
  An assistant that reads the documents, answers the question and leaves every citation one tap away from the original text.
  If it finds nothing to back an answer, it says so.
tecnologias: [TypeScript, Node.js, Postgres with pgvector, Voyage AI, Gemini]
enlaces:
  - texto: See the code on GitHub
    url: https://github.com/thiZguy/rag-banca
nota: >-
  It covers 4 Chilean documents: laws 20.009, 19.496 and 21.521, and Decreto 41 (SERNAC seal), downloaded on October 28, 2026.
  It's a demo and doesn't replace legal advice.
---

First I split each document by article and save the page each one came from.

When a question comes in, the system looks for the 5 passages closest to it in meaning, even if they use other words. The AI gets only those passages and has to cite the one it used.

Then the code checks that every citation exists among the passages it was given.

The same idea works for a company's contracts, manuals or internal policies.
