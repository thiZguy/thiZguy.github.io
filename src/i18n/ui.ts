export type Idioma = 'es' | 'en';

export const contacto = {
  correo: 'santiagojmontero@outlook.com',
  linkedin: 'https://www.linkedin.com/in/santiago-montero1',
  github: 'https://github.com/thiZguy',
};

const es = {
  tituloSitio: 'Santiago Montero, sistemas a medida y herramientas con IA',
  descripcion:
    'Desarrollo sistemas a medida y herramientas con IA. Más de 9 años en apps móviles y web.',
  saltar: 'Saltar al contenido',
  idiomas: 'Idioma',
  principal: 'Principal',
  proyectos: 'Proyectos',
  contacto: 'Contacto',

  ficha: {
    titulo: 'Ficha',
    nombre: 'Nombre',
    rol: 'Rol',
    base: 'Base',
    idiomas: 'Idiomas',
    correo: 'Correo',
  },

  titular: 'Desarrollo sistemas a medida y herramientas con IA.',
  bajada: 'Más de 9 años en apps móviles y web.',
  escribeme: 'Escríbeme',
  descargarCv: 'Descargar CV',

  ia: 'Inteligencia artificial',
  verAsistente: 'Probar el asistente',
  documentos: 'Los documentos que consulta hoy',
  documentosLista: [
    { nombre: 'Ley 20.009', tema: 'Fraude con tarjetas y transferencias' },
    { nombre: 'Ley 19.496', tema: 'Derechos de los consumidores' },
    { nombre: 'Ley 21.521', tema: 'Ley Fintec' },
    { nombre: 'Decreto 41', tema: 'Sello SERNAC' },
  ],
  otrosUsos: 'La misma idea sirve para contratos, manuales o políticas de una empresa.',
  muestra: {
    etiqueta: 'Ejemplo de respuesta del asistente',
    pregunta: 'Pregunta',
    respuesta: 'Respuesta',
    nota: 'Respuesta real del asistente, guardada el {fecha}. Es una demostración y no reemplaza la asesoría legal.',
  },
  agentes: 'Cómo trabajo con agentes de IA',
  agentesTexto: [
    'Uso Claude Code todos los días. Primero escribo qué hay que construir y cómo tiene que funcionar, y el agente trabaja sobre esa especificación.',
    'Reviso cada cambio antes de integrarlo. Y con MCP conecto al agente con repositorios, el navegador y otros servicios, para automatizar tareas que antes eran manuales.',
  ],

  apps: 'Sistemas y apps a medida',
  verRutapp: 'Ver el caso de RutApp',
  rutappAlt: 'RutApp sin señal: la entrega a Farmacia Central queda firmada y pendiente de subir.',
  rutappPie: 'Demo con un servidor simulado. Sin señal, la entrega queda pendiente.',

  ayuda: 'En qué te puedo ayudar',
  ayudaLista: [
    { titulo: 'Un asistente sobre tus documentos', texto: 'Tu equipo pregunta y recibe la respuesta con la fuente.' },
    { titulo: 'Automatizar un proceso manual', texto: 'Eso que hoy alguien copia, revisa o reenvía a mano.' },
    { titulo: 'Una app o un sistema nuevo', texto: 'Para celular, para la web o para ambos.' },
    { titulo: 'Mejorar uno que ya tienes', texto: 'Funciones nuevas, arreglos o una parte que quedó vieja.' },
  ],

  hablemos: 'Cuéntame qué necesitas',
  hablemosTexto: 'Con un par de líneas basta para empezar.',

  por: 'por',
  volver: 'Todos los proyectos',
  problema: 'El problema',
  hice: 'Qué hice',
  como: 'Cómo lo resolví',
  tecnologias: 'Tecnologías',
  nota: 'Ten en cuenta',
  siguiente: 'Siguiente proyecto',

  video: 'Míralo funcionando',
  imagenes: 'Así se ve',
  pruebalo: 'Pruébalo',
  respuestasGuardadas: 'Son respuestas reales del asistente, guardadas el {fecha}. Aquí puedes elegir entre estas preguntas; para escribir otras hay que instalar el proyecto.',
  asistente: {
    elige: 'Elige una pregunta',
    tocaCita: 'Toca un artículo destacado para leer el texto original.',
    sinRespaldo: 'Los documentos cargados no responden esto, así que el asistente no inventa una respuesta.',
    textoOriginal: 'Texto original',
    pagina: 'página',
    paginas: 'páginas',
    hasta: 'a',
    verDocumento: 'Ver el documento oficial',
    cerrar: 'Cerrar',
  },

  firma: {
    titulo: 'Pruébalo: entrega sin señal',
    cliente: 'Farmacia Central',
    direccion: 'Av. Providencia 1208',
    sinSenal: 'Sin señal',
    pad: 'Recuadro para firmar',
    firmaAqui: 'Firma aquí con el dedo o el mouse',
    ejemplo: 'Usar firma de ejemplo',
    confirmar: 'Confirmar entrega',
    reiniciar: 'Empezar de nuevo',
    estadoInicial: 'Entrega por firmar.',
    estadoLista: 'Firma lista. Confirma la entrega.',
    estadoPendiente: 'Guardada en el teléfono, pendiente de subir. Ahora apaga “Sin señal”.',
    estadoSubiendo: 'Volvió la señal. Subiendo…',
    estadoSubiendoDirecto: 'Subiendo…',
    estadoSincronizada: 'Sincronizada. La entrega quedó registrada.',
    aclaracion: 'Es una versión mínima hecha para esta página. Tu firma no se guarda ni se envía.',
  },
};

type Textos = typeof es;

const en: Textos = {
  tituloSitio: 'Santiago Montero, custom systems and AI tools',
  descripcion:
    'I build custom systems and AI tools. More than 9 years in mobile and web apps.',
  saltar: 'Skip to content',
  idiomas: 'Language',
  principal: 'Main',
  proyectos: 'Projects',
  contacto: 'Contact',

  ficha: {
    titulo: 'Details',
    nombre: 'Name',
    rol: 'Role',
    base: 'Based in',
    idiomas: 'Languages',
    correo: 'Email',
  },

  titular: 'I build custom systems and AI tools.',
  bajada: 'More than 9 years in mobile and web apps.',
  escribeme: 'Email me',
  descargarCv: 'Download CV',

  ia: 'Artificial intelligence',
  verAsistente: 'Try the assistant',
  documentos: 'The documents it covers today',
  documentosLista: [
    { nombre: 'Ley 20.009', tema: 'Card and transfer fraud' },
    { nombre: 'Ley 19.496', tema: 'Consumer rights' },
    { nombre: 'Ley 21.521', tema: 'Fintech law' },
    { nombre: 'Decreto 41', tema: 'SERNAC consumer seal' },
  ],
  otrosUsos: "The same idea works for a company's contracts, manuals or policies.",
  muestra: {
    etiqueta: 'Sample answer from the assistant',
    pregunta: 'Question',
    respuesta: 'Answer',
    nota: "A real answer from the assistant, saved on {fecha}. It's a demo and doesn't replace legal advice.",
  },
  agentes: 'How I work with AI agents',
  agentesTexto: [
    'I use Claude Code every day. First I write down what needs to be built and how it has to work, and the agent works from that spec.',
    'I review every change before merging it. And with MCP I connect the agent to repositories, the browser and other services, to automate tasks that used to be manual.',
  ],

  apps: 'Custom systems and apps',
  verRutapp: 'See the RutApp case',
  rutappAlt: 'RutApp with no signal: the delivery to Farmacia Central is signed and waiting to upload.',
  rutappPie: 'A demo with a simulated server. With no signal, the delivery waits to upload.',

  ayuda: 'How I can help you',
  ayudaLista: [
    { titulo: 'An assistant for your documents', texto: 'Your team asks and gets the answer with its source.' },
    { titulo: 'Automating a manual process', texto: 'The thing someone copies, checks or forwards by hand today.' },
    { titulo: 'A new app or system', texto: 'For phones, for the web or for both.' },
    { titulo: 'Improving one you already have', texto: 'New features, fixes or a part that got old.' },
  ],

  hablemos: 'Tell me what you need',
  hablemosTexto: 'A couple of lines is enough to start.',

  por: 'by',
  volver: 'All projects',
  problema: 'The problem',
  hice: 'What I did',
  como: 'How I solved it',
  tecnologias: 'Technologies',
  nota: 'Keep in mind',
  siguiente: 'Next project',

  video: 'See it working',
  imagenes: 'What it looks like',
  pruebalo: 'Try it',
  respuestasGuardadas:
    "These are real answers from the assistant, saved on {fecha}. It works in Spanish, so the questions and answers here are translated and the legal text is the original. You can choose from these questions; to write your own you'd have to install the project.",
  asistente: {
    elige: 'Choose a question',
    tocaCita: 'Tap a highlighted article to read the original text, in Spanish.',
    sinRespaldo: "The loaded documents don't answer this, so the assistant doesn't make up an answer.",
    textoOriginal: 'Original text in Spanish',
    pagina: 'page',
    paginas: 'pages',
    hasta: 'to',
    verDocumento: 'See the official document',
    cerrar: 'Close',
  },

  firma: {
    titulo: 'Try it: a delivery with no signal',
    cliente: 'Farmacia Central',
    direccion: 'Av. Providencia 1208',
    sinSenal: 'No signal',
    pad: 'Signature box',
    firmaAqui: 'Sign here with your finger or mouse',
    ejemplo: 'Use a sample signature',
    confirmar: 'Confirm delivery',
    reiniciar: 'Start over',
    estadoInicial: 'Delivery waiting for a signature.',
    estadoLista: 'Signature ready. Confirm the delivery.',
    estadoPendiente: 'Saved on the phone, waiting to upload. Now turn off “No signal”.',
    estadoSubiendo: 'The signal is back. Uploading…',
    estadoSubiendoDirecto: 'Uploading…',
    estadoSincronizada: 'Synced. The delivery is recorded.',
    aclaracion: "This is a minimal version made for this page. Your signature isn't saved or sent.",
  },
};

export const textos = (idioma: Idioma): Textos => (idioma === 'es' ? es : en);
