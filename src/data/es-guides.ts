import { regionalGuides } from './regional-guides';

export interface GuideSection {
  heading: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface EsGuide {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  related: string[];
  location?: string;
  mapQuery?: string;
  mapLabel?: string;
  photo?: string;
  photoCredit?: string;
  photoCreditLabel?: string;
  source?: string;
}

export const guides: Record<string, EsGuide> = {
  'como-llegar-playa-grande-lican-ray': {
    slug: 'como-llegar-playa-grande-lican-ray',
    metaTitle: 'Cómo llegar a Playa Grande de Licán Ray: ruta, distancia y transporte',
    metaDescription:
      'Guía práctica para llegar a Playa Grande de Licán Ray: desde Temuco, Pucón y Santiago, en auto, bus o avión, con estacionamiento y la última milla desde el pueblo.',
    h1: 'Cómo llegar a Playa Grande de Licán Ray',
    intro:
      'Playa Grande se encuentra en la orilla norte del Lago Calafquén, en la comuna de Villarrica, a unos 90–110 km de Temuco. La mayoría de los visitantes llega al sur de Chile en avión o bus hasta Temuco, y desde ahí combina transporte público o auto. La última milla es corta: el balneario queda a pocos minutos del pueblo de Licán Ray, bordeando el lago.',
    sections: [
      {
        heading: 'Desde Temuco en auto',
        body: 'Toma la Ruta 5 Sur (Panamericana) hacia Villarrica y luego la ruta que desciende hacia Licán Ray y el Lago Calafquén. Son aproximadamente 90–110 km, con un tiempo de viaje de entre 1 h 40 min y 2 h 30 min según el tráfico y la temporada. En enero y febrero la afluencia es alta: conviene salir con tiempo y llegar en la mañana.',
      },
      {
        heading: 'Desde Pucón',
        body: 'Se llega en unas 1 h 15 min bordeando el Lago Calafquén por la costanera pavimentada. Es una ruta escénica que muchos combinan con una visita a Villarrica en el mismo día.',
      },
      {
        heading: 'En avión',
        body: 'El aeropuerto más cercano es La Araucanía (ZCO), cerca de Temuco, con vuelos desde Santiago (cerca de 1 h 20 min). Del aeropuerto a Licán Ray son unas 1 h 40 min – 2 h por carretera; en el aeropuerto puedes rentar auto o tomar bus/transfer hacia Villarrica y Licán Ray.',
      },
      {
        heading: 'La última milla desde el pueblo',
        body: 'Desde el centro de Licán Ray a la orilla del lago hay solo unos minutos a pie. El terminal de buses queda en el pueblo, a poca distancia de la playa, y hay taxis o remises para el tramo final si viajas con familia, equipaje o niños pequeños.',
      },
      {
        heading: 'Dónde estacionar',
        body: 'El pueblo de Licán Ray cuenta con estacionamiento y zonas de detención cerca de la playa; suele ser gratuito o de bajo costo. En enero y febrero se llena temprano, así que conviene llegar en la mañana para encontrar sombra y lugar.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo llegar a Playa Grande Licán Ray desde Santiago?',
        a: 'Vuela a Temuco (Aeropuerto La Araucanía, ZCO, ~1 h 20 min) y luego continúa en auto o bus hasta Villarrica y Licán Ray (~1 h 40 min – 2 h por carretera). También hay servicios de bus de larga distancia a Temuco o directos hacia la zona lacustre.',
      },
      {
        q: '¿Se puede llegar en bus a Licán Ray?',
        a: 'Sí. Desde Temuco o Pucón hay servicios regulares de bus que llegan al terminal de Licán Ray, a pocos minutos a pie de la playa. Frecuencias mayores en temporada; en invierno conviene confirmar horarios.',
      },
      {
        q: '¿Dónde estacionar cerca de Playa Grande?',
        a: 'Hay estacionamiento en el pueblo y en zonas aledañas a la playa; generalmente es gratuito o de bajo costo. En enero y febrero se llena pronto, por lo que se recomienda llegar en la mañana.',
      },
      {
        q: '¿A qué distancia queda de Temuco y de Pucón?',
        a: 'De Temuco son unos 90–110 km (1 h 40 min – 2 h 30 min en auto). De Pucón, unas 1 h 15 min bordeando el Lago Calafquén por la costanera.',
      },
    ],
    related: ['puente-flotante-lican-ray', 'playa-grande-vs-playa-chica-lican-ray', 'que-hacer-en-lican-ray'],
  },

  'puente-flotante-lican-ray': {
    slug: 'puente-flotante-lican-ray',
    metaTitle: 'Puente flotante de Licán Ray: qué es, dónde está y cómo visitarlo',
    metaDescription:
      'El puente flotante de Licán Ray es una pasarela sobre el Lago Calafquén con vistas a la península, islas y los Andes. Cómo llegar, mejor horario y consejos para tu visita.',
    h1: 'Puente flotante de Licán Ray',
    intro:
      'El puente flotante es una de las imágenes más reconocibles de Licán Ray: una pasarela que avanza sobre las aguas del Lago Calafquén y permite caminar a pocos centímetros del lago, con el fondo de la península, las islas y la cordillera de los Andes. Es uno de los rincones más fotografiados del balneario y un punto favorito para ver el atardecer.',
    sections: [
      {
        heading: 'Qué es el puente flotante',
        body: 'Se trata de una pasarela sobre el lago que invita a caminar por encima del agua y contemplar el paisaje lacustre desde una perspectiva distinta a la de la playa. Por su fácil acceso, es ideal para todas las edades.',
      },
      {
        heading: 'Dónde se encuentra',
        body: 'Está sobre la costanera de Licán Ray, a pocos minutos a pie del centro del pueblo y de Playa Grande. Puedes ubicarlo fácilmente siguiendo la línea de la costanera hacia el lago; en temporada suele haber señalización local.',
      },
      {
        heading: 'Qué se ve desde el puente',
        body: 'Desde la pasarela se abre la vista hacia la península cubierta de bosque nativo, las islas del lago y la cordillera de los Andes. Al atardecer, el reflejo del sol en el agua lo convierte en uno de los mejores miradores del balneario.',
      },
      {
        heading: 'Mejor momento para visitarlo',
        body: 'El atardecer es el horario más buscado por la luz y el color del lago. Las mañanas, con el agua más calmada, también son excelentes para fotografiar los reflejos. Lleva una chaqueta liviana: al anochecer baja la temperatura en la orilla.',
      },
      {
        heading: 'Cómo llegar',
        body: 'Desde el centro de Licán Ray camina por la costanera en dirección al lago; el puente flotante queda a pocos minutos. Si vienes de Playa Grande, sigue la costanera del Lago Calafquén y encontrarás el acceso sin necesidad de vehículo.',
      },
    ],
    faqs: [
      {
        q: '¿Qué es el puente flotante de Licán Ray?',
        a: 'Es una pasarela sobre el Lago Calafquén que permite caminar sobre el agua y contemplar la península, las islas y la cordillera de los Andes. Es uno de los rincones más fotografiados del balneario y un lugar favorito para ver el atardecer.',
      },
      {
        q: '¿Dónde está el puente flotante de Licán Ray?',
        a: 'Sobre la costanera de Licán Ray, a pocos minutos a pie del centro del pueblo y de Playa Grande, junto al Lago Calafquén.',
      },
      {
        q: '¿Es gratis el puente flotante?',
        a: 'Al igual que la playa, es un espacio público de acceso libre; no hay control de entrada ni costo para recorrer la pasarela.',
      },
      {
        q: '¿Cuál es el mejor horario para visitar el puente flotante?',
        a: 'El atardecer ofrece la luz y el reflejo más espectaculares. Las mañanas, con el lago más calmado, son ideales para fotografiar. En invierno conviene ir con ropa de abrigo por la baja temperatura al anochecer.',
      },
    ],
    related: ['como-llegar-playa-grande-lican-ray', 'playa-grande-vs-playa-chica-lican-ray', 'que-hacer-en-lican-ray'],
  },

  'playa-grande-vs-playa-chica-lican-ray': {
    slug: 'playa-grande-vs-playa-chica-lican-ray',
    metaTitle: 'Playa Grande vs Playa Chica de Licán Ray: diferencias y cuál elegir',
    metaDescription:
      'Playa Grande y Playa Chica son las dos playas de Licán Ray, separadas por la península. Te explicamos sus diferencias, ubicación y cuál conviene según lo que busques.',
    h1: 'Playa Grande vs Playa Chica de Licán Ray',
    intro:
      'Licán Ray tiene dos playas principales sobre el Lago Calafquén: Playa Grande y Playa Chica. Ambas comparten la arena volcánica oscura y el agua dulce tranquila, pero se diferencian en tamaño, exposición al viento y ambiente. La península cubierta de bosque nativo, con su sendero y mirador, queda justo entre las dos.',
    sections: [
      {
        heading: 'Dos playas separadas por una península',
        body: 'La península que cierra la bahía funciona como un divisor natural: de un lado queda Playa Grande y del otro Playa Chica. Caminar por el sendero de la península es, además, la forma más panorámica de pasar de una a la otra.',
      },
      {
        heading: 'Playa Grande: la playa principal',
        body: 'Es la playa más amplia y conocida de Licán Ray, con gran despliegue de arena volcánica negra, espacio para deportes náuticos (kayak, paddle, windsurf) y toda la infraestructura del pueblo a pocos minutos. Es la opción preferida para quienes buscan amplitud y actividad.',
      },
      {
        heading: 'Playa Chica: la caleta más resguardada',
        body: 'Más pequeña y resguardada del viento por la forma de la bahía, Playa Chica suele tener aguas más tranquilas. Es una buena alternativa para familias con niños pequeños o para quienes prefieren un ambiente más íntimo y menos exposición al viento.',
      },
      {
        heading: 'Cuál elegir',
        body: 'Si buscas amplitud, deportes en el lago y cercanía con la feria artesanal y los servicios, Playa Grande es la mejor opción. Si prefieres aguas más calmas y un entorno más tranquilo, Playa Chica puede convenirte más. Están tan cerca que puedes conocer ambas el mismo día.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre Playa Grande y Playa Chica?',
        a: 'Playa Grande es la playa principal, más amplia y orientada a deportes náuticos e infraestructura. Playa Chica es más pequeña y resguardada del viento, con aguas generalmente más tranquilas, ideal para familias.',
      },
      {
        q: '¿Dónde queda Playa Chica de Licán Ray?',
        a: 'En el Lago Calafquén, del otro lado de la península respecto a Playa Grande, en la comuna de Villarrica. Se llega caminando por la costanera o el sendero de la península desde el pueblo.',
      },
      {
        q: '¿Cuál de las dos playas es mejor para niños?',
        a: 'Playa Chica suele ser más adecuada para niños pequeños por estar más resguardada del viento y tener aguas más calmadas. En ambas conviene mantener la supervisión y preferir las zonas cercanas a la costanera.',
      },
    ],
    related: ['como-llegar-playa-grande-lican-ray', 'puente-flotante-lican-ray', 'que-hacer-en-lican-ray'],
  },

  'que-hacer-en-lican-ray': {
    slug: 'que-hacer-en-lican-ray',
    metaTitle: 'Qué hacer en Licán Ray: playa, lago, cultura mapuche y alrededores',
    metaDescription:
      'Más allá de Playa Grande: qué hacer en Licán Ray y alrededores, actividades en el Lago Calafquén, feria artesanal mapuche, gastronomía y excursiones a Villarrica y Pucón.',
    h1: 'Qué hacer en Licán Ray',
    intro:
      'Licán Ray es mucho más que su playa principal. A orillas del Lago Calafquén se combinan deportes náuticos, cultura mapuche viva, gastronomía local y excursiones hacia los volcanes y termas de La Araucanía. Aquí tienes un mapa rápido de opciones para armar tu visita.',
    sections: [
      {
        heading: 'En la playa y el lago',
        body: 'En el Lago Calafquén se nada y se practican kayak, paddle, windsurf, esquí acuático y pesca deportiva. Las mañanas de viento calmo son las mejores para paddle y kayak; la tarde invita a caminar la costanera y la península-mirador.',
      },
      {
        heading: 'Cultura mapuche y feria artesanal',
        body: 'La feria artesanal mapuche junto a la costanera reúne tejidos, madera y gastronomía local. Es el lugar para acercarse a la cultura originaria del territorio y llevar un recuerdo hecho a mano. En verano el pueblo organiza ferias y actividades.',
      },
      {
        heading: 'Gastronomía local',
        body: 'Sobre la costanera hay restaurantes, cafés y kioskos de mariscos y comida mapuche a pocos minutos de la playa. El pueblo, a pocos minutos a pie, suma cabañas, campings y locales de comida para todos los presupuestos.',
      },
      {
        heading: 'Excursiones cercanas',
        body: 'Muy cerca están Villarrica (con su volcán y playa), Pucón, las termas de Coñaripe y el Parque Nacional Huerquehue. Combinar Licán Ray con una de estas salidas llena cómodamente un día completo de la ruta de los lagos araucanos.',
      },
    ],
    faqs: [
      {
        q: '¿Qué hacer en Licán Ray además de la playa?',
        a: 'Además de Playa Grande, puedes recorrer la feria artesanal mapuche, probar la gastronomía local en la costanera, caminar la península-mirador, visitar el puente flotante y hacer una excursión a Villarrica, Pucón o las termas de Coñaripe.',
      },
      {
        q: '¿Qué actividades hay en el Lago Calafquén?',
        a: 'Natación, kayak, paddle, windsurf, esquí acuático y pesca deportiva, además de caminatas por la costanera y la península. Las mañanas de viento calmo son ideales para las embarcaciones menores.',
      },
      {
        q: '¿Qué visitar cerca de Licán Ray?',
        a: 'Playa Chica, el pueblo de Licán Ray y el Lago Calafquén están a la mano. A poca distancia se encuentran Villarrica (volcán y playa), Pucón, las termas de Coñaripe y el Parque Nacional Huerquehue.',
      },
    ],
    related: ['como-llegar-playa-grande-lican-ray', 'puente-flotante-lican-ray', 'playa-grande-vs-playa-chica-lican-ray'],
  },
  "playa-chica-lican-ray": {
    "slug": "playa-chica-lican-ray",
    "h1": "Playa Chica de Licán Ray",
    "intro": "La orilla oriental de Licán Ray empieza al pie de la península Ziwilwe, junto al embarcadero, y continúa hacia el estero Melilahuén. Desde la costanera se distingue el Escorial al otro lado del agua.",
    "location": "Costanera Felipe Manquel, Licán Ray, Villarrica",
    "photo": "https://www.visitarchile.com/wp-content/uploads/2023/01/Playa-Chica-Lican-Ray..jpeg",
    "photoCredit": "https://www.visitarchile.com/araucania/lican-ray/lican-ray-playa-chica/",
    "source": "https://www.visitvillarrica.cl/lican-ray/playa-chica-1516748328_1516749015/",
    "sections": [
      {
        "heading": "Información local",
        "body": "La Oficina de Información Turística de la Municipalidad de Villarrica atiende en la plaza de Licán Ray. Allí puedes consultar por operadores de paseos lacustres."
      },
      {
        "heading": "Cómo llegar",
        "body": "Desde General Urrutia, baja hacia el lago y sigue la Costanera Felipe Manquel hacia el embarcadero."
      },
      {
        "heading": "Paseo a pie",
        "body": "Empieza junto al embarcadero, recorre la orilla hacia el Melilahuén y vuelve por la costanera. Deja la subida a Ziwilwe para el regreso si quieres combinar playa y sendero."
      },
      {
        "heading": "Dónde sacar fotos",
        "body": "Desde el lado del embarcadero, encuadra el agua con el Escorial al fondo. Desde la costanera, gira hacia la península para incluir el borde arbolado."
      }
    ],
    "faqs": [
      {
        "q": "¿Qué lago bordea Playa Chica?",
        "a": "El lago Calafquén."
      },
      {
        "q": "¿Por qué calle se llega?",
        "a": "Por la Costanera Felipe Manquel."
      },
      {
        "q": "¿Dónde salen los paseos por el lago?",
        "a": "Busca el embarcadero al pie de Ziwilwe y consulta allí las salidas."
      },
      {
        "q": "¿Qué se ve hacia el este?",
        "a": "La costa del Escorial y, con buena visibilidad, el volcán Lanín."
      },
      {
        "q": "¿Qué otra visita queda junto a la playa?",
        "a": "El acceso principal de la península Ziwilwe está en la misma costanera."
      }
    ],
    "metaTitle": "Playa Chica de Licán Ray: acceso, recorrido y fotos",
    "metaDescription": "La orilla oriental de Licán Ray empieza al pie de la península Ziwilwe, junto al embarcadero, y continúa hacia el estero Melilahuén. Desde la costanera se distingue el Escorial al otro lado del agua.",
    "related": [
      "peninsula-ziwilwe-lican-ray",
      "como-llegar-playa-grande-lican-ray"
    ]
  },
  "peninsula-ziwilwe-lican-ray": {
    "slug": "peninsula-ziwilwe-lican-ray",
    "h1": "Península Ziwilwe de Licán Ray",
    "intro": "Ziwilwe se interna en el lago Calafquén entre Playa Grande y Playa Chica. Los senderos suben entre arrayanes y lingues hacia dos miradores que muestran el pueblo, el lago y sus islotes.",
    "location": "Acceso por Costanera Felipe Manquel, Licán Ray, Villarrica",
    "photo": "https://static.wixstatic.com/media/4b5ffb_79aa7c747b2748dea34fb7a9ac21e8d2~mv2.jpg/v1/fill/w_900%2Ch_506%2Cal_c%2Cq_85/4b5ffb_79aa7c747b2748dea34fb7a9ac21e8d2~mv2.jpg",
    "photoCredit": "https://www.campingclubchile.cl/post/descubre-la-magia-de-la-pen%C3%ADnsula-de-lican-ray-en-el-coraz%C3%B3n-de-la-araucan%C3%ADa",
    "source": "https://visitvillarrica.cl/lican-ray/peninsula-1516748328_1516749044/",
    "sections": [
      {
        "heading": "Administración y cultura mapuche",
        "body": "La guía turística municipal identifica a la comunidad indígena Rudecindo Ancalef como administradora del parque y describe el uso ceremonial histórico de la península."
      },
      {
        "heading": "Acceso",
        "body": "Empieza por la Costanera Felipe Manquel, junto a Playa Chica. En temporada alta el municipio también indica un acceso por Playa Grande."
      },
      {
        "heading": "Recorrido por los miradores",
        "body": "Sube por el sendero habilitado desde Playa Chica. Haz una parada en cada mirador para comparar la vista hacia el pueblo y hacia las islas. Planea el regreso por el acceso principal fuera de temporada alta."
      },
      {
        "heading": "Dónde sacar fotos",
        "body": "En el mirador, incluye las copas de los árboles en primer plano y deja espacio para los islotes. Desde Playa Chica puedes fotografiar el perfil de la península antes de entrar."
      }
    ],
    "faqs": [
      {
        "q": "¿Por dónde se entra?",
        "a": "Por la Costanera Felipe Manquel, junto a Playa Chica."
      },
      {
        "q": "¿Cuántos miradores hay?",
        "a": "La guía municipal señala dos."
      },
      {
        "q": "¿Cuánto se eleva la península sobre el lago?",
        "a": "El parque alcanza 52 metros sobre el nivel del lago."
      },
      {
        "q": "¿Puedo salir por Playa Grande?",
        "a": "La guía municipal señala ese segundo acceso en temporada alta."
      },
      {
        "q": "¿Qué árboles se ven en el parque?",
        "a": "Entre las especies nativas están el arrayán y el lingue."
      }
    ],
    "metaTitle": "Península Ziwilwe de Licán Ray: acceso, recorrido y fotos",
    "metaDescription": "Ziwilwe se interna en el lago Calafquén entre Playa Grande y Playa Chica. Los senderos suben entre arrayanes y lingues hacia dos miradores que muestran el pueblo, el lago y sus islotes.",
    "related": [
      "playa-chica-lican-ray",
      "como-llegar-playa-grande-lican-ray"
    ]
  },
  "feria-sausalito-lican-ray": {
    "slug": "feria-sausalito-lican-ray",
    "h1": "Feria Libre Sausalito de Licán Ray",
    "location": "Cacique Millañanco 250, Licán Ray, Villarrica",
    "source": "https://www.visitvillarrica.cl/lican-ray/feria-sausalito-1516748328_1734529244/",
    "photo": "https://www.visitvillarrica.cl/xpdinam/db/imagenes/1734529244/111734529838641.jpg",
    "photoCredit": "https://www.visitvillarrica.cl/lican-ray/feria-sausalito-1516748328_1734529244/",
    "intro": "En la Feria Libre Sausalito, los puestos de hortalizas y frutas comparten espacio con conservas, tejidos de lana y artesanía en madera.",
    "metaTitle": "Feria Libre Sausalito de Licán Ray: ubicación, visita y fotos",
    "metaDescription": "En la Feria Libre Sausalito, los puestos de hortalizas y frutas comparten espacio con conservas, tejidos de lana y artesanía en madera.",
    "sections": [
      {
        "heading": "Historia y organización",
        "body": "La guía de Villarrica recoge más de cinco décadas de actividad de la feria y señala la participación de alrededor de 70 socios."
      },
      {
        "heading": "Cómo llegar",
        "body": "Busca la Feria Libre Sausalito en Cacique Millañanco 250. Guarda el nombre completo para distinguirla de las ferias artesanales del balneario."
      },
      {
        "heading": "Qué mirar en los puestos",
        "body": "Da una primera vuelta para ver las frutas y verduras de temporada. Luego compara los productos elaborados localmente, desde mermeladas hasta piezas de madera y lana."
      },
      {
        "heading": "Fotografía y paseo",
        "body": "Pide permiso antes de fotografiar a los vendedores. Para una imagen de detalle, encuadra las cajas de productos y la cubierta del puesto. Puedes continuar el paseo hacia Playa Chica."
      }
    ],
    "faqs": [
      {
        "q": "¿En qué calle está?",
        "a": "Cacique Millañanco 250, Licán Ray."
      },
      {
        "q": "¿Qué productos frescos se venden?",
        "a": "Frutas y hortalizas de la zona."
      },
      {
        "q": "¿Hay artesanía?",
        "a": "Sí, la guía local menciona trabajos en lana y madera."
      },
      {
        "q": "¿Qué productos elaborados se encuentran?",
        "a": "Los puestos incluyen conservas y mermeladas."
      },
      {
        "q": "¿Qué paseo puedo combinar con la feria?",
        "a": "Continúa hacia la Costanera Felipe Manquel y Playa Chica."
      }
    ],
    "related": [
      "playa-chica-lican-ray",
      "como-llegar-playa-grande-lican-ray"
    ]
  },
  "arco-de-piedra-lican-ray": {
    "slug": "arco-de-piedra-lican-ray",
    "h1": "Arco de Piedra de Licán Ray",
    "location": "Lago Calafquén, junto a Playa Grande, Licán Ray, Villarrica",
    "mapQuery": "Playa Grande de Licán Ray, Villarrica, Chile",
    "mapLabel": "Ver punto de partida en Google Maps",
    "source": "https://www.visitvillarrica.cl/que-visitar/arco-de-piedra-lican-ray-1516649512_1673531272/",
    "photo": "https://www.visitvillarrica.cl/xpdinam/db/imagenes/1673531272/1673531755.jpg",
    "photoCredit": "https://www.visitvillarrica.cl/que-visitar/arco-de-piedra-lican-ray-1516649512_1673531272/",
    "intro": "El Arco de Piedra se abre en una formación rocosa cubierta de vegetación a orillas del lago Calafquén. La excursión comienza en Playa Grande y continúa por agua.",
    "metaTitle": "Arco de Piedra de Licán Ray: ubicación, visita y fotos",
    "metaDescription": "El Arco de Piedra se abre en una formación rocosa cubierta de vegetación a orillas del lago Calafquén. La excursión comienza en Playa Grande y continúa por agua.",
    "sections": [
      {
        "heading": "Cómo se formó",
        "body": "La erosión fue abriendo un paso en la roca. Desde el agua se distinguen el perfil de la abertura, la vegetación superior y el contraste con el lago."
      },
      {
        "heading": "Cómo llegar",
        "body": "Usa Playa Grande como punto de partida. Allí puedes preguntar por alquiler de kayak o por un paseo que incluya el Arco de Piedra. La llegada al arco se hace en embarcación."
      },
      {
        "heading": "Recorrido",
        "body": "Desde Playa Grande, la ruta descrita por Turismo Villarrica sigue la ribera hacia la derecha mirando el lago. Pide al operador que te señale el arco desde el agua."
      },
      {
        "heading": "Dónde sacar fotos",
        "body": "Busca una vista de frente para destacar la abertura. Desde un ángulo lateral, la roca y su vegetación se distinguen mejor del fondo del lago."
      }
    ],
    "faqs": [
      {
        "q": "¿Se llega caminando hasta el arco?",
        "a": "El acceso al arco es por agua."
      },
      {
        "q": "¿Dónde comienza el paseo?",
        "a": "En el sector de Playa Grande de Licán Ray."
      },
      {
        "q": "¿Qué embarcaciones se usan?",
        "a": "La guía local menciona kayak, catamarán y bicicleta acuática."
      },
      {
        "q": "¿En qué lago está?",
        "a": "En el lago Calafquén."
      },
      {
        "q": "¿Qué distingue al arco?",
        "a": "La abertura erosionada en la roca, bajo una cubierta de vegetación."
      }
    ],
    "related": [
      "peninsula-ziwilwe-lican-ray",
      "como-llegar-playa-grande-lican-ray"
    ]
  },
  "mirador-pino-huacho": {
    "slug": "mirador-pino-huacho",
    "h1": "Mirador Pino Huacho",
    "location": "Sector Pinohuacho, comuna de Villarrica",
    "source": "https://www.visitvillarrica.cl/lican-ray/mirador-pino-huacho-1516748328_1734528758/",
    "photo": "https://www.visitvillarrica.cl/xpdinam/db/imagenes/1673532616/1673532741.jpg",
    "photoCredit": "https://www.visitvillarrica.cl/que-visitar/mirador-pino-huacho-1516640066_1673532616/",
    "intro": "Un sendero entre coigües sube a un mirador de madera que enmarca el volcán Villarrica. Desde el sector también se abre la vista hacia los lagos Calafquén y Panguipulli.",
    "metaTitle": "Mirador Pino Huacho: ubicación, visita y fotos",
    "metaDescription": "Un sendero entre coigües sube a un mirador de madera que enmarca el volcán Villarrica. Desde el sector también se abre la vista hacia los lagos Calafquén y Panguipulli.",
    "sections": [
      {
        "heading": "Arquitectura",
        "body": "El arquitecto Rodrigo Sheward y la familia Vásquez construyeron el mirador en 2006. Observa cómo la estructura de madera convierte el paisaje en el centro de la visita."
      },
      {
        "heading": "Acceso desde Licán Ray",
        "body": "Toma la ruta hacia Villarrica y continúa hacia el sector Pinohuacho. Turismo Villarrica sitúa el sector a 17 km de Licán Ray. La subida a pie comienza en el Refugio Capucha."
      },
      {
        "heading": "Sendero",
        "body": "El Departamento de Educación Municipal describe unos 1,7 km de sendero desde la base y unos 50 minutos de subida. Lleva calzado con agarre y reserva tiempo para bajar por el mismo camino."
      },
      {
        "heading": "Dónde sacar fotos",
        "body": "Desde el interior del mirador, usa el marco de madera para recortar la silueta del volcán. Desde fuera, toma una imagen más abierta que muestre la estructura junto al bosque."
      }
    ],
    "faqs": [
      {
        "q": "¿En qué comuna queda?",
        "a": "En Villarrica, en el sector rural Pinohuacho."
      },
      {
        "q": "¿Desde dónde empieza la caminata?",
        "a": "Desde el Refugio Capucha, en la base del sector."
      },
      {
        "q": "¿Cuánto se camina?",
        "a": "El recorrido de subida descrito por el municipio mide unos 1,7 km."
      },
      {
        "q": "¿Qué volcán se ve?",
        "a": "El volcán Villarrica."
      },
      {
        "q": "¿Qué lagos se ven desde el sector?",
        "a": "Calafquén y Panguipulli."
      }
    ],
    "related": [
      "peninsula-ziwilwe-lican-ray",
      "como-llegar-playa-grande-lican-ray"
    ]
  },
  "iglesia-san-francisco-lican-ray": {
    "slug": "iglesia-san-francisco-lican-ray",
    "h1": "Iglesia San Francisco de Licán Ray",
    "metaTitle": "Iglesia San Francisco de Licán Ray: capilla histórica y ubicación",
    "metaDescription": "Al final de Cacique Cariman se encuentra la primera iglesia de Licán Ray, una capilla de 1910 que conserva la línea de madera y tejuelas descrita por la guía municipal.",
    "intro": "Al final de Cacique Cariman se encuentra la primera iglesia de Licán Ray, una capilla de 1910 que conserva la línea de madera y tejuelas descrita por la guía municipal.",
    "location": "Final de calle Cacique Cariman, Licán Ray, Villarrica",
    "mapQuery": "Convento Reina de los Ángeles Mater Dei, Licán Ray, Villarrica, Chile",
    "photo": "https://www.visitarchile.com/wp-content/uploads/2024/03/Iglesia-San-Francisco-de-Lican-Ray-650x488.jpg",
    "photoCredit": "https://www.visitarchile.com/araucania/villarrica/arquitectura-68/iglesia-san-francisco-de-lican-ray/",
    "source": "https://www.visitvillarrica.cl/lican-ray/iglesia-san-francisco-1516748328_1516748925/",
    "sections": [
      {
        "heading": "Convento Reina de los Ángeles",
        "body": "La guía turística de Villarrica sitúa la capilla histórica dentro del convento que alberga a la Congregación Mater Dei."
      },
      {
        "heading": "Arquitectura",
        "body": "Desde la calle, fíjate en las tejuelas y en la carpintería exterior. La madera local es uno de los rasgos que la distingue de la iglesia parroquial actual."
      },
      {
        "heading": "Cómo llegar y visitar",
        "body": "Sigue la calle Cacique Cariman hasta el final. Empieza por el exterior desde la vía pública. Para una visita interior, pregunta por el acceso en el convento."
      },
      {
        "heading": "Fotografía",
        "body": "Desde la calle, busca un ángulo oblicuo que permita ver el volumen lateral y la fachada. La fotografía histórica de esta página está acreditada a Francisco Javier."
      }
    ],
    "faqs": [
      {
        "q": "¿De qué año es la capilla?",
        "a": "La guía municipal fecha su construcción en 1910."
      },
      {
        "q": "¿En qué calle está?",
        "a": "Al final de la calle Cacique Cariman, en Licán Ray."
      },
      {
        "q": "¿Qué elementos destacan en el edificio?",
        "a": "Las maderas de la zona y el revestimiento de tejuelas."
      },
      {
        "q": "¿A qué recinto pertenece?",
        "a": "Al Convento Reina de los Ángeles, sede de la Congregación Mater Dei."
      },
      {
        "q": "¿Cómo organizo una visita interior?",
        "a": "Consulta el acceso en el convento. El exterior se puede observar desde la calle."
      }
    ],
    "related": [
      "feria-sausalito-lican-ray",
      "playa-chica-lican-ray"
    ]
  },
  ...regionalGuides,
};
