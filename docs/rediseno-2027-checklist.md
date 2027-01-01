# Rediseño 2027: lista «no romper»

Se repasa al cerrar cada fase del rediseño, antes de abrir el PR hacia `portfolio-2027`. Cada fila dice cómo se comprueba. Las que no cubre el CI se revisan a mano y el resultado va en la descripción del PR.

## Ramas y despliegue

- `master` es producción: Vercel publica desde ahí (`docs/architecture.md`, sección 12).
- `portfolio-2027` sale de `master` (`b2573ac`, 2026-12-31) y es la base del rediseño. Cada cambio va en su propia rama salida de ella y vuelve con un PR.
- Las demás ramas solo generan despliegues `Preview` en vercel.app; ninguna publica en producción.
- Si `master` cambia: rama `chore/sync-master` desde `portfolio-2027`, merge de `master` y PR. Sin rebase ni force push.
- El CI corre en todos los PR, sea cual sea la rama destino.

## Comprobaciones

| Área | Qué no puede cambiar | Cómo se comprueba |
| --- | --- | --- |
| Idioma | `/` elige por cookie `language`, luego `Accept-Language`, luego `/es`; 307 con `Cache-Control: private, no-store` y `Vary: Cookie, Accept-Language` | `proxy.test.ts`, smoke y `curl -I` con cada cabecera |
| ES/EN | Mismo contenido en los dos idiomas | `lib/i18n/parity.test.ts` |
| URL compartible | `/es/proyectos/<slug>`, `/en/projects/<slug>`, `/es/privacidad`, `/en/privacy`; segmento cruzado redirige con 307; `?lang=` antiguo redirige y escribe la cookie | `routes`, `redirects` y smoke |
| Seguridad | Cabeceras de `next.config.ts`; páginas prerenderizadas sin `Set-Cookie`; formulario con Zod, `Origin`, límite por IP, honeypot y tamaño máximo | smoke, `route.test.ts`, `curl -I` |
| SEO | Canonical en `www`, hreflang `es`/`en`/`x-default`, sitemap de 12 páginas, JSON-LD con valores visibles | `seo`, `structured-data`, `routes-metadata` y smoke |
| Accesibilidad | Lighthouse 100; contraste AA medido sobre el fondo real; texto pequeño legible por tamaño y grosor; foco visible; objetivos táctiles de 44 px; navegación con teclado | Lighthouse, auditoría de contraste en navegador y repaso con teclado |
| Rendimiento | No empeorar la línea base; LCP móvil del inicio ≤ 2,5 s | Lighthouse móvil, n = 5, sobre `next start` local |
| Formulario | Elección de intención, validación, estados de envío y error | `route.test.ts` y envío manual en Preview si sus variables lo permiten |
| Cookies | Sin peticiones a Google antes de elegir ni tras rechazar; elección en `localStorage` (`cookie-consent`) | Pestaña de red con `localStorage` vacío |
| Movimiento | Con `prefers-reduced-motion: reduce` no hay animaciones ni scroll suave | Emulación en DevTools |

## Línea base (2026-12-31, `portfolio-2027` en `b2573ac`)

Lighthouse 13.6.0, móvil (simulate), `next start` local, n = 5. Mediana [mín–máx].

| Página | LCP (ms) | CLS | TBT (ms) | Rend. | A11y | SEO | Buenas prácticas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/es` | 912 [909–935] | 0 | 81 [33–114] | 100 | 100 | 100 | 100 |
| `/es/proyectos/libra` | 3222 [3218–3241] | 0 | 45 [37–127] | 93 | 100 | 100 | 100 |

`/es/proyectos/selvatica`, una sola pasada: LCP 3347 ms.

**Pendiente:** los casos de estudio pasan de 3 s de LCP móvil (Libra 3,2 s, Selvática 3,3 s). Se vuelve a medir tras la F4 (nueva captura de Libra) para ver si mejora.

**Medición tras la F4 (2026-12-31):** `/es/proyectos/libra` sigue en 3354 ms [3347–3388], igual que antes del cambio en la misma máquina (3354 ms [3342–3381]); `/es` queda en 912 ms. La captura nueva pesa menos en móvil (24 KB frente a 34 KB) y en la pasada sin limitación se pinta con el primer contenido (474 ms). El valor de 3,3 s sale de la simulación de red lenta de Lighthouse, en la que la imagen compite con unos 170 KB de JavaScript y 110 KB de fuentes; `fetchPriority="high"` no lo mejoró (3491 ms) y se descartó. Sigue pendiente.

**Medición tras la F3 (hero, 2026-12-31):** Lighthouse móvil, 5 pasadas, mediana: `/es` 913 ms [911–921], `/en` 911 ms [909–947]. Escritorio (`--preset=desktop`): `/es` 255 ms [250–262], `/en` 252 ms [250–254]. El elemento LCP es el titular en móvil y en escritorio; en móvil la composición de escritorio recibe un GIF de 1×1 y no descarga sus portadas. Con la G del hero recuperada: móvil `/es` 917 ms [914–926], `/en` 945 ms [912–1689, una pasada atípica]; escritorio `/es` 252 ms [251–255]. El elemento LCP vuelve a ser la G (`div.section-letter > span`), como antes del rediseño.

**Medición tras la F5 (Selvática, 2026-12-31):** Lighthouse, 5 pasadas, mediana. `/es` móvil 913 ms [911–915], escritorio 250 ms [250–258]: no cambia, porque la tarjeta de Exploraciones está bajo el pliegue y sus tres imágenes son diferidas. `/es/proyectos/selvatica` móvil 3417 ms [3308–3569] frente a 3382 ms [3368–3584] en portfolio-2027 medido en la misma máquina: los rangos se solapan. Sigue pendiente, como en la F4.

Hoy el LCP de `/es` es texto. Si el hero muestra imágenes de proyectos, el LCP pasará a ser una imagen.

### Texto pequeño

Medido en el navegador: color compuesto con opacidades sobre el fondo real.

- Ningún texto de `/es`, `/es/privacidad` ni de los cuatro casos de estudio baja de 4,5:1. El texto de menos de 14 px queda en torno a 8:1, salvo uno.
- Excepción: «Una composición para cada pantalla» en Selvática, 12 px, `#536449` sobre fondo claro, 4,98:1. Pasa AA por poco.
- El problema es el tamaño, no el color. En `/es` hay 52 textos de 12 px, 45 de ellos en Geist Mono, mayúsculas y peso 400. En cada caso de estudio hay entre 38 y 55.
- Lighthouse no mide el texto dentro de las capturas.

## Comprobado a mano en la línea base

- `/` → `/es`; con `Accept-Language: en` → `/en`; la cookie `language=en` manda sobre `Accept-Language`.
- `/?lang=en` → `/en` y escribe `language=en` (un año, `SameSite=Lax`).
- `/en/proyectos/libra` → 307 a `/en/projects/libra`.
- Cabeceras de seguridad presentes; sin `X-Powered-By`.
- Banner de cookies visible con `localStorage` vacío; ninguna petición a Google antes de elegir.
- Lint, tipos, 297 tests y smoke (12 páginas, 41 redirecciones, 300 enlaces) en verde.

## Repaso final de la F8 (2027-01-01, `portfolio-2027` en `702b7be`)

### Línea base nueva

Lighthouse 13.6.0, móvil (simulate), `next start` local, n = 5. Mediana [mín–máx].

| Página | LCP (ms) | CLS | TBT (ms) | Rend. | A11y | SEO | Buenas prácticas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/es` | 924 [914–1692] | 0 | 81 [40–131] | 100 | 100 | 100 | 100 |
| `/en` | 1684 [911–1696] | 0 | 75 [40–99] | 99 | 100 | 100 | 100 |
| `/es/proyectos/libra` | 3212 [3197–3322] | 0 | 75 [27–110] | 93 | 100 | 100 | 100 |
| `/es/proyectos/la-central` | 913 [909–914] | 0 | 85 [39–122] | 100 | 100 | 100 | 100 |
| `/es/proyectos/obsidian-library` | 761 [759–761] | 0 | 36 [30–102] | 100 | 100 | 100 | 100 |
| `/es/proyectos/selvatica` | 3483 [3352–3634] | 0 | 87 [30–103] | 90 | 100 | 100 | 100 |
| `/es/privacidad` | 760 [760–763] | 0 | 39 [28–100] | 100 | 100 | 100 | 100 |

Escritorio (`--preset=desktop`), n = 5: `/es` 255 ms [250–282], `/en` 253 ms [251–254], `/es/proyectos/libra` 691 ms [665–706], `/es/proyectos/selvatica` 722 ms [703–799]. Rendimiento 100 en las cuatro.

### Excepción aceptada: pasadas de unos 1,7 s en el inicio móvil

**Decisión (2027-01-01):** en `/es` y `/en` móvil, algunas pasadas de Lighthouse dan unos 1690 ms en vez de unos 910 ms. Se acepta como excepción sin cambiar nada, porque:

- La causa no es la G.
- No se encontró un arreglo pequeño que respete el diseño.
- La mediana sigue cerca de 910 ms y el peor caso queda bajo el máximo de 2,5 s.

Se revisa después del lanzamiento con datos de campo, junto con la excepción de los casos de estudio.

**Síntoma:** el FCP sube junto con el LCP, unos 780 ms, mientras que el pintado observado sin limitación sigue en unos 450 ms. Las pasadas lentas piden los mismos recursos que las rápidas.

**La G no es la causa:** mismo build, con y sin la G del hero, solo con pasadas con `benchmarkIndex` ≥ 2500 (se descartaron las hechas con la máquina cargada).

| Build | `/es` | `/en` |
| --- | --- | --- |
| Con la G | mediana 910 ms, 3 de 10 lentas | mediana 911 ms, 3 de 10 lentas |
| Sin la G | mediana 923 ms, 3 de 10 lentas | mediana 911 ms, 4 de 10 lentas |

Sin la G, el elemento LCP pasa a ser el titular (`h1.hero-title`) y las pasadas lentas siguen saliendo igual.

**Historial:** 7 pasadas por página en la misma máquina.

| Estado | Pasadas lentas (`/en`, `/es`) |
| --- | --- |
| `master` (`20fae45`) | 0 de 7 y 0 de 7 |
| F7 (`e76715b`) | 1 de 7 y 1 de 7 |
| Este repaso | 3 a 4 de 7 |

Tras el hero de la F3, antes de recuperar la G, hubo 0 de 10 en 5 pasadas por idioma. Las muestras son pequeñas; el cambio es gradual y no coincide con una sola fase.

**Probado y descartado:**
- Diferir la primera tarjeta de Proyectos, que hoy se precarga: 7 pasadas, `/en` 1685 ms y `/es` 912 ms de mediana, con las mismas pasadas lentas.
- Comparar las tareas largas de las pasadas rápidas y las lentas: empiezan en los mismos momentos, así que no explican la diferencia.

**Causa probable:** el modelo de simulación de Lighthouse (Lantern) cuenta en algunas pasadas trabajo de JavaScript que en otras deja fuera. Aislarlo requiere trazas completas y queda fuera del alcance acordado.

### Excepción aceptada: LCP móvil de Libra y Selvática

**Decisión (2027-01-01):** se acepta que en Lighthouse móvil queden en unos 3,4 s, por encima del máximo de 2,5 s, para no cambiar el diseño de los casos de estudio. Se revisa después del lanzamiento con datos de campo (PageSpeed Insights / CrUX).

**Medición antes de decidir:** 5 pasadas en `e76715b`, móvil.

| Página | LCP | Elemento LCP |
| --- | --- | --- |
| Libra | 3417 ms [3294–3624] | portada |
| Selvática | 3347 ms [3280–3577] | portada |
| La Central | 910 ms | texto |
| Obsidian | 760 ms | texto |

**Causa:**
- La portada pesa 24–33 KB y, sin limitación, llega en unos 120 ms.
- Cuando el LCP es una imagen, la simulación de red lenta de Lighthouse cuenta casi todo lo que se descarga antes del pintado observado. Son unos 190 KB de JavaScript (118 KB de React y Next) y 109 KB de fuentes precargadas.
- En La Central y Obsidian el párrafo de introducción es más grande que la parte visible de la portada. Por eso su LCP es texto.

**Opciones probadas (3 pasadas, revertidas):**

| Opción | Resultado | Por qué se descarta |
| --- | --- | --- |
| Fuentes sin precarga | Libra 3346 ms; el CLS de `/es` sube a 0,197 | Empeora el CLS |
| Portada con `preload` y `fetchPriority="high"` | Libra 3606 ms, Selvática 3427 ms | Empeora el LCP |
| Ficha (estado y año) antes de la portada en móvil | Libra 913 ms, Selvática 762 ms | Cambia el diseño |

- **Opción no probada:** pasar el caso de estudio a componente de servidor y reducir las fuentes. Se estima que no basta, porque React y Next ya pesan 118 KB.

### Comprobado a mano

- **Idioma y URLs:** `curl` da los mismos resultados que en la línea base.
  - `/` redirige con 307, `Cache-Control: private, no-store` y `Vary: Cookie, Accept-Language`.
  - `Accept-Language: en` lleva a `/en`. La cookie `language` manda sobre `Accept-Language`.
  - `/?lang=en` escribe la cookie `language=en` (un año, `SameSite=Lax`).
  - `/en/proyectos/libra` redirige con 307 a `/en/projects/libra`.
- **Seguridad:**
  - Las cabeceras siguen presentes y no hay `X-Powered-By`. La CSP sigue en modo `Report-Only`, como antes del rediseño.
  - `/es` no envía `Set-Cookie`.
  - `GET /api/contact` responde 405.
- **SEO:** en las 10 páginas indexables, título, descripción, canonical en `www`, 5 enlaces hreflang, `lang`, Open Graph con `og:image:alt` y Twitter `summary_large_image`. El sitemap tiene 12 URL.
  - Las imágenes OG de los casos de estudio son sus portadas (1,44:1 a 1,78:1). LinkedIn y X las recortan a unos 1,91:1.
  - La OG del inicio mide 1200×630.
- **Cookies:** con `localStorage` vacío aparece el banner y no hay peticiones a Google antes de elegir. Tras «Rechazar» y recargar sigue sin haber peticiones ni cookies.
- **Formulario:** en la F7 se probaron los estados de enviado y error con `fetch` simulado, sin peticiones reales. El envío real sigue pendiente de confirmar las variables de Vercel.
- **Pruebas:** smoke con 12 páginas, 41 redirecciones y 330 enlaces internos. Lint, tipos y 306 tests en verde.

### Alertas ignoradas (`auditConfig.ignoreGhsas`)

Revisadas el 2027-01-01. Siguen sin una corrección alcanzable.

- Las seis afectan a `domutils` <= 4.0.2 y se corrigen en 4.1.0.
- La cadena es `react-email` > `@react-email/render` > `html-to-text` > `htmlparser2` > `domutils`:
  - `html-to-text` 10.0.1, la última versión, pide `htmlparser2` ^10.1.0.
  - `htmlparser2` 10.1.0 pide `domutils` ^3.2.2, y la última versión 3.x es la 3.2.2.
  - Solo `htmlparser2` 12 usa `domutils` ^4.
- `react-email` 6.11.24 y `@react-email/render` 2.3.3 no cambian la cadena.
- Forzar `domutils` 4 sería un salto de versión mayor dentro de una dependencia que no lo declara. El análisis de riesgo de `pnpm-workspace.yaml` sigue igual.
