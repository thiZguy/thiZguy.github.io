---
titulo: RutApp
categoria: apps
orden: 1
resumen: App para conductores. Registra entregas con firma y funciona sin señal.
contexto: Demo propia, con un servidor simulado
problema: >-
  Un conductor llega a entregar y no hay señal. La entrega igual tiene que quedar firmada y registrada.
hice: >-
  Una app donde el conductor ve sus viajes, pide la firma en la pantalla y sigue con la próxima entrega.
  Cuando vuelve la señal, todo se sube solo.
tecnologias: [Kotlin Multiplatform, Compose Multiplatform, SQLDelight, Ktor, Microsoft Entra ID, Firebase]
enlaces:
  - texto: Ver el código en GitHub
    url: https://github.com/thiZguy/rutapp-kmp
video: Sin señal, firmo una entrega y queda pendiente. Cuando vuelve la señal, se sube sola.
nota: >-
  Es una demo: los viajes son de ejemplo y el servidor está simulado dentro de la app.
  El inicio de sesión con Microsoft es real en Android. La versión de iPhone tiene el código escrito, pero aún no está compilada.
---

La app guarda primero en el teléfono y después sube. Por eso la pantalla responde igual con o sin señal.

Cada entrega espera en una lista de pendientes. Si la subida falla, la app reintenta, cada vez con más pausa. Y cada entrega lleva un identificador único, así un reintento no la duplica.

El servidor simulado falla a propósito en 1 de cada 5 envíos, para poder ver los reintentos funcionando.

Si otro conductor usa el mismo teléfono, no ve los datos del anterior: se borran al cerrar sesión. Si quedan entregas sin subir, la app avisa antes.
