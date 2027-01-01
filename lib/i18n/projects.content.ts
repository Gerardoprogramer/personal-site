import type { ProjectSlug } from "@/content/projects";
import type { Language } from "./context";

export interface ImageText {
  alt: string;
  // Long description, read by screen readers and shown when enlarged.
  description: string;
  caption: string;
}

export interface ProjectContent {
  category: string;
  // Short line under the project's image in the home hero.
  tagline?: string;
  // Appended to "NN / Name" on the home card when set.
  summary: string;
  headline: string;
  introduction: string;
  role?: string;
  status: string;
  // Sentence shown under the status.
  statusNote?: string;
  // Required once the project has a cover image.
  coverAlt?: string;
  // Text of the cover and gallery images, keyed by the image id in
  // content/projects.ts.
  images?: Record<string, ImageText>;
  // Shown once next to the gallery.
  galleryNote?: string;
  challenge?: string;
  challengeBody: string;
  decisions: { title: string; body: string }[];
  evidence: { value: string; label: string }[];
  evidenceNote: string;
  // Itemized checks shown under the evidence figures.
  evidenceList?: string[];
  // Where the evidence figures come from (for example, a CI run).
  evidenceSource?: { label: string; href: string };
  scope: string;
  closing?: string;
}

// Libra's figures, checked on 2026-11-18 against github.com/Gerardoprogramer/libra
// at af9291d and its CI run 43719700014 of 2026-11-15, the latest on master:
// main job tests 770, pass 695, fail 0; integration job tests 24, pass 24.
// Commits counted with the GitHub API: 141 non-merge (the root commit
// included), 136 conventional, 45 with an AI Co-authored-by trailer.
const LIBRA_CI_RUN =
  "https://github.com/Gerardoprogramer/libra/actions/runs/43719700014";

// Selvática's Lighthouse table (Performance 93, Accessibility 100, Best
// Practices 100, SEO 100), pinned to the commit checked on 2026-11-18
// (README.md lines 119-128 at ea31dc2) so the link keeps showing these scores.
const SELVATICA_LIGHTHOUSE =
  "https://github.com/Gerardoprogramer/selvatica/blob/ea31dc2/README.md#lighthouse";

export const caseLabels = {
  es: {
    back: "Todos los proyectos",
    demo: "Abrir demo",
    code: "Código",
    role: "Mi participación",
    status: "Estado",
    year: "Año",
    challenge: "El punto de partida",
    decisions: "Decisiones que dan forma al producto",
    evidence: "Implementación y verificación",
    stack: "Tecnologías",
    scope: "Alcance actual",
    next: "Siguiente proyecto",
    contact: "¿Construimos algo juntos?",
    contactAction: "Hablemos",
    screen: "Captura de la aplicación",
    inspect: "Ampliar captura",
    close: "Cerrar imagen",
    selected: "Selección de proyectos",
    view: "Ver proyecto",
  },
  en: {
    back: "All projects",
    demo: "Open demo",
    code: "Code",
    role: "My contribution",
    status: "Status",
    year: "Year",
    challenge: "The starting point",
    decisions: "Decisions that shape the product",
    evidence: "Implementation and verification",
    stack: "Technologies",
    scope: "Current scope",
    next: "Next project",
    contact: "Let’s build something together.",
    contactAction: "Get in touch",
    screen: "Application screenshot",
    inspect: "Enlarge screenshot",
    close: "Close image",
    selected: "Selected projects",
    view: "View project",
  },
};

// La Central screenshots, from a demo database. Text from the image list
// delivered with them.
const LA_CENTRAL_IMAGES_ES: Record<string, ImageText> = {
  "01-pos-carrito": {
    alt: "Punto de venta con un carrito de cuatro líneas (salchichón por peso, huevos, pasta y aceite), un total a cobrar de ₡7 884, pago en efectivo y cliente Contado.",
    description:
      "Pantalla de punto de venta con un carrito de cuatro líneas: 452 g de salchichón a ₡4 500 el kilo (₡2 034), un cartón de 15 huevos, dos paquetes de pasta espagueti y un aceite vegetal. A la derecha, el total a cobrar de ₡7 884, el medio de pago Efectivo seleccionado y el cliente Contado.",
    caption: "Punto de venta · Datos de demostración",
  },
  "02-pos-venta-por-peso": {
    alt: "Ventana «Indicar peso» del salchichón: el cliente pide ₡2 000, el sistema sugiere cortar unos 444 g y cobra el peso real de la balanza, 0,452 kg, por ₡2 034.",
    description:
      "Ventana «Indicar peso» del salchichón a ₡4 500 el kilo: el cliente pide ₡2 000, el sistema indica «Peso aproximado a cortar: 444 g», y el peso de la balanza, 0,452 kg, ya está escrito, con un importe de ₡2 034.",
    caption: "Venta por peso · Monto pedido y peso real de la balanza",
  },
  "03-importar-facturas-16x9": {
    alt: "Tabla de equivalencias de una factura XML en vista previa: tres filas con código del proveedor, factor, unidades que entran, costo por unidad y precio, con una nota y un aviso sobre el factor.",
    description:
      "Recorte 16:9 de la tabla de equivalencias de la vista previa de una factura XML de Distribuidora Demo, S.A., sin confirmar, desde la cabecera de la tabla. Muestra tres filas con origen «Sugerida»: la galleta, en fracción de caja, indica «Cantidad XML 0,4 × factor 15 = 6 unidades que entran»; el jugo lleva una nota informativa sobre el factor y el refresco, un aviso «Revisar». Cada fila muestra el nombre, la unidad, el factor, el costo por unidad, el precio calculado y el precio de la caja.",
    caption: "Importar facturas · Unidades que entran por fila",
  },
  "04-bitacora-16x9": {
    alt: "Bitácora con filtros por usuario, categoría, fechas y «Solo delicado», y las cinco acciones más recientes, desde «Carlos Mora cambió el precio de Huevo de ₡100 a ₡110».",
    description:
      "Recorte 16:9 de la bitácora: filtros por usuario, categoría, fechas y «Solo delicado», y las cinco acciones más recientes escritas como frases: «Carlos Mora cambió el precio de Huevo de ₡100 a ₡110», apertura de Caja 1 con ₡50 000, cambio del PIN de Luis Supervisor, cierre de Caja 1 por Ana Cajera con un faltante de ₡500 autorizado por Luis, y la anulación de la venta #1. Las tres últimas llevan la marca «Delicado».",
    caption: "Bitácora · Lo más reciente",
  },
};

const LA_CENTRAL_IMAGES_EN: Record<string, ImageText> = {
  "01-pos-carrito": {
    alt: "Point-of-sale screen with a four-line cart (salami sold by weight, eggs, spaghetti and oil), a ₡7,884 total, cash selected as the payment method and a walk-in customer.",
    description:
      "Point-of-sale screen with a four-line cart: 452 g of salami at ₡4,500 per kilo (₡2,034), one carton of 15 eggs, two packs of spaghetti and one bottle of vegetable oil. On the right, the ₡7,884 total, Cash selected as the payment method and the walk-in (Contado) customer.",
    caption: "Point of sale · Demo data",
  },
  "02-pos-venta-por-peso": {
    alt: "Weight dialog for salami: the customer asks for ₡2,000, the system suggests cutting about 444 g and charges the actual scale weight, 0.452 kg, for ₡2,034.",
    description:
      "“Indicar peso” (enter weight) dialog for salami at ₡4,500 per kilo: the customer asks for ₡2,000, the system shows an approximate weight to cut of 444 g, and the scale weight of 0.452 kg is already entered, for a charge of ₡2,034.",
    caption: "Sale by weight · Requested amount and actual scale weight",
  },
  "03-importar-facturas-16x9": {
    alt: "Equivalence table of an XML invoice in preview: three rows with supplier code, factor, units entering stock, cost per unit and price, plus a note and a warning about the factor.",
    description:
      "16:9 crop of the equivalence table in the preview of an XML invoice from Distribuidora Demo, S.A., not yet confirmed, starting at the table header. It shows three suggested rows: the biscuits, in a fraction of a case, read “XML quantity 0.4 × factor 15 = 6 units entering stock”; the juice carries an informational note on the factor and the soft drink a warning to review it. Each row shows the name, unit, factor, cost per unit, calculated price and case price.",
    caption: "Invoice import · Units entering stock per row",
  },
  "04-bitacora-16x9": {
    alt: "Audit log with filters for user, category, dates and “Sensitive only”, and the five latest actions, starting with “Carlos Mora changed the price of Huevo (eggs) from ₡100 to ₡110”.",
    description:
      "16:9 crop of the audit log: filters for user, category, dates and “Sensitive only”, and the five latest actions written as sentences: Carlos Mora changing the price of Huevo (eggs) from ₡100 to ₡110, opening register 1 with ₡50,000, changing a supervisor's PIN, a cashier closing register 1 with a ₡500 shortage authorized by the supervisor, and voiding sale #1. The last three carry the “Sensitive” flag.",
    caption: "Audit log · Latest actions",
  },
};

export const projectsContent: Record<
  Language,
  Record<ProjectSlug, ProjectContent>
> = {
  es: {
    libra: {
      category: "Proyecto personal · Publicado",
      tagline: "Biblioteca digital de clásicos",
      summary:
        "Biblioteca digital bilingüe de literatura clásica: catálogo, lector por capítulos y progreso de lectura que se conserva aunque el texto cambie.",
      headline: "Libros clásicos. Lectura que no pierde el lugar.",
      introduction:
        "Biblioteca digital bilingüe de literatura clásica: catálogo, lector por capítulos y progreso de lectura que se conserva aunque el texto cambie.",
      status: "Publicado",
      coverAlt:
        "Catálogo de Libra en escritorio con las portadas de cinco clásicos y, en un móvil, el lector en tema sepia abierto en el capítulo I de Alice's Adventures in Wonderland",
      challengeBody:
        "Libra es una biblioteca digital en español e inglés para leer literatura clásica. Los textos provienen de Project Gutenberg y son de dominio público en Estados Unidos. Lo construí como un producto completo: catálogo, autores, categorías, lector por capítulos, cuentas, progreso sincronizado y un flujo editorial para incorporar libros sin romper lo ya publicado.",
      decisions: [
        {
          title: "Un catálogo que crece sin romper a los lectores",
          body: "Los libros entran desde EPUB mediante un pipeline editorial. Por defecto el importador solo compara con la base y reporta diferencias; escribir exige --apply y, en una base remota, confirmar el identificador con --confirm-database, que se muestra enmascarado. Una edición publicada no se altera con una importación normal y las publicaciones hechas con el script quedan registradas en edition_reviews. (Límite: un cambio manual directo en la base de datos no queda registrado.)",
        },
        {
          title: "El progreso sobrevive a una nueva edición",
          body: "Si una reimportación reescribe o amplía un capítulo, se conserva el párrafo del lector (o, si ese párrafo cambió, su posición relativa en el capítulo) y el porcentaje se recalcula según las palabras previas.",
        },
        {
          title: "Sincronización con mala conexión",
          body: "El progreso se guarda en una cola local que se envía al ocultar o desmontar la página, con peticiones keepalive. Sin conexión, un service worker muestra una página de respaldo en el idioma de la URL.",
        },
        {
          title: "Rápido por diseño",
          body: "Las páginas se prerenderizan con React Server Components y Cache Components. Cuando un script editorial cambia contenido, invalida la caché del sitio mediante un endpoint protegido con secreto compartido.",
        },
        {
          title: "Seguridad con trade-offs explícitos",
          body: "Cabeceras de seguridad y CSP parcial. La CSP completa se dejó fuera a propósito porque exige nonces por request y volvería dinámicas las páginas; el plan es empezar en modo Report-Only. No hay rate limiting en memoria porque en serverless las instancias no comparten estado; los límites se configuran en el firewall del proveedor. Entradas acotadas y escrituras con sesión y mismo origen.",
        },
        {
          title: "SEO internacional",
          body: "Rutas /es y /en con next-intl, canonical y hreflang por página, JSON-LD de libro y búsqueda insensible a acentos con paginación en servidor.",
        },
      ],
      evidence: [
        { value: "718", label: "pruebas automatizadas ejecutadas en CI, 0 fallos" },
        { value: "770", label: "pruebas automatizadas definidas" },
        {
          value: "136/141",
          label: "commits sin merge con la convención semántica",
        },
      ],
      evidenceNote:
        "Cifras calculadas el 18 de noviembre de 2026 sobre el run de CI del 15 de noviembre.",
      evidenceList: [
        "En CI se ejecutan 718 pruebas: 695 en el job principal más 23 de integración, sin contar dos veces la del arnés, con 0 fallos. Las 52 restantes solo corren en local: 51 dependen de archivos EPUB que no se versionan y 1 comprueba el entorno de procesamiento de imágenes aprobado.",
        "Las pruebas de integración corren contra un Postgres desechable en CI.",
        "Historial: 136 de 141 commits sin merge siguen la convención semántica.",
        "Secret scanning y push protection activos (configuración del repositorio, no visible desde fuera); análisis del historial con gitleaks sin hallazgos (análisis manual, sin registro público).",
        "Scripts editoriales y migraciones: dry-run por defecto (excepciones documentadas: db:studio, sin guarda, y db:seed, que solo escribe en una base local y rechaza las remotas).",
      ],
      evidenceSource: {
        label: "Ver el run de CI de estas cifras",
        href: LIBRA_CI_RUN,
      },
      scope:
        "No hay lectura sin conexión: solo la página de respaldo. La CSP completa está pendiente. Los backups dependen del proveedor y no están documentados en el repositorio. El estado de derechos de las portadas extraídas de los EPUB está pendiente de documentar.",
    },
    "obsidian-library": {
      category: "Proyecto personal · Aplicación web",
      tagline: "Préstamos, membresías y pagos",
      summary:
        "Una biblioteca para lectores y administradores: catálogo, préstamos, reservas y membresías con pagos mediante Stripe.",
      headline: "Una biblioteca. Todo un producto detrás.",
      introduction:
        "Desarrollé Obsidian para conectar las dos caras de una biblioteca. El lector descubre libros, gestiona préstamos y reservas y mantiene su membresía. Desde el panel administrativo se organiza el catálogo y se atienden préstamos, multas y suscripciones. Una aplicación completa en Next.js y Spring Boot, publicada como demo.",
      role: "Desarrollo integral: interfaz del lector, panel administrativo, API, datos y pagos.",
      status: "Proyecto completado · Demo publicada",
      coverAlt:
        "Portada actual de Obsidian Library con el mensaje Una biblioteca que te acompaña y una vista ilustrativa de la plataforma",
      challenge: "Lo que ocurre entre un clic y una confirmación.",
      challengeBody:
        "Un libro puede estar prestado, reservado o disponible. Un pago puede seguir pendiente cuando el lector vuelve desde Stripe. El reto es coordinar esos estados y explicarlos en la interfaz, aplicando en el servidor las reglas de disponibilidad, membresías y pagos.",
      decisions: [
        {
          title: "Dos roles, una misma biblioteca",
          body: "El lector tiene su catálogo, préstamos, reservas, favoritos y reseñas. El panel administrativo reúne libros, géneros, usuarios, operaciones, multas y planes de membresía. Cada experiencia ofrece acciones distintas según los permisos de la cuenta y comparte las reglas del backend.",
        },
        {
          title: "Confirmar antes de activar",
          body: "La pantalla consulta el estado del backend y muestra la espera de confirmación. El servidor verifica la firma de los eventos de Stripe, reconoce entregas repetidas y evita que un evento tardío de fallo revierta un pago exitoso.",
        },
        {
          title: "Una cola que respeta la disponibilidad",
          body: "Las reservas avanzan según el orden de solicitud y los ejemplares libres. El lector dispone de 48 horas para recoger el libro. Al vencer ese plazo, el sistema puede dar paso a la siguiente reserva.",
        },
        {
          title: "Sesiones y red coordinadas",
          body: "Next.js actúa como BFF entre el navegador y Spring Boot. La autenticación combina cookies HTTP-only, protección CSRF y rotación de refresh tokens, mientras el cliente coordina renovaciones concurrentes. El proxy también gestiona los cold starts del backend mediante health checks y evita reintentar automáticamente operaciones que modifican estado.",
        },
        {
          title: "Reglas cerca de los datos",
          body: "Los préstamos validan límites de la membresía y disponibilidad. Las operaciones críticas utilizan transacciones y bloqueos. Flyway mantiene el historial del esquema y PostgreSQL añade restricciones de integridad.",
        },
      ],
      evidence: [
        { value: "92", label: "pruebas automatizadas entre frontend y backend" },
        { value: "48 h", label: "plazo de recogida de una reserva" },
        { value: "CI", label: "validación automatizada con GitHub Actions" },
      ],
      evidenceNote:
        "Suite documentada: 67 pruebas de backend, 18 pruebas unitarias de frontend y 7 recorridos de navegador con Playwright. Los recorridos autenticados de Playwright utilizan una API simulada para comprobar la interfaz y sus interacciones.",
      scope:
        "Proyecto personal completado y publicado como demo en la nube. Incluye la experiencia del lector y el panel administrativo, con catálogo, operaciones de préstamo y reserva, multas, planes, suscripciones y reembolsos. El frontend y el backend cuentan con pruebas automatizadas, CI y despliegues independientes.",
      closing:
        "Una interfaz clara necesita representar también las esperas, los vencimientos y las operaciones que requieren confirmación.",
    },
    "la-central": {
      category: "Desarrollo a medida · ERP + POS",
      tagline: "ERP y punto de venta a medida",
      summary:
        "Ventas, inventario, caja, compras y fiado en una instalación local compartida por varias cajas.",
      headline: "Software a la medida de un negocio real.",
      introduction:
        "Construí La Central, un ERP y punto de venta para un minisúper de Costa Rica, que hoy está en pruebas con datos de operación reales. Me encargué de la interfaz, el backend, la base de datos, el despliegue en red local y las herramientas de respaldo y recuperación. Una venta puede mezclar productos por peso, por unidad y por cartón, en efectivo o fiado, y cada una actualiza el inventario, la caja y la deuda del cliente. Una PC corre la aplicación y la base de datos; las demás cajas entran por el navegador y reciben el stock en tiempo real por Socket.IO.",
      role: "Desarrollo integral: interfaz, backend, datos, despliegue y respaldos.",
      status: "En pruebas con datos reales · Pendiente de puesta en marcha",
      statusNote:
        "El desarrollo está completo y en pruebas con datos de operación reales; la puesta en marcha en el negocio depende de conseguir y configurar el equipo, incluida la impresora.",
      coverAlt: LA_CENTRAL_IMAGES_ES["01-pos-carrito"].alt,
      images: LA_CENTRAL_IMAGES_ES,
      galleryNote: "Interfaz en español",
      challenge: "Cada venta mueve más que el inventario.",
      challengeBody:
        "Un cobro puede combinar productos por peso, unidades, paquetes, efectivo y fiado. Afecta las existencias, la caja y la deuda del cliente, mientras otro cajero trabaja con los mismos datos. El sistema debe mantener esas operaciones coherentes, incluso ante reintentos y acciones simultáneas.",
      decisions: [
        {
          title: "Varias cajas, una misma operación",
          body: "Una PC principal ejecuta el servidor y la base de datos. Las demás cajas acceden desde el navegador por la red local. La operación diaria funciona sin Internet mientras la PC principal y la red estén disponibles.",
        },
        {
          title: "Reintentar sin duplicar",
          body: "Si se pierde la confirmación de un cobro, la interfaz conserva la clave de la operación. Al reintentar con los mismos datos, el servidor puede devolver la venta ya registrada. Las transacciones coordinan venta, inventario y caja.",
        },
        {
          title: "Vender como trabaja el minisúper",
          body: "Unidades y cartones comparten inventario; los productos por peso admiten captura de gramos. Los precios por presentación se aplican al total, y las ventas conservan descripciones, precios y factores de conversión históricos.",
        },
        {
          title: "Reponer con información y criterio",
          body: "Las sugerencias consideran ventas netas, mínimos, existencias disponibles y pedidos pendientes de todos los proveedores. El usuario puede aceptar parte de la propuesta y editar cantidades y costos antes de crear la orden.",
        },
        {
          title: "Preparar también la recuperación",
          body: "El despliegue incluye respaldos, restauración de comprobación en un contenedor independiente y controles de integridad. Las compras parciales, devoluciones y créditos a proveedores mantienen sus propios saldos e historial.",
        },
        {
          title: "Facturas de compra desde XML",
          body: "Las facturas electrónicas de los proveedores (v4.4) se importan con vista previa, confirmación con PIN de supervisor, protección contra duplicados y memoria de equivalencias por proveedor. Cuando una factura trae cantidades en fracciones de caja, el panel muestra cuántas unidades entran y avisa si el factor no cuadra.",
        },
        {
          title: "Venta por peso real",
          body: "El cajero indica el monto que pide el cliente, el sistema calcula el peso aproximado a cortar y se cobra el peso que marca la balanza, así el inventario y el cobro coinciden.",
        },
        {
          title: "Una bitácora que se entiende",
          body: "Cada acción se muestra como una frase («cambió el precio de Huevo de ₡100 a ₡110»), con filtros por categoría y marcas en lo delicado. La tabla es de solo inserción.",
        },
      ],
      evidence: [
        { value: "900+", label: "pruebas automáticas" },
        { value: "4", label: "formatos de ticket verificados en PDF" },
        { value: "LAN", label: "red local con HTTPS interno, documentada" },
      ],
      evidenceNote:
        "Más de 900 pruebas automáticas (unitarias, de integración y en navegador real con Playwright). Cada cambio pasa por lint, verificación de tipos y pruebas en CI, y por un análisis de secretos, antes de fusionarse; las dependencias se auditan de forma automática. El sistema incluye respaldos cifrados cada hora, copia externa y una restauración de prueba semanal.",
      scope:
        "Lee facturas electrónicas de compra, pero no emite comprobantes ni se conecta con Hacienda. Registra tarjeta y SINPE como medios de pago, pero no integra pasarelas de cobro. Las capturas usan datos de demostración.",
      closing:
        "El trabajo abarca la venta que ve el cajero y los datos, las excepciones y la recuperación que sostienen la operación.",
    },
    selvatica: {
      category: "Proyecto personal · Experiencia web",
      summary:
        "Hospitalidad conceptual inspirada en Arenal: composición editorial, imágenes y movimiento que cambian con el dispositivo.",
      headline: "El paisaje marca el ritmo.",
      introduction:
        "Selvática explora cómo la tipografía, las imágenes y el movimiento pueden transmitir la identidad de un alojamiento conceptual. Una experiencia personal de diseño y desarrollo frontend inspirada en el bosque húmedo y el paisaje volcánico de Arenal, Costa Rica.",
      role: "Desarrollo frontend, composición visual e interacciones responsive.",
      status: "Proyecto completado · Demo publicada",
      coverAlt:
        "Portada de Selvática: tipografía de gran formato sobre un paisaje de bosque",
      challenge: "Transmitir un lugar a través de una pantalla.",
      challengeBody:
        "La propuesta alterna escenas inmersivas con espacios de lectura más pausados. La composición, las transiciones y la carga de imágenes debían acompañar ese ritmo y conservar una experiencia natural tanto con ratón como con pantalla táctil.",
      decisions: [
        {
          title: "Dos maneras de recorrer el paisaje",
          body: "En escritorio, una imagen permanece visible mientras avanza el relato y cambia con la experiencia activa. En móvil, la sección se convierte en una secuencia vertical de imágenes y textos adaptada a la lectura táctil.",
        },
        {
          title: "Movimiento con una función",
          body: "Las transiciones conectan imágenes, contenido y jerarquía. Motion respeta la preferencia de movimiento reducido. Las secciones estáticas e interactivas se componen con Server y Client Components de Next.js.",
        },
        {
          title: "Un archivo que se puede explorar",
          body: "La galería usa una composición asimétrica y un visor con dialog nativo. Admite navegación con flechas, cierre con Escape y devolución del foco al elemento que abrió la imagen.",
        },
        {
          title: "De la intención a la consulta",
          body: "Un panel accesible desde varias partes de la página reúne llegada, salida y huéspedes. Con esos datos prepara una consulta de disponibilidad que continúa por WhatsApp.",
        },
      ],
      evidence: [
        { value: "93", label: "rendimiento móvil documentado" },
        { value: "100", label: "accesibilidad en Lighthouse" },
        { value: "100", label: "buenas prácticas y SEO en Lighthouse" },
      ],
      evidenceNote:
        "Puntuaciones recogidas en el README del proyecto. El rendimiento depende de las condiciones de medición; el resultado automatizado de accesibilidad no sustituye la comprobación manual.",
      evidenceSource: {
        label: "Ver las puntuaciones en el README",
        href: SELVATICA_LIGHTHOUSE,
      },
      scope:
        "Proyecto conceptual publicado como demo. No representa un alojamiento ni un operador turístico real. El formulario prepara una consulta por WhatsApp; no confirma reservas ni procesa pagos.",
      closing:
        "El detalle está en cómo se relacionan las imágenes, la lectura y las interacciones a lo largo del recorrido.",
    },
  },
  en: {
    libra: {
      category: "Personal project · Live",
      tagline: "Digital library of classics",
      summary:
        "Bilingual digital library of classic literature: catalog, chapter reader, and reading progress that survives text edits.",
      headline: "Classic books. Reading that keeps your place.",
      introduction:
        "Bilingual digital library of classic literature: catalog, chapter reader, and reading progress that survives text edits.",
      status: "Live",
      coverAlt:
        "Libra's catalog on desktop with the covers of five classics and, on a phone, the reader in its sepia theme open at chapter I of Alice's Adventures in Wonderland",
      challengeBody:
        "Libra is a digital library in Spanish and English for reading classic literature. The texts come from Project Gutenberg and are in the public domain in the United States. I built it as a complete product: catalog, authors, categories, chapter reader, accounts, synced progress and an editorial workflow for adding books without breaking what is already published.",
      decisions: [
        {
          title: "A catalog that grows without breaking readers",
          body: "Books come in from EPUB through an editorial pipeline. By default the importer only compares against the database and reports differences; writing requires --apply and, on a remote database, confirming its identifier with --confirm-database, which is shown masked. A published edition is not altered by a normal import, and publications made with the script are recorded in edition_reviews. (Limit: a direct manual change to the database is not recorded.)",
        },
        {
          title: "Progress survives a new edition",
          body: "If a reimport rewrites or extends a chapter, the reader’s paragraph is kept (or, if that paragraph changed, its relative position in the chapter) and the percentage is recalculated from the preceding words.",
        },
        {
          title: "Syncing on a poor connection",
          body: "Progress is stored in a local queue that is sent when the page is hidden or unmounted, with keepalive requests. Offline, a service worker shows a fallback page in the URL’s language.",
        },
        {
          title: "Fast by design",
          body: "Pages are prerendered with React Server Components and Cache Components. When an editorial script changes content, it invalidates the site cache through an endpoint protected by a shared secret.",
        },
        {
          title: "Security with explicit trade-offs",
          body: "Security headers and a partial CSP. The full CSP was left out on purpose because it requires per-request nonces and would make pages dynamic; the plan is to start in Report-Only mode. There is no in-memory rate limiting because serverless instances do not share state; limits are configured in the provider’s firewall. Bounded inputs, and writes require a session and the same origin.",
        },
        {
          title: "International SEO",
          body: "/es and /en routes with next-intl, canonical and hreflang per page, Book JSON-LD and accent-insensitive search with server-side pagination.",
        },
      ],
      evidence: [
        { value: "718", label: "automated tests run in CI, 0 failures" },
        { value: "770", label: "automated tests defined" },
        {
          value: "136/141",
          label: "non-merge commits following the semantic convention",
        },
      ],
      evidenceNote:
        "Figures calculated on November 18, 2026 from the CI run of November 15.",
      evidenceList: [
        "CI runs 718 tests: 695 in the main job plus 23 integration tests, without counting the harness test twice, with 0 failures. The remaining 52 run only locally: 51 depend on EPUB files that are not versioned and 1 checks the approved image-processing environment.",
        "Integration tests run against a disposable Postgres in CI.",
        "History: 136 of 141 non-merge commits follow the semantic convention.",
        "Secret scanning and push protection enabled (repository setting, not publicly visible); gitleaks history scan with no findings (manual scan, no public record).",
        "Editorial scripts and migrations: dry run by default (documented exceptions: db:studio, which has no guard, and db:seed, which only writes to a local database and refuses remote ones).",
      ],
      evidenceSource: {
        label: "See the CI run behind these figures",
        href: LIBRA_CI_RUN,
      },
      scope:
        "There is no offline reading: only the fallback page. The full CSP is pending. Backups depend on the provider and are not documented in the repository. The rights status of the covers extracted from EPUBs is still to be documented.",
    },
    "obsidian-library": {
      category: "Personal project · Web application",
      tagline: "Loans, memberships and payments",
      summary:
        "A library for readers and administrators: a catalog, loans, reservations and memberships with Stripe payments.",
      headline: "A library. A whole product behind it.",
      introduction:
        "I built Obsidian to connect both sides of a library. Readers discover books, manage loans and reservations, and maintain their memberships. The admin panel supports catalog management, loans, fines and subscriptions. A complete application built with Next.js and Spring Boot, published as a live demo.",
      role: "Complete development: reader interface, admin panel, API, data and payments.",
      status: "Project completed · Live demo",
      coverAlt:
        "Current Obsidian Library homepage with its Una biblioteca que te acompaña headline and an illustrative preview of the platform",
      challenge: "What happens between a click and a confirmation.",
      challengeBody:
        "A book can be on loan, reserved or available. A payment can still be pending when the reader returns from Stripe. The challenge is to coordinate those states and communicate them while the server enforces availability, membership and payment rules.",
      decisions: [
        {
          title: "Two roles, one library",
          body: "Readers have a catalog, loans, reservations, wishlists and reviews. The admin panel brings together books, genres, users, operations, fines and membership plans. Each experience offers actions based on account permissions and shares the rules enforced by the backend.",
        },
        {
          title: "Confirm before activating",
          body: "The payment screen checks the backend status and displays the confirmation wait. The server verifies Stripe signatures, recognizes repeated deliveries and prevents a late failure event from reversing a successful payment.",
        },
        {
          title: "A queue that respects availability",
          body: "Reservations advance in request order as copies become available. Readers have 48 hours to collect a book. Once that window expires, the system can advance the next reservation.",
        },
        {
          title: "Coordinated sessions and network",
          body: "Next.js acts as a BFF between the browser and Spring Boot. Authentication combines HTTP-only cookies, CSRF protection and refresh-token rotation, while the client coordinates concurrent session renewals. The proxy also handles backend cold starts through health checks without automatically retrying state-changing operations.",
        },
        {
          title: "Rules close to the data",
          body: "Loans validate membership limits and availability. Critical operations use transactions and locks. Flyway tracks schema changes, while PostgreSQL adds integrity constraints.",
        },
      ],
      evidence: [
        { value: "92", label: "automated tests across frontend and backend" },
        { value: "48 h", label: "reservation pickup window" },
        { value: "CI", label: "automated validation with GitHub Actions" },
      ],
      evidenceNote:
        "Documented suite: 67 backend tests, 18 frontend unit tests and 7 Playwright browser flows. The authenticated Playwright flows use a mocked API to check the interface and its interactions.",
      scope:
        "Completed personal project published as a cloud demo. It includes reader and admin interfaces, with a catalog, loan and reservation operations, fines, plans, subscriptions and refunds. Both frontend and backend include automated tests, CI and independent deployments.",
      closing:
        "A clear interface also needs to represent waiting, expiration and operations that require confirmation.",
    },
    "la-central": {
      category: "Custom software · ERP + POS",
      tagline: "Custom ERP and point of sale",
      summary:
        "Sales, inventory, cash management, purchasing and customer credit in one local installation shared by multiple registers.",
      headline: "Software shaped around a real business.",
      introduction:
        "I built La Central, an ERP and point-of-sale system for a minimarket in Costa Rica, which is now being tested with real operating data. I handled the interface, backend, database, local-network deployment, and the backup and recovery tools. A single sale can mix weighed products, units and cartons, paid in cash or on credit, and each one updates inventory, the cash register and the customer’s balance. One PC runs the application and the database; the other registers connect through the browser and receive stock updates in real time via Socket.IO.",
      role: "Complete development: interface, backend, data, deployment and backups.",
      status: "Testing with real data · Go-live pending",
      statusNote:
        "Development is complete and under test with real operating data; go-live at the store depends on acquiring and configuring the equipment, including the printer.",
      coverAlt: LA_CENTRAL_IMAGES_EN["01-pos-carrito"].alt,
      images: LA_CENTRAL_IMAGES_EN,
      galleryNote: "Interface in Spanish",
      challenge: "Every sale affects more than inventory.",
      challengeBody:
        "A checkout can combine weighted products, units, packs, cash and customer credit. It affects stock, cash and the customer’s balance while another cashier works with the same data. Those operations need to remain consistent through retries and concurrent actions.",
      decisions: [
        {
          title: "Multiple registers, one operation",
          body: "A main PC runs the server and database. Other registers connect through a browser on the local network. Daily operation works without Internet as long as the main PC and network remain available.",
        },
        {
          title: "Retry without duplicating",
          body: "If a checkout confirmation is lost, the interface retains the operation key. A retry with the same data can return the sale already recorded. Transactions coordinate the sale, inventory and cash record.",
        },
        {
          title: "Sell the way the store works",
          body: "Individual units and cartons share inventory; weighted products support gram entry. Pack prices are applied to the total, and sales retain historical descriptions, prices and conversion factors.",
        },
        {
          title: "Restock with information and judgment",
          body: "Suggestions consider net sales, minimum stock, available inventory and outstanding orders from every supplier. Users can accept part of a proposal and edit quantities and costs before creating an order.",
        },
        {
          title: "Prepare for recovery too",
          body: "Deployment includes backups, restore checks in an independent container and integrity checks. Partial deliveries, returns and supplier credits maintain their own balances and history.",
        },
        {
          title: "Purchase invoices from XML",
          body: "Supplier e-invoices (v4.4) are imported with a preview, supervisor-PIN confirmation, duplicate protection and a per-supplier memory of equivalences. When an invoice quantity comes in fractions of a case, the panel shows how many units actually enter stock and warns when the conversion factor doesn’t add up.",
        },
        {
          title: "Selling by real weight",
          body: "The cashier enters the amount the customer asks for, the system estimates the weight to cut, and the sale is charged at the weight shown on the scale, so inventory and charge match.",
        },
        {
          title: "An audit log that makes sense",
          body: "Every action is shown as a plain sentence (“changed the price of Huevo from ₡100 to ₡110”), with category filters and flags on sensitive actions. The table is append-only.",
        },
      ],
      evidence: [
        { value: "900+", label: "automated tests" },
        { value: "4", label: "receipt formats verified as PDF" },
        { value: "LAN", label: "local network with internal HTTPS, documented" },
      ],
      evidenceNote:
        "More than 900 automated tests (unit, integration and real-browser tests with Playwright). Every change goes through lint, type checks and tests in CI, plus secret scanning, before merging; dependencies are audited automatically. The system includes hourly encrypted backups, an off-site copy and a weekly test restore.",
      scope:
        "Reads electronic purchase invoices, but does not issue receipts or connect to Hacienda (the Costa Rican tax authority). Card and SINPE are recorded as payment methods, but no payment gateway is integrated. Screenshots use demo data.",
      closing:
        "The work covers the sale a cashier sees and the data, exceptions and recovery that support the operation.",
    },
    selvatica: {
      category: "Personal project · Web experience",
      summary:
        "A hospitality concept inspired by Arenal: editorial composition, imagery and motion adapted to each device.",
      headline: "The landscape sets the pace.",
      introduction:
        "Selvática explores how typography, imagery and motion can express the identity of a conceptual hospitality destination. A personal design and frontend project inspired by the rainforest and volcanic landscape of Arenal, Costa Rica.",
      role: "Frontend development, visual composition and responsive interactions.",
      status: "Project completed · Live demo",
      coverAlt:
        "Selvática homepage with large typography over a forest landscape",
      challenge: "Communicating a place through a screen.",
      challengeBody:
        "The experience alternates immersive scenes with quieter reading spaces. Composition, transitions and image loading needed to support that pace and feel natural with both a mouse and a touch screen.",
      decisions: [
        {
          title: "Two ways to explore the landscape",
          body: "On desktop, an image stays visible as the story progresses and changes with the active experience. On mobile, the section becomes a vertical sequence of images and text suited to touch-based reading.",
        },
        {
          title: "Motion with a purpose",
          body: "Transitions connect images, content and hierarchy. Motion respects the reduced-motion preference. Static and interactive sections use Next.js Server and Client Components.",
        },
        {
          title: "An archive to explore",
          body: "The gallery uses an asymmetric composition and a native dialog viewer. It supports arrow-key navigation, Escape to close and focus restoration to the element that opened the image.",
        },
        {
          title: "From interest to inquiry",
          body: "A panel available throughout the page collects arrival, departure and guest count. It uses those details to prepare an availability inquiry that continues through WhatsApp.",
        },
      ],
      evidence: [
        { value: "93", label: "documented mobile performance" },
        { value: "100", label: "Lighthouse accessibility" },
        { value: "100", label: "Lighthouse best practices and SEO" },
      ],
      evidenceNote:
        "Scores documented in the project README. Performance depends on measurement conditions; an automated accessibility score does not replace manual checks.",
      evidenceSource: {
        label: "See the scores in the README",
        href: SELVATICA_LIGHTHOUSE,
      },
      scope:
        "A conceptual project published as a demo. It does not represent a real accommodation or tourism operator. The form prepares a WhatsApp inquiry; it does not confirm reservations or process payments.",
      closing:
        "The detail lies in how imagery, reading and interaction work together throughout the experience.",
    },
  },
};
