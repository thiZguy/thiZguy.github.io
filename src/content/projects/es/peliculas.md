---
titulo: Películas y series
categoria: apps
orden: 5
resumen: App en Flutter para buscar películas y series y ver su detalle.
contexto: App de demostración
problema: >-
  Quieres saber si una película vale la pena sin abrir 5 páginas distintas.
hice: >-
  Una app para ver lo más popular y lo mejor evaluado, buscar por nombre y abrir el detalle con nota, sinopsis y duración.
tecnologias: [Flutter, Dart, Riverpod, Dio, go_router]
enlaces:
  - texto: Ver el código en GitHub
    url: https://github.com/thiZguy/movieDBFlutter
video: Lo más popular, lo mejor evaluado, el detalle de una película y la búsqueda.
nota: >-
  Los datos e imágenes vienen de TMDB. Este producto usa la API de TMDB, pero no está avalado ni certificado por TMDB.
---

La búsqueda espera a que termines de escribir antes de consultar. Si falla la conexión, la app lo explica y te deja reintentar.

El código está separado por función (películas, series, búsqueda), así un cambio en una parte no rompe las otras. Tiene 12 pruebas automáticas.

La desarrollé con Claude Code: definí el plan y la arquitectura antes de empezar, y revisé cada archivo.
