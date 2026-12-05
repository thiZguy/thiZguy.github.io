---
titulo: Movies and TV shows
categoria: apps
orden: 5
resumen: A Flutter app to search for movies and TV shows and see their details.
contexto: Demo app
problema: >-
  You want to know if a movie is worth watching without opening 5 different pages.
hice: >-
  An app to see what's popular and top rated, search by name and open the details with rating, synopsis and runtime.
tecnologias: [Flutter, Dart, Riverpod, Dio, go_router]
enlaces:
  - texto: See the code on GitHub
    url: https://github.com/thiZguy/movieDBFlutter
video: What's popular, what's top rated, a movie's details and the search. The app is in Spanish.
nota: >-
  Data and images come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
---

The search waits until you stop typing before it sends the query. If the connection fails, the app explains it and lets you try again.

The code is separated by feature (movies, TV shows, search), so a change in one part doesn't break the others. It has 12 automated tests.

I built it with Claude Code: I defined the plan and the architecture before starting, and I reviewed every file.
