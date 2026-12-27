# 01. Arquitectura del Proyecto

Este proyecto nació como un archivo HTML monolítico de ~2,940 líneas y fue refactorizado a **Vite + TypeScript + Three.js**, enfocado exclusivamente en el sistema **Tierra + Luna**, con un diseño plano, legible para humanos y libre de sobre-ingeniería (sin frameworks de UI, sin EventBus, sin contenedores DI).

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Comandos disponibles en [package.json](file:///c:/laragon/www/the%20earth/package.json):

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Levanta el servidor local de desarrollo con HMR (Vite). |
| `npm run typecheck` | Ejecuta `tsc --noEmit` con modo estricto para validar tipos. |
| `npm run test:physics` | Empaqueta y ejecuta las 21 suites de regresión física en `tests/physics.test.ts` usando `esbuild`. |
| `npm run build` | Valida tipos y genera el paquete optimizado en `dist/` con rutas relativas (`base: './'`). |
| `npm run preview` | Sirve el contenido compilado de `dist/` para probar la build final. |

## Estructura de carpetas

```text
the earth/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── docs/
├── scripts/
│   └── run-physics-tests.mjs
├── tests/
│   └── physics.test.ts
└── src/
    ├── main.ts
    ├── app/
    │   ├── scenarioHandlers.ts
    │   ├── simulationCoordinator.ts
    │   ├── simulationStepper.ts
    │   └── timeJumpAndReset.ts
    ├── styles/
    │   └── main.css
    ├── utils/
    │   └── random.ts
    ├── config/
    │   ├── constants.ts
    │   ├── enums.ts
    │   └── catalogs.ts
    ├── types/
    │   └── simulation.ts
    ├── state/
    │   └── simulationState.ts
    ├── physics/
    │   ├── asteroidBelt.ts
    │   ├── asteroidImpact.ts
    │   ├── binaryOrbit.ts
    │   ├── climateEngine.ts
    │   ├── collisionPhysics.ts
    │   ├── comet.ts
    │   ├── integrators.ts
    │   ├── intruderStar.ts
    │   ├── orbitalMath.ts
    │   ├── solarEvolution.ts
    │   ├── solarOrbit.ts
    │   ├── solarPlanetsPhysics.ts
    │   ├── solarStorm.ts
    │   └── supernova.ts
    ├── rendering/
    │   ├── asteroidImpactVisuals.ts
    │   ├── asteroids.ts
    │   ├── atmosphere.ts
    │   ├── cameraController.ts
    │   ├── climateChart.ts
    │   ├── collisionEffects.ts
    │   ├── cometVisuals.ts
    │   ├── deepSpace.ts
    │   ├── iceCometVisuals.ts
    │   ├── labelsOverlay.ts
    │   ├── postProcessing.ts
    │   ├── sceneSetup.ts
    │   ├── sceneSync.ts
    │   ├── skyCanvas.ts
    │   ├── sky/
    │   │   ├── skyAsteroidLayers.ts
    │   │   ├── skyImpactLayers.ts
    │   │   ├── skyPhenomenaLayers.ts
    │   │   └── skyPrimitives.ts
    │   ├── solarStormVisuals.ts
    │   ├── supernovaVisuals.ts
    │   ├── visualLayer.ts
    │   └── textures/
    │       ├── celestialTextures.ts
    │       ├── earthTextures.ts
    │       └── effectsTextures.ts
    └── ui/
        ├── controls/
        │   └── controlsSync.ts
        ├── controlsBinder.ts
        ├── dom.ts
        ├── perfMonitor.ts
        ├── telemetryView.ts
        ├── toast.ts
        └── telemetry/
            ├── formatters.ts
            ├── headerAndStory.ts
            ├── climateTab.ts
            ├── orbitTab.ts
            ├── planetInspector.ts
            ├── planetsTab.ts
            └── skyTab.ts
```

## Responsabilidad de cada módulo

| Capa | Archivo | Responsabilidad única |
| --- | --- | --- |
| Entrada | `src/main.ts` | Arranque mínimo, ciclo `requestAnimationFrame`, limpieza HMR/`pagehide`. |
| Coordinación | `src/app/simulationCoordinator.ts` | Orquestador delgado que conecta `core`, handlers de escenarios, ciclo temporal y `ControlActions` para la UI. |
| Coordinación | `src/app/scenarioHandlers.ts` | Handlers por escenario, `AppVisualLayers` y mapa exhaustivo `EXPERIMENT_TRIGGER_HANDLERS` (unión discriminada `ExperimentTrigger`) para activar eventos y vistas especiales. |
| Coordinación | `src/app/simulationStepper.ts` | Paso unificado de física orbital, clima, evolución solar/Alfa Centauri, eventos y despacho de notificaciones reutilizado por `main.ts` y `timeJumpAndReset.ts`. |
| Coordinación | `src/app/timeJumpAndReset.ts` | Ejecuta el salto de `+10a`, el reinicio total (`Restaurar`) y el arranque declarativo de experimentos. |
| Configuración | `src/config/constants.ts` | Constantes físicas (`PHYSICS_CONSTANTS`, incl. `ATMO_VACUUM_THRESHOLD = 0.05`) y escalas 3D (`VISUAL_SCALES`). |
| Configuración | `src/config/enums.ts` | Enums explícitos para estados orbitales, fases solares, cámaras, escalas, escenarios climáticos, tabs y toasts. |
| Configuración | `src/config/catalogs.ts` | Registros congelados (`Object.freeze`) que habilitan **OCP**: planetas, constantes nominales (`SUN_BODY_NAME`, `PROXIMA_BODY_NAME`, `ALPHA_CEN_A_BODY_NAME`, `ALPHA_CEN_B_BODY_NAME`, `isDistantStarName`), escenarios climáticos, presets y los 15 experimentos de *Explorar*. |
| Tipos | `src/types/simulation.ts` | Interfaces compartidas para el estado, configuración, resultados de física y snapshot de telemetría. |
| Estado | `src/state/simulationState.ts` | Fábrica única del estado inicial y función de reinicio sin duplicar valores. |
| Utilidades | `src/utils/random.ts` | Generador pseudoaleatorio determinista (Lehmer PRNG) para estrellas, continentes y cráteres reproducibles. |
| Física (pura) | `src/physics/asteroidBelt.ts` | Física pura de los 36 asteroides cercanos: sub-pasos anti-túnel, desvío por Tierra/Luna, reinserción segura y `resetAsteroidBelt`. |
| Física (pura) | `src/physics/integrators.ts` | Integradores RK4 adaptativos reutilizables (`integrateRK42D` e `integrateRK43D`). |
| Física (pura) | `src/physics/orbitalMath.ts` | Cálculos derivados: masas, `mu`, Esfera de Hill (simple y dual), límite de colisión, mareas, viento planetario (`computePlanetaryWind`), fase iluminada, rotación dinámica, velocidad de escape, órbita kepleriana con expansión adiabática del binario Alfa Centauri (`computeAlphaCentauriOrbit`), `TelemetrySnapshot` y `computePlanetInspectorTelemetry`. |
| Física (pura) | `src/physics/solarOrbit.ts` | Integrador RK4 heliocéntrico adaptativo con masa solar dinámica, escape hiperbólico y engullimiento. |
| Física (pura) | `src/physics/solarPlanetsPhysics.ts` | Gravedad N-cuerpos (Sol, Tierra y Júpiter) para Mercurio, Venus y Marte, y RK4 con masa solar dinámica para gigantes exteriores. |
| Física (pura) | `src/physics/binaryOrbit.ts` | Integrador RK4 en el marco rotante de Hill (Tierra + Luna), rumbo de colisión, captura elíptica súbita (`applyBaselineMoonVelocity`) y circularización por mareas seculares (`applySecularTidalCircularization`). |
| Física (pura) | `src/physics/comet.ts` | Órbita 3D RK4 hiper-excéntrica (`e = 0.88`, `q = 0.36 UA`), vector antisolar iónico, vector curvo de polvo e intensidad de lluvia de meteoros sin alterar la Tierra. |
| Física (pura) | `src/physics/collisionPhysics.ts` | Energía cinética reducida, velocidad mínima de escape mutuo y equivalencia en impactos Chicxulub. |
| Física (pura) | `src/physics/climateEngine.ts` | Balance radiativo, albedo dinámico, efecto invernadero, rebote por CO₂ de Chicxulub, erosión por flujo solar, punto de Draper y habitabilidad. |
| Física (pura) | `src/physics/solarEvolution.ts` | Perfil compartido `evaluateSolarDeathProfile` (OCP), evolución solar en 500 años (`Subgigante → Gigante Roja → Nebulosa → Enana Blanca`, `+5,400 Ma`), evolución de **Alfa Centauri A** (`stepAlphaCentauriEvolution`, `ALPHA_CEN_DEATH_EPOCH_YEARS = 2_800_000_000`) y colapso a `Agujero Negro` de `1.00 M☉`. |
| Física (pura) | `src/physics/intruderStar.ts` | Trayectoria hiperbólica determinista de enana naranja (`0.50 M☉`), aceleración indirecta heliocéntrica, caos elíptico sin expulsar la Tierra y flujo térmico secundario. |
| Física (pura) | `src/physics/asteroidImpact.ts` | Aproximación frontal del bólido de 10 km (Chicxulub) y disparo de `ClimateScenario.Winter`. |
| Física (pura) | `src/physics/solarStorm.ts` | Progresión de la eyección coronal (CME) escalada para órbitas cercanas, pulso magnético, impacto directo sin escudo y decaimiento de auroras. |
| Física (pura) | `src/physics/supernova.ts` | Supernova hipotética (pérdida súbita `1.00 → 0.22 M☉`), onda expansiva, vaporización de Mercurio y transición a Púlsar. |
| Renderizado | `src/rendering/visualLayer.ts` | Contrato `VisualLayer` (`update`, `clear`, `dispose`), `VisualLayerRegistry<T>` genérico (tipado con `AppVisualLayers` en `scenarioHandlers.ts`) y helper `disposeObjectTree`. |
| Renderizado | `src/rendering/textures/*.ts` | Texturas procedurales en Canvas 2D (`SRGBColorSpace`): `earthTextures.ts` (Tierra dinámica, capa independiente de nubes `createEarthCloudSurface`, cicatriz Chicxulub, post-colisión), `celestialTextures.ts` (Luna, Sol y 7 planetas) y `effectsTextures.ts` (sprites, corona solar, anillo de escombros, anillo de fotones y disco de acreción). |
| Renderizado | `src/rendering/atmosphere.ts` | Shader GLSL Fresnel para el halo atmosférico direccional de la Tierra. |
| Renderizado | `src/rendering/deepSpace.ts` | Esfera celeste GLSL 3D fBm sin costuras (Vía Láctea), campo estelar de ley de potencias, cinturón principal, Kuiper, Nube de Oort, esferas 3D rotatorias de Próxima Centauri y Alfa Centauri A/B con órbitas elípticas + baricentro + nebulosa planetaria (`alphaCenNebulaInner`/`Outer`), y `disposeDeepSpace()`. |
| Renderizado | `src/rendering/iceCometVisuals.ts` | Núcleo helado, coma aditiva, cola GLSL difuminada, destello, doble anillo tangente y `56` partículas de eyecta glacial sincronizados con `state.iceComet` (con recuperación `webglcontextrestored`). |
| Renderizado | `src/rendering/postProcessing.ts` | Overlay aditivo HDR selectivo de 3 octavas a un cuarto de resolución (tope `480×270`) con aislamiento de emisivos y MSAA nativo del backbuffer, conmutable con `B`. |
| Renderizado | `src/rendering/sceneSetup.ts` | Construcción de la escena Three.js, mallas base, `blackHoleGroup`, `webglcontextrestored` y limpieza de estelas. |
| Renderizado | `src/rendering/sceneSync.ts` | Sincronización por frame: `syncSolarVisuals`, `syncEarthClimateVisuals` y `updateSceneTransforms`. |
| Renderizado | `src/rendering/asteroids.ts` | Renderer puro `InstancedMesh` que sincroniza matrices desde `AsteroidBeltState` (`src/physics/asteroidBelt.ts`). |
| Renderizado | `src/rendering/asteroidImpactVisuals.ts` | Bólido de 10 km entrante, bola de fuego, onda expansiva, hotspot del cráter sincronizado con `rotation.y` y capa global de hollín. |
| Renderizado | `src/rendering/solarStormVisuals.ts` | Arco de plasma CME con `280` partículas, bow-shock Fresnel cian/dorado, `10` líneas dipolares y cortinas polares de auroras 3D. |
| Renderizado | `src/rendering/supernovaVisuals.ts` | Destello HDR, onda expansiva Fresnel 3D, `360` eyectas, nebulosa remanente y Púlsar giratorio con haces polares. |
| Renderizado | `src/rendering/collisionEffects.ts` | Destello, onda expansiva, anillo de escombros en enfriamiento, fragmentos 3D, partículas y Proto-Luna. |
| Renderizado | `src/rendering/cometVisuals.ts` | Núcleo helado, coma aditiva, cola recta iónica cian antisolar, cola dorada curva de polvo con chispas (`ShaderMaterial` + Bloom) y estela preasignada. |
| Renderizado | `src/rendering/cameraController.ts` | Cámara orbital esférica (mouse, rueda, touch, pellizco), `Fijar Sol`, decaimiento incondicional de `shake`, PRNG determinista, vectores scratch y limpieza `AbortController`. |
| Renderizado | `src/rendering/labelsOverlay.ts` | Proyección 2D de etiquetas celestes y retículo de la Tierra sobre el canvas WebGL (conmutable con `L`), referencias DOM cacheadas (cero `querySelector` por frame) y soporte clicable para Sol, planetas, Próxima Centauri y Alfa Centauri A/B. |
| Renderizado | `src/rendering/climateChart.ts` | Gráfica sparkline en Canvas 2D del historial de temperatura y probabilidad de vida. |
| Renderizado | `src/rendering/skyCanvas.ts` | Orquestador delgado del comparador 2D del cielo nocturno (`renderSkyPreview`) que compone las capas de `src/rendering/sky/`. |
| Renderizado | `src/rendering/sky/*.ts` | Capas modulares de Canvas 2D para el cielo: `skyPrimitives.ts` (disco fásico, horizonte, subtítulos, comparación lunar), `skyImpactLayers.ts` (magma, eyecta, onda de choque, arco de anillos), `skyAsteroidLayers.ts` (bólido, columna Chicxulub, hollín y ceniza) y `skyPhenomenaLayers.ts` (auroras, meteoros, cometa y segundo Sol). |
| Interfaz | `src/ui/dom.ts` | Helper `requireElement` con error explícito si falta un ID en el HTML. |
| Interfaz | `src/ui/toast.ts` | Notificaciones temporales tipo toast centradas sin `alert()`, con tope `MAX_VISIBLE_TOASTS = 3` y reemplazo en sitio (`replaceKey` para `+10a`). |
| Interfaz | `src/ui/perfMonitor.ts` | Monitor HUD `FPS / RAM / CPU / GPU` (`EXT_disjoint_timer_query_webgl2` o draw calls/triángulos, atajo `P`). |
| Interfaz | `src/ui/telemetryView.ts` | Orquestador delgado que renderiza únicamente la pestaña de telemetría visible (con refresco inmediato al cambiar de pestaña) y reexporta `syncSimulationStatusBadge`. |
| Interfaz | `src/ui/telemetry/*.ts` | Renderizado separado por responsabilidad: `formatters.ts`, `headerAndStory.ts`, `climateTab.ts`, `orbitTab.ts`, `planetsTab.ts`, `planetInspector.ts` y `skyTab.ts`. |
| Interfaz | `src/ui/controls/controlsSync.ts` | Sincronización de sliders, botones de barra superior, botones de eventos y pestañas (`selectTelemetryTabUI`), con helpers compartidos para evitar duplicación. |
| Interfaz | `src/ui/controlsBinder.ts` | Conecta botones, sliders, tabs, acordeones y paneles móviles a `ControlActions` agrupado en 6 dominios (`experiments`, `moon`, `earth`, `events`, `viewport`, `planetInspector`) devolviendo un callback `AbortController` para `disposeApp()`, y reexporta `controls/controlsSync.ts`. |

## Reglas de dependencia (Flujo unidireccional)

1. **`src/physics/` es 100% puro:** no importa `three`, no lee ni modifica el DOM y no llama a `showToast`. Cuando ocurre un evento relevante (escape solar, ruptura de Esfera de Hill, colisión, impacto de asteroide o tormenta solar), devuelve un objeto resultado para que `src/main.ts` y `src/app/simulationCoordinator.ts` coordinen efectos visuales y notificaciones.
2. **`src/rendering/` nunca muta la UI:** solo transforma el `SimulationState` en mallas, luces y píxeles.
3. **`src/ui/` nunca ejecuta cálculos físicos:** consume `TelemetrySnapshot` calculado en `src/physics/orbitalMath.ts`.
4. **Cero comentarios en código:** toda la lógica se explica por nombres explícitos y esta carpeta `docs/`.

## Flujo de datos por frame

```mermaid
flowchart TD
    Frame["requestAnimationFrame (src/main.ts)"] --> Pause{"¿Pausado?"}
    Pause -- "No" --> Stepper["advanceOrbitalAndClimateStep (simulationStepper.ts)"]
    Stepper --> Evol["stepSolarEvolution + stepAlphaCentauriEvolution"]
    Evol --> Orb["stepIntruderStarRK4 + stepSolarOrbitRK4 + stepClimateAndLife + stepCometRK4 + stepSolarPlanetsPhysics"]
    Orb --> Dispatch["dispatchStepOutcome"]
    Dispatch --> Binary["advanceBinaryHillStep (circularización + RK4 Hill)"]
    Binary -- "Colisión" --> Impact["coordinator.handleCollision"]
    Binary -- "OK" --> Ast["stepAsteroidBelt + stepAsteroidImpact"]
    Ast --> Tex["syncEarthClimateVisuals (omitido en estrellas distantes)"]
    Tex --> Debris["stepCollisionDebris + stepSupernova + stepSolarStorm"]
    Impact --> Debris
    Pause -- "Sí" --> Debris
    Debris --> Transforms["updateSceneTransforms + stepIceComet + visuals.updateAll"]
    Transforms --> Cam["updateCameraTransform"]
    Cam --> Render["postProcessing.render (Bloom opcional)"]
    Render --> Labels["updateLabelsOverlay"]
    Labels --> UiTick{"uiAccumSec >= 1/12 s (12 Hz)?"}
    UiTick -- "Sí" --> Telemetry["computeTelemetrySnapshot + renderTelemetry (solo pestaña visible)"]
    UiTick -- "No" --> SkyTick{"skyAccumSec >= 1/30 s y needsFastSkyRefresh?"}
    SkyTick -- "Sí" --> Sky["renderSkyPreview (30 Hz)"]
```

## Decisiones clave

- **Por qué no usar un framework UI:** el HUD tiene una estructura fija de botones, sliders y pestañas; un árbol reactivo añadiría complejidad innecesaria (YAGNI).
- **Por qué `Object.freeze` en catálogos:** permite añadir planetas, escenarios climáticos o presets editando datos en un solo archivo (OCP) sin jerarquías de clases.
- **Por qué Tailwind CSS v4 y fuentes locales (`@tailwindcss/vite`, `@fontsource/inter`, `@fontsource/jetbrains-mono`):** todas las dependencias (Three.js, Tailwind CSS y tipografías `Inter` y `JetBrains Mono`) se empaquetan en local dentro de `dist/`, sin CDNs externos y con soporte completo offline.
