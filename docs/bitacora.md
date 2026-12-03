# Bitácora de trabajo

Registro compartido entre Claude Code y Codex. Añade cada entrada al final, sin editar las anteriores. El tablero y las reglas están en [plan-demo.md](plan-demo.md).

Formato:

```text
## AAAA-MM-DD · Agente · Tarea · inicio | fin | bloqueo
- Qué: lo que se hace o se hizo.
- Por qué: el motivo.
- Archivos: los que se tocan.
- Pendiente: lo que queda, lo no probado y lo que necesita de otro agente.
```

## 2026-11-06 · Claude Code · T0 · inicio
- Qué: propuesta de flujo, catálogo y reparto en `docs/plan-demo.md`, con esta bitácora e instrucciones para ambos agentes.
- Por qué: la demo se trabaja con dos agentes y hay que dejar por escrito las tareas para evitar cruces.
- Archivos: `docs/plan-demo.md`, `docs/bitacora.md`, `AGENTS.md`, `CLAUDE.md`, `.gitattributes`, `INTEGRACION_AGENTES.md`.
- Pendiente: aprobar el catálogo y el reparto. T2 aún no ha empezado, y T3 a T8 dependen de ella.

## 2026-11-06 · Claude Code · Voz de la narración · fin
- Qué: cambio de la voz de Salomé a Dalia (`es-MX-DaliaNeural`, ritmo −5 %) en los 44 audios, el script, el respaldo del navegador y la documentación.
- Por qué: el responsable la eligió tras comparar muestras, porque Salomé sonaba robótica.
- Archivos: `public/audio/`, `scripts/generate-narration.mjs`, `src/narration.ts`, `README.md`, `INTEGRACION_AGENTES.md`, `docs/`.
- Pendiente: los MP3 conservan el nombre `salome-*`, sin efecto funcional. Los textos de T5 a T8 deben generarse con esta voz en T9.

## 2026-11-06 · Responsable · T1 · fin
- Qué: aprobación del plan, el catálogo y el reparto de tareas.
- Por qué: es la condición para empezar T2.
- Archivos: `docs/plan-demo.md`.
- Pendiente: siguen abiertas las preguntas de la sección 3 del plan. T3 a T8 no empiezan hasta que T2 esté integrada.

## 2026-11-06 · Claude Code · T2 · inicio
- Qué: separar la estética, el contenido por materia y crear la entrada de laboratorios nuevos, sin cambiar el comportamiento actual.
- Por qué: permitir que T3 a T8 avancen en paralelo sin editar las mismas líneas.
- Archivos: `src/main.ts`, `src/learning-content.ts`, `src/content/`, `src/labs/`, `src/lab-art.ts`, `src/subjects.ts`, `src/template.ts`.
- Pendiente: mientras esta tarea siga en curso, no empezar T3 a T8.

## 2026-11-06 · Claude Code · T2 · fin
- Qué: la estética de circuitos pasó a `src/lab-art.ts`, el contenido a `src/content/` (texto idéntico) y se creó la entrada de laboratorios en `src/labs/`. Electrónica no cambia: 81 pruebas en verde y las mismas 53 llamadas de dibujo.
- Por qué: T3 a T8 pueden avanzar en paralelo sin editar las mismas líneas de `main.ts` ni de `learning-content.ts`.
- Archivos: `src/main.ts`, `src/template.ts`, `src/subjects.ts`, `src/learning-content.ts`, `src/lab-art.ts`, `src/content/`, `src/labs/`, `src/lab-host.test.ts`, `src/subjects.test.ts`.
- Firmas:
  - Laboratorio nuevo: `src/labs/<id>/` exporta `lab:LabModule`, con `mount(context:LabContext):void|Promise<void>` y `unmount():void`. `LabContext` es `{host:HTMLElement;contentId:string;exit:()=>void}`. El módulo crea su propio canvas y motor dentro de `host`, y libera todo en `unmount`.
  - Registro: una línea en `src/labs/registry.ts`, por ejemplo `prensa:()=>import('./prensa').then(m=>m.lab)`.
  - Lectura: una entrada en `src/content/<materia>.ts` con `labId:'prensa'`. Su id se agrega a `previewContentIds` de la materia en `src/subjects.ts`.
  - Materia nueva o con laboratorio: `status:'available'`, `laboratoryIds:[]` y `previewContentIds:[...]`. Sin `labId`, la lectura aparece como «En preparación».
  - Estética de circuitos: `createLabArt(scene,tableRoot)` devuelve `{material,label,decorate,partVisual,ledLenses,red,metal,teal}`.
- Pendiente: T3 a T8 pueden empezar cuando se integre este PR. WebXR no forma parte de la entrada: cada laboratorio lo maneja por su cuenta. Una materia sin ilustración en `src/subject-art.ts` usa la ilustración genérica hasta que T3 la agregue. La prueba en navegador usó un laboratorio temporal, porque todavía no hay ninguno registrado.

## 2026-11-06 · Claude Code · T2 · integrada
- Qué: PR #3 integrado en `main`; T2 queda hecha.
- Por qué: desbloquea T3 a T8.
- Archivos: `docs/plan-demo.md`.
- Pendiente: T3, T5 y T7 pueden empezar con Codex, cada una en su carpeta y rama. Claude Code sigue con T4 y T6.

## 2026-11-06 · Claude Code · T4 · inicio
- Qué: dar a la mesa de circuitos el aspecto de un laboratorio real: entorno, banco de trabajo e instrumentos, sin cambiar la lógica ni la interacción.
- Por qué: credibilidad ante el cliente; la funcionalidad ya está validada.
- Archivos: `src/lab-art.ts`, `src/circuit-charts.ts`, entorno de la escena.
- Base: `f8dbe0a`; rama `claude/t4-estetica`, carpeta `laboratorio-vr-claude-t4`.
- Pendiente: no se tocan `template.ts`, el CSS del portal, `circuit.ts` ni `class-engine.ts`.

## 2026-11-06 · Claude Code · T4 · fin
- Qué: la mesa de circuitos ahora está en un laboratorio: banco de madera con patas y estante, sala con ventana, banco de instrumentos (osciloscopio, fuente, multímetro), pizarra con un circuito, estantería de componentes y pedestal para el monitor de gráficas.
- Por qué: credibilidad ante el cliente; la funcionalidad no cambia.
- Archivos: `src/lab-environment.ts` (nuevo), `src/lab-art.ts` (llama al entorno y lo devuelve como `environment`), `src/main.ts` (una línea: apaga `environment` en VR).
- Firma: `createLabEnvironment(scene,labRoot,tableRoot,material)` devuelve el nodo `room`. Los sólidos se fusionan por material para limitar las llamadas de dibujo.
- Pendiente: en VR solo se conserva el marco de madera; la sala se apaga para cuidar el rendimiento de las Quest. No se probó en Quest (T10). Los letreros de seguridad y el rótulo del laboratorio quedan tapados por el monitor en la vista por defecto.

## 2026-11-06 · Claude Code · T4 · integrada
- Qué: PR #4 integrado en `main`; T4 queda hecha.
- Por qué: cierra la mejora visual del laboratorio de circuitos.
- Archivos: `docs/plan-demo.md`.
- Pendiente: probar en Quest (T10). Para la proyección usar «Ocultar paneles», que deja ver toda la sala.
## 2026-11-06 · Codex · T3 · inicio
- Qué: mejorar el portal académico y explicar el recorrido de aprendizaje para la presentación.
- Por qué: mostrar una plataforma para universidad y empresa, con lectura antes de la práctica.
- Archivos: `src/template.ts`, `src/subjects-theme.css`, renderizado del catálogo si es necesario.
- Base: `f8dbe0a`; rama `codex/t3-portal`, carpeta `laboratorio-vr-codex`.
- Pendiente: T5 y T7 después de esta entrega. No se modifican los archivos de T4 ni T6.

## 2026-11-06 · Codex · T3 · fin
- Qué: portal con recorrido de aprendizaje, contexto universidad/empresa, orientación del catálogo, propuestas rotuladas Concepto y etapas visibles en la lectura. El número de secciones se obtiene del contenido real.
- Por qué: facilitar la primera visita y explicar el paso de teoría a práctica sin cambiar el diseño aprobado ni los simuladores.
- Archivos: `src/template.ts`, `src/subjects-theme.css`, `src/main.ts` (presentación del catálogo y lectura). Evidencia en `docs/evidencia-t3/` de la rama `codex/t3-portal`.
- Validación: npm test, 81 pruebas superadas; npm run build correcto, con advertencia existente de tamaño. Revisión PC de inicio → materia → lectura → preparación y regreso; sin errores de consola.
- Pendiente: revisión e integración de la rama; no probado en Quest real. T5 y T7 siguen pendientes. No se modificaron audios, modelos ni archivos de T4/T6.

## 2026-11-06 · Codex · T3 · ajuste visual solicitado
- Qué: sustituir la estructura editorial por un portal inspirado en las capturas de Cloudflare: navegación lateral, barra superior, búsqueda amplia, tarjetas compactas y tipografía sans serif. Se conservan crema, terracota y los acentos cálidos.
- Archivos: `src/workspace-theme.css`, `src/template.ts`, `src/main.ts` (navegación del catálogo); capturas en `docs/evidencia-t3/`.
- Validación: compilación correcta; 81 pruebas superadas; inicio, materia y lectura revisados en PC, sin errores de consola.
- Pendiente: revisión e integración de T3. Quest real no probado. No se añadieron cuentas, métricas ni servicios ficticios.

## 2026-11-06 · Codex · T3 · integrada localmente
- Qué: T3 incorporada a main local, sobre T4, sin cambios en archivos de T6 ni en la configuración de Claude.
- Validación: 81 pruebas y compilación correctas en la revisión combinada.
- Pendiente: publicación en GitHub y PR, bloqueados por revisión automática de permisos de envío externo. La integración local no equivale a despliegue. Quest real pendiente.

## 2026-11-06 · Claude Code · T6 · inicio
- Qué: laboratorio de capacitación industrial: bloqueo y etiquetado de una cinta transportadora (avisar, apagar, aislar, bloquear, liberar energía, verificar), con VR en vivo y una lectura previa.
- Por qué: mostrar la oferta a empresas y el uso de gafas; es el primer laboratorio sobre la entrada de T2.
- Archivos: `src/labs/industrial/`, `src/content/industrial.ts`, una línea en `src/labs/registry.ts`, una línea en `src/learning-content.ts` y la materia en `src/subjects.ts`.
- Base: `abf294d`; rama `claude/t6-industrial`, carpeta `laboratorio-vr-claude-t6`.
- Pendiente: el contenido de seguridad es didáctico y debe revisarlo una persona con criterio técnico antes de presentarse. No se tocan los archivos de T3, T5 ni T7.

## 2026-11-06 · Claude Code · T6 · fin
- Qué: nueva materia «Capacitación industrial» con la práctica de bloqueo y etiquetado de una cinta transportadora (avisar, apagar, aislar, bloquear, liberar energía, verificar) y su lectura previa. Incluye el concepto «Puesta en marcha segura de un torno». Funciona en pantalla y tiene entrada a VR en vivo.
- Por qué: mostrar la oferta a empresas y el uso de gafas; es el primer laboratorio real sobre la entrada de T2.
- Archivos: `src/labs/industrial/` (`procedure.ts` lógica pura, `scene.ts` escena, `xr.ts` VR, `index.ts` módulo, `industrial.css`), `src/content/industrial.ts`, `src/loto-procedure.test.ts`, una línea en `src/labs/registry.ts`, una en `src/learning-content.ts` y la materia en `src/subjects.ts`.
- Cómo se hizo: el laboratorio usa su propio lienzo y motor dentro del `host`, y un único mecanismo de selección (`POINTERPICK`) para ratón y para el láser de las Quest. El tablero de pasos es una textura dentro de la escena, así que se lee igual en VR. La lógica del procedimiento (`attempt`, `nextStep`) es una función pura con 7 pruebas.
- Pendiente:
  - La VR no se probó en gafas (T10, requiere HTTPS). En escritorio la entrada a VR queda desactivada con un mensaje.
  - El contenido de seguridad es didáctico: debe revisarlo una persona con criterio técnico antes de presentarse.
  - Para T3: la tarjeta de la materia industrial usa la ilustración genérica de electrónica; hace falta una en `subject-art.ts` y `platform-art.ts`.
  - Para T9: la lectura y los mensajes del laboratorio no tienen audio; son texto.

## 2026-11-06 · Claude Code · T6 · integrada
- Qué: PR #5 integrado en `main`; T6 queda hecha.
- Por qué: la oferta a empresas ya se puede mostrar.
- Archivos: `docs/plan-demo.md`.
- Pendiente: probar la VR en gafas (T10); revisión técnica del contenido de seguridad; ilustración de la materia (T3); audios (T9).

## 2026-11-06 · Claude Code · T0 y T11 · borrador de diapositivas
- Qué: presentación de 11 diapositivas en 4 secciones (visión, guion de la demo, resumen del proyecto, cierre), con notas del orador y dos capturas reales. Enlace (privado, solo el responsable): https://claude.ai/artifact/JCQPu4oHYaPqN2Jv34days
- Por qué: fijar el esquema que orienta la demo (T0) y adelantar el material de T11.
- Archivos: ninguno del repositorio; la presentación vive en el artefacto.
- Pendiente (T11, tras T10): sustituir las capturas por otras en alta resolución y añadir el portal cuando T3 termine; rellenar los corchetes (nombre, fecha, contacto, laboratorios reales, piloto y resultado de la prueba en Quest); ajustar la tarjeta de fluidos cuando se integre T7; ajustar la decisión que se pide, que el plan deja abierta. Las cifras del problema no se inventaron: sustituir por datos del cliente si los hay.

## 2026-11-06 · Codex · T5 · inicio
- Qué: ampliar las cuatro lecturas de electrónica con conceptos, ejemplos, predicciones y preparación de la práctica.
- Por qué: acompañar a estudiantes sin conocimientos previos antes del entorno 3D.
- Archivos: `src/content/electronica.ts`.
- Rama y carpeta: `codex/t5-lecturas`, `laboratorio-vr-codex-t5`, desde origin/main.
- Pendiente: revisión de contenidos y navegador, pruebas y compilación. Audios reservados para T9; no se modifican pasos del laboratorio.

## 2026-11-06 · Codex · T5 · fin
- Qué: cuatro lecturas ampliadas (21 secciones en total) con objetivos, conceptos para principiantes, ejemplos numéricos, errores frecuentes, predicciones con respuesta y preparación de la práctica. Tiempo de lectura separado del tiempo de laboratorio.
- Archivos: `src/content/electronica.ts`; evidencia `docs/evidencia-t5/lectura-ohm.png` en la rama codex/t5-lecturas.
- Validación: npm test (88 pruebas), npm run build correctos. Las cuatro lecturas y sus accesos a práctica revisados en PC, sin errores de consola. Ley de Ohm enlaza con preparación y conserva inicio manual. Ejemplos contrastados con los valores y objetivos de las clases existentes.
- Pendiente: revisión e integración de T5. No se tocaron src/classes/, audios, manifiesto ni simuladores. Las lecturas son texto, sin nueva narración; cualquier locución adicional corresponde a T9. No probado en Quest real.

## 2026-11-06 · Codex · T5 · ilustraciones
- Qué: por petición del responsable, añadir esquemas SVG locales a las lecturas de electrónica.
- Archivos: `src/content/electronics-drawings.ts`, CSS asociado y conexión mínima en el render de lectura de `src/main.ts`.
- Por qué: explicar camino cerrado/abierto, resistencia, serie/paralelo, cable ausente y polaridad LED. La ampliación a main.ts responde a la petición explícita de mostrar dibujos en la lectura; no cambia el runtime.
- Pendiente: comprobación visual y validación.

## 2026-11-06 · Codex · T5 · ilustraciones verificadas
- Qué: ocho figuras SVG con pie explicativo y descripción accesible, sin servicios externos ni cambios al modelo. Revisión visual de Ohm y LED y navegación de las figuras de paralelo y cable ausente.
- Validación: 88 pruebas superadas; compilación correcta. Revisada la correspondencia de polaridad de la fuente y del LED. Captura en docs/evidencia-t5/ilustraciones.png.
- Pendiente: revisión e integración de T5, sin publicación externa.

## 2026-11-06 · Claude Code · T8 · inicio
- Qué: lecturas reales de los tres conceptos del catálogo: péndulo simple (mecánica), caudal y Bernoulli (fluidos) y puesta en marcha segura de un torno (industrial). Hoy son esqueletos con «Propuesta de contenido» y duración «Por definir».
- Por qué: mostrar amplitud sin inventar laboratorios; cada concepto se enseña de verdad y se rotula como «Concepto».
- Archivos: `src/content/mecanica.ts`, `src/content/industrial.ts` (solo la lectura del torno, que es mía de T6), `src/content/fluidos-conceptos.ts` (nuevo, para no tocar `fluidos.ts` de T7), una línea en `src/learning-content.ts`, el id de Bernoulli en `previewContentIds` de fluidos en `src/subjects.ts`, y `src/concept-content.test.ts`.
- Base: `6ea6203`; rama `claude/t8-conceptos`, carpeta `laboratorio-vr-claude-t8`.
- Pendiente: no se toca `src/content/fluidos.ts` ni `src/content/electronica.ts`. T7 (Codex) añadirá su propio id a la misma lista de fluidos en `src/subjects.ts`: el conflicto, si lo hay, es de una línea.

## 2026-11-06 · Claude Code · T8 · fin
- Qué: tres lecturas de concepto con contenido real, de unos 6 minutos, cinco secciones cada una y un cierre rotulado «Concepto: qué falta para un laboratorio». Péndulo simple (`T = 2π√(L/g)`), caudal y Bernoulli (`A₁ · v₁ = A₂ · v₂` y `p + ½ρv² + ρgh`) y puesta en marcha segura de un torno. Los ejemplos numéricos están calculados a mano (1 m en la Tierra ≈ 2.0 s, en la Luna ≈ 4.9 s; de 1 a 4 m/s en agua la presión baja 7.5 kPa).
- Por qué: mostrar amplitud sin inventar laboratorios; cada tarjeta enseña algo de verdad y dice que es un concepto.
- Archivos: `src/content/mecanica.ts`, `src/content/fluidos-conceptos.ts` (nuevo), la lectura del torno en `src/content/industrial.ts`, una línea en `src/learning-content.ts`, el id de Bernoulli en la lista de fluidos de `src/subjects.ts` y `src/concept-content.test.ts` (4 pruebas).
- Para T7 (Codex): no se tocó `src/content/fluidos.ts`. La tarjeta «Presión en un depósito» (`fluidos-presion`) sigue como esqueleto con duración «Por definir»; T7 la sustituye por la lectura de la prensa hidráulica. Al añadir su id a `previewContentIds` de fluidos en `src/subjects.ts` puede haber un conflicto de una línea con el de Bernoulli.
- Pendiente: el contenido del torno es didáctico y debe revisarlo una persona con criterio técnico. Los conceptos no tienen audio (T9 decide si los narra). Si sobra tiempo, el péndulo es el candidato a práctica corta.

## 2026-11-06 · Claude Code · T8 · integrada
- Qué: PR #8 integrado en `main`; T8 queda hecha.
- Por qué: el catálogo ya muestra tres conceptos con contenido real.
- Archivos: `docs/plan-demo.md`.
- Pendiente: revisión técnica del contenido del torno; T7 (Codex) sustituye «Presión en un depósito»; T9 decide si narra los conceptos.

## 2026-11-06 · Claude Code · Clase visual de fluidos y mecánica · inicio
- Qué: ilustraciones animadas dentro de las lecturas de concepto de mecánica (péndulo) y fluidos (caudal y Bernoulli), para que el cliente vea algo en movimiento aunque todavía no haya laboratorio. No son un simulador y se rotulan como ilustración.
- Por qué: petición del responsable: una clase de cada materia que se vea en la presentación, sin laboratorio por ahora. Reutiliza el mecanismo de dibujos de T5.
- Archivos: `src/content/concept-drawings.ts` (SVG puro), `src/content/concept-figure.ts`, `src/content/concept-drawings.css`, `src/concept-drawings.test.ts` y una línea en `src/main.ts` junto a la de T5.
- Base: `752b2bc`; rama `claude/clase-visual-conceptos`, carpeta `laboratorio-vr-claude-t8`.
- Pendiente: no se toca `src/content/fluidos.ts` (T7) ni `src/content/electronics-drawings.ts` (T5).

## 2026-11-06 · Claude Code · Clase visual de fluidos y mecánica · fin
- Qué: siete ilustraciones animadas en las lecturas de concepto. Péndulo (4): una oscilación, largo 1 m frente a 4 m, masa 50 g frente a 500 g, y Tierra frente a Luna. Caudal y Bernoulli (3): caudal `Q = A · v`, continuidad con el agua cuatro veces más rápida en la parte estrecha, y tubo de Venturi con columnas de presión. Cada dibujo lleva el aviso «Ilustración animada: no es un simulador».
- Por qué: que el cliente vea algo en movimiento en mecánica y en fluidos aunque todavía no haya laboratorio.
- Cómo se hizo: los tiempos salen de la física, no de valores puestos a ojo (`period(L,g) = 2π√(L/g)`; velocidad en el tramo estrecho = 4 × la del ancho). Las pruebas comprueban esas proporciones. El movimiento se apaga con «reducir movimiento» del sistema.
- Archivos: `src/content/concept-drawings.ts`, `src/content/concept-figure.ts`, `src/content/concept-drawings.css`, `src/concept-drawings.test.ts` (9 pruebas) y dos líneas en `src/main.ts`, junto a las de T5.
- Para T7 (Codex): para añadir dibujos a su lectura basta una entrada en el mapa `drawings` de `concept-drawings.ts` o su propio módulo con el mismo patrón; `fluidos.ts` no se tocó.
- Pendiente: no se probó en Quest; las lecturas se ven en el navegador de escritorio. El torno no tiene dibujos. Los conceptos siguen sin audio.

## 2026-11-06 · Codex · Desplazamiento VR · inicio
- Qué: movimiento continuo con palanca izquierda y selector Caminar/Teletransporte en la barra espacial, por petición del responsable.
- Archivos: quest-runtime.ts, quest-interface.ts, vr-walking.ts y pruebas, ayuda y documentación Quest.
- Rama: codex/vr-walking; carpeta laboratorio-vr-codex-vr.
- Pendiente: validar reglas de movimiento; prueba en Quest real pendiente. Alcance inicial: runtime compartido de electrónica; los módulos independientes tienen sus propios controles.

## 2026-11-06 · Codex · Desplazamiento VR · fin
- Qué: caminar a 0,75 m/s como máximo con palanca izquierda, orientación horizontal de la mirada, zona muerta y límites de sala/mesa. Selector espacial Caminar/Teletransporte; pausa en catálogo, preparación y sesión no visible.
- Validación: 105 pruebas superadas, incluidos rumbo, diagonal, límites, bloqueo de mesa y tiempo. Compilación correcta; selector visible en vista Quest en PC, sin errores de consola. Evidencia en docs/evidencia-vr/.
- Pendiente: integración de codex/vr-walking. No validado con mandos físicos ni Quest real; la vista PC no emula el movimiento del joystick. Runtime de electrónica; los módulos independientes no se modificaron.

## 2026-11-10 · Claude Code · Plan de la demo para distribución eléctrica
- Qué: nuevo plan [plan-demo-energia.md](plan-demo-energia.md) con objetivo, supuestos, guion de 10 minutos y tablero E0 a E12 repartido entre Sonnet 5.5 y Codex. `plan-demo.md` queda cerrado como historial y `AGENTS.md` apunta al plan nuevo.
- Por qué: la demo universitaria se aprobó y ahora se prepara una demo para una empresa de distribución eléctrica (login, rediseño, realismo y prácticas del sector).
- Cambio de regla propuesto: se permiten usuarios y avances de ejemplo rotulados como «Datos de demostración». Queda sujeto a la aprobación del plan (E0).
- Pendiente: E0 (aprobar el plan y responder fecha, país y normativa, marca, formato, público y experto revisor). Del tablero anterior quedan sin cerrar T5, T7, T9, T10 y T11, y hay cambios sin confirmar de Codex en la carpeta principal; E0 decide qué se descarta.

## 2026-11-10 · Claude Code · Plan reducido para ESSA, demo mañana
- Qué: el plan se reescribe tras conocer los datos. Cliente: ESSA (Colombia). Fecha: mañana, como añadido de unos 5 minutos a una reunión ya programada. Tablero D0–D5: un solo recorrido (login de técnico → lectura de las cinco reglas → práctica en poste con arco al equivocarse → panel del supervisor).
- Por qué: con un día no caben el kit de modelos, la segunda práctica, la evaluación ni la reorganización de `main.ts`. Un contrato común (sección 3 del plan) sustituye a esa reorganización para que los dos agentes no se esperen.
- Decisiones: demo en pantalla; VR solo si se prueba esta noche en las Quest. Sin logo de ESSA salvo permiso. Contenido rotulado como didáctico, pendiente de validar con el RETIE y los procedimientos de ESSA. T5, T7, T9, T10 y T11 suspendidas.
- Pendiente: aprobación del plan; D0 desbloquea D1–D4.

## 2026-11-10 · Claude Code · Plan ESSA: ganchos y despliegue
- Qué: el plan añade dos funciones que el responsable mencionará de viva voz como gancho, sin estar operativas: bloques de video breves dentro de las clases y un editor de clases por bloques (texto, imagen, video, animación) para un rol alto. Nueva tarea opcional D6 con un apoyo visual rotulado «Concepto» para cada una; es la primera en recortarse.
- Despliegue: el responsable confirma que ya hay despliegue en Railway y que la VR funciona en Quest. Cada merge en `main` publica la versión de la demo, así que `main` debe estar siempre presentable. T10 queda cubierta; la práctica nueva (D2) se prueba en gafas en D5.

## 2026-11-10 · Claude Code · D0 Contrato común
- Qué: plan integrado (PR #11). D0 deja en `main` el contrato de la sección 3: materia `distribucion` primera en el catálogo, lectura `distribucion-cinco-reglas` con texto ya presentable (seis secciones, rotulada como didáctica y pendiente de validar con el RETIE y ESSA), y laboratorio `cinco-reglas` registrado que abre una tarjeta «Práctica en preparación».
- Firmas para D1, D2 y D4: `src/labs/cinco-reglas/result.ts` exporta `PracticeResult {contentId, aprobado, errores, segundos, fecha}`, `RESULT_KEY = 'umbral-demo-resultado'`, `saveResult(result)` y `readResult(): PracticeResult | null` (devuelve null si no hay dato o está dañado). El panel de D4 importa `readResult`; D2 llama a `saveResult` al terminar.
- Archivos: `src/subjects.ts` (entrada nueva), `src/learning-content.ts` (una línea), `src/content/distribucion.ts`, `src/labs/registry.ts` (una línea), `src/labs/cinco-reglas/{index.ts,result.ts,cinco-reglas.css}`, `src/distribucion-contract.test.ts` (2 pruebas).
- Validación: 107 pruebas superadas, build correcto; en el navegador la ruta, la lectura y el laboratorio provisional abren sin errores en consola.
- Pendiente para D1 (Codex): la tarjeta de la ruta usa la ilustración por defecto de electrónica; falta su entrada en `subject-art.ts`.

## 2026-11-10 · Claude Code · D2 Práctica de las cinco reglas de oro
- Qué: la práctica `cinco-reglas` sustituye a la tarjeta provisional. Calle con poste de concreto, cruceta, línea trifásica que cruza la calle, cortacircuitos, transformador, camión de la cuadrilla con baliza, casas y sombras. En una lona: EPP, pértiga, tarjeta, detector, equipo de puesta a tierra y conos. Pasos: EPP, cortar (los cortacircuitos se abren), bloquear (tarjeta en el poste), verificar (luz verde en el detector), puesta a tierra (cables en las tres fases) y señalizar (conos y cinta).
- Error del guion: poner a tierra sin verificar dispara el arco (destello en pantalla, núcleo luminoso, chispas, luz, sonido sintetizado y marca en el conductor), detiene la práctica y explica el riesgo. Hay zumbido del transformador mientras la línea está energizada.
- Al terminar: constancia «Datos de demostración» con errores, tiempo y fecha, y `saveResult` guarda el resultado para el panel de D4 (comprobado en `localStorage`).
- Pantalla y VR: un panel HTML grande refleja los pasos porque el tablero 3D no se lee en un proyector; el tablero 3D queda a la izquierda para la VR. Volúmenes de selección invisibles facilitan tocar herramientas finas con ratón o láser.
- Archivos: `src/labs/cinco-reglas/{procedure,scene,sound,index}.ts`, `cinco-reglas.css`, `src/cinco-reglas-procedure.test.ts` (8 pruebas). Reutiliza `enableXR` del laboratorio industrial sin modificarlo.
- Validación: 115 pruebas superadas, build correcto; recorrido completo en el navegador (con error y sin él) sin errores en consola.
- Pendiente: **no probado en Quest** (D5). Dos clics muy seguidos cuentan como doble toque y el segundo se ignora: en la demo, tocar con calma.

## 2026-11-10 · Claude Code · Relevo a Codex
- Qué: D2 integrada (PR #13); D0 y D2 hechas en el tablero. Claude Code se queda sin cuota y Codex continúa solo: [relevo-codex.md](relevo-codex.md) resume el estado, el contrato, lo que falta (D1, D4, D5; D3 y D6 opcionales) y los cuidados. D3 y D5 pasan a Codex. `AGENTS.md` enlaza el relevo.
- Pendiente: D1, D4 y D5 antes de la demo de mañana; D2 sin probar en Quest.

## 2026-11-10 · Codex · D1 inicio
- Entrada de demostración y portal ESSA, autorizados por el responsable. Rama codex/d1-login desde 5fd36a9, carpeta propia.
- Avance D1: selector accesible de perfiles ficticios, cambiar perfil, rótulo ESSA, catálogo enfocado y dibujo de distribución. 115 pruebas pasan. Pendiente revisión visual en navegador y panel D4; no integrado ni desplegado.
- Revisión en navegador PC: acceso técnico, ruta distribución, lectura, apertura de práctica, regreso y cambio a supervisora correctos. Sin errores de consola capturados. Captura en docs/evidencia-d1/entrada.png. D4 pendiente; ambos perfiles acceden por ahora al catálogo. Sin prueba Quest ni despliegue.

## 2026-11-11 · Codex · D1 ajuste visual
- Portal con composición de dashboard según referencias: lateral fija, encabezado compacto, búsqueda amplia, tarjetas de materias y botones azules. Tipografía compacta; blanco y azul claro. Verificado en navegador; compilación correcta antes del ajuste final de especificidad de colores. Sin cambios de lógica ni despliegue.

## 2026-11-11 · Codex · D1 finalizada
- Entrada por perfiles ficticios técnico/supervisora, cambio de perfil, portal ESSA y catálogo enfocado. Diseño final blanco y azul con lateral fija, búsqueda y tarjetas compactas.
- Validación final: 115 pruebas superadas, compilación y git diff --check correctos; portal revisado en navegador, sin errores de consola. Evidencia docs/evidencia-d1/portal-final.png.
- D1 hecha en rama codex/d1-login; integración y despliegue pendientes del responsable. D4 implementará el panel de supervisora; actualmente ambos perfiles acceden al catálogo. No probado en Quest.

## 2026-11-11 · Claude Code · Portal minimalista
- Qué: a petición del responsable, el portal pasa a un diseño sobrio y fácil de usar. Una tipografía (IBM Plex Sans), fondo gris claro, superficies blancas, un solo azul para acciones y lugar actual, y un amarillo de seguridad que solo marca la ruta asignada. Se quitan la búsqueda doble, el titular a dos colores, la ilustración, el bloque «Comprende. Experimenta. Descubre.», la nota de PC, la bienvenida y los consejos de la portada, las etiquetas en mayúsculas y los números duplicados de la lectura. Las rutas son filas con título, descripción, datos y un botón con la acción («Abrir ruta», «Empezar»).
- Textos: «Tu capacitación», «Rutas de capacitación», menú «Capacitación / Rutas / Ayuda · Primeros pasos». En la entrada, sin mayúsculas ni flechas; el botón de perfil muestra el nombre y anuncia «cambiar perfil».
- Archivos: `src/essa-minimal.css` (nuevo, se carga al final), textos en `src/main.ts`, `src/template.ts` y `src/demo/entry.ts` (D1 de Codex, ya integrada), fuente en `index.html`.
- Validación: 115 pruebas, build correcto; revisado en escritorio (1440) y móvil (375, sin desplazamiento horizontal): entrada, portal, ruta y lectura, sin errores en consola. La práctica 3D y el laboratorio de electrónica no cambian.
- Pendiente: D4 y D5. La página «Prepara tu espacio» de electrónica conserva su estilo anterior salvo botones y etiquetas.

## 2026-11-11 · Claude Code · Inicio tipo panel
- Qué: sobre el portal minimalista, el inicio adopta la distribución de referencia que pidió el responsable (panel de administración). Lateral con buscador arriba, iconos de línea y texto más grande. Inicio centrado con píldora «Preparado para ESSA», titular grande y buscador ancho. Debajo, tres columnas con chevrones: «Rutas», «Práctica asignada» (tarjeta de las cinco reglas, marcada en amarillo, con «Empezar» o «Completada · repetir») y «Clases». Al final, «Tu avance» con tres cifras: prácticas completadas, errores y tiempo del último intento.
- «Tu avance» lee el resultado real de la práctica (`readResult` de `src/labs/cinco-reglas/result.ts`) y lleva el rótulo «Datos de esta sesión de demostración». Sin intento, muestra «—».
- El buscador del inicio ahora también encuentra clases, no solo rutas («ohm», «reglas»). El torno sigue oculto.
- Archivos: `src/demo/home.ts` (nuevo), `src/essa-minimal.css`, `src/main.ts` (render del inicio y búsqueda), `src/template.ts` (contenedor `#home-dashboard`, menú).
- Validación: 115 pruebas, build correcto; revisado en escritorio (1440) y móvil (375, sin desplazamiento horizontal). La tarjeta asignada abre la lectura, las filas abren la ruta e «Inicio» vuelve al panel.
- Pendiente: D4 (panel de supervisora, puede reutilizar `.home-stat` y `.home-col`) y D5.

## 2026-11-11 · Claude Code · Panel de cabecera del inicio
- Qué: a petición del responsable, el inicio pierde la píldora «Preparado para ESSA» y gana un panel azul oscuro (#123a56) sin texto encima de «Tu capacitación». Es la base sobre la que se añadirán, poco a poco, elementos que den personalidad a la página. Solo se ve en el inicio; las páginas de ruta conservan su encabezado.
- Archivos: `src/template.ts` (elemento `.home-banner`) y `src/essa-minimal.css`.
- Validación: 115 pruebas, build correcto, revisado en escritorio y sin errores en consola.

## 2026-11-11 · Claude Code · Saludo y ruta en el panel del inicio
- Qué: el panel azul del inicio muestra el perfil («Técnico liniero» o «Supervisora, jefa de cuadrilla»), el saludo («Hola, Andrés» o «Hola, Laura»), la ruta («Tu ruta asignada» o «Ruta de tu cuadrilla: Trabajo seguro en redes de distribución») y un botón blanco «Abrir ruta». Cambia al cambiar de perfil.
- Archivos: `src/demo/home.ts` (`renderBanner`, `renderHome` recibe el rol), `src/main.ts` (pasa `app.dataset.demoRole`), `src/template.ts` y `src/essa-minimal.css`.
- Validación: 115 pruebas y build correctos. Revisado en escritorio y móvil (sin desplazamiento horizontal), con los dos perfiles; el botón abre la ruta. Sin errores en consola.

## 2026-11-11 · Claude Code · Ilustración del poste en el panel
- Qué: a la derecha del saludo, un dibujo de líneas de un poste de distribución con cruceta, aisladores, cables, transformador y una señal de riesgo eléctrico en amarillo de seguridad. Tonos de azul claro sobre el panel; los cables se desvanecen hacia la izquierda. Es decorativo (`aria-hidden`) y se oculta en móvil. El botón «Abrir ruta» pasa debajo del texto.
- Archivos: `src/demo/home.ts` (SVG en línea `POLE`) y `src/essa-minimal.css`.
- Validación: 115 pruebas y build correctos; revisado en escritorio y móvil (sin desplazamiento horizontal) y sin errores en consola.

## 2026-11-11 · Claude Code · Panel del inicio más bajo
- Qué: a petición del responsable, se quita el botón «Abrir ruta» del panel y el panel baja de unos 250 px a unos 150 px en escritorio (dibujo de 250 px de ancho, titular de 28 px, menos relleno). La ruta se sigue abriendo desde la columna «Rutas» y la tarjeta de la práctica asignada.
- Archivos: `src/demo/home.ts` y `src/essa-minimal.css`.
- Validación: 115 pruebas y build correctos; revisado en escritorio y sin errores en consola.

## 2026-11-11 · Claude Code · Inicio con módulos y actividades pendientes
- Qué: a petición del responsable, el inicio muestra de un vistazo lo más relevante. «Módulos activos»: cada módulo asignado con barra de clases completadas («2 de 4 clases») y la siguiente clase con su fecha de revisión. «Actividades pendientes»: las clases asignadas sin terminar, ordenadas por fecha de revisión, con «En N días»; la más próxima va marcada en amarillo. El panel azul resume cuántas hay y la próxima revisión. «Tu avance» cuenta las clases completadas de los módulos asignados.
- Lateral: «Mis módulos» (Trabajo seguro en redes de distribución, Fundamentos eléctricos) y «Módulos abiertos» (Capacitación industrial). En toda la interfaz «ruta» pasa a ser «módulo».
- Datos: `src/demo/asignaciones.ts` (datos de demostración). Las fechas se calculan desde el día en que se abre la página. Las dos primeras clases de electrónica figuran como hechas; las cinco reglas cuentan como hechas solo si la práctica real se aprobó (`readResult`). Prueba en `src/demo-assignments.test.ts`.
- Archivos: `src/demo/home.ts`, `src/demo/asignaciones.ts`, `src/main.ts`, `src/template.ts`, `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos. Revisado en escritorio y móvil (sin desplazamiento horizontal), con y sin la práctica aprobada; el módulo abre su página y la actividad abre la lectura. Sin errores en consola.
- Pendiente: D4 (el panel de la supervisora puede reutilizar `asignaciones.ts`) y D5.

## 2026-11-11 · Claude Code · Títulos del inicio más visibles
- Qué: «Módulos activos» y «Actividades pendientes» pasan a 21 px en negrita, con una línea oscura debajo y un contador azul (2 y 3). Archivos: `src/demo/home.ts` y `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos; revisado en escritorio y sin errores en consola.

## 2026-11-11 · Claude Code · «Tu capacitación» más discreto
- Qué: el titular del inicio baja de 40 px a 22 px y el subtítulo a 14 px, con menos espacio alrededor, para que el foco recaiga en el panel, los módulos activos y las actividades pendientes, que ahora caben en la primera pantalla a 1440×900. Archivo: `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos; revisado en escritorio.
- Ajuste: a 22 px quedó demasiado pequeño; el titular pasa a 30 px (24 px en móvil) y el subtítulo a 15 px. Los módulos y las actividades siguen en la primera pantalla a 1440×900.

## 2026-11-11 · Claude Code · Buscador en la sección «Módulos» y botón en el inicio
- Qué: el inicio deja de mostrar el buscador y ofrece un botón «Ir a mis módulos». El buscador vive en la nueva sección general «Módulos» (filtro `modules` del catálogo), con todos los módulos y búsqueda de módulos y clases. El lateral añade «Módulos» bajo «Inicio», con icono de cuadrícula. El buscador del lateral y Ctrl+K llevan a esa sección.
- Archivos: `src/template.ts`, `src/main.ts` y `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos. Revisado en escritorio: el botón abre «Módulos», «ohm» encuentra la clase y Ctrl+K enfoca el buscador. Sin errores en consola.
- Ajuste: el botón «Ir a mis módulos» pasa al panel azul (blanco, bajo el resumen) y el inicio ya no muestra «Tu capacitación» ni «Elige un módulo…»; el titular queda solo para lectores de pantalla. Todo el inicio cabe en una pantalla a 1440×900. Revisado en escritorio, sin errores en consola.

## 2026-11-11 · Claude Code · Panel azul con el ancho de los paneles
- Qué: la cabecera del inicio tenía un ancho fijo de 1040 px heredado del diseño anterior, más corto que los paneles de abajo. Ahora usa el mismo ancho máximo (1200 px) y el mismo centrado que el resto. Archivo: `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos. Bordes idénticos a 1440 px (280→1392), 1920 px (504→1648) y 375 px (16→359), sin desplazamiento horizontal.

## 2026-11-11 · Claude Code · Login con el diseño del inicio
- Qué: a petición del responsable, la entrada adopta el lenguaje del inicio. A la izquierda, un panel azul oscuro (#123a56) con la marca, «Preparado para ESSA», el titular, los tres pasos numerados y el dibujo del poste. A la derecha, una tarjeta blanca con «Datos de demostración», el título con la misma línea que las secciones del inicio y los dos perfiles como filas con avatar, nombre, cargo y chevrón. En móvil se apilan; el panel pierde los pasos y el dibujo.
- Archivos: `src/demo/entry.ts` y `src/demo/entry.css` (reescrita; ahora concentra todos los estilos del login), `src/demo/pole.ts` (el dibujo, compartido con `home.ts`) y `src/essa-minimal.css` (se quitan las reglas de login que antes lo sobrescribían).
- Validación: 119 pruebas y build correctos. Revisado en escritorio y móvil (sin desplazamiento horizontal); entrar como técnico, reabrir la entrada y cambiar a supervisora funciona. Sin errores en consola.
- Ajuste: el responsable pide no explicar la plataforma en la entrada. El panel deja solo la marca, «Preparado para ESSA», el titular y el dibujo; la tarjeta queda en «Datos de demostración», «Iniciar sesión», una línea («Entra con un perfil de demostración.») y los dos perfiles. Se quitan la frase de apoyo, los tres pasos y la nota final.
- Ajuste según boceto del responsable: el login pasa a ser un único panel centrado con bordes redondeados. Arriba, una franja azul oscura con «umbral / labs», «Preparado para ESSA» (texto, no logo: no tenemos permiso para usar el de ESSA) y el dibujo del poste. Debajo, «Iniciar sesión» con subrayado azul, «Selecciona tu perfil de acceso.», los dos perfiles con borde azul, avatar y chevrón, y la etiqueta «Datos de demostración». Revisado en escritorio y móvil; entrar y cambiar de perfil funciona.

## 2026-11-11 · Claude Code · Página de módulos rediseñada
- Qué: a petición del responsable, la sección «Módulos» adopta el lenguaje del inicio. Arriba, el título «Módulos» y el buscador a todo el ancho (sin rótulo ni subtítulo). Debajo, «Mis módulos» y «Módulos abiertos», con línea y contador, en tarjetas de dos columnas: las propias muestran descripción, «N de M clases completadas», barra de avance y la siguiente clase con su fecha de revisión; las abiertas, descripción y número de clases con práctica en 3D. Al buscar, la lista se sustituye por «Resultados» con el mismo estilo de título.
- Archivos: `src/demo/modules.ts` (nuevo), `src/main.ts` (clases `modules-view` y `modules-on`, título «Resultados»), `src/template.ts` (contenedor `#modules-dashboard`) y `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos. Revisado en escritorio (título, buscador, tarjetas y resultados alineados de 280 a 1392 px a 1440) y móvil (una columna, sin desplazamiento horizontal); la tarjeta abre el módulo, la búsqueda encuentra clases y el inicio no cambia. Sin errores en consola.
- Ajuste (Claude Code): bajo «Módulos» se muestra una línea, «Revisa tu avance y los módulos disponibles.» (texto del responsable), a 15 px en gris. El inicio y las páginas de cada módulo no cambian.

## 2026-11-11 · Claude Code · Clases de un módulo rediseñadas
- Qué: a petición del responsable, la página de cada módulo adopta el lenguaje del inicio. Arriba, la ruta «Módulos / nombre» (ahora vuelve a la lista de módulos, no al inicio), el título y una línea de descripción; sin rótulo ni buscador. Debajo, un resumen: en los módulos propios, «N de M clases completadas», barra y próxima revisión; en los abiertos, número de clases y «Módulo abierto». Luego «Clases» con contador y las clases en orden, numeradas: cada fila lleva título, descripción de una línea, datos (pasos, duración, nivel) y estado a la derecha («Completada · Repasar», «Revisión 16 nov · En 5 días» o «Disponible»). Las completadas llevan una marca; la siguiente va resaltada en amarillo. El banco de electrónica aparece aparte, como «Práctica libre».
- Archivos: `src/demo/module-page.ts` (nuevo), `src/main.ts` (clases `module-view` y `module-on`, la ruta lleva a «Módulos»), `src/template.ts` (contenedor `#module-dashboard`, texto «Módulos» en la ruta) y `src/essa-minimal.css`.
- Validación: 119 pruebas y build correctos. Revisado en escritorio y móvil (sin desplazamiento horizontal) con los tres módulos; una clase abre su lectura y la ruta vuelve a «Módulos». Sin errores en consola.

## 2026-11-11 · Claude Code · Página de clase: video, explicación, laboratorio y evaluación
- Qué: a petición del responsable, cada clase sigue cuatro partes numeradas, con accesos directos arriba. 1) Video del tema: por ahora, un espacio 16:9 azul oscuro con el título y «próximamente» (no reproduce nada). 2) Explicación: los apartados de lectura con sus imágenes; «Las cinco reglas de oro» no tenía ninguna y recibe cuatro esquemas sencillos (corte visible y bloqueo, verificación por fase, puesta a tierra a ambos lados, zona señalizada). 3) Laboratorio: tarjeta con el título, una línea y «Ir al laboratorio». 4) Evaluación: tres preguntas de opción múltiple por clase, sacadas de su propia lectura; «Comprobar respuestas» marca cada una como correcta o incorrecta con su explicación, y solo se aprueba con todas bien. «Intentar de nuevo» reinicia. El resultado se guarda en el navegador. En distribución se avisa que las preguntas deben validarse con el RETIE y los procedimientos de ESSA. Se quitan la ruta de tres pasos, la ficha lateral y el pie anteriores.
- Archivos: `src/demo/class-page.ts` (video y evaluación), `src/demo/evaluaciones.ts` (preguntas y calificación), `src/demo/figuras-distribucion.ts` (esquemas), `src/demo-evaluations.test.ts` (3 pruebas), `src/template.ts`, `src/main.ts` y `src/essa-minimal.css`.
- Validación: 122 pruebas y build correctos. Revisado en escritorio y móvil (sin desplazamiento horizontal) con «Cinco reglas» y «Ley de Ohm»; evaluación con fallos y aprobada, reinicio, y el botón abre el laboratorio.
- Pendiente: el video real; validar con ESSA las preguntas y los esquemas de distribución.
- Ajuste (Claude Code): el responsable pidió buscar librerías de esquemáticos y eligió SVG generados de antemano. Los cuatro esquemas de «Las cinco reglas de oro» se dibujan ahora con Schemdraw (Python, símbolos eléctricos estándar: seccionador, voltímetro, tierra) desde `scripts/esquemas.py` y se sirven como imágenes desde `public/esquemas/`. La página no suma dependencias; para regenerarlos: `pip install schemdraw` y `python scripts/esquemas.py`. `src/demo/figuras-distribucion.ts` solo enlaza las imágenes. 122 pruebas y build correctos; revisado en escritorio.
- Ajuste (Claude Code): el responsable pide tono de capacitación profesional. Las clases de la demo (cinco reglas, bloqueo y etiquetado, Ley de Ohm, paralelo, diagnóstico de fallas y LED) pasan de tutear al lector a un registro impersonal: cada una abre con «Objetivo de la clase» (qué hace el participante al terminar), los ejemplos se presentan como «Caso típico de accidente», «Error frecuente» o «Resultado esperado», y el cierre lista las actividades de la práctica numeradas. Dos títulos cambian: «Encuentra el fallo» → «Diagnóstico de fallas en circuitos» y «Enciende un LED» → «Polarización de un LED» (también en el laboratorio). La página de clase y la evaluación usan el mismo tono («Verificación de conocimientos», «No aprobada… Revise las explicaciones y repita la evaluación», «Repetir evaluación»). Archivos: `src/content/{distribucion,industrial,electronica}.ts`, `src/classes/{find-fault,led}.ts`, `src/demo/{class-page,evaluaciones}.ts`, `src/main.ts`, `src/template.ts`. 122 pruebas y build correctos; revisado en escritorio.

## 2026-11-11 · Claude Code · Pulido de los laboratorios tras la revisión
- Qué: el responsable aprobó corregir los hallazgos de la revisión de laboratorios. (1) Tono profesional en las prácticas: instrucciones en infinitivo («Abrir los tres cortacircuitos…»), «Correcto.» / «Error de secuencia.» / «Paso siguiente:», mensaje de arco impersonal; descripciones de las clases de electrónica, banco libre y pantalla previa («Preparación del espacio», «Contenido de la práctica», «Desarrollo de la práctica»); cabecera del laboratorio de circuitos («Módulos › Fundamentos eléctricos › Laboratorio de circuitos»). (2) Bloqueo y etiquetado gana el panel lateral de pasos y la constancia final, con los mismos estilos que «Cinco reglas»; la cámara se encuadró un poco a la derecha para que el panel no tape el intercomunicador. La constancia no se guarda: el resultado guardado pertenece a «Cinco reglas», que alimenta el módulo asignado y el panel del supervisor (D4). (3) La válvula de purga tiene un disco invisible que recibe el clic en toda la rueda (antes solo respondía el borde del aro).
- No se cambió: los pasos y títulos de la guía de electrónica, porque tienen narración grabada y dejarían de coincidir con el audio.
- Archivos: `src/labs/cinco-reglas/{procedure,index}.ts`, `src/labs/industrial/{procedure,index,scene}.ts`, `src/classes/*.ts`, `src/laboratories.ts`, `src/main.ts`, `src/template.ts`.
- Validación: 122 pruebas y build correctos. Bloqueo y etiquetado recorrido completo en el navegador (6 pasos, válvula por el centro, constancia con 0 errores); descripciones y pantalla previa revisadas.

## 2026-11-11 · Codex · D4 inicio
- Panel de supervisión desde origin/main 513958a, rama codex/d4-supervisor. Cuadrilla ficticia y último resultado local de Andrés, sin inventar historial ni vigencia real.

## 2026-11-11 · Codex · D4 entrega
- Panel de supervisora con cinco integrantes, avance, intentos de ejemplo, errores y constancias rotuladas. Andrés usa readResult y muestra último resultado local, sin inventar historial. Resumen y botón actualizar.
- Validación: 124 pruebas; build correcto; revisión de entrada supervisora sin resultado en navegador, sin errores de consola. Pruebas puras cubren resultado aprobado y datos inválidos. Evidencia docs/evidencia-d4/.
- Pendiente: ensayo completo práctica → supervisora (D5), Quest y despliegue. Rama codex/d4-supervisor sin integrar.
- Ajuste solicitado: seguimiento trasladado a «Mi cuadrilla», sección lateral visible para supervisora. Inicio conserva resumen y módulos. Revisadas ambas vistas en navegador. Compilación correcta.
- Integración preparada: 124 pruebas superadas tras separar Mi cuadrilla; compilación y revisión visual correctas. Publicación por PR; fusión y despliegue pendientes de confirmación explícita del responsable.

## 2026-11-11 · Claude Code · C0 contrato para más módulos y clases
- Qué: el responsable pidió añadir módulos y clases en paralelo con Codex. Plan y reparto en `docs/plan-clases.md`: 15 clases nuevas en dos módulos nuevos («Operación y mantenimiento de la red», «Atención al usuario y medida») y en los existentes de distribución y fundamentos. Claude: distribución y operación; Codex: medida y fundamentos.
- Contrato: las 15 clases quedan registradas en `src/subjects.ts` con fichas provisionales en `src/content/{distribucion,operacion,medida,fundamentos}.ts`. Una clase se ve solo cuando tiene evaluación o laboratorio, y un módulo sin clases visibles no se lista: el portal desplegado no cambia hasta que cada agente entregue su contenido. Evaluaciones e imágenes separadas por módulo (`src/demo/evaluaciones-*.ts`, `src/demo/figuras-*.ts`, ayudante común `src/demo/figura.ts`) para que nadie edite archivos del otro.
- Resultados: `saveResult` guarda un mapa por clase (`umbral-demo-resultados`, `resultFor`); `umbral-demo-resultado` sigue siendo solo de «Cinco reglas» para el panel de D4, y los resultados guardados antes del cambio siguen contando. Una clase asignada se completa con su laboratorio aprobado o, si no tiene laboratorio, con su evaluación aprobada (`umbral-demo-evaluaciones`). El técnico tiene asignados distribución, operación y fundamentos, con fechas de revisión para las clases nuevas.
- Textos: los módulos cuentan «N clases» en vez de «clases con práctica en 3D»; las clases sin laboratorio muestran «Lectura y evaluación» y «La práctica en 3D de esta clase está en preparación.»; la nota RETIE de la evaluación se extiende a operación y medida.
- Validación: 131 pruebas y build correctos. En el navegador el inicio de Andrés queda igual (2 módulos, 3 pendientes) y un resultado antiguo de «Cinco reglas» sigue contando.
- Pendiente: merge del responsable; después, contenido de cada agente según el plan.

## 2026-11-11 · Claude Code · C1 clases de distribución y operación
- Qué: las 8 clases de Claude según `docs/plan-clases.md`, con lectura de 5 secciones en tono profesional, 2 esquemas por clase y evaluación de 3 preguntas. Distribución: equipo de protección personal, distancias mínimas de seguridad, análisis de trabajo seguro y permiso de trabajo, trabajo en alturas. Operación (módulo nuevo): maniobra de cortacircuitos, transformador de distribución, puesta a tierra y su medición, inspección de redes. Las respuestas correctas se reparten entre las opciones para que no sean predecibles.
- Criterio: contenido didáctico, sin valores normativos (distancias, resistencias, clases de guantes); cada clase cierra con «Contenido didáctico de demostración. Debe validarse con el RETIE y los procedimientos de ESSA.»
- Esquemas: 16 SVG nuevos con Schemdraw en `scripts/esquemas.py` → `public/esquemas/`, enlazados en `src/demo/figuras-{distribucion,operacion}.ts`.
- Archivos: `src/content/{distribucion,operacion}.ts`, `src/demo/evaluaciones-{distribucion,operacion}.ts`, `src/demo/figuras-{distribucion,operacion}.ts`, `scripts/esquemas.py`, `public/esquemas/`, tablero de `docs/plan-clases.md`.
- Validación: 131 pruebas y build correctos. En el navegador: Andrés ve 3 módulos activos y 10 actividades; «Puesta a tierra» muestra sus esquemas y, al aprobar la evaluación, el módulo de operación pasa a «1 de 4» con la clase completada.
- Pendiente: los laboratorios 3D de las clases marcadas con ★ (equipo de protección, distancias, cortacircuitos); validación de contenidos con ESSA.

## 2026-11-11 · Claude Code · Laboratorio de maniobra de cortacircuitos
- Qué: el responsable aprobó hacer el laboratorio 3D de «Maniobra de cortacircuitos con pértiga». Diez pasos en tres grupos: preparación (orden de maniobra, equipo de protección, inspección de la pértiga, posición a un lado del eje), apertura L2 → L1 → L3 y cierre L3 → L1 → L2, igual que el esquema de la clase. Una veleta indica que el viento sopla hacia L1. Errores: situarse bajo el eje, operar un fusible sin terminar la preparación y operar la fase equivocada (arco con chispas y destello; la práctica sigue). Al terminar muestra la constancia y guarda el resultado por clase (`resultFor`); el panel de supervisión no cambia, porque sigue leyendo solo «Cinco reglas».
- Diseño: se copió el patrón de `src/labs/cinco-reglas/` (procedimiento puro con pruebas, escena propia, panel lateral y constancia con los mismos estilos) sin generalizar código; se reutilizan el sonido, `saveResult` y la hoja de estilos de «Cinco reglas». Sin botón de VR: hoy no se usan gafas.
- Texto: la clase explica el orden de las laterales según el viento («primero aquella hacia la que sopla el viento»).
- Archivos: `src/labs/cortacircuitos/{procedure,scene,index}.ts`, `src/cortacircuitos-procedure.test.ts`, `src/labs/registry.ts` (una línea), `src/content/operacion.ts`.
- Validación: 140 pruebas y build correctos. Recorrido completo en el navegador: errores de posición y de fase con arco, maniobra completa con constancia, resultado guardado y módulo de operación en «1 de 4».
- Pendiente: laboratorios de equipo de protección y de distancias; modo VR de este laboratorio.

## 2026-11-11 · Claude Code · Laboratorio de inspección del equipo de protección
- Qué: el responsable aprobó el laboratorio 3D de «Equipo de protección personal y su inspección». En un banco de la base de la cuadrilla hay seis elementos: tres pares de guantes dieléctricos, guantes protectores de cuero, casco y careta. Cada uno se selecciona en la escena o en el panel, muestra sus hallazgos de la revisión visual y se declara «Apto» o «Retirar». Los guantes se inflan antes de decidir (la animación muestra si conservan el aire). Tres están defectuosos: un poro que solo revela el inflado, un ensayo vencido en la marcación y un casco con fisura.
- Errores: decidir sin inspeccionar, declarar apto un guante sin inflarlo, dejar en servicio un elemento defectuoso y retirar uno en buen estado; cada mensaje explica el riesgo. Constancia al terminar y resultado guardado por clase.
- Diseño: mismo patrón que «Cinco reglas» y cortacircuitos (procedimiento puro con pruebas, escena propia, panel lateral y constancia); estilos propios del panel en `src/labs/epp/epp.css`.
- Archivos: `src/labs/epp/{procedure,scene,index}.ts`, `src/labs/epp/epp.css`, `src/epp-procedure.test.ts`, `src/labs/registry.ts` (una línea), `src/content/distribucion.ts`.
- Validación: 148 pruebas y build correctos. Recorrido completo en el navegador con dos errores; constancia y resultado guardado.
- Pendiente: laboratorio de distancias mínimas de seguridad.

## 2026-11-11 · Claude Code · Laboratorio de distancias mínimas de seguridad
- Qué: el responsable aprobó el laboratorio 3D de «Distancias mínimas de seguridad». Instalación de una luminaria desde la canasta de un camión bajo una red energizada, en cinco pasos: identificar las partes energizadas (aparecen las zonas de peligro y de proximidad alrededor de los conductores), designar al auxiliar como observador, llevar la canasta a la posición correcta (hay tres), cubrir la fase más próxima e instalar la luminaria.
- Errores: actuar antes de identificar la red, mover la canasta sin observador, la posición que invade la zona de peligro (la canasta sube, destello y arco; la práctica sigue), la posición que no alcanza el punto de trabajo y trabajar sin cubierta. Constancia al terminar y resultado guardado por clase.
- Criterio: zonas a escala ilustrativa, sin valores de distancia; así lo indican la escena y la clase.
- Archivos: `src/labs/distancias/{procedure,scene,index}.ts`, `src/distancias-procedure.test.ts`, `src/labs/registry.ts` (una línea), `src/content/distribucion.ts`, tablero de `docs/plan-clases.md`.
- Validación: 156 pruebas y build correctos. Recorrido completo en el navegador con tres errores (invasión, posición lejana, sin cubierta); constancia y resultado guardado.
- Pendiente: modo VR de los laboratorios nuevos; validación de contenidos con ESSA.
## 2026-11-11 · Codex · C2 inicio
- Siete clases de medida y fundamentos en carpeta propia laboratorio-vr-codex-c2, rama codex/c2-medida-fundamentos desde C0. Contenido profesional, evaluaciones y esquemas generados con Schemdraw. Sin laboratorio nuevo en esta entrega.

## 2026-11-11 · Codex · C2 entrega de contenidos
- Siete clases completas: cuatro de medida y tres de fundamentos, seis apartados por clase, 21 preguntas y 14 SVG generados con Schemdraw. Script scripts/esquemas-codex.py; sin dependencia nueva del navegador.
- Validación: 131 pruebas y build correctos. Siete clases abiertas y evaluaciones aprobadas en navegador; evaluación de acometida probada también con 0/3 y reinicio. Laboratorios rotulados en preparación; sin VR ni laboratorio de potencia nuevo.
- Pendiente: revisión técnica del contenido y PR por módulo. Sin integrar.

## 2026-11-12 · Claude Code · Clases de fundamentos llevadas a main
- Qué: el PR #29 de Codex (potencia, corriente alterna, multímetro) se integró en la rama `codex/c2-medida` y no en `main`, así que esas tres clases no estaban desplegadas. Con permiso del responsable se lleva esa rama a `main` sin cambiar el contenido de Codex.
- Conflicto: solo el tablero de `docs/plan-clases.md`; se conservan los estados de Claude y las clases de Codex quedan como «lectura y evaluación (C2)».
- Validación: 156 pruebas y build correctos; las tres clases aparecen en «Fundamentos eléctricos» con sus esquemas y evaluación.
- Pendiente: Codex puede revisar los distractores de las evaluaciones de medida (algunos son poco plausibles, p. ej. «Dos evaluaciones»).

## 2026-11-12 · Claude Code · I0 contrato para la demo de ICETEX
- Qué: la demo de ESSA se presentó con éxito y el responsable tiene reunión con ICETEX el 13 de noviembre. Plan y reparto en `docs/plan-icetex.md`: perfil propio y dos módulos (educación financiera, de Claude, con un simulador de presupuesto; formación complementaria, de Codex).
- Contrato: `src/demo/cliente.ts` define cada cliente (módulos visibles y asignados, perfiles, ilustración, nota de evaluaciones). `?cliente=icetex` abre «Preparado para ICETEX» con el perfil de Valentina Ríos; sin parámetro todo sigue igual que en ESSA. Fichas provisionales, evaluaciones y figuras separadas por agente, como en C0.
- Validación: 161 pruebas y build correctos. En el navegador el acceso y el inicio de ESSA no cambian; con `?cliente=icetex` se ve el acceso y el inicio de Valentina, todavía sin módulos hasta que lleguen las clases.
- Pendiente: merge del responsable; después, clases de cada agente y el simulador.

## 2026-11-12 · Claude Code · I1 educación financiera y simulador de presupuesto
- Qué: las 3 clases de «Educación financiera» para la demo de ICETEX (presupuesto y ahorro, crédito educativo responsable, prevención de fraudes), con 5 secciones, 2 esquemas y 3 preguntas cada una. Cifras ficticias y redondas; sin tasas ni condiciones reales; cierran con «No constituye asesoría financiera».
- Simulador: «Un mes de Valentina» en `src/labs/presupuesto/`. Siete momentos del mes (ingreso, ahorro, plan de gastos, mensaje fraudulento, imprevisto, invitación, cierre) con tres opciones cada uno. Muestra el disponible, el fondo para imprevistos, el estado de la cuota y a dónde va el ingreso; cada error explica su consecuencia y no mueve dinero. Constancia al terminar y resultado guardado por clase. Es 2D, no 3D: la clase lo indica como «Simulador interactivo».
- Portal: `LearningContent.simulator` cambia los textos de la práctica; en ICETEX, las clases sin práctica ocultan la sección de laboratorio.
- Validación: 169 pruebas y build correctos. En el navegador con `?cliente=icetex`: inicio con el módulo y 3 actividades, clase con esquemas y nota de evaluación, simulador completo con 2 errores, constancia, y el inicio pasa a «1 de 3».
- Pendiente: clases de formación complementaria (Codex); brochure de ventas.

## 2026-11-12 · Claude Code · Selector de cliente para administrador
- Qué: el responsable pidió cambiar entre ESSA e ICETEX sin editar la dirección. La tarjeta de acceso tiene abajo un bloque «Administrador · Cliente de la demo» con dos botones (ESSA, ICETEX); al elegir otro cliente se recarga el portal con `?cliente=` y aparecen sus perfiles. Desde el portal se llega con el botón del perfil en la cabecera, que vuelve a abrir el acceso.
- Archivos: `src/demo/cliente.ts` (`clientUrl`), `src/demo/entry.ts`, `src/demo/entry.css`, `src/icetex-plan.test.ts`.
- Validación: 170 pruebas y build correctos; en el navegador el cambio de ESSA a ICETEX abre el acceso y el portal de ICETEX.
- Pendiente: nada para la reunión; el brochure queda en pausa hasta después de ICETEX.

## 2026-11-12 · Claude Code · Paleta profesional del portal
- Qué: el responsable pidió una estética más profesional para la parte web a partir de la paleta, sin tocar los laboratorios. `essa-minimal.css` define ahora todos los colores como tokens `--m-*` (neutros, acento, azul profundo, señal, éxito, error y sombras) y ya no lleva colores sueltos; `entry.css` y `supervisor.css` usan los mismos tokens, con lo que desaparecen los azules propios del panel de supervisor.
- Cambios visibles: tarjetas con sombra muy suave y borde más marcado al pasar el ratón; el lugar actual del menú se tiñe con el acento; la fila «siguiente» usa un tinte azul con la barra amarilla en lugar del fondo amarillo; «Datos de demostración» pasa a una pastilla neutra con un punto amarillo; cifras con números tabulares; títulos de sección con línea fina. Los grises sin contraste suficiente (#8a979d, #7b878d) pasan al gris de texto secundario.
- Limpieza: se borra `cloud-theme.css`, que no se importaba, y se quita de `style.css` la carga de DM Sans, DM Mono y Manrope, que no se usaban.
- No se tocan `src/labs/`, las escenas 3D ni los archivos de Codex.
- Validación: 170 pruebas y build correctos; revisados en el navegador el acceso, el inicio, un módulo, una clase con evaluación, «Mi cuadrilla» y el inicio de ICETEX.
- Pendiente (Codex): sus esquemas usan #24465e y Arial; conviene alinearlos con la tinta #16232b, el acento #1d4f73 e IBM Plex Sans. En ICETEX el menú muestra el título «Módulos abiertos» sin módulos debajo.

## 2026-12-01 · Claude Code · Clase paginada
- Qué: a petición del responsable, la clase deja de ser una página larga con las cuatro partes apiladas y se recorre por páginas: video, un tema de la explicación por página, laboratorio (solo si la clase tiene práctica) y evaluación al final. Barra al pie con «Anterior», «Página N de M» y un botón «Siguiente» que dice adónde lleva («Empezar la explicación», «Siguiente tema», «Ir al laboratorio», «Ir a la evaluación»; en la última página, «Volver al módulo»). La barra de partes de arriba marca la parte actual y las ya vistas, y salta al inicio de cada parte. Las flechas ← → del teclado pasan página, salvo al elegir una respuesta. Avance libre, sin bloqueo por el laboratorio.
- Vuelta del laboratorio: al salir de un laboratorio independiente o volver desde la preparación de electrónica, la clase abre en la página del laboratorio, no en el video.
- Números de parte: siguen las partes que tiene la clase; en ICETEX sin práctica la evaluación es la 3, igual en la barra y en su título, y la barra ya no deja una columna vacía.
- Archivos: `src/demo/class-pages.ts` (lista de páginas, nuevo), `src/class-pages.test.ts`, `src/template.ts` (barra de partes con botones, barra de páginas, contador de tema; se quita el índice oculto `#study-outline`), `src/main.ts` (`openReading(id,start)`, `showClassPage`), `src/essa-minimal.css`.
- Validación: 173 pruebas y build correctos. En el navegador: «Cinco reglas» (9 páginas, laboratorio abierto y cerrado vuelve a la página 8), «Ley de Ohm» (vuelta desde la preparación a la página del laboratorio), «Crédito educativo» de ICETEX (7 páginas, sin laboratorio) y vista móvil sin desplazamiento horizontal. Sin errores en consola.
- Pendiente: el estilo final lo ajusta el responsable a mano. El botón «atrás» del navegador sigue sin pasar páginas (no hay historial por página).

## 2026-12-01 · Claude Code · Clase centrada en pantallas anchas
- Qué: a petición del responsable, la página de clase se centra en el área de contenido cuando la pantalla es ancha; antes quedaba pegada al menú lateral (en 2560 px dejaba 1.320 px libres a la derecha). Mantiene su ancho máximo de 1008 px para que la lectura no se estire.
- Archivos: `src/essa-minimal.css` (`.class-wrap` pasa de `margin:0` a `margin:0 auto`).
- Validación: 173 pruebas y build correctos. Medido en 2560 y 1920 px: la clase queda centrada; acceso, inicio, módulos, módulo, «Mi cuadrilla», preparación de electrónica y laboratorio ya estaban centrados y no cambian.
- Pendiente: nada.

## 2026-12-03 · Claude Code · Rediseño F0: retirada de ICETEX
- Qué: primera fase de `docs/diseno/guia-implementacion.md`. El responsable decidió (D2) que ICETEX finaliza, así que se retira todo su soporte y la demo vuelve a ser solo la de ESSA.
- Retirado: módulos `finanzas` y `complementaria` (contenidos, evaluaciones, figuras y los SVG de presupuesto, crédito y fraudes), simulador `src/labs/presupuesto/` y su línea en `labs/registry.ts`, `demo/graduate.ts`, el perfil de Valentina Ríos, el bloque «Administrador · Cliente de la demo» del acceso (`entry.ts`, `entry.css`), `clientId`/`clientUrl` y el parámetro `?cliente=` (ahora se ignora), las fechas de `asignaciones.ts`, las entradas de `subjects.ts` y las pruebas `icetex-plan.test.ts` y `presupuesto-procedure.test.ts`.
- `cliente.ts` queda con un único cliente (ESSA) y `currentClient()`; en `main.ts` la clase siempre muestra la parte de práctica.
- Se deja `LearningContent.simulator` y sus textos en `main.ts`: ya no lo usa ningún contenido, pero la guía no lo incluye en la retirada.
- Validación: 159 pruebas y build correctos; `grep -ri "icetex|finanzas|complementaria|presupuesto|valentina r" src public` sin resultados. En el navegador (puerto 5200), con `?cliente=icetex` el acceso solo ofrece a Andrés y Laura, «Preparado para ESSA», sin selector de cliente; inicio y módulos de ESSA sin textos de ICETEX; consola sin errores. No se abrió una clase completa en el navegador.
- Pendiente: F1 (tokens y fuente). Dejar de ejecutar en `docs/plan-icetex.md`, que queda como historial.

## 2026-12-03 · Claude Code · Rediseño F1: paleta, fuente y tokens
- Qué: segunda fase de `docs/diseno/guia-implementacion.md`. Los tokens `--m-*` de `src/essa-minimal.css` toman los valores de la paleta de la plataforma (fondo `#f2f2f7`, tinta `#1d1d1f`, acción `#0066cc`, verde `#1f7a35`, rojo `#c41e22`, amarillo `#ffcc00`, panel oscuro `#1c1c1e`) y la pila de fuentes pasa a San Francisco con Inter de respaldo; así todo el portal cambia a la vez, sin crear una paleta paralela.
- Además: se añaden en el mismo `:root` los `--u-*` sin equivalente (relleno, separador, azul, naranja, cian, índigo, morado, sombra de vidrio) para las fases siguientes, `-webkit-font-smoothing:antialiased`, y `index.html` carga Inter (400 a 700) en lugar de IBM Plex Sans y su `theme-color` pasa a `#f2f2f7`. Las dos sombras con color suelto de `essa-minimal.css` y `entry.css` y el aro de la marca amarilla se pasan a negro y amarillo oscuro de la paleta.
- `entry.css` y `supervisor.css` ya usaban solo tokens (y `#fff`), así que no necesitaron más cambios. No se tocan `src/labs/`, las hojas antiguas ni la forma de los componentes (radios, cápsulas, vidrio): eso es F2 en adelante.
- Archivos: `src/essa-minimal.css`, `src/demo/entry.css`, `index.html`.
- Validación: 159 pruebas y build correctos. En el navegador (1024 px del panel y 375 px): acceso, inicio, módulo, clase con evaluación y «Mi cuadrilla»; fuente Inter cargada, fondo `#f2f2f7`, sin desplazamiento horizontal y sin errores en consola. No se comprobó a 1440 px exactos ni en Quest.
- Pendiente: F2 (barra lateral de vidrio, cabecera y acceso). Las hojas antiguas siguen declarando Arial, Georgia y DM Mono hasta F8. La barra de la clase y otros textos pequeños se revisarán de contraste con las formas nuevas.

## 2026-12-03 · Claude Code · Rediseño F2: estructura (barra lateral, cabecera y acceso)
- Qué: tercera fase de `docs/diseno/guia-implementacion.md`. La barra lateral pasa a ser flotante de vidrio (10 px de margen, radio 26, 280 px) con logo, buscador gris, filas de 44 px (activa en azul al 12 %), módulos con cuadrado de color y glifo blanco, y el perfil al pie. La cabecera queda sin fondo ni borde, con el rótulo «Datos de demostración» como cápsula gris. El acceso pasa a tarjeta blanca de radio 28 con los perfiles como lista agrupada (avatares de color, separador de 0,5 px, chevron gris). Incluye el respaldo opaco para navegadores sin `backdrop-filter`.
- Perfil: el botón que reabre el acceso se mueve de la cabecera al pie de la barra, con avatar, nombre y «Preparado para ESSA» (`entry.ts`). En 760 px o menos la barra pasa arriba, con la navegación en fila y sin buscador ni módulos.
- Archivos: `src/essa-minimal.css` (bloque nuevo al final), `src/demo/entry.ts`, `src/demo/entry.css`.
- Decisiones: no se añadieron los botones de notificaciones y ajustes del mockup porque no harían nada; tampoco el enlace «Conocer Umbral Labs» del acceso, que apunta a `/landing/` y llega en F7. Los colores de los cuadrados de módulos rotan por posición (naranja, azul, índigo, verde, cian) y todos llevan el mismo glifo. No se aplicó el vidrio dentro de los laboratorios.
- Validación: 159 pruebas y build correctos. En el navegador: acceso, inicio del técnico, módulos y «Mi cuadrilla» de la supervisora con la barra nueva y el perfil al pie; a 375 px la barra pasa arriba sin desplazamiento horizontal; consola sin errores. No se abrió un laboratorio 3D (la barra sigue oculta con `body.in-lab`) ni se probó en Quest.
- Pendiente: F3 (inicio y clase). La barra de partes y el paginador de la clase siguen con el estilo anterior.

## 2026-12-03 · Claude Code · Rediseño F3: inicio del técnico y clase paginada
- Qué: cuarta fase de `docs/diseno/guia-implementacion.md`.
  - **Inicio** (`demo/home.ts`, reescrito): fecha y título grande («Hola, Andrés»), botón «Continuar clase», tres widgets (anillo con el avance del primer módulo asignado, tarjeta «Próxima práctica» con la imagen del poste y vidrio, y minutos en el laboratorio con barras de la semana) y dos listas agrupadas: «Mis módulos» (icono de color, barra de avance) y «Esta semana» (día y fecha, con «Ver todo» hacia Módulos). Se quita la banda oscura con ilustración y el bloque «Tu avance».
  - **Módulo** (`module-page.ts` sin cambios de código, solo CSS): las clases forman una lista agrupada, con separador de 0,5 px, círculo de estado (verde si completada, azul si es la siguiente) y chevron gris; el resumen del módulo pasa a tarjeta de radio 24.
  - **Clase**: columna de 700 px, título de 44 px y texto de lectura de 21 px; el selector de partes es una cápsula de vidrio pegajosa con la parte actual en blanco y una marca verde en las vistas; el paginador es una cápsula de vidrio flotante centrada en el contenido, con «Anterior», puntos de página (nuevo `#class-dots`, lo llena `showClassPage` desde `classPageList`) y el botón principal. El texto «Página N de M» queda oculto a la vista pero sigue anunciándose (`aria-live`). Laboratorio y evaluación con radios de 24 a 26 px y botones en cápsula.
- Datos de ejemplo: los minutos de la semana (12, 0, 18, 6, 12, 0, 0 = 48 min) son fijos, tomados del mockup, y la tarjeta «Próxima práctica» usa la siguiente actividad pendiente; todo bajo el rótulo «Datos de demostración». El resultado real del último intento de «Cinco reglas» ya no se muestra en el inicio; sigue en «Mi cuadrilla» (F4).
- Imagen: `public/img/3d-cortacircuitos.png` (copia de `comercial/brochure/img/`), recortada por CSS; no se hizo el recorte aparte del mockup.
- Archivos: `src/demo/home.ts`, `src/template.ts`, `src/main.ts` (puntos del paginador), `src/essa-minimal.css` (bloques nuevos al final y una regla borrada, `.home-dashboard svg`), `public/img/3d-cortacircuitos.png`, `--u-indigo-ink` en `:root`. Las reglas `.home-*` antiguas quedan sin uso; se limpian en F8.
- Validación: 159 pruebas y build correctos. En el navegador: inicio del técnico, módulo, las cuatro partes de «Cinco reglas», laboratorio abierto y vuelta a la página 8 de 9 (la del laboratorio), sin errores en consola; a 375 px sin desplazamiento horizontal en inicio, módulo y las cuatro partes de la clase. No se probó en Quest ni el inicio de la supervisora (usa la misma vista con «Tu cuadrilla tiene…»).
- Pendiente: F4 («Mi cuadrilla»). Las reglas numeradas con círculos y la tarjeta de laboratorio del mockup de clase dependen del contenido de cada clase y no se aplicaron.

## 2026-12-03 · Claude Code · Rediseño F4: «Mi cuadrilla» y Sofía Ramírez
- Qué: quinta fase de `docs/diseno/guia-implementacion.md`. «Mi cuadrilla» (`demo/supervisor.ts`, reescrito y `supervisor.css`) sigue el mockup de la supervisora: «Cuadrilla 07 · 6 personas» y título grande, botón «Actualizar resultados» en cápsula, tres widgets (anillo «Con constancia», intentos de práctica con errores explicados, y «Error más frecuente» en naranja), gráfico de 30 días con «22 en 30 días» y la cuadrilla como lista agrupada con avatar de color, intentos y errores, barra de avance y pastilla de estado. Se quita la tabla.
- Datos: Sofía Ramírez entra en `datos-ejemplo.ts` (liniera, 1 intento, 0 errores, constancia vigente), con lo que la cuadrilla tiene las mismas seis personas del mapa de competencias; Julián conserva «Cinco reglas» en curso con 2 errores. Cada fila lleva ahora un tono (`ok`, `warn`, `doing`, `pending`) y un color de avatar; los textos de constancia pasan a «Vigente», «Por vencer», «En curso» y «Pendiente» (el rótulo de demostración ya lo dice la nota). Los avatares usan variantes más oscuras que las del mockup para que las iniciales blancas lleguen a contraste legible.
- Datos fijos: el error más frecuente, los 30 días de prácticas (22 en total) y los ejes de fechas (hoy menos 29, 14 y 0 días) salen de los datos de ejemplo del mockup, no de `localStorage`. Los totales del anillo y de intentos sí se calculan de las seis filas.
- Andrés sigue reflejando el último resultado real guardado: sin resultado aparece «Pendiente»; con un resultado aprobado de 1 error aparece «Con constancia», el anillo pasa de 3/6 a 4/6 y el detalle muestra segundos, fecha y «Resultado de este navegador».
- No se añadieron el selector Semana/Mes/Todo, «Exportar» ni «Crear clase» del mockup (no harían nada) ni chevrons en las filas (no abren nada).
- Archivos: `src/demo/supervisor.ts`, `src/demo/supervisor.css`, `src/demo/datos-ejemplo.ts`, `src/demo-supervisor.test.ts` (prueba nueva de las seis personas). Las reglas `.supervisor-*` antiguas de `essa-minimal.css` quedan sin efecto práctico; se limpian en F8.
- Validación: 160 pruebas y build correctos. En el navegador, como supervisora: seis filas, anillo y totales, con y sin resultado de Andrés; a 375 px sin desplazamiento horizontal; consola sin errores. No se probó en Quest.
- Pendiente: F5 (navegación por perfil, María Suárez y mapa de competencias). El icono de «Mi cuadrilla» en el menú sigue siendo el de inicio.

## 2026-12-03 · Claude Code · Rediseño F5: navegación por perfil y mapa de competencias
- Qué: sexta fase de `docs/diseno/guia-implementacion.md`.
  - **Perfil nuevo:** María Suárez, Desarrollo del talento (`cliente.ts`). El acceso ofrece ya tres perfiles.
  - **Navegación por perfil (D3):** el técnico ve Inicio y Módulos; la supervisora, además, «Mi cuadrilla» y «Mapa de competencias»; María Suárez entra directa al mapa y solo ve esa entrada (el resto del menú se oculta con `#app[data-demo-role="talento"]`). Nuevo valor `competencias` de `catalogueFilter` en `main.ts`, entrada `data-nav-filter="competencias"` en `template.ts` y contenedor `#competencias-dashboard`; si el perfil de talento cae en otra vista, `renderCatalogue` lo devuelve al mapa.
  - **Mapa de competencias** (`demo/competencias.ts`, `competencias.css`): mapa de calor de las seis personas por siete competencias con los niveles fijos de `renderVals()` del mockup (D4, incluida la celda de Andrés en «Cinco reglas», «Domina»), leyenda, recuadro «¿Cómo se calcula cada nivel?» rotulado «Propuesta · por confirmar», detalle de Julián Pérez (brecha crítica en verificar tensión, evolución y plan sugerido) y «Dónde está el riesgo», calculado de los mismos niveles (Distancias 83 %). Cada celda lleva `aria-label` y título con el nivel. El mapa no lee `localStorage`.
  - Los iconos de «Mi cuadrilla» (personas) y del mapa (cuadrícula) se añaden al menú.
- No se añadieron los botones «Exportar» y «Asignar reentrenamiento» ni el selector de cuadrillas del mockup (solo hay datos de la 07 y no harían nada); el título lo dice («Cuadrilla 07»).
- Archivos: `src/demo/cliente.ts`, `src/demo/competencias.ts` y `.css` (nuevos), `src/template.ts`, `src/main.ts`, `src/essa-minimal.css`, `src/demo-supervisor.test.ts` (prueba de los tres perfiles).
- Validación: 161 pruebas y build correctos. En el navegador: cada uno de los tres perfiles con su menú, la supervisora abre el mapa desde su menú, María Suárez entra directa al mapa; a 375 px sin desplazamiento horizontal (el mapa se desplaza dentro de su caja) y consola sin errores. No se probó en Quest.
- Pendiente: F6 (selección, panel de empresa, introducción y laboratorio en equipo), con lo que María Suárez tendrá también el panel y la selección; hoy su inicio es el mapa.

## 2026-12-03 · Claude Code · Rediseño F6a: panel de empresa y selección
- Qué: séptima fase de `docs/diseno/guia-implementacion.md`, partida en dos como permite la guía («si es mucho para un PR, divide en F6a y F6b»). Esta entrega, F6a, son las dos pantallas de María Suárez; F6b (introducción para no técnicos y laboratorio en equipo) queda para el siguiente PR.
  - **Resumen / panel de empresa** (`demo/panel-empresa.ts`): las cuatro soluciones como tarjetas (capacitación con anillo, selección con etapas, pruebas técnicas, introducción), alertas tempranas con su acción (Reentrenar, Programar, Asignar) y «Práctica a toda hora» con las barras por hora (índigo fuera del horario laboral), 31 % fuera de horario y 22 % desde gafas VR. «Ver mapa» y las alertas llevan al mapa de competencias; la tarjeta de selección abre la selección.
  - **Selección** (`demo/seleccion.ts`): vacante «Liniero de redes de distribución», etapas 14 / 9 / 3 / 1, seis candidatos ficticios por puntaje práctico y el detalle de Paola Rincón (puntajes, competencias frente al promedio del grupo, registro de la prueba), con la frase fija «La prueba aporta evidencia; la decisión de contratación la toma el equipo de selección».
  - **Navegación:** María Suárez ve «Resumen», «Mapa de competencias» y «Selección» y entra al resumen; el técnico y la supervisora no ven esas entradas (`catalogueFilter` gana `panel` y `seleccion`; contenedor `#empresa-dashboard`).
- Coherencia con el mapa: la alerta de distancias dice «Cuadrilla 07 · 5 de 6 personas» en lugar de «3 de 5» del mockup, porque el mapa de competencias tiene seis personas y 5 de ellas están en desarrollo o en brecha en distancias. Julián sigue con «2 errores seguidos».
- Datos de ejemplo: todas las cifras (126 de 150, 14 candidatos, 38 por evaluar, 24 no técnicos, barras por hora) y los candidatos son ficticios y llevan el rótulo «Datos de demostración» arriba y en una nota al pie; las filas de candidatos no se pueden abrir (solo hay detalle de la primera).
- No se añadieron «Informe para auditoría», «Nuevo», «Invitar candidatos», «Comparar» ni «Pasar a entrevista» (no harían nada), ni las entradas «Capacitación», «Pruebas técnicas», «Introducción» y «En equipo» del menú del mockup, que no tienen pantalla propia para esta persona.
- Archivos: `src/demo/panel-empresa.ts`, `src/demo/seleccion.ts`, `src/demo/empresa.css` (nuevos), `src/main.ts`, `src/template.ts`, `src/essa-minimal.css` (iconos del menú).
- Validación: 161 pruebas y build correctos. En el navegador, como María Suárez: resumen, «Ver mapa» y tarjeta de selección, selección completa; como técnico y supervisora el menú no cambia; a 375 px sin desplazamiento horizontal en el resumen y la selección; consola sin errores. No se probó en Quest.
- Pendiente: F6b (introducción y laboratorio en equipo), F7 (landing) y F8 (limpieza).

## 2026-12-03 · Claude Code · Rediseño F6b: introducción y laboratorio en equipo
- Qué: segunda mitad de la fase F6 de `docs/diseno/guia-implementacion.md`.
  - **Introducción a la electricidad** (`demo/introduccion.ts`): «Atención al usuario», lección 1 de 5 «De la central hasta la casa del usuario» con el diagrama generación → transmisión → distribución → usuario y barra de avance, y las cuatro lecciones siguientes como lista agrupada. Es la pantalla del iPhone del mockup adaptada al portal (sin marco de teléfono ni barra de pestañas); las lecciones solo se listan, no se abren.
  - **Laboratorio en equipo** (`demo/equipo.ts`): maqueta fija sobre la captura de «Distancias»: participantes con rol y dispositivo (Andrés en gafas VR, Camila y Laura en PC), maniobra repartida en seis pasos (3 de 6) con la nota de voz de Camila y la barra de controles. Rotulada «Concepto · Próximamente» arriba y en el menú; los tres controles de la sesión están desactivados y «Terminar sesión» y la flecha solo devuelven al inicio.
  - **Navegación (D3):** la introducción la ven el técnico y la supervisora; el laboratorio en equipo, solo la supervisora (con la marca «Pronto» en el menú); María Suárez no ve ninguna de las dos. Nuevos valores `intro` y `equipo` de `catalogueFilter`; en `main.ts` las pantallas de empresa pasan a una tabla de perfiles por pantalla (`forRoles`) que sustituye la condición de F6a.
- Imagen: `public/img/3d-distancias.png` (copia de `comercial/brochure/img/`).
- Datos y rótulos: personas y lecciones son de ejemplo y llevan «Datos de demostración» en la cabecera y una nota al pie; la de la introducción recuerda que el contenido debe validarse con el RETIE y los procedimientos de cada empresa, y la de la maqueta dice que las prácticas en equipo están en desarrollo. No se citan artículos del RETIE ni valores técnicos.
- Archivos: `src/demo/introduccion.ts`, `src/demo/equipo.ts` (nuevos), `src/demo/empresa.css`, `src/main.ts`, `src/template.ts`, `src/essa-minimal.css`, `public/img/3d-distancias.png`.
- Validación: 161 pruebas y build correctos. En el navegador: técnico (menú con Introducción), supervisora (Introducción y Laboratorio en equipo con «Pronto»), la introducción completa, la maqueta y la salida al inicio; a 375 px sin desplazamiento horizontal en ambas pantallas; consola sin errores. No se probó en Quest. Nota: el servidor de prueba sirvió una hoja de estilos antigua tras varios cambios y hubo que reiniciarlo; no afecta al código.
- Pendiente: F7 (landing en `/landing/`) y F8 (retirar las hojas antiguas).

## 2026-12-03 · Claude Code · Rediseño F7: landing en /landing/
- Qué: octava fase de `docs/diseno/guia-implementacion.md` (decisión D5). La página comercial de Umbral Labs vive en `/landing/`, con su propio HTML, CSS y script, y no carga la app ni el motor 3D (`landing/index.html`, `landing.css`, `landing.ts`; el HTML de salida pesa 17 kB y solo enlaza su CSS y su script).
- Contenido: las diez secciones de `Multi-Landing.dc.html` con sus textos: barra de vidrio, hero con tres tarjetas, las cuatro soluciones, «Por qué» (bloque negro, con la tabla papel / práctica sin porcentajes), «Tú tienes el control» con la ventana del producto, el mapa de competencias, «Para toda la empresa», prácticas en equipo («Próximamente»), el ciclo y la llamada final con el aviso. Las barras, el mapa y las listas se generan en `landing.ts` desde tablas pequeñas; los niveles del mapa son los mismos fijos del mapa de la demo.
- Coherencia: «Al día 4/6» y Sofía Ramírez en la cuadrilla en vivo, como en «Mi cuadrilla».
- Infraestructura: `vite.config.ts` (nuevo) con dos entradas, `index.html` y `landing/index.html`; `server.mjs` resuelve cualquier ruta que termina en `/` a su `index.html` y redirige con 301 una carpeta sin la barra final (`/landing` pasa a `/landing/`), manteniendo la protección contra salir de `dist/`.
- Enlaces: el acceso tiene al pie «Conocer Umbral Labs ›» hacia `/landing/`; la landing tiene «Entrar a la demo» en la barra, el hero y el cierre, que vuelven a `/`.
- «Agendar demo» no recoge datos: los botones son enlaces `mailto:` sin destinatario y con asunto, porque no hay correo comercial definido; el responsable debe indicar uno si quiere que abran un mensaje dirigido.
- Imágenes: `public/img/3d-cortacircuitos.png` y `3d-distancias.png` (ya añadidas en F3 y F6b). No se usó el logo ni los colores de ESSA; la landing habla de «cada empresa».
- Archivos: `landing/*`, `vite.config.ts`, `server.mjs`, `src/demo/entry.ts`, `src/demo/entry.css`.
- Validación: 161 pruebas y build correctos; `dist/landing/index.html` generado. Con `PORT=4299 node server.mjs`: `/` 200, `/landing` 301 a `/landing/`, `/landing/` y `/landing/index.html` 200, imagen 200 y `/nope` 404. En el navegador (servidor de desarrollo): hero, «Por qué», control, mapa y la versión de 375 px sin desplazamiento horizontal (el mapa se desplaza en su caja), acceso con el enlace y consola sin errores. No se revisaron en detalle las secciones «Para toda la empresa», «Prácticas en equipo» y el ciclo en pantalla, y no se probó en Railway.
- Pendiente: F8 (retirar las hojas antiguas). Al integrar F7 hay que comprobar `/landing/` en Railway.

## 2026-12-03 · Claude Code · Rediseño F8: retirada de las hojas antiguas
- Qué: última fase de `docs/diseno/guia-implementacion.md`. Se borran `atlas-theme.css`, `subjects-theme.css` y `workspace-theme.css` (47 kB, con Arial, Georgia y DM Mono) y se sustituyen por `src/portal-base.css` (17 kB), que conserva solo lo que todavía necesitan la barra lateral, la barra superior, la pantalla «Antes de iniciar» y el marco del laboratorio de electrónica. `style.css` se conserva, como pedía la guía, porque lo usa el laboratorio de electrónica. El CSS compilado de la app baja de 172 kB a 137 kB.
- Por qué no se pudo quitar todo: quitar las tres hojas sin más cambiaba pantallas que el rediseño no toca. Se midió comparando los estilos calculados de cada elemento en 18 pantallas, antes y después: los botones del menú recuperaban el aspecto de botón por defecto, la marca y la barra superior perdían su tipografía y su disposición, y la pantalla «Antes de iniciar» y el marco del laboratorio perdían su maquetación. Esas reglas viven ahora en `portal-base.css` y rediseñarlas queda fuera de esta guía.
- Se conserva el aspecto: con `portal-base.css` la comparación solo difiere en el texto heredado (ahora tinta `#1d1d1f` en vez de marrón) y el fondo de página (`#f2f2f7`), que son la paleta nueva de F1, y en elementos sin efecto visible (definiciones SVG, un `<em>` vacío). El laboratorio de electrónica en una ventana se ve igual que en `main` (título en Georgia y márgenes incluidos), comprobado con capturas de ambos.
- Dos arreglos propios del retiro en `essa-minimal.css`: el recuadro «Pregunta previa» de cada lectura (que tomaba su aspecto de las hojas antiguas) y la interlínea de los títulos de lectura.
- Limpieza: se borran las reglas sin uso de `essa-minimal.css` y `supervisor.css` (`.home-banner`, `.home-grid`, `.home-col`, `.home-list`, `.home-row`, `.home-stat…`, `.supervisor-table`, etc.), que ya no genera ningún código, y las de las hojas antiguas para clases que ya no existen (`.study-hero`, `.reading-index`, `.course-route`, `.practice-band`…).
- Archivos: `src/portal-base.css` (nuevo), `src/atlas-theme.css`, `src/subjects-theme.css`, `src/workspace-theme.css` (borrados), `src/main.ts`, `src/essa-minimal.css`, `src/demo/supervisor.css`.
- Validación: 161 pruebas y build correctos; tsc sin errores. En el navegador: acceso, las pantallas de los tres perfiles, módulo, las cuatro partes de una clase, «Antes de iniciar» y el laboratorio de electrónica, sin errores en consola. No se pudo iniciar el laboratorio a pantalla completa desde el panel de pruebas (el navegador no concede el gesto), igual que en `main`; se abrió con «Continuar en esta ventana». No se probó en Quest ni se revisaron los laboratorios 3D con la comparación de estilos.
- Pendiente: nada de la guía. Siguientes pasos fuera de ella: rediseñar «Antes de iniciar» y el marco del laboratorio de electrónica con la paleta nueva y retirar `portal-base.css` y `style.css`; indicar el correo comercial de la landing (F7).

## 2026-12-03 · Claude Code · Inicio y páginas del portal en pantallas anchas
- Qué: a petición del responsable, el inicio del técnico aprovecha las pantallas anchas y, en las estrechas, se apila en vertical para no saturar la vista.
  - **Ancho:** las páginas del portal pasan de 1240 a 1560 px de ancho máximo y el inicio, de 1020 a 1440 px; los paneles de empresa y el mapa de competencias, de 1240 a 1440 px.
  - **Inicio por el ancho real** (consultas de contenedor sobre `.home-dashboard`, no por el ancho de la ventana, porque la barra lateral resta espacio): con 760 px o más, tres widgets en fila; con 1000 px o más, «Mis módulos» y «Esta semana» lado a lado (reparto 1,1 a 1); con 1200 px o más, más aire y el anillo de avance más grande. Por debajo de 760 px, los widgets y las listas van en una sola columna, el botón «Continuar clase» ocupa todo el ancho y la tarjeta de práctica gana altura.
  - **Módulos:** las tarjetas pasan de dos columnas fijas a tantas como quepan (mínimo 380 px; en 2000 px, tres).
- Archivos: `src/essa-minimal.css`, `src/demo/empresa.css`, `src/demo/competencias.css`.
- Validación: 161 pruebas y build correctos. En el navegador, a 2000 px el inicio ocupa 1440 px con tres widgets y dos listas, y los módulos van en tres columnas; a 1100 px (contenedor de 689 px) y a 375 px el inicio va en una columna, sin desplazamiento horizontal. No se revisaron a 2000 px la cuadrilla, el mapa ni el resumen de empresa, y no se probó en Quest.
- Pendiente: revisar el resto de pantallas en pantallas anchas si el responsable lo pide.

## 2026-12-03 · Claude Code · Inicio sin la captura del laboratorio
- Qué: a petición del responsable, el inicio del técnico ya no muestra la tarjeta «Próxima práctica» con la captura del laboratorio 3D. Quedan dos widgets (avance del primer módulo y minutos en el laboratorio), en dos columnas a partir de 760 px de ancho útil y en una por debajo. La próxima práctica sigue visible en «Esta semana» y en el botón «Continuar clase».
- Archivos: `src/demo/home.ts`, `src/essa-minimal.css` (se borran las reglas `.hm-practice` y `.hm-glass`). La imagen `public/img/3d-cortacircuitos.png` se conserva porque la usa la landing.
- Validación: 161 pruebas y build correctos; en el navegador el inicio muestra 2 widgets sin la tarjeta y sin desplazamiento horizontal.
- Pendiente: nada.
