# Sistema Solar · Tierra y Luna

Simulador astrofísico y climático interactivo en 3D construido con **Vite + TypeScript + Three.js + Tailwind CSS v4**, enfocado en la dinámica **Tierra–Luna** dentro de un Sistema Solar simplificado con 7 planetas vecinos.

## Características principales

- **Laboratorio Tierra–Luna**: ajuste de distancia lunar (`DL`), masa/radio lunar (incl. Súper-Luna), masa/radio/rotación terrestre, atmósfera y campo magnético conmutables, cometas de hielo y 4 escenarios climáticos.
- **Eventos astrofísicos**: colisión lunar con formación de anillo y Proto-Luna, muerte del Sol (500 a), supernova hipotética/Púlsar, Agujero Negro (1 M☉), estrella intrusa, asteroide tipo Chicxulub, tormenta solar (CME) y cometa gigante.
- **Sistema Solar e Inspector**: 7 planetas (3 interiores N-cuerpos y 4 exteriores RK4), cinturón de asteroides interactivo e inspector orbital editable por planeta.
- **14 Experimentos guiados** y **4 pestañas de telemetría** (`Clima`, `Órbita`, `Planetas`, `Cielo`) con vista 2D del cielo y gráfica de historial climático.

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
| `npm run test:physics` | Ejecuta las 20 suites de regresión física en `tests/physics.test.ts`. |
| `npm run build` | Valida tipos y genera el paquete de producción en `dist/`. |
| `npm run preview` | Sirve localmente el contenido de `dist/`. |

## Documentación

- [01-arquitectura.md](docs/01-arquitectura.md) — Estructura general y flujo de datos.
- [02-fisica-y-orbitas.md](docs/02-fisica-y-orbitas.md) — Integradores RK4, problema de Hill y eventos orbitales.
- [03-clima-y-vida.md](docs/03-clima-y-vida.md) — Motor térmico, atmósfera, agua y habitabilidad.
- [04-renderizado-y-ui.md](docs/04-renderizado-y-ui.md) — Escena WebGL, bloom, sky canvas y controles.
- [05-como-extender.md](docs/05-como-extender.md) — Guía para añadir planetas, escenarios y experimentos.
