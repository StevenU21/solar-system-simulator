# Sistema Solar · Tierra y Luna

Simulador astrofísico y climático interactivo en 3D construido con **Vite + TypeScript + Three.js + Tailwind CSS v4**, enfocado en la dinámica **Tierra–Luna** dentro de un Sistema Solar simplificado con 7 planetas vecinos.

## Características principales

- **Laboratorio Tierra–Luna**: ajuste de distancia lunar (`DL`), masa/radio lunar (incl. Súper-Luna), masa/radio/rotación terrestre, atmósfera y campo magnético conmutables, cometas de hielo y 4 escenarios climáticos.
- **Eventos astrofísicos**: colisión lunar con formación de anillo y Proto-Luna, muerte del Sol (500 a), supernova hipotética/Púlsar, Agujero Negro (1 M☉), estrella intrusa, asteroide tipo Chicxulub, tormenta solar (CME) y cometa gigante.
- **Sistema Solar e Inspector**: 7 planetas (3 interiores N-cuerpos y 4 exteriores RK4), cinturón de asteroides interactivo, inspección del **Sol** (las 8 fases evolutivas) y navegación interestelar hacia **Próxima Centauri (`4.24 al`)** y el sistema binario **Alfa Centauri A & B (`4.37 al`)** con órbitas keplerianas elípticas, baricentro visible y selector rápido de 12 astros en el Inspector.
- **Muerte de Alfa Centauri A (500 a)**: salto a `+2,800 Ma` con expansión adiabática del binario A–B, gigante roja brillante como Venus y nebulosa planetaria (`~6°`) en la pestaña `Cielo`, sin impacto gravitatorio ni térmico sobre la Tierra.
- **15 Experimentos guiados** y **4 pestañas de telemetría** (`Clima`, `Órbita`, `Planetas`, `Cielo`) con vista 2D del cielo y gráfica de historial climático. **Explorar** posiciona la cámara automáticamente; **Laboratorio** dispara eventos sin secuestrar la cámara del usuario.

## Requisitos y ejecución

```bash
npm install
npm run dev
```

## Scripts disponibles

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo Vite con HMR. |
| `npm run typecheck` | Valida tipos con `tsc --noEmit`. |
| `npm run typecheck:electron` | Valida tipos de los archivos de Electron (`tsconfig.electron.json`). |
| `npm run test:physics` | Ejecuta las 21 suites de regresión física en `tests/physics.test.ts`. |
| `npm run build` | Valida tipos y genera el paquete de producción en `dist/`. |
| `npm run build:electron` | Compila el proceso principal y preload de Electron en `dist-electron/`. |
| `npm run preview` | Sirve localmente el contenido de `dist/`. |
| `npm run electron:dev` | Inicia Vite y abre Electron apuntando al servidor de desarrollo con HMR. |
| `npm run electron:start` | Compila la web y Electron, y ejecuta la app en modo producción local. |
| `npm run electron:pack` | Genera el ejecutable desempaquetado en `release/win-unpacked/`. |
| `npm run electron:dist` | Genera el instalador de escritorio en `release/`. |

## Aplicación de escritorio (Electron)

El empaquetado de escritorio vive en `electron/` (`main.cts`, `preload.cts`), compilado a CommonJS en `dist-electron/` con `tsconfig.electron.json` y empaquetado mediante `electron-builder.yml`.

```bash
npm run electron:dev   # Desarrollo con Vite HMR
npm run electron:start # Ejecución local de la build de producción
npm run electron:dist  # Generación del instalador (.exe en Windows) en release/
```

En Windows, el menú superior está oculto por defecto (`autoHideMenuBar: true`) para aprovechar todo el viewport 3D; puedes mostrarlo pulsando `Alt`.

## Documentación

- [01-arquitectura.md](docs/01-arquitectura.md) — Estructura general y flujo de datos.
- [02-fisica-y-orbitas.md](docs/02-fisica-y-orbitas.md) — Integradores RK4, problema de Hill y eventos orbitales.
- [03-clima-y-vida.md](docs/03-clima-y-vida.md) — Motor térmico, atmósfera, agua y habitabilidad.
- [04-renderizado-y-ui.md](docs/04-renderizado-y-ui.md) — Escena WebGL, bloom, sky canvas y controles.
- [05-como-extender.md](docs/05-como-extender.md) — Guía para añadir planetas, escenarios y experimentos.
