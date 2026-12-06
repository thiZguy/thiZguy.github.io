---
titulo: "Banking RAG: an AI assistant that cites the law"
categoria: ia
orden: 1
resumen: I built a RAG over Chilean financial laws. Ask in plain Spanish and the AI answers citing the exact article.
contexto: My own project, with public documents
problema: >-
  Finding an answer in a law takes time. And if an AI sums it up for you, you still want to see where it came from.
hice: >-
  I built the whole RAG: loading the documents, searching by meaning, answering with citations and the check that verifies those citations.
  If the documents don't back an answer, the assistant says so.
tecnologias: [TypeScript, Node.js, Postgres with pgvector, Voyage AI, Gemini]
enlaces:
  - texto: See the code on GitHub
    url: https://github.com/thiZguy/rag-banca
nota: >-
  It covers 4 Chilean documents: laws 20.009, 19.496 and 21.521, and Decreto 41 (SERNAC seal), downloaded on October 28, 2026.
  It's a demo and doesn't replace legal advice.
---

RAG means the AI answers from the documents you give it. This is how this one works:

1. **Loading.** I split each document by article. Each article is saved with its number, its pages and an embedding, a list of numbers that represents its meaning.
2. **Search.** The question becomes an embedding too, and Postgres returns the 5 closest articles, even if they use other words.
3. **Answer.** Gemini gets only those 5 articles and has to cite every claim.
4. **Check.** The code verifies the citations. If one is missing, or points to an article it wasn't given, the assistant doesn't answer.

The same foundation lets an AI agent work with a company's contracts, manuals or internal policies.
