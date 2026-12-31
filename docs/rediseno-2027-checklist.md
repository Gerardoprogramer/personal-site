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
