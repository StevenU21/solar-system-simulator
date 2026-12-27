# 05. Cómo Extender el Proyecto (OCP)

El diseño aplica el **Principio Abierto/Cerrado (OCP)** mediante catálogos de datos congelados en [catalogs.ts](file:///c:/laragon/www/the%20earth/src/config/catalogs.ts). Para añadir contenido nuevo no hace falta modificar integradores ni condicionales del motor físico.

## 1. Añadir un nuevo planeta al Sistema Solar

Edita únicamente el arreglo `SOLAR_PLANETS` en `src/config/catalogs.ts`:

```ts
Object.freeze({
  name: 'Planeta X',
  category: 'Gigante helado',
  au: 5.2,
  periodDays: 30688.5,
  visualRadius: 2.2,
  colorHex: 0x67e8f9,
  initialAngle: 0.4,
  massEarthUnits: 14.5,
  radiusEarthUnits: 4.0,
  surfaceGravityG: 0.89,
  rotationPeriodHours: -17.2,
  rotationSpeedKmH: 9320,
  isInnerNBody: false,
  hasRings: true,
  albedo: 0.3,
  greenhouseK: 12,
  auScaleRatio: 19.2 / 5.2,
  perturbsInnerPlanets: false,
  surfaceStyle: 'cyan_ice',
  funFact: 'Su eje de rotación está inclinado 98°, por lo que rueda prácticamente de lado en su órbita.'
})
```

`createSolarScene`, `stepSolarPlanetsPhysics`, `updateSceneTransforms` (`src/rendering/sceneSync.ts`), el selector `#pi-switcher` y la pestaña `Planetas` (`src/ui/telemetry/planetsTab.ts`) lo dibujarán, simularán y mostrarán automáticamente.

## 2. Añadir un nuevo escenario climático

1. Agrega el miembro en `ClimateScenario` dentro de [enums.ts](file:///c:/laragon/www/the%20earth/src/config/enums.ts):
   ```ts
   SolarMinimum = 'solar_minimum'
   ```
2. Agrega su configuración en `CLIMATE_SCENARIOS` dentro de [catalogs.ts](file:///c:/laragon/www/the%20earth/src/config/catalogs.ts):
   ```ts
   [ClimateScenario.SolarMinimum]: Object.freeze({
     label: 'Mínimo Solar',
     thermalForcingK: -8.5,
     atmosphereMultiplier: 1.0,
     decayYears: 40.0,
     dustAlbedoBoost: 0.05,
     visualDustIntensity: 0.1
   })
   ```
3. Agrega el botón en [index.html](file:///c:/laragon/www/the%20earth/index.html) con `data-event="solar_minimum"`.

`stepClimateAndLife`, `computeClimateVisualFactors` y `syncClimateButtons` ([controlsSync.ts](file:///c:/laragon/www/the%20earth/src/ui/controls/controlsSync.ts), reexportada desde [controlsBinder.ts](file:///c:/laragon/www/the%20earth/src/ui/controlsBinder.ts)) funcionarán sin ningún cambio adicional porque TypeScript obliga a cubrir todas las claves del `Record<ClimateScenario, ClimateScenarioConfig>`.

## 3. Añadir un nuevo preset de masa y radio

1. Agrega el identificador en `BodyPresetId` ([enums.ts](file:///c:/laragon/www/the%20earth/src/config/enums.ts)).
2. Define `{ mass, radius }` en `BODY_PRESETS` ([catalogs.ts](file:///c:/laragon/www/the%20earth/src/config/catalogs.ts)).
3. Agrega el botón con `data-body-preset="<nuevo_id>"` en `index.html`.

## 4. Añadir un nuevo modo de cámara

1. Agrega el modo en `CameraMode` ([enums.ts](file:///c:/laragon/www/the%20earth/src/config/enums.ts)).
2. Define `computeTargetDistance` en `CAMERA_PRESETS` ([catalogs.ts](file:///c:/laragon/www/the%20earth/src/config/catalogs.ts)).
3. Agrega el botón con `data-cam="<nuevo_modo>"` en `index.html`.

## 5. Añadir un nuevo experimento a la pestaña Explorar

1. Agrega el nuevo identificador al tipo `ExperimentId` en [simulation.ts](file:///c:/laragon/www/the%20earth/src/types/simulation.ts).
2. Agrega la configuración congelada en `EXPERIMENTS` dentro de [catalogs.ts](file:///c:/laragon/www/the%20earth/src/config/catalogs.ts) indicando `tag`, `title`, `description`, `cameraMode`, `timeScale`, `speedMultiplier` y las variables a modificar.

`renderExperimentCards`, `runExperiment` ([timeJumpAndReset.ts](file:///c:/laragon/www/the%20earth/src/app/timeJumpAndReset.ts)) y el mapa exhaustivo `EXPERIMENT_TRIGGER_HANDLERS` ([scenarioHandlers.ts](file:///c:/laragon/www/the%20earth/src/app/scenarioHandlers.ts)) mostrarán y ejecutarán la nueva tarjeta sin tocar `index.html` ni los integradores físicos. Si el nuevo experimento introduce un nuevo evento discreto, añade una variante `{ readonly type: '...' }` a `ExperimentTrigger` en `src/types/simulation.ts` y TypeScript obligará a registrar su handler en `EXPERIMENT_TRIGGER_HANDLERS`.

- **Eventos dinámicos y `+10a`:** integra todo paso dinámico nuevo en [simulationStepper.ts](file:///c:/laragon/www/the%20earth/src/app/simulationStepper.ts) (en vez de duplicar lógica entre `main.ts` y `timeJumpAndReset.ts`) para garantizar paridad exacta en tiempo real y en saltos de década.
- **Capas visuales y controles:** registra nuevos visualizadores 3D en `AppVisualLayers` ([scenarioHandlers.ts](file:///c:/laragon/www/the%20earth/src/app/scenarioHandlers.ts)) usando `VisualLayerRegistry<T>`, y agrupa nuevos callbacks de UI dentro del dominio correspondiente en `ControlActions` ([controlsBinder.ts](file:///c:/laragon/www/the%20earth/src/ui/controlsBinder.ts)).
- **Narrativa:** si requiere narrativa o telemetría propia, añade una regla declarativa en `src/ui/telemetry/headerAndStory.ts` (o en `SKY_DESC_RULES` de `src/ui/telemetry/skyTab.ts`).

## Checklist antes de fusionar cambios

- Ejecutar `npm run typecheck` y confirmar cero errores.
- Ejecutar `npm run test:physics` y confirmar que las 21 suites de regresión pasan.
- Ejecutar `npm run build` y confirmar que `dist/` se genera limpio.
- No añadir imports de `three` ni accesos al DOM dentro de `src/physics/`.
- No escribir comentarios en archivos de código; si una ecuación o regla de negocio requiere contexto, documentarla aquí en `docs/`.
