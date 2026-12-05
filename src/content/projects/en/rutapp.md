---
titulo: RutApp
categoria: apps
orden: 1
resumen: An app for delivery drivers. It records signed deliveries and works with no signal.
contexto: My own demo, with a simulated server
problema: >-
  A driver arrives to deliver and there's no signal. The delivery still has to be signed and recorded.
hice: >-
  An app where drivers see their trips, get the signature on screen and move on to the next delivery.
  When the signal comes back, everything uploads by itself.
tecnologias: [Kotlin Multiplatform, Compose Multiplatform, SQLDelight, Ktor, Microsoft Entra ID, Firebase]
enlaces:
  - texto: See the code on GitHub
    url: https://github.com/thiZguy/rutapp-kmp
video: With no signal, I sign a delivery and it stays pending. When the signal comes back, it uploads by itself. The app is in Spanish.
nota: >-
  It's a demo: the trips are sample data and the server is simulated inside the app.
  The Microsoft sign-in is real on Android. The iPhone version has its code written, but it hasn't been compiled yet.
---

The app saves to the phone first and uploads later. That's why the screen responds the same with or without signal.

Each delivery waits in a pending list. If the upload fails, the app tries again, waiting longer each time. And every delivery carries a unique identifier, so a retry doesn't duplicate it.

The simulated server fails on purpose in 1 out of 5 uploads, so you can see the retries working.

If another driver uses the same phone, they don't see the previous driver's data: it's deleted on sign-out. If there are deliveries left to upload, the app warns first.
