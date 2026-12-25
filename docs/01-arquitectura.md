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
└── src/
    ├── main.ts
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
    │   ├── orbitalMath.ts
    │   ├── solarOrbit.ts
    │   ├── solarPlanetsPhysics.ts
    │   ├── binaryOrbit.ts
    │   ├── collisionPhysics.ts
    │   └── climateEngine.ts
    ├── rendering/
    │   ├── textures.ts
    │   ├── atmosphere.ts
    │   ├── sceneSetup.ts
    │   ├── asteroids.ts
    │   ├── collisionEffects.ts
    │   ├── cameraController.ts
    │   ├── labelsOverlay.ts
    │   ├── climateChart.ts
    │   └── skyCanvas.ts
    └── ui/
        ├── dom.ts
        ├── toast.ts
        ├── telemetryView.ts
        └── controlsBinder.ts
```

## Responsabilidad de cada módulo

| Capa | Archivo | Responsabilidad única |
| --- | --- | --- |
| Entrada | `src/main.ts` | Orquesta el arranque, callbacks de UI, colisiones, salto de +10 años, reinicio y el bucle `requestAnimationFrame`. |
| Configuración | `src/config/constants.ts` | Constantes físicas (`PHYSICS_CONSTANTS`) y escalas 3D (`VISUAL_SCALES`). |
| Configuración | `src/config/enums.ts` | Enums explícitos para estados orbitales, modos de cámara, escalas de tiempo, escenarios climáticos, tabs y toasts. |
| Configuración | `src/config/catalogs.ts` | Registros congelados (`Object.freeze`) que habilitan **OCP**: planetas, escenarios climáticos, presets de cuerpos, presets de cámara y escalas de tiempo. |
| Tipos | `src/types/simulation.ts` | Interfaces compartidas para el estado, configuración, resultados de física y snapshot de telemetría. |
| Estado | `src/state/simulationState.ts` | Fábrica única del estado inicial y función de reinicio sin duplicar valores. |
| Utilidades | `src/utils/random.ts` | Generador pseudoaleatorio determinista (Lehmer PRNG) para estrellas, continentes y cráteres reproducibles. |
| Física (pura) | `src/physics/orbitalMath.ts` | Cálculos derivados: masas, `mu`, Esfera de Hill, límite de colisión, mareas, fase iluminada y `TelemetrySnapshot`. |
| Física (pura) | `src/physics/solarOrbit.ts` | Integrador RK4 heliocéntrico adaptativo y escape solar hiperbólico. |
| Física (pura) | `src/physics/solarPlanetsPhysics.ts` | Gravedad real N-cuerpos (Sol, Tierra y Júpiter) para Mercurio, Venus y Marte, y órbitas keplerianas para gigantes exteriores. |
| Física (pura) | `src/physics/binaryOrbit.ts` | Integrador RK4 en el marco rotante de Hill (Tierra + Luna) y rumbo de colisión. |
| Física (pura) | `src/physics/collisionPhysics.ts` | Energía cinética reducida, velocidad mínima de escape mutuo y equivalencia en impactos Chicxulub. |
| Física (pura) | `src/physics/climateEngine.ts` | Balance radiativo, albedo dinámico, efecto invernadero, calentamiento por mareas, atmósfera, estabilidad axial y probabilidad de vida. |
| Renderizado | `src/rendering/textures.ts` | Texturas procedurales en Canvas 2D (Tierra dinámica, Luna, Sol, corona solar y estrellas radiales) en espacio de color `SRGBColorSpace`. |
| Renderizado | `src/rendering/atmosphere.ts` | Shader GLSL Fresnel para el halo atmosférico direccional de la Tierra. |
| Renderizado | `src/rendering/sceneSetup.ts` | Escena Three.js, luces PBR modernas, estrellas en dos capas, corona solar tricapa, estelas orbitales y sincronización visual. |
| Renderizado | `src/rendering/asteroids.ts` | Generación e integración simplificada de 36 asteroides cercanos afectados por el sistema Tierra. |
| Renderizado | `src/rendering/collisionEffects.ts` | Destello, onda expansiva de plasma, anillo ígneo, 54 fragmentos 3D y 900 partículas incandescentes. |
| Renderizado | `src/rendering/cameraController.ts` | Cámara orbital esférica (mouse, rueda, touch y pellizco), sacudida por colisión y resize de ventana. |
| Renderizado | `src/rendering/labelsOverlay.ts` | Proyección 2D de etiquetas celestes y retículo de la Tierra sobre el canvas WebGL (conmutable con `L`). |
| Renderizado | `src/rendering/climateChart.ts` | Gráfica sparkline en Canvas 2D del historial de temperatura y probabilidad de vida. |
| Renderizado | `src/rendering/skyCanvas.ts` | Comparador 2D del cielo nocturno con fases astronómicas reales y corona de eclipse solar. |
| Interfaz | `src/ui/dom.ts` | Helper `requireElement` con error explícito si falta un ID en el HTML. |
| Interfaz | `src/ui/toast.ts` | Notificaciones temporales tipo toast sin usar `alert()`. |
| Interfaz | `src/ui/telemetryView.ts` | Pinta el HUD superior y las 4 pestañas leyendo un `TelemetrySnapshot` ya calculado. |
| Interfaz | `src/ui/controlsBinder.ts` | Conecta botones, sliders, tabs y paneles móviles a callbacks (`ControlActions`) sin acoplarse a Three.js. |

## Reglas de dependencia (Flujo unidireccional)

1. **`src/physics/` es 100% puro:** no importa `three`, no lee ni modifica el DOM y no llama a `showToast`. Cuando ocurre un evento relevante (escape solar, ruptura de Esfera de Hill o colisión), devuelve un objeto resultado (`SolarStepResult`, `BinaryStepResult`) para que `src/main.ts` coordine efectos visuales y notificaciones.
2. **`src/rendering/` nunca muta la UI:** solo transforma el `SimulationState` en mallas, luces y píxeles.
3. **`src/ui/` nunca ejecuta cálculos físicos:** consume `TelemetrySnapshot` calculado en `src/physics/orbitalMath.ts`.
4. **Cero comentarios en código:** toda la lógica se explica por nombres explícitos y esta carpeta `docs/`.

## Flujo de datos por frame

```mermaid
flowchart TD
    Frame["requestAnimationFrame (src/main.ts)"] --> Pause{"¿Pausado?"}
    Pause -- "No" --> Solar["stepSolarOrbitRK4"]
    Solar --> Climate["stepClimateAndLife"]
    Climate --> Planets["stepSolarPlanets"]
    Planets --> Binary["stepBinaryHillRK4"]
    Binary -- "Colisión" --> Impact["calculateCollisionMetrics + spawnCollisionDebris"]
    Binary -- "OK" --> Ast["stepAsteroids"]
    Ast --> Tex["syncEarthClimateVisuals"]
    Tex --> Debris["stepCollisionDebris"]
    Impact --> Debris
    Pause -- "Sí" --> Debris
    Debris --> Transforms["updateSceneTransforms"]
    Transforms --> Cam["updateCameraTransform"]
    Cam --> Render["renderer.render"]
    Render --> Throttle{"frame % 5 === 0?"}
    Throttle -- "Sí" --> Telemetry["computeTelemetrySnapshot + renderTelemetry"]
```

## Decisiones clave

- **Por qué no usar un framework UI:** el HUD tiene una estructura fija de botones, sliders y pestañas; un árbol reactivo añadiría complejidad innecesaria (YAGNI).
- **Por qué `Object.freeze` en catálogos:** permite añadir planetas, escenarios climáticos o presets editando datos en un solo archivo (OCP) sin jerarquías de clases.
- **Por qué Tailwind CSS v4 y fuentes locales (`@tailwindcss/vite`, `@fontsource/inter`, `@fontsource/jetbrains-mono`):** todas las dependencias (Three.js, Tailwind CSS y tipografías `Inter` y `JetBrains Mono`) se empaquetan en local dentro de `dist/`, sin CDNs externos y con soporte completo offline.
