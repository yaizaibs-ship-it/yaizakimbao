/**
 * TEXTOS EN ESPAÑOL
 * Cambia aquí cualquier texto de la web en español.
 * El archivo en.ts tiene exactamente la misma estructura en inglés.
 */
const es = {
  meta: {
    tituloSitio: 'Yaiza Kimbao — Diseñadora de branding',
    descripcion:
      'Yaiza Kimbao, diseñadora en España: identidades visuales, estrategia de comunicación y proyectos creativos para bodegas, marcas y negocios locales.',
    locale: 'es_ES',
    /** Título (pestaña y Google) y descripción de cada página. ≤60 y ≤160 caracteres */
    paginas: {
      trabajo: {
        titulo: 'Proyectos de branding, campañas y motion',
        descripcion: 'Proyectos de Yaiza Kimbao: identidades de marca, brandbooks, campañas, redes y motion para marcas de moda, turismo y cultura.',
      },
      sobre: {
        titulo: 'Sobre mí — Creativa: de la idea a la pieza terminada',
        descripcion: 'Soy Yaiza Ibáñez (Yaiza Kimbao), creativa: concepto, dirección de arte y producción en marca, contenido, vídeo, web y objetos. Trayectoria, herramientas, idiomas.',
      },
      contacto: {
        titulo: 'Contacto — Cuéntame tu proyecto',
        descripcion: '¿Una marca por construir, una campaña por lanzar o algo por coser? Cuéntamelo en cinco pasos y te respondo en persona.',
      },
    },
    /** Página de error 404 */
    error404: {
      titulo: 'Esta página se ha ido de vacaciones',
      texto: 'O nunca existió. Pasa, que lo demás sigue en su sitio.',
      volver: 'Volver al inicio',
    },
  },

  ui: {
    saltar: 'Saltar al contenido',
    nav: { inicio: 'Inicio', trabajo: 'Trabajo', sobre: 'Sobre mí', contacto: 'Contacto' },
    disponible: 'Disponible para nuevos proyectos',
    escribeme: 'Escríbeme',
    menu: 'Menú',
    cerrar: 'Cerrar',
    idioma: 'Idioma',
    cambiarIdioma: 'Ver esta página en español',
    scroll: 'Sigue bajando',
    ver: 'Ver',
    indice: 'Índice',
    verProyecto: 'Ver proyecto',
    verTodo: 'Todo el trabajo',
    proyectos: 'proyectos',
    filtrar: 'Filtrar por disciplina',
    todo: 'Todo',
    disciplinas: {
      branding: 'Branding',
      estrategia: 'Estrategia',
      motion: 'Motion',
      digital: 'Digital / UX',
      moda: 'Moda',
    },
    ficha: { anio: 'Año', cliente: 'Cliente', rol: 'Rol', disciplinas: 'Disciplinas', enlaces: 'Enlaces' },
    galeria: 'Galería',
    videos: 'Vídeos',
    verEn: 'Ver en',
    siguiente: 'Siguiente proyecto',
    descargarCV: 'Descargar CV (PDF)',
    volverArriba: 'Volver arriba',
    soloEspanol: 'Este proyecto todavía no está traducido; se muestra en español.',
    /** Botón que se repite por toda la web y lleva al formulario */
    cuentame: 'Cuéntame tu proyecto',
    casoCta: '¿Hacemos algo así para tu marca?',
    enProceso: 'Work in progress',
    proximamente: 'Próximamente',
    wipTexto: 'Estoy dando los últimos retoques a este proyecto. Vuelve pronto o, si te puede la curiosidad, pregúntame y te lo enseño.',
    wipVolver: 'Ver todo el trabajo',
  },

  inicio: {
    etiquetas: ['Visual Designer', 'Branding · Estrategia · Motion', 'Portfolio 2026', 'España'],
    /** Hero de la home: frase grande bajo el nombre, subtítulo y línea para bodegas */
    hero: {
      titular: 'Ideas con identidad. Creatividad con estrategia.',
      subtitulo:
        'Soy Yaiza Kimbao, diseñadora especializada en marketing digital. Desarrollo identidades visuales, estrategias de comunicación y proyectos creativos que conectan marcas con personas.',
      /**
       * Línea corta para bodegas, debajo del subtítulo. Vacía = no se muestra.
       * Opciones propuestas (elige una y pégala entre las comillas):
       *   1. 'Especialista en marcas de vino y territorio.'
       *   2. 'Trabajo con bodegas que quieren contar bien lo que hacen.'
       *   3. 'Desde Utiel-Requena, para bodegas con algo que contar.'
       */
      lineaBodegas: '',
    },
    palabras: [
      {
        palabra: 'Marca',
        texto: 'Identidades con carácter: logo, sistema y brandbook que aguantan igual en una etiqueta que en un escaparate.',
      },
      {
        palabra: 'Estrategia',
        texto: 'Cada pieza responde a un objetivo. Campañas paid y orgánicas, newsletters, tests A/B y datos para decidir.',
      },
      {
        palabra: 'Movimiento',
        texto: 'Motion, vídeo, foto e IA para que la marca no se quede quieta en la pantalla.',
      },
    ],
    trabajoTitulo: 'Trabajo seleccionado',
    queHago: 'Qué hago',
    indice: [
      { clave: 'trabajo', titulo: 'Trabajo', enlace: 'Ver todos los proyectos' },
      { clave: 'sobre', titulo: 'Sobre mí', enlace: 'Descubre más sobre mí' },
      { clave: 'contacto', titulo: 'Contacto', enlace: 'Hablemos' },
    ],
    perfil: {
      izquierda: 'Rigor de agencia',
      derecha: 'Mirada propia',
      listaIzquierda: ['Data driven design', 'Paid & orgánico', 'UX/UI', 'Newsletters', 'SEO / SEM'],
      listaDerecha: ['Moda', 'Upcycling', 'Cultura futbolera', 'Artesanía', 'Flores'],
      texto:
        'Vengo de agencia y he creado marcas propias. Uso los datos para decidir y las manos para todo lo demás (como coser bolsos).',
    },

    /** Servicios según quién llega (tarjetas con notita desplegable) */
    servicios: {
      etiqueta: 'Para quién',
      titulo: '¿Quién eres?',
      intro: 'Dime desde dónde llegas y te cuento qué puedo maquinar para ti. Sin rollos de agencia, con rigor de agencia.',
      nota: 'Notas',
      abrir: 'Ver qué puedo hacer',
      cerrar: 'Cerrar',
      perfiles: [
        {
          clave: 'local',
          titulo: 'Soy un negocio local',
          resumen: 'Bodega, alojamiento, tienda, restaurante… con ganas de que se le vea.',
          lista: [
            'Logo e identidad que se reconozcan en tu pueblo y fuera de él.',
            'Redes con cabeza: plantillas, calendario y contenido cada mes.',
            'Una web sencilla que puedas actualizar tú.',
            'Fotos y vídeos de lo que haces, sin postureo.',
            'Campañas para tus fechas fuertes: vendimia, ferias, temporada alta.',
          ],
        },
        {
          clave: 'marca',
          titulo: 'Soy una marca',
          resumen: 'Tienes producto y público, y quieres que la marca esté a la altura.',
          lista: [
            'Identidad completa y brandbook que aguante cualquier soporte.',
            'Campañas paid y orgánicas medidas con datos, no a ojo.',
            'Contenido para redes, motion y vídeo.',
            'Newsletters y tests A/B para saber qué funciona.',
            'Dirección de arte en foto y vídeo.',
          ],
        },
        {
          clave: 'agencia',
          titulo: 'Soy una agencia',
          resumen: 'Necesitáis unas manos más (y una cabeza) para un proyecto o una temporada.',
          lista: [
            'Refuerzo freelance para picos de trabajo.',
            'Diseño, motion y contenido para redes.',
            'Newsletters y piezas data driven.',
            'Me adapto a vuestro sistema, herramientas y forma de trabajar.',
          ],
        },
      ],
    },

    /** Muro de marcas */
    marcas: {
      etiqueta: 'Con quién',
      titulo: 'Marcas con las que he trabajado',
      nota: 'Algunas de estas marcas las he creado yo. Con otras he trabajado en proyectos cuando estaba en plantilla en la agencia o la empresa. Parte de ese trabajo es confidencial, así que no todo está en el portfolio.',
    },
  },

  sobre: {
    titulo: 'Sobre mí',
    entradilla:
      'Pienso ideas y las acompaño hasta que existen.',
    bio: [
      'Soy Yaiza Ibáñez, aunque firmo como Yaiza Kimbao. Soy creativa, y no de una sola cosa: una marca, un reel, un cartel, una web o un objeto que se enciende.',
      'Mi trabajo empieza en el concepto y no se queda en el moodboard. Lo llevo al formato que toque y lo sigo en producción hasta que sale como se pensó.',
      'He trabajado en agencia codo con codo con cuentas y producción, y he montado marcas propias desde cero. Por eso cuido que una idea se vea igual de bien en una etiqueta que en un reel o en un escaparate.',
      'Pruebo lo nuevo pronto. Lo que mejora el resultado se queda y lo que solo hace ruido, no.',
      'Y tengo manía con el detalle: la dirección de arte se nota en lo que no se ve (y en las costuras).',
    ],
    trayectoriaTitulo: 'Trayectoria',
    trayectoria: [
      {
        fecha: 'Actualidad',
        puesto: 'Comunicación y diseño',
        lugar: 'Mancomunidad del Interior Tierra del Vino',
        texto: 'Marca turística Tierra Bobal y programa Adapt@+T: campañas, redes, newsletters, paneles e infografías.',
      },
      {
        fecha: 'Proyecto propio',
        puesto: 'Fundadora',
        lugar: 'HEAD BUTT BARCELONA · KIMBAO 999',
        texto: 'Ropa vintage de cultura futbolera con tienda en el Barri Gòtic, y una marca de upcycling, moda y costura.',
      },
      {
        fecha: 'Oct 2024 — Mar 2025',
        puesto: 'Data Driven Designer',
        lugar: 'VML The Cocktail',
        texto: 'Club Bayer: newsletters para varios mercados, pruebas A/B y análisis de clics y engagement. Farline: contenido paid y orgánico para Instagram, posts y stories. También Welnia: redes, motion y UX/UI.',
      },
      {
        fecha: 'Mar — Ago 2024',
        puesto: 'Diseñadora gráfica, marketing y comunicación',
        lugar: 'Alegre Design',
        texto: 'Redes, newsletters y rediseño UX/UI de la web en WordPress; dirección de arte en foto y vídeo; campañas en Meta, LinkedIn y Google Ads; SEO/SEM y Analytics.',
      },
      {
        fecha: 'Nov 2022 — Mar 2023',
        puesto: 'Becaria de diseño gráfico',
        lugar: 'Globaldit',
        texto: 'Campañas para medios digitales y físicos, y piezas en 3D.',
      },
    ],
    herramientasTitulo: 'Herramientas',
    herramientas: ['Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Premiere', 'Figma', 'Firefly', 'Shopify', 'HTML / CSS / JS', 'Flujos con IA'],
    idiomasTitulo: 'Idiomas',
    idiomas: [
      { idioma: 'Español', nivel: 'Nativo' },
      { idioma: 'Inglés', nivel: 'B2' },
      { idioma: 'Italiano', nivel: 'B2' },
      { idioma: 'Valenciano', nivel: 'B1' },
    ],
  },

  contacto: {
    titulo: 'Contacto',
    texto: '¿Una marca por construir, una campaña por lanzar o algo por coser? Cuéntamelo en cinco pasos y te respondo en persona.',
    redes: 'Redes',
    otrasVias: '¿Prefieres escribirme sin formulario?',
    formulario: {
      titulo: 'Cuéntame tu proyecto',
      paso: 'Paso',
      de: 'de',
      atras: '← Atrás',
      siguiente: 'Siguiente →',
      enviar: 'Enviar',
      enviando: 'Enviando…',
      perfil: {
        pregunta: '¿Quién eres?',
        opciones: [
          { valor: 'local', texto: 'Un negocio local' },
          { valor: 'marca', texto: 'Una marca' },
          { valor: 'agencia', texto: 'Una agencia' },
          { valor: 'otro', texto: 'Otra cosa' },
        ],
      },
      necesidad: {
        pregunta: '¿Qué necesitas?',
        opciones: {
          local: ['Una marca nueva o renovar la que tengo', 'Redes y contenido cada mes', 'Una web', 'Una campaña o un evento', 'Otra cosa (me lo cuentas al final)'],
          marca: ['Identidad o rebranding', 'Una campaña puntual', 'Contenido y redes cada mes', 'Newsletters y email', 'Otra cosa (me lo cuentas al final)'],
          agencia: ['Refuerzo para un proyecto puntual', 'Colaboración continua', 'Otra cosa (me lo cuentas al final)'],
          otro: ['Diseño gráfico', 'Contenido y redes', 'Una web', 'Otra cosa (me lo cuentas al final)'],
        },
      },
      presupuesto: {
        pregunta: '¿Con qué presupuesto cuentas?',
        opciones: ['Menos de 500 €', '500 – 1.500 €', '1.500 – 3.000 €', 'Más de 3.000 €', 'Aún no lo sé'],
      },
      urgencia: {
        pregunta: '¿Para cuándo?',
        opciones: ['Lo antes posible', 'En las próximas semanas', 'En los próximos meses', 'Solo estoy explorando'],
      },
      datos: {
        pregunta: 'Lo último: quién eres y qué tienes en mente',
        mensaje: 'Cuéntame el proyecto',
        mensajeAyuda: 'Qué quieres conseguir, qué tienes ya, cualquier cosa que me ayude.',
        nombre: 'Nombre',
        email: 'Email',
        empresa: 'Empresa o marca (opcional)',
        web: 'Web o Instagram (opcional)',
        privacidad: 'Acepto que Yaiza Ibáñez use estos datos solo para responderme. No se ceden a nadie y puedo pedir que se borren cuando quiera escribiendo a yaizakimbao@gmail.com.',
      },
      obligatorio: 'Este campo es obligatorio',
      elige: 'Elige una opción para seguir',
      exito: '¡Recibido! Te escribo muy pronto.',
      exitoCorreo: 'Se ha abierto tu correo con todo rellenado: solo te falta darle a enviar.',
      error: 'Algo ha fallado al enviar. Escríbeme directamente a yaizakimbao@gmail.com.',
      asunto: 'Nuevo proyecto desde la web',
    },
  },

  /** Aviso de cookies (Google Analytics) */
  cookies: {
    texto: 'Uso cookies de Google Analytics para saber cuánta gente visita la web y qué le interesa. Nada más.',
    aceptar: 'Aceptar',
    rechazar: 'Rechazar',
    enlacePie: 'Cookies',
    masInfo: 'Más información',
    configurar: 'Configurar cookies',
    avisoLegal: 'Aviso legal',
    privacidad: 'Privacidad',
    privacidadForm: 'Política de privacidad',
  },
  pie: {
    cinta: [
      ['Say', 'hola!'],
      ['Say', 'ciao!'],
      ['Say', 'hello!'],
    ],
    letsCreate: 'Let’s create.',
    lugar: 'Valencia · en remoto',
    frase: 'Diseño de marca, estrategia y contenido para marcas que quieren moverse.',
    escribeme: 'Escríbeme',
    descarga: 'Descargar',
    /** Línea «esta web la he hecho yo» (abajo del todo) */
    hechaPorMi: 'Esta web la he diseñado y programado yo.',
    quieresUna: '¿Quieres una igual de guay?',
    quieresUnaHover: 'Escríbeme y la hacemos',
    asuntoWeb: 'Quiero una web como la tuya',
    comoLaHice: 'Cómo la hice',
  },
};

export default es;
export type Textos = typeof es;
