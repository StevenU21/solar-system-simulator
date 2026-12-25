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
- Acompañante: `+M1 / (M1 + M2)`

De este modo, la rotación día/noche y las fases que se ven en 3D coinciden con el ángulo real hacia la luz puntual del Sol en `(0, 0, 0)`.

### Iluminación PBR en Three.js moderno

Al usar Three.js r172+ desde npm (migrado desde r128), se aplican dos ajustes para conservar el aspecto original sin oscurecimiento ni lavado de color:

- Todas las `CanvasTexture` de color usan `texture.colorSpace = THREE.SRGBColorSpace`.
- La luz puntual solar y el destello de colisión declaran `decay = 0` explícito, acompañados de `AmbientLight(0x1e293b, 0.65)`.

## 3. Texturas procedurales (`src/rendering/textures.ts`)

No se descargan imágenes externas. Todo se pinta en `Canvas 2D` con semilla determinista (`createSeededRandom`):

- **Tierra dinámica (`512×256`):** 42 parches continentales fijos. Se repinta solo cuando el hielo o el calor cambian más de `0.025` (o hay polvo volcánico activo), evitando coste innecesario por frame.
- **Tierra Extra / Luna / Sol:** se generan una vez al iniciar la escena.
- **Corona solar tricapa y estrellas radiales:** sprites aditivos (`innerHalo`, corona con rayos procedurales `createSolarCoronaTexture()` en rotación lenta y halo exterior) junto con un campo estelar en dos capas usando `createStarDotTexture()`.

### Atmósfera Fresnel y lado nocturno legible (`src/rendering/atmosphere.ts`)

Un `ShaderMaterial` aditivo (`FrontSide`, `depthWrite: false`) calcula el borde Fresnel modulado por el ángulo hacia el Sol: mantiene un contorno sutil (`0.28`) incluso en el lado nocturno y se intensifica (`1.15`) en el terminador diurno. Los materiales `MeshStandardMaterial` de la Tierra y su acompañante añaden un `emissive` tenue (`0x0b1729`) para conservar legibilidad en fases cercanas a `0%`.

### Etiquetas 2D proyectadas (`src/rendering/labelsOverlay.ts`)

Proyecta las posiciones 3D del Sol, los planetas exteriores/interiores, la Tierra (con retículo azul) y su acompañante a coordenadas de pantalla mediante `Vector3.project(camera)`. En vista `Tierra` muestra `Tierra` y `Tierra Extra`/`Luna`; en `Interior` y `Sistema` oculta el acompañante para evitar solapamientos y muestra `Sol` y los planetas del catálogo.

### Gráfica histórica de clima y vida (`src/rendering/climateChart.ts`)

`climateEngine.ts` registra hasta `140` muestras (`ClimateHistoryPoint`) cada `>= 0.08` años (o de inmediato en colisión). `climateChart.ts` dibuja en Canvas 2D la serie de probabilidad de vida (`0–100%`, verde) y la temperatura superficial (escala dinámica con línea `0 °C`, azul `#67b7ff`).

## 4. Efectos de colisión 3D (`src/rendering/collisionEffects.ts`)

Al detectar un impacto se ocultan ambos planetas, sus atmósferas y abultamientos de marea, y se crea un `THREE.Group` en el punto medio que contiene:

- Destello `PointLight(0xffedd5, 9.0, 45, 0)` con decaimiento exponencial.
- Esfera de onda expansiva de plasma y anillo ígneo aditivos.
- `54` fragmentos dodecaédricos (magma y roca) con arrastre viscoso y ligera rotación orbital.
- `900` partículas incandescentes en un único `BufferGeometry` de puntos.

## 5. Cámara orbital (`src/rendering/cameraController.ts`)

Coordenadas esféricas (`yaw`, `pitch`, `distance`) alrededor del baricentro de la Tierra (modo `Earth`) o del Sol (modos `Inner` y `Solar`):

- Interpolación suave hacia `targetDistance` (`0.12` por frame).
- Soporte de ratón (arrastre + rueda) y táctil (1 dedo rotar, 2 dedos zoom pellizco).
- Sacudida aleatoria tras colisión que decae linealmente (`shake -= dtSec × 1.1`).

## 6. Comparador 2D del cielo nocturno (`src/rendering/skyCanvas.ts`)

Compara a la izquierda la Luna de referencia (`0.52°`) y a la derecha el astro simulado, **ambos con la misma fase actual**:

- La fracción iluminada proviene del ángulo respecto al Sol en el marco de Hill: `illum = 0.5 × (1 + x / r)`.
- `isWaxing = y < 0` (movimiento prógrado antihorario).
- Si `illum < 0.015` y el satélite sigue ligado, se dibuja una corona solar representando un eclipse.
- Solo se redibuja cuando la pestaña **Cielo** está visible.

## 7. Sistema visual Observatorio y rendimiento de la interfaz (`src/ui/`)

La interfaz sigue un lenguaje de instrumento científico con regla **90 / 8 / 2**:

- **90% monocromo neutro:** fondo espacial `#05070b`, paneles mate `.instrument-panel` (`rgba(10, 14, 21, 0.88)` con `blur(16px)`), separadores finos `1px` (`divide-white/[0.06]`) sin tarjetas anidadas y tipografía `tabular-nums` en todos los valores numéricos.
- **8% acento técnico único:** azul instrumental `#67b7ff` para cámara activa, pestaña activa, botones de escenario seleccionados e indicadores de enfoque.
- **2% color semántico estricto:** verde (`EN VIVO`, estable, habitable), ámbar (`PAUSA`, perturbada, expulsión solar) y rojo (`COLISIÓN`, órbita rota, rumbo de colisión).
- **Cero emojis:** toda la iconografía usa SVGs geométricos monocromos en línea.

### Controles, paneles colapsables y atajos de teclado

- **Barra superior:** estado real de la simulación (`EN VIVO` / `PAUSA` / `COLISIÓN`), contador temporal y botones para colapsar el panel izquierdo, derecho o activar el modo observación limpia.
- **Dock inferior unificado:** selector de cámara (`Tierra`, `Interior`, `Sistema`) junto con controles de reproducción, escala temporal, velocidad, `+10a` y `Reiniciar`.
- **Atajos de teclado** (desactivados cuando el foco está en un `input`, `select` o `textarea`):

| Tecla | Acción |
| --- | --- |
| `Espacio` | Pausar o reanudar la simulación |
| `1` / `2` / `3` | Cambiar cámara (`Tierra`, `Interior`, `Sistema`) |
| `L` | Mostrar u ocultar etiquetas celestes proyectadas en 2D |
| `H` | Mostrar u ocultar ambos paneles laterales (modo observación) |
| `R` | Reiniciar simulación a condiciones iniciales |

### Rendimiento

Para mantener 60 fps fluidos, el bucle principal en `src/main.ts` actualiza el DOM cada **5 frames** (`uiFrameCounter % 5 === 0`). Todas las pestañas leen un único `TelemetrySnapshot` sin recalcular física.
