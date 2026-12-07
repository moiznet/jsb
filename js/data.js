// Datos del portafolio, exportados del Google Sheet "Portafolio – Datos".
// Para actualizar: edita el sheet y vuelve a generar este archivo.
// La imagen de cada proyecto es images/<id>.webp.
// El texto de Inicio, JSB (quién soy) y Contacto está directamente en es/index.html y en/index.html (mejor para SEO).
// Cada proyecto tiene sus textos en español y, dentro de "en", en inglés.

// Filtros en el orden del menú. El color se usa en el botón y en el tag.
const FILTROS = [
  { nombre: "Angular", color: "#e0234e" },
  { nombre: "React", color: "#0b98c9" },
  { nombre: "Node.js", color: "#2f9e44" },
  { nombre: ".NET/C#", color: "#7c5cff" },
  { nombre: "PHP", color: "#e07b00" },
  { nombre: "JavaScript/TypeScript", color: "#b8960b" }
];

// Etiquetas que cambian de nombre en inglés (las tecnologías se escriben igual)
const ETIQUETAS_EN = {
  "Diseño web": "Web design"
};

const PROYECTOS = [
  {
    id: "cenal",
    nombre: "Página web Cenal Ltda.",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "Tailwind CSS"],
    descripcionCorta: "Sitio informativo para una empresa de vigilancia y seguridad privada en Bogotá, donde el usuario puede cotizar y comunicarse en línea en tiempo real.",
    descripcion: "Mejora de la página informativa de Cenal Ltda., empresa de vigilancia y seguridad privada en Bogotá, donde el usuario puede cotizar servicios y comunicarse en línea en tiempo real. Desarrollada con PHP y JavaScript, con estilos en Tailwind CSS. Incluye un cotizador de servicios y contacto directo por WhatsApp.",
    link: "",
    cliente: "Cenal Ltda.",
    en: {
      nombre: "Cenal Ltda. website",
      descripcionCorta: "Informational website for a private security company in Bogotá, where users can request quotes and chat online in real time.",
      descripcion: "Improvement of the informational website of Cenal Ltda., a private security company in Bogotá, where users can request service quotes and communicate online in real time. Built with PHP and JavaScript, styled with Tailwind CSS. Includes a service quote calculator and direct contact via WhatsApp."
    }
  },
  {
    id: "datacenter-claro",
    nombre: "Datacenter Claro",
    filtros: [".NET/C#", "PHP"],
    etiquetas: ["HTML5", "CSS3", "Laravel", "Blade", "MySQL", "WebSocket", "Unity 3D", "WebGL"],
    descripcionCorta: "Recorrido virtual en 3D, en mapa abierto, por las instalaciones del datacenter de Claro. Hecho en Unity 3D con WebGL y backend en Laravel.",
    descripcion: "Experiencia web para Claro desarrollada en Marcas Virales: un recorrido virtual en 3D, en mapa abierto, por las instalaciones del datacenter de Claro. Hecho en Unity 3D con C# y exportado a WebGL para usarse desde el navegador. Backend en PHP con Laravel, vistas en Blade con CSS3, base de datos MySQL y comunicación en tiempo real por WebSocket.",
    link: "",
    cliente: "Claro (Marcas Virales)",
    en: {
      nombre: "Datacenter Claro",
      descripcionCorta: "Open-map 3D virtual tour of Claro's datacenter facilities. Built in Unity 3D with WebGL and a Laravel backend.",
      descripcion: "Web experience for Claro developed at Marcas Virales: an open-map 3D virtual tour of Claro's datacenter facilities. Built in Unity 3D with C# and exported to WebGL to run in the browser. PHP backend with Laravel, Blade views with CSS3, MySQL database and real-time communication over WebSocket."
    }
  },
  {
    id: "datacenter-claro-2",
    nombre: "Datacenter Claro (Juego 3D)",
    filtros: [".NET/C#", "PHP"],
    etiquetas: ["HTML5", "CSS3", "Laravel", "Blade", "MySQL", "WebSocket", "Unity 3D", "WebGL"],
    descripcionCorta: "Juego multijugador 3D en vivo y simultáneo para un evento de Claro, con ranking en tiempo real. Hecho en Unity 3D con WebGL y backend en Laravel.",
    descripcion: "Juego en línea multijugador en vivo y simultáneo para un evento de Claro, con ranking en tiempo real, desarrollado en Marcas Virales. Cliente en Unity 3D con C#, exportado a WebGL, y comunicación en tiempo real por WebSocket. Backend en PHP con Laravel, vistas en Blade con CSS3 y base de datos MySQL.",
    link: "",
    cliente: "Claro (Marcas Virales)",
    en: {
      nombre: "Datacenter Claro (3D Game)",
      descripcionCorta: "Live, simultaneous 3D multiplayer game for a Claro event, with a real-time leaderboard. Built in Unity 3D with WebGL and a Laravel backend.",
      descripcion: "Live, simultaneous online multiplayer game for a Claro event, with a real-time leaderboard, developed at Marcas Virales. Unity 3D client in C#, exported to WebGL, with real-time communication over WebSocket. PHP backend with Laravel, Blade views with CSS3 and MySQL database."
    }
  },
  {
    id: "region-pacifico",
    nombre: "Región Pacífico",
    filtros: ["React", "Node.js", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "Next.js", "NestJS", "MySQL", "Figma"],
    descripcionCorta: "Portal turístico oficial que promueve los atractivos, experiencias y servicios del Pacífico colombiano, hecho con Next.js y NestJS.",
    descripcion: "Portal turístico oficial dedicado a promover los atractivos, experiencias y servicios de la región del Pacífico colombiano. También ofrece una tienda en línea con pasarela de pagos. Backend en Node.js con NestJS y frontend en React con Next.js, escritos en TypeScript, con estilos en CSS3 y base de datos MySQL. Diseño de la interfaz en Figma.",
    link: "https://portal.pacificocolombia.com/en",
    cliente: "",
    en: {
      nombre: "Región Pacífico",
      descripcionCorta: "Official tourism portal promoting the attractions, experiences and services of Colombia's Pacific region, built with Next.js and NestJS.",
      descripcion: "Official tourism portal dedicated to promoting the attractions, experiences and services of Colombia's Pacific region. It also offers an online store with a payment gateway. Node.js backend with NestJS and React frontend with Next.js, written in TypeScript, styled with CSS3 and backed by a MySQL database. Interface designed in Figma."
    }
  },
  {
    id: "flamingo",
    nombre: "Flamingo",
    filtros: ["Angular", "Node.js", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "RxJS", "NgRx", "Express", "Oracle", "PostgreSQL", "SOAP", "REST", "HTTP", "Docker", "Diseño web"],
    descripcionCorta: "Software para tiendas retail: devolución de productos con entrega de bono de canje, cajas registradoras y facturación con lector de código de barras EAN/UPC.",
    descripcion: "Software para las tiendas de Flamingo, desarrollado en Complemento 360, que gestiona la devolución de productos con entrega de bono de canje, las cajas registradoras y la facturación de productos con lector de código de barras EAN/UPC. Frontend en Angular con TypeScript, RxJS y NgRx, y backend en Node.js con Express. Integración con bases de datos Oracle y PostgreSQL, servicios REST y SOAP, conexión de cajas registradoras con servicios TCP/HTTP, despliegue con Docker y participación en el diseño web.",
    link: "",
    cliente: "Flamingo (Complemento 360)",
    en: {
      nombre: "Flamingo",
      descripcionCorta: "Retail store software: product returns with exchange vouchers, cash registers and invoicing with EAN/UPC barcode scanners.",
      descripcion: "Software for Flamingo stores, developed at Complemento 360, that manages product returns with exchange vouchers, cash registers and product invoicing with EAN/UPC barcode scanners. Angular frontend with TypeScript, RxJS and NgRx, and Node.js backend with Express. Integration with Oracle and PostgreSQL databases, REST and SOAP services, cash register connectivity over TCP/HTTP services, Docker deployment and participation in the web design."
    }
  },
  {
    id: "pay-banlinea",
    nombre: "Pay Banlinea",
    filtros: ["React", ".NET/C#"],
    etiquetas: ["HTML5", "CSS3", "Entity Framework", "Swagger", "SQL Server"],
    descripcionCorta: "Plataforma fintech de gestión de tarjetas de crédito y puntaje de DataCrédito en línea, con backend en .NET y frontend en React.",
    descripcion: "Plataforma fintech de Banlinea para la gestión de tarjetas de crédito y la consulta del puntaje de DataCrédito en línea. Backend en .NET con C# y Entity Framework, API documentada con Swagger y base de datos SQL Server. Frontend en React con CSS3. Trabajo en equipo con Scrum por sprints.",
    link: "",
    cliente: "Banlinea",
    en: {
      nombre: "Pay Banlinea",
      descripcionCorta: "Fintech platform for credit card management and online DataCrédito credit scores, with a .NET backend and React frontend.",
      descripcion: "Banlinea fintech platform for credit card management and online DataCrédito credit score checks. .NET backend with C# and Entity Framework, API documented with Swagger and SQL Server database. React frontend with CSS3. Teamwork in Scrum sprints."
    }
  },
  {
    id: "fna",
    nombre: "Portal Fondo Nacional del Ahorro",
    filtros: ["JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "Bootstrap", "SharePoint"],
    descripcionCorta: "Portal institucional del FNA sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad.",
    descripcion: "Liderazgo del equipo frontend en el desarrollo, mejora y corrección del portal del Fondo Nacional del Ahorro sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad web (W3C). Frontend en JavaScript con jQuery, Bootstrap y CSS3. Trabajo con Scrum.",
    link: "https://www.fna.gov.co/",
    cliente: "Bext Technology",
    en: {
      nombre: "Fondo Nacional del Ahorro portal",
      descripcionCorta: "FNA institutional portal on SharePoint, compliant with Colombia's Online Government and accessibility laws and standards.",
      descripcion: "Led the frontend team in the development, improvement and fixing of the Fondo Nacional del Ahorro portal on SharePoint, complying with Colombia's Online Government (Gobierno en Línea) and web accessibility (W3C) laws and standards. Frontend in JavaScript with jQuery, Bootstrap and CSS3. Scrum methodology."
    }
  },
  {
    id: "aerocivil",
    nombre: "Portal Aerocivil",
    filtros: ["JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "Bootstrap", "SharePoint"],
    descripcionCorta: "Portal institucional de la Aeronáutica Civil sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad.",
    descripcion: "Liderazgo del equipo frontend en el desarrollo, mejora y corrección del portal de la Aeronáutica Civil sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad web (W3C). Frontend en JavaScript con jQuery, Bootstrap y CSS3. Trabajo con Scrum.",
    link: "https://www.aerocivil.gov.co/",
    cliente: "Bext Technology",
    en: {
      nombre: "Aerocivil portal",
      descripcionCorta: "Institutional portal of Colombia's Civil Aviation Authority on SharePoint, compliant with Online Government and accessibility laws and standards.",
      descripcion: "Led the frontend team in the development, improvement and fixing of the Civil Aviation Authority (Aerocivil) portal on SharePoint, complying with Colombia's Online Government (Gobierno en Línea) and web accessibility (W3C) laws and standards. Frontend in JavaScript with jQuery, Bootstrap and CSS3. Scrum methodology."
    }
  },
  {
    id: "fogacoop",
    nombre: "Portal Fogacoop",
    filtros: ["JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "Bootstrap", "SharePoint"],
    descripcionCorta: "Portal institucional de Fogacoop sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad.",
    descripcion: "Liderazgo del equipo frontend en el desarrollo, mejora y corrección del portal de Fogacoop sobre SharePoint, cumpliendo las leyes y normas de Gobierno en Línea y de accesibilidad web (W3C). Levantamiento detallado de historias de usuario con requerimientos funcionales y no funcionales. Frontend en JavaScript con jQuery, Bootstrap y CSS3. Trabajo con Scrum.",
    link: "https://www.fogacoop.gov.co/",
    cliente: "Bext Technology",
    en: {
      nombre: "Fogacoop portal",
      descripcionCorta: "Fogacoop institutional portal on SharePoint, compliant with Online Government and accessibility laws and standards.",
      descripcion: "Led the frontend team in the development, improvement and fixing of the Fogacoop portal on SharePoint, complying with Colombia's Online Government (Gobierno en Línea) and web accessibility (W3C) laws and standards. Detailed user story gathering with functional and non-functional requirements. Frontend in JavaScript with jQuery, Bootstrap and CSS3. Scrum methodology."
    }
  },
  {
    id: "asobancaria",
    nombre: "Asobancaria",
    filtros: ["PHP"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "WordPress", "HubSpot"],
    descripcionCorta: "Consultoría, gestión, diseño y desarrollo de portal web con técnicas de inbound marketing y pasarela de pago en dólares y pesos.",
    descripcion: "Consultoría, gestión, diseño y desarrollo del portal web de Asobancaria desde Increnta, con técnicas de inbound marketing y pasarela de pago en dólares y pesos. Desarrollo e integración sobre HubSpot y WordPress con PHP, jQuery y CSS3.",
    link: "",
    cliente: "Increnta",
    en: {
      nombre: "Asobancaria",
      descripcionCorta: "Consulting, management, design and development of a web portal using inbound marketing techniques, with a payment gateway in US dollars and Colombian pesos.",
      descripcion: "Consulting, management, design and development of the Asobancaria web portal at Increnta, using inbound marketing techniques and a payment gateway in US dollars and Colombian pesos. Development and integration on HubSpot and WordPress with PHP, jQuery and CSS3."
    }
  },
  {
    id: "taxislibres",
    nombre: "Taxis Libres: sistema integrado de GPS",
    filtros: ["Angular", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "AngularJS", "Google App Engine"],
    descripcionCorta: "Vistas, login y módulos de usuario para el sistema de GPS de Taxis Libres.",
    descripcion: "Diseño y desarrollo de vistas, flujos de autenticación y módulos de usuario para el Sistema Integrado de GPS de Taxis Libres. Frontend en AngularJS con JavaScript y CSS3, desplegado sobre Google App Engine.",
    link: "",
    cliente: "Taxis Libres",
    en: {
      nombre: "Taxis Libres: integrated GPS system",
      descripcionCorta: "Views, login and user modules for the Taxis Libres GPS system.",
      descripcion: "Design and development of views, authentication flows and user modules for the Taxis Libres Integrated GPS System. AngularJS frontend with JavaScript and CSS3, deployed on Google App Engine."
    }
  },
  {
    id: "inbounds",
    nombre: "InBounds",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "WordPress", "Diseño web"],
    descripcionCorta: "Sitio web en WordPress con diseño propio.",
    descripcion: "Proyecto web de InBounds con diseño web propio, desarrollado sobre WordPress con PHP, JavaScript, jQuery y CSS3.",
    link: "",
    cliente: "",
    en: {
      nombre: "InBounds",
      descripcionCorta: "WordPress website with a custom design.",
      descripcion: "InBounds web project with a custom web design, built on WordPress with PHP, JavaScript, jQuery and CSS3."
    }
  },
  {
    id: "campana-santos",
    nombre: "Campaña Santos Presidente",
    filtros: ["JavaScript/TypeScript"],
    etiquetas: ["HTML5", "jQuery", "Backbone.js"],
    descripcionCorta: "Sitios oficiales de alto tráfico para la campaña presidencial y el Partido de la U.",
    descripcion: "Desarrollo frontend de los sitios oficiales de la campaña presidencial, el Partido de la U y las secciones de la Primera Dama de la Nación, con JavaScript, Backbone.js y jQuery. Incluyó la integración de streaming de radio en vivo y plataformas de podcasting.",
    link: "",
    cliente: "Sancho BBDO & Sístole",
    en: {
      nombre: "Santos presidential campaign",
      descripcionCorta: "High-traffic official websites for the presidential campaign and the Partido de la U.",
      descripcion: "Frontend development of the official websites for the presidential campaign, the Partido de la U and the First Lady's sections, with JavaScript, Backbone.js and jQuery. Included the integration of live radio streaming and podcasting platforms."
    }
  },
  {
    id: "visa-soccer-game",
    nombre: "Visa Soccer Game: Copa Mundial",
    filtros: ["JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "MySQL"],
    descripcionCorta: "Juego de fútbol para Visa con motivo de la Copa Mundial, con sorteo de equipos en vivo según la transmisión.",
    descripcion: "Juego de fútbol para Visa con motivo de la Copa Mundial, con sorteo de equipos según la transmisión en vivo del sorteo. Desarrollado con JavaScript, jQuery y CSS3, y base de datos MySQL.",
    link: "",
    cliente: "Visa",
    en: {
      nombre: "Visa Soccer Game: World Cup",
      descripcionCorta: "Soccer game for Visa during the World Cup, with live team draws synced to the broadcast.",
      descripcion: "Soccer game for Visa during the World Cup, with team draws following the live broadcast of the official draw. Built with JavaScript, jQuery and CSS3, with a MySQL database."
    }
  },
  {
    id: "sistole-marcas-activas",
    nombre: "Sístole Marcas Activas",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "MySQL", "WordPress"],
    descripcionCorta: "Sitio web de Sístole Marcas Activas en WordPress, donde el usuario podía ver el portafolio y las experiencias de la empresa.",
    descripcion: "Sitio web de Sístole Marcas Activas desarrollado sobre WordPress con PHP y MySQL, y frontend en JavaScript, jQuery y CSS3.",
    link: "",
    cliente: "Sístole",
    en: {
      nombre: "Sístole Marcas Activas",
      descripcionCorta: "Sístole Marcas Activas website on WordPress, where users could browse the company's portfolio and experiences.",
      descripcion: "Sístole Marcas Activas website built on WordPress with PHP and MySQL, and a frontend in JavaScript, jQuery and CSS3."
    }
  },
  {
    id: "carnedecerdo",
    nombre: "Carne de Cerdo",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "MySQL", "WordPress"],
    descripcionCorta: "Sitio web para la Federación de Porcicultores (Porkcolombia) que incentivaba el consumo de carne de cerdo por medio de un juego interactivo donde se reconocían las partes del cerdo.",
    descripcion: "Sitio web para la Federación de Porcicultores (Porkcolombia), desarrollado en Shiftactive sobre WordPress con PHP y MySQL, y frontend en JavaScript, jQuery y CSS3. Incluyó un juego interactivo en JavaScript donde el usuario aprendía las partes de la carne de cerdo.",
    link: "",
    cliente: "Porkcolombia (Shiftactive)",
    en: {
      nombre: "Carne de Cerdo",
      descripcionCorta: "Website for Colombia's Pork Producers Association (Porkcolombia) that promoted pork consumption through an interactive game for identifying pork cuts.",
      descripcion: "Website for Colombia's Pork Producers Association (Porkcolombia), developed at Shiftactive on WordPress with PHP and MySQL, and a frontend in JavaScript, jQuery and CSS3. Included an interactive JavaScript game where users learned the different pork cuts."
    }
  },
  {
    id: "customizale",
    nombre: "Customizale",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "MySQL", "Magento"],
    descripcionCorta: "Tienda virtual donde el usuario personalizaba portadas de cuadernos con sus propias imágenes y recibía el producto a domicilio.",
    descripcion: "Tienda virtual de comercio electrónico de Customizale, donde el usuario podía personalizar las portadas de sus cuadernos subiendo imágenes y diseñándolas en línea, para recibir el producto a domicilio. Desarrollada sobre Magento con PHP y MySQL, y frontend en JavaScript, jQuery y CSS3.",
    link: "",
    cliente: "",
    en: {
      nombre: "Customizale",
      descripcionCorta: "Online store where users customized notebook covers with their own images and received the product at home.",
      descripcion: "Customizale e-commerce store, where users could customize their notebook covers by uploading images and designing them online, and receive the product at home. Built on Magento with PHP and MySQL, and a frontend in JavaScript, jQuery and CSS3."
    }
  },
  {
    id: "la-petala",
    nombre: "La Pétala",
    filtros: ["PHP", "JavaScript/TypeScript"],
    etiquetas: ["HTML5", "CSS3", "jQuery", "MySQL", "Magento"],
    descripcionCorta: "Tienda en línea para la floristería La Pétala sobre Magento.",
    descripcion: "Tienda en línea para la floristería La Pétala, desarrollada en Shiftactive sobre Magento con PHP y MySQL, y frontend en JavaScript, jQuery y CSS3.",
    link: "",
    cliente: "La Pétala (Shiftactive)",
    en: {
      nombre: "La Pétala",
      descripcionCorta: "Online store for La Pétala flower shop on Magento.",
      descripcion: "Online store for La Pétala flower shop, developed at Shiftactive on Magento with PHP and MySQL, and a frontend in JavaScript, jQuery and CSS3."
    }
  }
];

// Medidas reales de cada imagen [ancho, alto]. Si cambias una imagen, actualiza su medida.
const DIMENSIONES = {
  "cenal": [1000, 2612],
  "datacenter-claro": [600, 263],
  "datacenter-claro-2": [600, 236],
  "region-pacifico": [1000, 2968],
  "flamingo": [1354, 695],
  "pay-banlinea": [200, 200],
  "fna": [1000, 3610],
  "aerocivil": [1000, 3362],
  "fogacoop": [1000, 2551],
  "asobancaria": [1104, 700],
  "taxislibres": [1104, 700],
  "inbounds": [1244, 789],
  "campana-santos": [1072, 2956],
  "visa-soccer-game": [1091, 2468],
  "sistole-marcas-activas": [1066, 2629],
  "carnedecerdo": [1104, 700],
  "customizale": [1106, 2679],
  "la-petala": [1200, 2238]
};
