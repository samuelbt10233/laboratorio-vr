# Guía para aplicar el diseño de los mockups al frontend

Documento de traspaso para la sesión que llevará los mockups al código. Redactado el 2026-12-03 y revisado el mismo día: decisiones del responsable, estrategia de migración de tokens, contraste, navegación de las pantallas nuevas, coherencia de los datos de ejemplo e instrucciones de ejecución por fases.

## 0. Instrucciones para la sesión que ejecuta esta guía

Lee esta sección entera antes de tocar nada. El resto del documento es la especificación; aquí está cómo trabajar.

### Qué se te pide

Ejecutar **una fase** de la sección 9 por encargo, en orden (F0, F1, …). Cada fase termina en un commit y un PR. No empieces la siguiente sin que el responsable lo pida: él revisa y hace el merge, y **cada merge a `main` publica la demo en Railway**.

### Dónde están las cosas

| Qué | Ruta |
| --- | --- |
| Repositorio principal (no trabajes aquí) | `/home/linux/Documents/ChatGPT/Research ViceRectorate/laboratorio-vr` |
| Esta guía y los mockups | `<repositorio principal>/docs/diseno/`. **No están en Git**: no aparecerán en tu carpeta de trabajo. Léelos por su ruta absoluta y no los copies a tu rama |
| Capturas de los laboratorios | `<repositorio principal>/comercial/brochure/img/` (tampoco en Git; ver sección 2) |
| Reglas del proyecto | `AGENTS.md`, `docs/bitacora.md` (lee las últimas entradas), `docs/plan-demo-energia.md` |
| Referencia de la arquitectura | `<repositorio principal>/docs/arquitectura.html` (sin versionar) |

### Preparar la carpeta de trabajo

Una carpeta y una rama por fase, siempre desde `origin/main` actualizado:

```bash
cd "/home/linux/Documents/ChatGPT/Research ViceRectorate/laboratorio-vr"
git fetch origin
git worktree add ../laboratorio-vr-claude-rediseno -b claude/rediseno-f0-icetex origin/main
cd ../laboratorio-vr-claude-rediseno && npm ci
```

Para la fase siguiente, en la misma carpeta y con el PR anterior ya integrado: `git fetch origin && git switch -c claude/rediseno-f1-tokens origin/main`. Nombres de rama: `claude/rediseno-f<N>-<tema>`.

Servidor de prueba: añade a `<repositorio principal>/.claude/launch.json` una configuración propia que haga `cd ../laboratorio-vr-claude-rediseno && npx vite --port 5200 --strictPort`. No uses ni detengas los puertos 5173, 5180 y 5190: son de otras sesiones y del responsable.

### Cómo es el código (léelo antes de escribir)

- TypeScript + Vite, **sin framework**. El HTML de la app es una cadena en `src/template.ts`; las pantallas se pintan con DOM directo. `src/main.ts` hace de navegación (variables `currentView`, `catalogueFilter`, `catalogueSubject`; funciones `showMenu`, `renderCatalogue`, `openSubject`, `openReading`, `showClassPage`).
- Estilo del código: líneas compactas, helpers `el(tag,cls,text)` en los archivos de `src/demo/` y `$()` en `main.ts`. Imita lo que rodea al cambio; comentarios breves en inglés.
- `tsconfig.json` no incluye `DOM.Iterable`: `[...document.querySelectorAll()]` y `for…of` sobre un `NodeList` no compilan. Usa `Array.from(...)` o `.forEach`.
- CSS: `src/essa-minimal.css` es la capa que manda; todas sus reglas empiezan por `html body` para ganar a las hojas antiguas. Las reglas nuevas del portal deben llevar el mismo prefijo.
- Un `display` en CSS anula el atributo `hidden`. Si ocultas con `hidden`, añade una regla `html body <contenedor> [hidden]{display:none!important}` como la de `.class-page`.
- `main.ts` crea un motor de Babylon al arrancar. La landing no debe importarlo.
- Pruebas: `npm test` ejecuta `src/*.test.ts` con `node:test` y `tsx`. Son de lógica, no visuales.

### Cómo comprobar en el navegador

- Antes de cada revisión, vacía el almacenamiento: `localStorage.clear()` y recarga.
- Entrar sin pasar por la pantalla de acceso: `document.querySelector('[data-role="tecnico"]').click()` (roles: `tecnico`, `supervisora` y, desde F5, el de María Suárez).
- Revisa a 1440 px y a 375 px (`document.documentElement.scrollWidth` debe ser igual a `innerWidth`) y lee la consola: cero errores.
- Las pantallas entran con una animación corta. Si una captura sale vacía, comprueba `getComputedStyle(el).opacity` antes de dar por hecho que falla.
- Los mockups tienen líneas muy largas y `grep` puede fallar con ellas. Léelos con la herramienta de lectura o extrae el texto con Python. Los datos de ejemplo están en `renderVals()`.

### Al terminar cada fase

1. `npm test` y `npm run build` pasan. No desactives ni debilites pruebas; si una deja de tener sentido (por ejemplo, las de ICETEX en F0), bórrala y dilo.
2. Revisión en el navegador según el apartado anterior.
3. Entrada al final de `docs/bitacora.md` con el formato de su cabecera (qué, por qué, archivos, validación, pendiente). No edites entradas anteriores.
4. Commit con mensaje en inglés, imperativo y breve, y PR hacia `main` con: qué cambia, archivos, validación y pendiente. Escribe «no probado en Quest» si aplica.
5. Informa al responsable con el enlace al PR. **No hagas merge ni push a `main`.**

### Cuándo parar y preguntar

- Si un cambio obliga a tocar las escenas 3D de `src/labs/` o la lógica de los laboratorios (`procedure.ts`).
- Si una prueba falla por algo ajeno a la fase.
- Si un texto, dato o decisión no está en esta guía ni en los mockups. No inventes textos comerciales, cifras ni contenido técnico: cópialos de los mockups.
- Si una fase crece mucho más de lo descrito: entrega lo que esté terminado y propón dividir el resto.

## 1. Qué se busca

La demo cambia de foco: Umbral Labs deja de presentarse solo como capacitación y pasa a ser **la plataforma de competencias del sector eléctrico**, con cuatro soluciones:

| Solución | Para quién | Color |
| --- | --- | --- |
| Capacitación normativa (inducción y reentrenamiento, alineada al RETIE y a los procedimientos de la empresa) | Linieros, técnicos, supervisores | Azul `#0088FF` |
| Selección de personal con prueba práctica | Gestión humana, jefes de área | Verde `#34C759` |
| Pruebas técnicas periódicas, con registro para auditorías | HSE, coordinación técnica | Naranja `#FF8D28` |
| Introducción a la electricidad para áreas no técnicas | Atención al usuario, compras, comercial, gestión humana, comunicaciones, directivos | Cian `#00C0E8` |

Ganchos que debe transmitir la interfaz:

- Práctica 24/7, sin depender de un patio de entrenamiento ni de un instructor disponible.
- Detectar brechas antes de que se conviertan en un incidente, un daño o una lesión (mapa de competencias).
- Seleccionar por lo que la persona sabe hacer, no solo por un examen en papel.
- Mejora continua y control para quien lidera equipos: monitorear, asignar y recibir retroalimentación.
- Prácticas en equipo entre varios técnicos desde PC o gafas: **todavía no existe**, siempre rotulado «Concepto · Próximamente».

El estilo visual sigue las apps de Apple (iOS y iPadOS 26): fondos neutros, tarjetas blancas muy redondeadas, vidrio translúcido en barras flotantes, botones en cápsula, títulos grandes y color usado con moderación.

Recuerda las reglas de [AGENTS.md](../../AGENTS.md): demo desechable, lo que importa es lo que verá el cliente; rama y carpeta propias; `npm test` y `npm run build` deben pasar; registrar en la [bitácora](../bitacora.md).

### Decisiones del responsable

Planteadas en la revisión del 2026-12-03 y respondidas por el responsable ese mismo día.

| # | Pregunta | Decisión | Qué implica |
| --- | --- | --- | --- |
| D1 | ¿La demo es genérica o para ESSA? | **Para ESSA.** | Se mantienen «Preparado para ESSA», el aviso con «procedimientos de ESSA» y las menciones a ESSA del contenido. Sigue sin usarse el logo ni los colores de ESSA |
| D2 | ¿Qué pasa con ICETEX? | **ICETEX finaliza.** | Se retiran el cliente `icetex` de `cliente.ts`, el bloque «Administrador · Cliente de la demo» del acceso (`entry.ts`, `entry.css`), el perfil de Valentina Ríos, los módulos `finanzas` y `complementaria` (`subjects.ts`, `content/`, `evaluaciones-*`, `figuras-*`, `public/esquemas/` de finanzas), el simulador `src/labs/presupuesto/` y su línea en `labs/registry.ts`, sus fechas en `asignaciones.ts`, las importaciones en `learning-content.ts` y `demo/evaluaciones.ts`, y en `main.ts` las de `figuras-finanzas`/`figuras-complementaria` y la condición de ICETEX en `openReading`; también `demo/graduate.ts` y el soporte de `?cliente=` (`clientId`, `clientUrl`) y las pruebas `icetex-plan.test.ts` y `presupuesto-procedure.test.ts`. `?cliente=icetex` deja de existir |
| D3 | ¿Qué perfil ve cada pantalla nueva? | **Se acepta la propuesta.** | Técnico (Andrés Rojas): inicio, módulos, clases e introducción. Supervisora (Laura Gómez): lo del técnico más «Mi cuadrilla», mapa de competencias y laboratorio en equipo. María Suárez, Desarrollo del talento (perfil nuevo en `cliente.ts`): panel de empresa, mapa de competencias y selección |
| D4 | La celda de Andrés en «Cinco reglas» del mapa: ¿fija o resultado real? | **Valor fijo** del mockup («Domina»). | El mapa no lee `localStorage`; todos sus niveles salen de los datos de ejemplo |
| D5 | ¿Dónde va la landing? | **En una dirección propia**, enlazada desde la pantalla de selección de perfil. | Página aparte en `/landing/` con su propio HTML; en el acceso, donde hoy está el selector de cliente, un enlace «Conocer Umbral Labs» que la abre. Detalle en la sección 5 |

## 2. Dónde están los mockups

- **Lienzo de diseño:** https://claude.ai/artifact/QgCkU67g66mjggNVFv84hF (privado del responsable). Tres páginas: «Versión 1 · Aetherfield» (descartada como dirección), «Versión 2 · Estilo Apple» y «Versión 3 · Plataforma multipropósito» (la vigente).
- **Fuentes copiadas en el repositorio:** [docs/diseno/mockups/](mockups/). Son archivos `.dc.html` del editor de diseño: HTML con estilos en línea, una cabecera `<helmet>` con las clases comunes y un `<script>` cuyo `renderVals()` contiene los datos de ejemplo. No se abren solos en el navegador (dependen de `support.js` del lienzo y de imágenes `/_blob/…`), pero se leen bien como referencia de medidas, colores y textos.

| Archivo | Pantalla | Qué aporta |
| --- | --- | --- |
| `Multi-Landing.dc.html` | Landing de venta | Toda la narrativa comercial (sección 6) |
| `Multi-Panel.dc.html` | Panel de la empresa (desarrollo del talento) | Resumen de las cuatro soluciones, alertas tempranas, práctica por hora |
| `Multi-Competencias.dc.html` | Mapa de competencias | Mapa de calor personas × competencias, detalle de una brecha, plan sugerido, riesgo por competencia |
| `Multi-Seleccion.dc.html` | Selección de personal | Vacante, etapas, candidatos por puntaje práctico, competencias frente al promedio, registro de la prueba |
| `Multi-Equipo.dc.html` | Laboratorio en equipo (concepto) | Participantes con rol y dispositivo, maniobra repartida, controles de la sesión |
| `Multi-Intro.dc.html` | iPhone · Introducción a la electricidad | Lección para personal no técnico |
| `Apple-Inicio.dc.html` | Inicio del técnico | Barra lateral flotante, tarjetas con anillo, módulos, agenda semanal |
| `Apple-Clase.dc.html` | Clase (explicación) | Columna de lectura, selector de partes, paginador flotante |
| `Apple-Laboratorio.dc.html` | Laboratorio y constancia | Paneles de vidrio sobre la escena 3D, constancia tipo pase |
| `Apple-Supervisor.dc.html` | Panel de la supervisora | Anillo de constancias, error frecuente, gráfico de barras, lista de la cuadrilla |
| `Apple-Movil.dc.html` | iPhone · Inicio | Barra de pestañas flotante |
| `Apple-Landing.dc.html` | Landing anterior | Solo como referencia; la vigente es `Multi-Landing` |

Imágenes usadas en los mockups (capturas de los laboratorios 3D, en `comercial/brochure/img/`, carpeta sin versionar todavía):

| En el mockup | Archivo original |
| --- | --- |
| `/_blob/213154c0…` | `3d-cortacircuitos.png` |
| `/_blob/846845fe…` | recorte del poste de `3d-cortacircuitos.png` |
| `/_blob/a84c24d2…` | `3d-epp.png` |
| `/_blob/4140c6a8…` | `3d-distancias.png` |

`comercial/` no está en Git, así que Railway no tiene estas imágenes. Si una pantalla las usa, cópialas a `public/img/` en la misma rama del cambio y súbelas con él.

## 3. Tokens de diseño

Sustituyen la paleta `--m-*` de `src/essa-minimal.css`, sin tocar los laboratorios.

**Cómo migrar.** No conviene crear `--u-*` en paralelo y migrar componente por componente: `essa-minimal.css` tiene 376 reglas con el prefijo `html body`, y debajo siguen cuatro hojas antiguas (`style.css`, `atlas-theme.css`, `subjects-theme.css`, `workspace-theme.css`) que aún declaran Arial, Georgia y DM Mono. Cada componente nuevo tendría que ganar esa especificidad. Orden recomendado:

1. Cambiar los valores de los tokens `--m-*` existentes según la tabla «Equivalencia con los tokens actuales» y la fuente en `index.html`. Todo el portal adopta la paleta de una vez. Los `--u-*` que no tienen equivalente se añaden en el mismo `:root` con ese nombre.
2. Rehacer la forma de cada componente (radios, cápsulas, vidrio, listas agrupadas).
3. Al final, quitar de `main.ts` las importaciones de `atlas-theme.css`, `subjects-theme.css` y `workspace-theme.css`, comprobando pantalla por pantalla. `style.css` se conserva porque la usa el laboratorio de electrónica.

### Color

| Token | Valor | Uso |
| --- | --- | --- |
| `--u-bg` | `#F2F2F7` | Fondo de la app (grouped background) |
| `--u-bg-alt` | `#F5F5F7` | Secciones alternas de la landing, pie |
| `--u-surface` | `#FFFFFF` | Tarjetas y listas |
| `--u-ink` | `#1D1D1F` | Texto principal |
| `--u-text-2` | `#3C3C43` | Texto secundario sobre vidrio |
| `--u-muted` | `#6E6E73` | Texto terciario, subtítulos y etiquetas de sección de la barra lateral (4,54:1 sobre `--u-bg`) |
| `--u-faint` | `#8E8E93` | Solo iconos, chevrons y texto de 18 px o más: con texto pequeño da 2,9–3,3:1 y no llega a AA |
| `--u-fill` | `rgba(120,120,128,.12)` | Campos, controles segmentados, botón gris |
| `--u-separator` | `rgba(60,60,67,.2)` con `0.5px` | Separadores de listas |
| `--u-action` | `#0071E3` (hover `#0077ED`) | Botón principal |
| `--u-link` | `#0066CC` | Enlaces y texto azul pequeño (contraste AA) |
| `--u-blue` | `#0088FF` | Iconos, barras, anillos (no para texto pequeño) |
| `--u-green` | `#34C759` / texto `#1F7A35` | Éxito, «domina», selección. El texto del mockup, `#248A3D`, da 3,87:1 sobre su pastilla; `#1F7A35` da 4,75:1 |
| `--u-orange` | `#FF8D28` / texto `#C93400` | Advertencias, pruebas técnicas |
| `--u-red` | `#FF383C` / texto `#C41E22` | Brechas críticas |
| `--u-yellow` | `#FFCC00` (mapa `#FFD60A`) / texto `#8A6D00` | «En desarrollo» |
| `--u-cyan` | `#00C0E8` / texto `#0070A0` | Introducción a la electricidad |
| `--u-indigo` | `#6155F5` | Prácticas en equipo, retroalimentación de la plataforma |
| `--u-purple` | `#BF5AF2` | Mejora continua |

En la landing, los bloques oscuros usan `#000` de fondo, `#1C1C1E` en tarjetas, `#F5F5F7` en texto, `#A1A1A6` y `#86868B` en texto secundario, y las variantes claras del sistema (`#30D158`, `#FF9F0A`, `#FF453A`, `#64D2FF`, `#0A84FF`).

### Equivalencia con los tokens actuales

`:root` de `src/essa-minimal.css` (línea 3). Entre paréntesis, cuántas veces se usa cada token en el CSS del portal.

| Token actual | Valor nuevo | Nota |
| --- | --- | --- |
| `--m-page` (13) | `#F2F2F7` | `--u-bg` |
| `--m-surface` (28) | `#FFFFFF` | `--u-surface` |
| `--m-subtle` (3) | `#F5F5F7` | `--u-bg-alt` |
| `--m-ink` (38) | `#1D1D1F` | `--u-ink` |
| `--m-text` (2) | `#3C3C43` | `--u-text-2` |
| `--m-muted` (65) | `#6E6E73` | `--u-muted` |
| `--m-line` (47) | `#E5E5EA` | Bordes y separadores opacos; donde haya separador de lista sobre blanco, usa `--u-separator` |
| `--m-line-strong` (6) | `#C7C7CC` | Mismo gris que los chevrons |
| `--m-deep` (5) | `#1C1C1E` | Fondo del marco del video y del panel del inicio; el texto sobre él (`--m-on-deep*`) pasa a `#F5F5F7`, `#A1A1A6` y `rgba(255,255,255,.18)` |
| `--m-accent` (58) | `#0066CC` | Se usa como fondo de botón **y** como texto sobre `--m-accent-soft`. `#0071E3` da solo 4,15:1 como texto sobre el tinte; `#0066CC` da 4,92:1 y 5,57:1 con texto blanco. Usa `#0071E3` solo donde un botón principal lo necesite con su propia regla |
| `--m-accent-hover` (5) | `#0071E3` | |
| `--m-accent-soft` (12) | `#E8F2FF` | Azul al 12 % ya mezclado con blanco |
| `--m-accent-tint` (4) | `#F2F8FF` | |
| `--m-signal` (7) | `#FFCC00` | `--u-yellow`; solo marcas y barras |
| `--m-signal-ink` (2) | `#8A6D00` | |
| `--m-signal-soft` (2) | `#FFF7D6` | `#8A6D00` encima da 4,58:1 |
| `--m-ok` (3) | `#1F7A35` | Texto de éxito |
| `--m-ok-soft` (2) | `#E6F6EA` | `#1F7A35` encima da 4,81:1 |
| `--m-bad` (2) | `#C41E22` | |
| `--m-bad-soft` (1) | `#FFECEB` | `#C41E22` encima da 5,19:1 |
| `--m-shadow` (1) | `none` | Tarjetas sin sombra sobre gris |
| `--m-shadow-raised` (1) | `0 8px 32px rgba(0,0,0,.07)` | |
| `--m-font` (18) | La pila de la sección «Tipografía» | |

Fondos de estado (pastillas): el color al 12–16 % de opacidad con el texto oscuro correspondiente, por ejemplo `rgba(52,199,89,.15)` + `#1F7A35`. Contraste medido sobre blanco al 15 %: verde `#1F7A35` 4,75, naranja `#C93400` 4,67, rojo `#C41E22` 4,81, amarillo `#8A6D00` 4,58; cian `#0070A0` sobre blanco 5,49.

### Tipografía

- Pila: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', system-ui, sans-serif` con `-webkit-font-smoothing: antialiased`. Cargar Inter de Google Fonts como respaldo (pesos 400, 500, 600 y 700) en `index.html`, en lugar de IBM Plex Sans. Quedan declaraciones de DM Mono, Arial y Georgia en las hojas antiguas; desaparecen al retirarlas (sección 3, paso 3).
- San Francisco solo existe en equipos Apple. Si la demo se proyecta desde Linux o Windows, el cliente verá Inter: revisa las pantallas con Inter, no con capturas de un Mac.
- Escala:

| Uso | Tamaño | Peso | Interletra |
| --- | --- | --- | --- |
| Titular de la landing | 80 px (46 px en móvil) | 700 | −0.03em |
| Título de sección de la landing | 56–64 px (36 px en móvil) | 700 | −0.028em |
| Título grande de la app | 34 px | 700 | −0.02em |
| Título de clase | 44 px | 700 | −0.028em |
| Título de tarjeta | 20–32 px | 700 | −0.02em |
| Cuerpo | 17 px, interlínea 1.47 | 400 | — |
| Lectura de clase | 21 px, interlínea 1.5 | 400 | — |
| Subtítulo | 15 px | 400 | — |
| Etiqueta en mayúsculas | 13 px | 600 | +0.02em, `uppercase` |
| Pequeño | 12–13 px | 400–600 | — |

### Forma, espacio y sombra

- Radios: tarjeta 24 px; tarjeta grande o mosaico 28 px; bloques destacados de la landing 32–40 px; ventana del producto 36 px; filas de lista dentro de tarjeta 12–14 px; iconos cuadrados 8–15 px; botones y pastillas 980 px (cápsula).
- Separación: 16 px entre tarjetas en la app, 20 px en la landing; padding de tarjeta 18–24 px (32–36 px en la landing); secciones de la landing con 100–120 px arriba y abajo.
- Contenido: máximo 1020–1060 px en la app y 1180 px en la landing; barra de navegación de la landing 1024 px.
- Sombras: casi nulas en tarjetas sobre gris. Elementos flotantes: `0 8px 32px rgba(0,0,0,.07)`. Constancia o ventana destacada: `0 30px 80px rgba(0,20,50,.3)`.

### Vidrio (barras flotantes, controles sobre imagen)

```css
.glass{
  background:rgba(255,255,255,.66);
  backdrop-filter:blur(28px) saturate(180%);
  -webkit-backdrop-filter:blur(28px) saturate(180%);
  border:1px solid rgba(255,255,255,.8);
  box-shadow:0 8px 32px rgba(0,0,0,.07),inset 0 1px 0 rgba(255,255,255,.95);
}
```

Úsalo solo en lo que flota: barra lateral, barra superior de la landing, selector de partes de la clase, paginador, paneles del laboratorio y barra de pestañas del móvil. No en tarjetas normales.

Dos precauciones:

- Pon un fondo opaco de respaldo para navegadores sin `backdrop-filter`:
  ```css
  @supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:rgba(255,255,255,.94)}}
  ```
- Sobre el canvas 3D, el desenfoque se recalcula en cada fotograma de la escena. Antes de aplicarlo a los paneles de los laboratorios, comprueba en el equipo de la presentación que la escena sigue fluida; si no, usa el fondo opaco solo ahí.

## 4. Componentes

| Componente | Especificación | Referencia |
| --- | --- | --- |
| Botón principal | Cápsula, mínimo 44 px de alto, padding 0 20–22 px, `--u-action`, texto blanco 17 px/500 | `.cap` en cualquier mockup |
| Botón secundario | Igual, fondo `--u-fill`, texto `--u-ink` | `.cap-gray` |
| Enlace de acción | `--u-link` 17 px seguido de «›» | Hero de la landing |
| Barra lateral | Vidrio, flotante con 10 px de margen, radio 26 px, ancho 260–300 px. Logo, buscador gris, navegación con filas de 44 px (activa: fondo azul al 12 %, texto `--u-link`, 600), secciones con etiqueta de 13 px en `--u-muted`, iconos cuadrados de color de 30 px y usuario abajo | `Multi-Panel`, `Apple-Inicio` |
| Tarjeta-widget | Blanca, radio 24 px, alto mínimo 150–176 px: etiqueta de color arriba, cifra grande de 34 px y nota pequeña abajo | `Multi-Panel` |
| Anillo de progreso | SVG con círculo de fondo al 16–18 % y arco con `stroke-linecap: round`, grosor 10–13 | `Apple-Inicio`, `Apple-Supervisor` |
| Lista agrupada | Tarjeta blanca radio 22–24 px, filas de 56–64 px, icono o avatar a la izquierda, separador de 0.5 px que empieza después del icono, chevron `#C7C7CC` | `Apple-Inicio`, `Multi-Panel` |
| Control segmentado | Fondo `--u-fill`, cápsula, opción activa blanca con sombra `0 2px 6px rgba(0,0,0,.1)` | `Multi-Competencias`, `Apple-Supervisor` |
| Pastilla de estado | Cápsula, 13 px/600, color al 12–16 % con texto oscuro | Lista de la cuadrilla |
| Barras | Redondeadas (4–6 px), serie en color al 22–35 % y valor destacado al 100 % | `Apple-Supervisor`, `Multi-Panel` |
| Mapa de calor | Celdas de 36–40 px de alto, radio 9–10 px, 6 px de separación; niveles: domina `#34C759`, competente `rgba(52,199,89,.35)`, en desarrollo `#FFD60A`, brecha `#FF383C` con «!», sin evaluar `rgba(120,120,128,.14)` con «–» | `Multi-Competencias` |
| Alerta temprana | Fila con icono de triángulo sobre cuadrado de color por gravedad (rojo, naranja, amarillo o azul), título, quién y pastilla de acción («Reentrenar», «Programar», «Asignar») | `Multi-Panel` |
| Constancia | Cabecera con degradado `#3AA0FF → #0062D6 → #4A3FD9`, cuerpo blanco radio 34 px, tres datos, nota del error en naranja suave, dos botones | `Apple-Laboratorio` |
| Rótulo de demostración | Cápsula gris «Datos de demostración» siempre visible arriba | Todas |

Iconos: trazo de 2 px con un aire parecido a SF Symbols, dibujados propios en SVG en línea. Los glifos de SF Symbols no se pueden copiar: su licencia solo permite usarlos en plataformas Apple. Nada de emojis.

## 5. Correspondencia con el código actual

| Mockup | Dónde vive hoy | Cambio |
| --- | --- | --- |
| Tokens y tipografía | `src/essa-minimal.css` (`--m-*`, IBM Plex Sans), `index.html` (carga de la fuente) | Nuevos valores de `--m-*` según la equivalencia de la sección 3 y pila de fuentes con Inter; quitar Plex de `index.html` |
| Acceso (elegir perfil) | `src/demo/entry.ts`, `src/demo/entry.css` | Tarjeta blanca radio 28 px sobre `--u-bg`, perfiles como lista agrupada con avatar de color: Andrés Rojas, Laura Gómez y María Suárez (D3). Sin el bloque «Administrador · Cliente de la demo» (D2); en su lugar, el enlace «Conocer Umbral Labs» a `/landing/` (D5). No hay mockup propio: aplicar los componentes de la sección 4 |
| Estructura (menú lateral y cabecera) | `src/template.ts`, `src/essa-minimal.css` | Barra lateral flotante de vidrio y cabecera con rótulo de demostración y botones redondos |
| Inicio del técnico | `src/demo/home.ts` | `Apple-Inicio`: título grande con fecha, tres widgets, «Mis módulos» y «Esta semana» como listas agrupadas |
| Módulo | `src/demo/module-page.ts` | Lista agrupada de clases con estado; sin mockup propio |
| Clase paginada | `src/demo/class-page.ts`, `src/demo/class-pages.ts`, `src/template.ts`, `showClassPage` en `src/main.ts` | `Apple-Clase`: selector de partes flotante, columna de 700 px, reglas como lista numerada con círculos de estado, paginador flotante con puntos. Hoy la clase mide 1008 px (`.class-wrap`) y la barra de partes y la de páginas ocupan ese ancho: hay que reducir las tres juntas. Los puntos salen de `classPageList`, que ya tiene una entrada por página |
| Constancia del laboratorio | `src/labs/*` (no tocar escenas) | Solo la tarjeta de constancia y los paneles HTML que se superponen, si están fuera de la escena 3D. Coordinar antes de tocar `src/labs/` |
| Panel de supervisión | `src/demo/supervisor.ts`, `src/demo/supervisor.css` | `Apple-Supervisor` y, si se amplía, `Multi-Panel` |
| Mapa de competencias, Selección, Equipo, Introducción | No existen | Pantallas nuevas en `src/demo/` con datos de ejemplo; ver la sección 7 |
| Navegación a las pantallas nuevas | `catalogueFilter` en `src/main.ts` (hoy `all`, `modules`, `crew`, `recent`), menú lateral en `src/template.ts`, perfiles en `src/demo/cliente.ts` | Por cada pantalla: un valor nuevo de `catalogueFilter`, su `render…` en `renderCatalogue` (como `crew-on` con `renderSupervisor`), una entrada `data-nav-filter` en el menú y mostrarla solo a los perfiles de la decisión D3 (como hoy `#crew-nav`, que solo ve la supervisora, con `app.dataset.demoRole`). No hay rutas en la URL: recargar vuelve al acceso |
| Landing | No existe en la app | Página aparte en `/landing/` (D5): `landing/index.html` con su propio script y CSS, sin cargar Babylon ni la app. Tres piezas: (1) crear `vite.config.ts` con `build.rollupOptions.input` apuntando a `index.html` y `landing/index.html`, o el build solo incluirá la app; (2) en `server.mjs`, servir `index.html` cuando la ruta termina en `/` y redirigir `/landing` a `/landing/`, porque hoy solo `/` se resuelve a un `index.html` y `/landing/` daría 404 en Railway; (3) el enlace «Conocer Umbral Labs» en el acceso y, en la landing, un botón «Entrar a la demo» que vuelve a `/`. «Agendar demo» no recoge datos: un enlace de correo o un botón rotulado |

## 6. Landing: orden y contenido

Textos definitivos en `Multi-Landing.dc.html`. Orden de las secciones:

1. **Barra superior de vidrio:** logo, enlaces (Soluciones, Por qué Umbral, Control, Mapa de competencias, Para toda la empresa, Prácticas en equipo, Cómo funciona) y «Agendar demo». En móvil se ocultan los enlaces.
2. **Hero:** «La plataforma de competencias del sector eléctrico» / «Personal más capaz. Operación más segura.» Imagen del laboratorio con tres tarjetas de vidrio: disponibilidad 24/7, brecha detectada y práctica en equipo (Próximamente).
3. **Cuatro soluciones** (`#usos`): una tarjeta por solución con su color, descripción y público.
4. **Por qué** (`#porque`, fondo negro): cuatro tarjetas (práctica sin turno, detectar la falla antes que el equipo, contratar por lo que saben hacer, mejora continua) y una franja de resultado en degradado azul-índigo. La comparación de selección es una tabla «papel / práctica» sin porcentajes.
5. **Control** (`#control`): «Tú tienes el control.» Ventana del producto con la cuadrilla en vivo, el informe de desempeño (fortalezas, a mejorar, recomendación) y la ficha para asignar una práctica. Debajo, cuatro capacidades: monitorea, asigna, recibe retroalimentación y demuestra el cumplimiento. Cierra con «La plataforma sugiere; la persona a cargo decide».
6. **Mapa de competencias** (`#mapa`, bloque negro): vista previa del mapa con la columna «Distancias» resaltada, «Cómo se construye» en cuatro pasos, seis preguntas que responde y los filtros (persona, cuadrilla, sede, cargo, antes y después).
7. **Para toda la empresa** (`#todos`): «La energía no es solo asunto de técnicos.» Un iPhone con la lección, seis áreas con lo que aprende cada una y su impacto, y una franja cian con lo que cambia en la empresa.
8. **Prácticas en equipo** (`#equipo`): rótulo «Próximamente», texto y una imagen con tres participantes en vidrio.
9. **Ciclo** (`#ciclo`): seleccionar, formar, evaluar y mejorar.
10. **Llamada final, aviso y pie:** el aviso dice que los datos son de demostración, que los contenidos se validan con el RETIE y los procedimientos de cada empresa, y que las prácticas en equipo están en desarrollo.

## 7. Pantallas nuevas: datos y comportamiento

Todos los datos son ficticios y van rotulados «Datos de demostración». Personas de la cuadrilla 07: Andrés Rojas, Camila Torres, Valentina Díaz, Julián Pérez, Miguel Castro y Sofía Ramírez. Supervisora: Laura Gómez. Panel de empresa: María Suárez, Desarrollo del talento (perfil nuevo en `cliente.ts`, decisión D3).

`src/demo/datos-ejemplo.ts`, que alimenta «Mi cuadrilla», tiene solo las cinco primeras: Sofía Ramírez está únicamente en los mockups. Añádela a `datos-ejemplo.ts` (liniera, datos de ejemplo) para que el mapa, la cuadrilla y el panel muestren las mismas personas. Mantén también sus datos coherentes: Julián tiene «Cinco reglas» en curso con 2 errores en la cuadrilla y nivel «En desarrollo» en el mapa.

- **Mapa de competencias:** siete competencias (EPP, Cinco reglas, Verificar tensión, Puesta a tierra, Distancias, Pértiga, Alturas). Los niveles por persona están en `renderVals()` del mockup. Julián tiene una brecha crítica en verificación de tensión, y la cuadrilla tiene una brecha colectiva en distancias. El recuadro «¿Cómo se calcula cada nivel?» es una **propuesta** (fuentes, pesos y vigencia de 6 meses) que el responsable debe confirmar. Todos los niveles son fijos (D4), también la celda de Andrés en «Cinco reglas» («Domina»): el mapa no lee el resultado de la práctica guardado en `localStorage`.
- **Selección:** vacante «Liniero de redes de distribución», etapas 14 / 9 / 3 / 1 y seis candidatos ficticios con puntaje práctico. El detalle de Paola Rincón muestra competencias frente al promedio y el registro de la prueba. Siempre visible: «La prueba aporta evidencia; la decisión de contratación la toma el equipo de selección».
- **Panel de la empresa:** cuatro widgets, alertas tempranas con acción y gráfico de práctica por hora del día (barras índigo fuera del horario laboral).
- **Laboratorio en equipo:** maqueta fija, sin funcionalidad, con el rótulo «Concepto · Próximamente».
- **Introducción (móvil):** cinco lecciones; la primera, «De la central hasta la casa del usuario», con el diagrama generación → transmisión → distribución → usuario.

## 8. Reglas que no se negocian

- Rótulo «Datos de demostración» visible en toda pantalla con datos.
- Lo que no existe (prácticas en equipo, editor de clases) va rotulado «Concepto» o «Próximamente».
- No citar artículos del RETIE ni valores técnicos sin verificar. Aviso en las clases: «Contenido didáctico de demostración. Debe validarse con el RETIE y los procedimientos de ESSA».
- No inventar estadísticas comerciales en la landing. Las cifras del panel de empresa (por ejemplo «Fuera del horario laboral 31 %») son datos de ejemplo y van bajo el rótulo de demostración.
- No usar el logo ni los colores de ESSA; solo el texto «Preparado para ESSA» (D1). La landing es la excepción: es la página comercial de Umbral Labs y habla de «cada empresa».
- Accesibilidad: texto pequeño con contraste AA (`--u-link`, `--u-muted`, `#1F7A35`, `#C93400`, `#C41E22`, `#8A6D00` y `#0070A0` para texto; `--u-faint` y los colores vivos solo para iconos y rellenos), objetivos táctiles de al menos 44 px, botones y enlaces reales, `aria-label` en los botones de solo icono, y los colores de estado también distintos en luminosidad.
- Responsive: la barra lateral pasa arriba en pantallas estrechas, las rejillas usan `auto-fit/minmax` y las tablas anchas se desplazan dentro de su caja. Sin desplazamiento horizontal a 375 px.
- No tocar las escenas 3D de `src/labs/`.

## 9. Fases

Una fase por sesión de trabajo, en este orden. Cada una es un PR. Las reglas de ejecución están en la sección 0; tras cada fase, `npm test`, `npm run build`, revisión a 1440 y 375 px sin errores en consola y entrada en la bitácora.

| Fase | Rama | Qué se hace | Archivos principales | Está hecha cuando |
| --- | --- | --- | --- | --- |
| F0 | `claude/rediseno-f0-icetex` | Retirar ICETEX (D2, lista completa en la sección 1) | `cliente.ts`, `entry.ts`, `entry.css`, `subjects.ts`, `learning-content.ts`, `content/`, `demo/evaluaciones*.ts`, `demo/figuras-*.ts`, `public/esquemas/`, `labs/registry.ts`, `labs/presupuesto/`, `asignaciones.ts`, `main.ts`, pruebas | `grep -ri "icetex\|finanzas\|complementaria\|presupuesto\|valentina r" src public` no devuelve nada; el acceso solo muestra a Andrés y Laura; ESSA funciona igual que antes |
| F1 | `claude/rediseno-f1-tokens` | Paleta, fuente y vidrio (sección 3, paso 1) | `essa-minimal.css` (`:root`), `index.html`, `entry.css`, `supervisor.css` | Acceso, inicio, módulos, módulo, clase (las cuatro partes) y «Mi cuadrilla» se ven con la paleta nueva e Inter, sin nada roto |
| F2 | `claude/rediseno-f2-estructura` | Barra lateral flotante de vidrio, cabecera y acceso con lista agrupada | `template.ts`, `essa-minimal.css`, `entry.ts`, `entry.css` | Coincide con la barra de `Apple-Inicio`; en 375 px la barra pasa arriba sin desplazamiento horizontal |
| F3 | `claude/rediseno-f3-inicio-clase` | Inicio del técnico (`Apple-Inicio`) y clase paginada (`Apple-Clase`) | `demo/home.ts`, `demo/module-page.ts`, `template.ts`, `main.ts` (`showClassPage`), `essa-minimal.css` | Inicio con título grande, tres widgets y dos listas agrupadas; clase en columna de 700 px con selector y paginador flotantes y puntos; la vuelta del laboratorio sigue cayendo en su página |
| F4 | `claude/rediseno-f4-supervisor` | «Mi cuadrilla» (`Apple-Supervisor`) y Sofía Ramírez en los datos | `demo/supervisor.ts`, `demo/supervisor.css`, `demo/datos-ejemplo.ts` | Anillo, error frecuente, barras y lista de seis personas; el resultado real de «Cinco reglas» sigue apareciendo para Andrés |
| F5 | `claude/rediseno-f5-competencias` | Navegación por perfil, perfil de María Suárez y mapa de competencias | `cliente.ts`, `entry.ts`, `template.ts`, `main.ts`, `demo/competencias.ts` (nuevo) y su CSS | Cada perfil ve en el menú solo lo de D3; el mapa reproduce los niveles de `renderVals()` con valores fijos (D4) |
| F6 | `claude/rediseno-f6-pantallas` | Selección, panel de empresa, introducción y laboratorio en equipo (maqueta) | `demo/seleccion.ts`, `demo/panel-empresa.ts`, `demo/introduccion.ts`, `demo/equipo.ts` (nuevos), `main.ts`, `template.ts` | Cada pantalla con su rótulo («Datos de demostración» o «Concepto · Próximamente») y visible solo para su perfil. Si es mucho para un PR, divide en F6a y F6b |
| F7 | `claude/rediseno-f7-landing` | Landing en `/landing/` (sección 5, fila «Landing», y sección 6) | `landing/index.html`, `landing/*.ts`, `landing/*.css`, `vite.config.ts`, `server.mjs`, `entry.ts`, `public/img/` | `npm run build` genera `dist/landing/index.html`; `npm start` sirve `/landing` y `/landing/`; el acceso enlaza a la landing y la landing vuelve a `/` |
| F8 | `claude/rediseno-f8-limpieza` | Retirar las hojas antiguas (sección 3, paso 3) | `main.ts`, `atlas-theme.css`, `subjects-theme.css`, `workspace-theme.css` | Todas las pantallas se ven igual que antes de quitarlas; el laboratorio de electrónica sigue funcionando |

Revisa siempre con Inter, no solo en un Mac.
