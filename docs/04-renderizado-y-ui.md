# 04. Renderizado 3D, Texturas, Cámara e Interfaz

## 1. Escalas visuales (`src/config/constants.ts`)

Un sistema solar a escala real sería invisible en pantalla. `VISUAL_SCALES` desacopla la física real de la representación visual:

| Escala | Valor | Uso |
| --- | --- | --- |
| `AU_TO_UNITS` | `95` | Distancia del Sol a `1 UA` en unidades Three.js. |
| `LUNAR_DISTANCE_TO_UNITS` | `6.2` | Separación de `1× DL` dentro del grupo local de la Tierra. |
| `EARTH_VISUAL_RADIUS` | `1.55` | Radio base de `1 R⊕`. |
| `MOON_VISUAL_RADIUS` | `0.56` | Radio visual de la Luna (solo modo Tierra + Luna). |
| `SUN_VISUAL_RADIUS` | `9.5` | Radio visual del Sol. |

## 2. Proyección del marco de Hill a Three.js (`src/rendering/sceneSetup.ts`)

Los vectores unitarios radial (`uR`) y tangencial (`uT`) dependen de `earthHelioAngle`:

- `uR = (cos θ, 0, -sin θ)`
- `uT = (-sin θ, 0, -cos θ)`

El desplazamiento relativo `(x, y, z)` en km se transforma a unidades 3D y luego se reparte respecto al baricentro:

- Tierra: `-M2 / (M1 + M2)`
- Luna: `+M1 / (M1 + M2)`

De este modo, la rotación día/noche y las fases que se ven en 3D coinciden con el ángulo real hacia la luz puntual del Sol en `(0, 0, 0)`.

### Iluminación PBR en Three.js moderno

Al usar Three.js r172+ desde npm (migrado desde r128), se aplican dos ajustes para conservar el aspecto original sin oscurecimiento ni lavado de color:

- Todas las `CanvasTexture` de color usan `texture.colorSpace = THREE.SRGBColorSpace`.
- La luz puntual solar y el destello de colisión declaran `decay = 0` explícito, acompañados de `AmbientLight(0x1e293b, 0.65)`.

## 3. Texturas procedurales (`src/rendering/textures/`)

No se descargan imágenes externas. Los módulos especializados en `Canvas 2D` con semilla determinista (`createSeededRandom`) viven directamente en `src/rendering/textures/`:

- **`earthTextures.ts` — Tierra dinámica (`512×256`):** 42 parches continentales fijos. Soporta degradación a roca basáltica estéril con cráteres y cuencas oceánicas secas agrietadas cuando el agua cae bajo `0.15`, **inundación progresiva de continentes** cuando `waterInventory > 1.0` hasta un Mundo Oceánico 100% azul (`floodLevel`), cicatriz de Chicxulub y estado post-colisión (`renderPostCollisionEarthTexture`). Las nubes viven aparte en una **capa esférica 3D independiente (`earthCloudMesh`, `1.022 × R`)** renderizada con `createEarthCloudSurface` / `renderEarthCloudTexture`, que deriva más rápido que el suelo según `computePlanetaryWind`, se estira en bandas zonales a rotación alta y se tiñe a polvo ocre o hollín según el estado climático.
- **`celestialTextures.ts` — Luna, Sol y 7 planetas:** `createPlanetTexture` (`512×256`) y `createSolarPlanetTexture` (`256×128`) pintan cráteres de Mercurio, nubes de Venus, óxido/polos de Marte, bandas y Gran Mancha de Júpiter, bandas de Saturno, tono cian de Urano y bandas/mancha de Neptuno.
- **`effectsTextures.ts` — Sprites, corona y discos:** texturas aditivas para halos, estrellas (`createStarDotTexture`), corona solar con rayos (`createSolarCoronaTexture`), anillo de escombros (`createDebrisRingTexture`), anillo de fotones y disco de acreción del Agujero Negro.

### Atmósfera Fresnel y lado nocturno legible (`src/rendering/atmosphere.ts`)

Un `ShaderMaterial` aditivo (`FrontSide`, `depthWrite: false`) calcula el borde Fresnel modulado por el ángulo hacia el Sol: mantiene un contorno sutil (`0.28`) incluso en el lado nocturno y se intensifica (`1.15`) en el terminador diurno. Los materiales `MeshStandardMaterial` de la Tierra y la Luna añaden un `emissive` tenue (`0x0b1729` / `0x111827`) para conservar legibilidad en fases cercanas a `0%`.

### Espacio profundo y vecindario solar (`src/rendering/deepSpace.ts`)

Para evitar un fondo plano al alejar la cámara en `Sistema`, el módulo `deepSpace.ts` añade cinco capas visuales concéntricas (sin carga física por partícula y todas refrescadas en `webglcontextrestored`):

- **Cinturón Principal de Asteroides (`1.95 – 2.45 UA`):** `320` rocas 3D irregulares iluminadas por el Sol (`InstancedMesh`) más `750` motas finas rotando entre Marte y Júpiter.
- **Cinturón de Kuiper (`7.35 – 9.60 UA`):** `260` cuerpos helados 3D (`InstancedMesh`) más `900` motas finas más allá de Neptuno (etiqueta visible en `Sistema` entre `480` y `1,900` de distancia).
- **Nube de Oort (`1,500 – 2,600 u`):** cascarón esférico hueco de `1,100` motas oculto en `Tierra`/`Interior` que emerge con suavidad al alejar el zoom en `Sistema` (`>= 750`, etiqueta desde `1,100`).
- **Próxima Centauri (`4.24 al`) y sistema binario Alfa Centauri A/B (`4.37 al`):** esferas 3D rotatorias interactivas (Próxima radio `3.8`, Alfa Centauri A radio `5.2` escalable hasta `2.65×` en Gigante Roja y `0.20×` en Enana Blanca, Alfa Centauri B radio `3.8`), líneas orbitales elípticas + marcador de baricentro y envolturas concéntricas `alphaCenNebulaInner`/`alphaCenNebulaOuter` centradas en A. Son clicables desde distancia `>= 750` y se liberan mediante `disposeDeepSpace()`.
- **Vía Láctea y estrellas profundas:** esfera celeste (`9,800 u`) inclinada `~60°` con shader GLSL 3D procedural fBm sin costuras UV ni bandas borrosas, y `3,400` estrellas con shader de magnitud por ley de potencias (`1.15–4.25 px`).

### Etiquetas 2D proyectadas (`src/rendering/labelsOverlay.ts`)

Proyecta las posiciones 3D del **Sol**, los 7 planetas, la **Tierra** (con retículo azul), la **Luna**, **Próxima Centauri** y **Alfa Centauri A/B** a coordenadas de pantalla mediante `Vector3.project(camera)`. Todas las referencias DOM se cachean al crear el overlay (`0` llamadas a `querySelector` por frame). En vista `Tierra` muestra `Tierra` y `Luna`; en `Interior` y `Sistema` oculta la Luna para evitar solapamientos; y al enfocar una estrella vecina muestra la referencia de regreso `Sistema Solar · 4.24/4.37 al` (clicables tanto la etiqueta como el astro 3D).

### Gráfica histórica de clima y vida (`src/rendering/climateChart.ts`)

`climateEngine.ts` registra hasta `140` muestras (`ClimateHistoryPoint`) cada `>= 0.08` años (o de inmediato en colisión). `climateChart.ts` dibuja en Canvas 2D la serie de probabilidad de vida (`0–100%`, verde) y la temperatura superficial (escala dinámica con línea `0 °C`, azul `#67b7ff`).

## 4. Evolución post-colisión, anillo lunar y Proto-Luna 3D (`src/rendering/collisionEffects.ts`)

Al detectar un impacto lunar, la Tierra **permanece visible** en su órbita solar mientras la Luna se desintegra formando un **anillo de escombros inclinado** (`createDebrisRingTexture()`):

- Destello `PointLight(0xffedd5, 11.0, 55, 0)` con decaimiento exponencial y onda expansiva aditiva.
- `64` fragmentos dodecaédricos y `960` partículas circulares suaves (`createStarDotTexture()`): ~86% se asientan en órbita ecuatorial y ~14% escapan al espacio.
- **Enfriamiento físico del anillo (`tau = 9 años`):** fragmentos, partículas (actualizando su `BufferAttribute` de color) y el disco pasan de naranja incandescente a **roca gris lunar** sin emisión roja residual, mientras el anillo se aplana y adelgaza durante siglos.
- **Planetas y Nebulosa Planetaria (`syncSolarVisuals`):** escala y tiñe el Sol (usando una textura de plasma neutra), su halo interno, corona y aura exterior según `SolarPhase`. Entre los años `330` y `500` despliega dos envolturas translúcidas aditivas (`nebulaInnerMesh` cian y `nebulaOuterMesh` ámbar) en expansión. Atenúa los anillos de Saturno con `saturnRingIntegrity` y dibuja estelas de expansión en los 7 planetas (`8` contando la Tierra).
- **Superficie terrestre coherente (`renderPostCollisionEarthTexture`):** bajo el punto de Draper (`525 °C`) desaparece por completo la incandescencia roja; según la temperatura y atmósfera retenida se muestran basalto oscuro, océanos primordiales o casquetes helados. Sin colisión, el calor de la Gigante Roja también activa brillo emisivo por encima de `525 °C`.
- **Proto-Luna exterior (`120–540` años) y disipación del anillo (`1,000–10,000` años):** fuera del límite de Roche crece una Proto-Luna sincronizada con la fase real de la pestaña **Cielo** y con métricas reales en **Órbita**, mientras el anillo interior se disipa progresivamente (`ringRemaining`) y la vida renace devolviendo vegetación verdosa (`Tierra · Renacida`).

## 5. Cámara orbital (`src/rendering/cameraController.ts`)

Coordenadas esféricas (`yaw`, `pitch`, `distance`) alrededor del baricentro de la Tierra (modo `Earth`), del Sol (modos `Inner` y `Solar` o al seleccionar `Sol`), de un planeta seleccionado, de **Próxima Centauri** o de **Alfa Centauri A/B** (con distancia mínima segura `minSafeDist` automática para evitar atravesar la superficie durante la fase de Gigante Roja):

- Interpolación independiente del framerate hacia `targetDistance` (`1 - Math.exp(-7.7 * dtSec)`).
- **Fijar Sol (`F`):** en vista `Earth`, suma `earthHelioAngle + π/2` al `yaw` relativo para corrotar con la órbita terrestre y mantener el Sol encuadrado mientras se expande (arrastrar sigue ajustando el ángulo relativo).
- Soporte de ratón (arrastre + rueda) y táctil (1 dedo rotar, 2 dedos zoom pellizco).
- Sacudida determinista tras colisión (`createSeededRandom`) que decae linealmente (`shake -= dtSec × 1.1`), usando vectores scratch reutilizados para evitar asignaciones por frame.
- `bindCameraInputs` y `bindControls` devuelven un callback respaldado por `AbortController` que `disposeApp()` en `src/main.ts` ejecuta junto con `clearCollisionDebris`, `postProcessing.dispose()` y `sceneCtx.dispose()` (que incluye `disposeDeepSpace()`) para liberar listeners, DOM y recursos WebGL al cerrar o recargar por HMR.

## 6. Comparador 2D del cielo nocturno (`src/rendering/skyCanvas.ts` + `src/rendering/sky/`)

`skyCanvas.ts` actúa como orquestador liviano que delega el dibujo en cuatro submódulos cohesionados: `skyPrimitives.ts` (disco fásico, horizonte, subtítulos y comparación lunar), `skyImpactLayers.ts` (atmósfera de magma, lluvia de eyecta, onda de choque y arco de anillos), `skyAsteroidLayers.ts` (bólido, columna Chicxulub, hollín y ceniza) y `skyPhenomenaLayers.ts` (auroras, meteoros, cometa y segundo Sol).

Compara a la izquierda la Luna de referencia (`0.52°`) y a la derecha el astro simulado, **ambos con la misma fase actual**:

- La fracción iluminada proviene del ángulo respecto al Sol en el marco de Hill: `illum = 0.5 × (1 + x / r)`.
- `isWaxing = y < 0` (movimiento prógrado antihorario).
- Si `illum < 0.015` y el satélite sigue ligado, se dibuja una corona solar representando un eclipse.
- El brillo y el halo del satélite se escalan con `fullBrightnessMultiplier` (penumbra tenue bajo Enana Blanca lejana vs. negro absoluto en Agujero Negro o Púlsar).
- Incluye vistas de superficie en primera persona para: aproximación/impacto lunar y cielo de magma con grietas de lava + lluvia ígnea, reentrada/explosión/invierno de hollín de Chicxulub, entrada atmosférica y columna de vapor glacial del cometa de hielo (`+Agua`), auroras boreales animadas, lluvia de meteoros cometaria y la evolución de **Alfa Centauri A** (`drawAlphaCentauriEventInSky`: estrella carmesí `~mag -4` como Venus en Gigante Roja y nebulosa planetaria gigante `~6°` en Nebulosa Planetaria, sin alterar el clima terrestre).
- Solo se redibuja cuando la pestaña **Cielo** está visible (con tasa rápida `SKY_REFRESH_INTERVAL_SEC = 1 / 30` Hz mientras `needsFastSkyRefresh(state)` sea verdadero).

## 7. Sistema visual Planetario y UX progresiva (`src/ui/`)

La interfaz abandona el negro absoluto en favor de una paleta de **planetario azul medianoche** con alta legibilidad:

- **Base y superficies:** fondo espacial con gradiente radial sutil (`#0f1b33 → #080e1c → #050914`), paneles `.instrument-panel` en azul pizarra translúcido (`rgba(17, 25, 43, 0.84)` con `blur(18px)`), bordes azulados suaves (`rgba(148, 184, 238, 0.16)`) y `tabular-nums` en toda la telemetría.
- **Doble acento armónico:** azul cerúleo (`#5eb8ff`) para controles técnicos y oro solar (`#f4b860`) para exploración, `+10a` y advertencias.
- **Cero emojis:** toda la iconografía usa SVGs geométricos monocromos en línea.

### Divulgación progresiva: Explorar vs. Laboratorio

- **Panel izquierdo — `Explorar` (por defecto):** 15 tarjetas de experimentos *"¿Qué pasaría si...?"* (incluyendo *"¿Y si el Sol muere?"*, *"¿Y si muere Alfa Centauri A?"*, *"¿Y si el Sol explotara en Supernova?"*, *"¿Y si pasa una estrella intrusa?"*, *"¿Y si el Sol fuera un Agujero Negro?"*, *"¿Y si cae el asteroide de los dinosaurios?"*, *"¿Y si llega una Tormenta Solar?"*, *"¿Y si un Cometa Gigante cruza el Sistema Solar?"*, *"¿Y si la Luna fuera tan grande como Marte?"* y *"¿Y si la Tierra fuera una Supertierra?"* con salto de masa súbito y circularización lunar secular) generadas declarativamente desde `EXPERIMENTS` en `src/config/catalogs.ts`. En `Laboratorio → Luna y Mareas` se añade además el deslizador manual **Masa de la Luna** (`0.2× – 12.0×`).
- **Regla UX de cámara (`Explorar` vs. `Laboratorio`):** las tarjetas de **Explorar** posicionan la cámara automáticamente en el fenómeno (p. ej. `dying_alpha_centauri` enfoca Alfa Centauri A a `targetDistance = 108`). En cambio, los botones de **Laboratorio** (incluyendo **Muerte de Alfa Centauri A (500 a)**) **nunca mueven la cámara del usuario**, permitiendo observar cualquier evento desde la Tierra, el Sol u otra estrella.
- **Tormenta solar y auroras (`src/rendering/solarStormVisuals.ts`):** desde **Explorar** siempre parte con magnetosfera activa y es puramente visual: emite un arco de plasma CME con partículas en abanico (`280` puntos), activa en la Tierra el `bowShockMesh`, `10` líneas dipolares y cortinas de auroras polares 3D y 2D (`drawAuroraBorealis`). Si el usuario apaga **Campo Magnético** en `Laboratorio → Planeta Tierra` y lanza la tormenta desde el botón del **Laboratorio**, oculta el escudo y muestra en 3D un resplandor ionizante carmesí-magenta (`unshieldedGlowMesh`) más una cola de escape atmosférico (`atmoEscapeTailMesh`), mientras **Cielo** renderiza radiación roja directa (`drawUnshieldedRadiationSky`).
- **Panel izquierdo — `Laboratorio`:** conserva todos los controles manuales organizados en 5 acordeones (`Luna y Mareas`, `Planeta Tierra`, `Órbita Solar`, `Clima Global`, `Líneas y Guías`). En `Planeta Tierra` se reemplazó el control `Gravedad Universal (G)` por **Rotación (velocidad)** (`0.2× – 8.0×`, con achatamiento polar/ecuatorial en 3D), los interruptores **Atmósfera** (`Activa` / `Erosionándose` / `Sin aire`) y **Campo Magnético**, y el botón **Lanzar Cometa de Hielo (+Agua)** (`src/rendering/iceCometVisuals.ts`) para reponer océanos secos o inundar continentes. En `Líneas y Guías` están los toggles de `Tierra`, `Luna`, `Planetas`, `Esfera de Hill`, **Estelas limpias (alta vel.)** y master (`O`).
- **Panel derecho — franja narrativa en vivo e Inspector Planetario:** para la Tierra muestra arriba en dos líneas qué está pasando ahora mismo y sus 4 pestañas de telemetría (incluyendo **Viento Global** en superficie con régimen y fuerza equivalente por densidad en **Clima**, más **Traslación** en `km/s` y **Rotación** en `km/h` dentro de **Órbita**). Al hacer **click sobre cualquier planeta, el Sol, Próxima Centauri, Alfa Centauri A/B o su etiqueta 2D**, la cámara se enfoca en él y el panel derecho cambia al **Inspector Planetario** (`src/ui/telemetry/planetInspector.ts`) con métricas en vivo (incluyendo las 8 fases evolutivas del Sol, separación A–B / expansión adiabática / progreso evolutivo de Alfa Centauri, **Traslación** a escala real, **Rotación** y giro retrógrado en Venus/Urano), sliders de distancia/masa (en Júpiter afecta gravitacionalmente a los planetas interiores), botones de expulsión/restauración y la cuadrícula 4×3 `#pi-switcher` (`Cambiar astro`: Sol, Tierra, 7 planetas, Alfa Cen A, Alfa Cen B y Próxima).
- **Reloj de época futura:** la barra superior aplica `epochYearOffset` (`+5,400,000,xxx` para la muerte del Sol y `+2,800,000,xxx` para la muerte de Alfa Centauri A) sin alterar `daysElapsed` ni la escala de la gráfica climática.
- **Reinicio completo:** tanto **Restaurar** en el dock (`R`) como el botón del final de `Laboratorio` ejecutan `resetSimulation()` (`src/app/timeJumpAndReset.ts`), devolviendo estado físico, clima, gráfica histórica, planetas solares, estelas, velocidad temporal, experimento activo y cámara a condiciones iniciales.
- **Sincronización y toasts (`src/ui/controls/controlsSync.ts`, `src/ui/toast.ts`):** los helpers de estado visual viven separados del binding de eventos (`controlsBinder.ts`); las notificaciones emergen centradas bajo la barra superior (sin solapar los paneles laterales), con tope de `3` visibles y reemplazo en sitio para `+10a`.

### Barra superior, dock inferior y atajos de teclado

- **Barra superior:** estado real de la simulación (`EN VIVO` / `PAUSA` / `COLISIÓN`), contador temporal, monitor de rendimiento (`src/ui/perfMonitor.ts` con `FPS`, `RAM` de JS Heap, `CPU` como tiempo JS por frame y `%` del presupuesto de `16.7 ms`, y `GPU` vía `EXT_disjoint_timer_query_webgl2` o draw calls/triángulos reales) y botones para colapsar paneles, monitor (`P`), Bloom HDR selectivo (`B`, `src/rendering/postProcessing.ts` mediante overlay aditivo de 3 octavas a un cuarto de resolución con tope de tamaño que preserva el MSAA nativo del backbuffer para desactivar en equipos ligeros), etiquetas (`L`) o modo observación limpia (`H`).
- **Dock inferior unificado:** selector de cámara (`Tierra`, `Interior`, `Sistema`) junto con controles de reproducción, escala temporal, velocidad, `+10a` y `Restaurar`.
- **Atajos de teclado** (desactivados cuando el foco está en un `input`, `select` o `textarea`):

| Tecla | Acción |
| --- | --- |
| `Espacio` | Pausar o reanudar la simulación |
| `1` / `2` / `3` | Cambiar cámara (`Tierra`, `Interior`, `Sistema`) |
| `F` | Fijar o liberar la cámara mirando al Sol desde la Tierra |
| `P` | Mostrar u ocultar el monitor de rendimiento (`FPS / RAM / CPU / GPU`) |
| `B` | Activar o desactivar el Bloom cinematográfico (modo ligero) |
| `L` | Mostrar u ocultar etiquetas celestes proyectadas en 2D |
| `O` | Mostrar u ocultar líneas orbitales, estelas, Esfera de Hill y baricentro |
| `H` | Mostrar u ocultar ambos paneles laterales (modo observación) |
| `R` | Restaurar simulación completa a condiciones iniciales |

### Rendimiento

Para mantener 60 fps fluidos incluso en equipos modestos:

- El bucle principal en `src/main.ts` refresca la telemetría por tiempo a **12 Hz** (`UI_REFRESH_INTERVAL_SEC = 1 / 12`), y solo actualiza el canvas de **Cielo** a **30 Hz** (`SKY_REFRESH_INTERVAL_SEC = 1 / 30`) cuando la pestaña está visible y `needsFastSkyRefresh(state)` es verdadero.
- `telemetryView.ts` renderiza **únicamente la pestaña visible** (refrescando de inmediato al cambiar de pestaña).
- `labelsOverlay.ts` cachea todas las referencias DOM (cero `querySelector` por frame).
- `syncEarthClimateVisuals` omite el repintado de la textura 2D de la Tierra mientras la cámara enfoca una estrella distante (`isDistantStarName`), forzando su sincronización al regresar.
- `disposeApp()` libera listeners, post-procesado y todos los recursos WebGL mediante `sceneCtx.dispose()` y `disposeDeepSpace()`.
