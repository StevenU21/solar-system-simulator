# 02. Física, Integradores Orbitales y Colisiones

Toda la simulación numérica vive en `src/physics/` sin dependencias de Three.js ni del navegador.

## Constantes físicas principales (`src/config/constants.ts`)

| Constante | Valor | Propósito |
| --- | --- | --- |
| `LUNAR_DISTANCE_KM` | `384400` km | Unidad de distancia local (`1× DL`). |
| `ASTRONOMICAL_UNIT_KM` | `149597870` km | Unidad de distancia heliocéntrica (`1 UA`). |
| `EARTH_RADIUS_KM` | `6371` km | Radio terrestre (`1 R⊕`). |
| `MOON_RADIUS_KM` | `1737.4` km | Radio lunar. |
| `MOON_MASS_IN_EARTH_MASSES` | `1 / 81.30059` | Masa de la Luna en unidades de `M⊕`. |
| `EARTH_MASS_KG` | `5.9722e24` kg | Masa terrestre para energía de impacto en julios. |
| `SUN_MASS_IN_EARTH_MASSES` | `332946.0` | Relación masa Sol / Tierra para la Esfera de Hill y asteroides. |
| `JUPITER_MASS_IN_EARTH_MASSES` | `317.8` | Referencia comparativa en la pestaña Planetas. |
| `GRAVITATIONAL_CONSTANT_SI` | `6.6743e-11` | Constante `G` en unidades SI para velocidad de escape mutuo. |
| `EARTH_MU_KM3_PER_DAY2` | `398600.4418 × 86400²` | Parámetro gravitacional estándar de la Tierra en `km³/día²`. |
| `SUN_MU_AU3_PER_DAY2` | `4π² / 365.25636²` | Parámetro gravitacional solar en `UA³/día²` (3.ª ley de Kepler). |
| `SIDEREAL_YEAR_DAYS` | `365.25636` días | Año sidéreo para conversiones tiempo-clima. |
| `CHICXULUB_IMPACT_JOULES` | `4.2e23` J | Energía de referencia del impacto que extinguió a los dinosaurios. |

## 1. Órbita heliocéntrica (`src/physics/solarOrbit.ts`)

El movimiento del baricentro Tierra-Acompañante alrededor del Sol se integra en el plano `XZ` en **unidades astronómicas (UA) y días** usando Runge-Kutta de orden 4 (`RK4`) con subpaso adaptativo:

$$\vec{a}(\vec{r}) = -\frac{\mu_\odot}{r^3} \vec{r}, \qquad \mu_\odot = M_\odot(t) \cdot \text{SUN\_MU}$$

- **Subpaso adaptativo:** `hMax = clamp(0.05, 2.5, localPeriod / 90)`. Permite saltar +10 años o simular décadas por segundo sin que la órbita se degrade ni explote.
- **Límite de radio mínimo (softening):** `r >= 0.04 UA` para evitar singularidades numéricas al acercarse al Sol (permite la zona habitable de la Enana Blanca en `0.05–0.07 UA`).
- **Escape solar:** se evalúa la energía orbital específica:
  $$\varepsilon = \frac{1}{2}v^2 - \frac{\mu_\odot}{r}$$
  Si `ε >= 0` o `r > 14.0 UA`, el sistema se marca como `escaped = true`. Al alcanzar el borde visual (`28.0 UA`), la Tierra escapada queda estacionada conservando su velocidad hiperbólica (sin amortiguación artificial). El botón **Expulsar Tierra de Órbita Solar** aplica un impulso de `1.18 × v_escape` en la dirección de la velocidad actual.

## 2. Sistema binario en el marco rotante de Hill (`src/physics/binaryOrbit.ts`)

La órbita de la Luna alrededor de la Tierra se modela mediante la **aproximación de Hill de 3 cuerpos** en kilómetros y días. El eje `+X` apunta radialmente hacia afuera del Sol (Luna Llena) y `-X` hacia el Sol (Luna Nueva/Eclipse).

Las aceleraciones incluyen gravedad mutua, fuerza de Coriolis y marea solar:

$$a_x = -\frac{\mu}{r^3} x + 2\Omega_\odot v_y + 3\Omega_\odot^2 x$$
$$a_y = -\frac{\mu}{r^3} y - 2\Omega_\odot v_x$$
$$a_z = -\frac{\mu}{r^3} z - \Omega_\odot^2 z$$

- Si `state.solar.escaped` es verdadero, `Ω_sun = 0` porque la influencia tidal solar desaparece.
- La órbita inicia con fase `-1.15 rad` (gibosa creciente, ~70% iluminada) para mostrar iluminación día/noche desde el primer frame.
- **Subpaso adaptativo:** `hMax = clamp(0.02, 0.45, localPeriod / 75)` con tope de `1200` iteraciones.

### Estabilidad de la Esfera de Hill

$$R_{\text{Hill}} = r_{\text{UA}} \cdot \text{AU\_KM} \cdot \sqrt[3]{\frac{M_1 + M_2}{3 M_\odot}}$$

| Estado (`OrbitStatus`) | Condición |
| --- | --- |
| `Stable` | `d <= 0.56 × R_Hill` y relación `maxDist / minDist <= 1.48` |
| `Perturbed` | `d > 0.56 × R_Hill` o excentricidad alta (`maxDist / minDist > 1.48`) |
| `Ruptured` | `d > 1.02 × R_Hill` (el acompañante escapa) |
| `Collided` | `d <= getCollisionLimitKm(state)` |

## 3. Límite y física de colisión (`src/physics/collisionPhysics.ts`)

El umbral de colisión (`getCollisionLimitKm`) toma el máximo entre el contacto físico escalado (`1.45 × (R1 + R2)`) y el `92%` de la suma de radios visuales proyectada a kilómetros, evitando que en 3D los planetas se atraviesen antes de explotar.

Al impactar:

1. Se calcula la masa reducida: $\mu_m = \frac{m_1 m_2}{m_1 + m_2}$.
2. Se obtiene la velocidad mínima de escape mutuo al contacto:
   $$v_{\text{esc}} = \sqrt{\frac{2 G_{\text{SI}} (m_1 + m_2)}{R_1 + R_2}}$$
3. Se usa $v_{\text{imp}} = \max(v_{\text{esc}}, v_{\text{sim}})$ para evitar energías subestimadas por pasos discretos.
4. Energía total de impacto: $E = \frac{1}{2} \mu_m v_{\text{imp}}^2$, expresada también en múltiplos de Chicxulub (`4.2e23 J`).

## 4. Fuerzas de marea y métricas derivadas (`src/physics/orbitalMath.ts`)

- **Fuerza de marea relativa a la Luna actual:**
  $$T_{\text{rel}} = M_{\text{moon\_mult}} \cdot R_1 \cdot \left(\frac{1}{\max(0.2, d_{\text{DL}})}\right)^3$$
  En estado `Ruptured`, vale `0`. En `Collided`, vale `0` mientras no exista satélite; cuando nace la Proto-Luna utiliza su masa relativa (`massRatio`) y distancia (`max(0.08, protoDistDL)`).
- **Gravedad superficial relativa:** `g_rel = M / R²`.
- **Densidad media:** `ρ = 5.51 × M / R³` en `g/cm³`.
- **Desplazamiento del baricentro respecto a la Tierra:** `d × M2 / (M1 + M2)`.
- **Rotación dinámica (`getEarthRotationPeriodHours`):** `((23.9345 / max(0.35, earthMass)^0.31) × max(0.2, moonMassMultiplier)^0.14) / max(0.2, earthRotationMultiplier)`. El usuario puede ajustar la velocidad de giro (`0.2× – 8.0×`) en `Laboratorio → Planeta Tierra`. Para una Supertierra de `4.5 M⊕`, el día se acorta a `~15.0 h` (`~4,130 km/h` ecuatoriales), mientras que la traslación permanece en `29.8 km/s` (`3ª ley de Kepler`).
- **Velocidad de escape:** `11.186 × sqrt(M / R)` en `km/s` (`~19.1 km/s` en Supertierra de `4.5 M⊕ / 1.55 R⊕`).
- **Captura elíptica súbita y circularización tidal secular (Opción B):** `applyBaselineMoonVelocity` conserva la velocidad tangencial base (con cota mínima fuera de `getCollisionLimitKm × 1.12` para evitar penetración visual en 3D), generando una elipse pronunciada (`e ≈ 0.34`, mareas `~13×`) que `applySecularTidalCircularization` amortigua conservando el momento angular hacia una órbita circular en ~2–3 siglos (`tauYears` escala con `(rPerigee / 0.42 DL)^2.4 / sqrt(earthMass)`).
- **Súper-Luna masiva (`moonMassMultiplier` / `moonRadiusMultiplier`):** escala la masa (`9×` ≈ `0.11 M⊕`, tamaño Marte) y radio (`1.95×`) sin modos paralelos. El baricentro sale fuera de la Tierra (`~38,300 km`), las mareas suben a `9×`, el periodo lunar baja a `~26.0 días`, el frenado por marea alarga el día terrestre a `~32.5 h`, el eje queda ultra-estabilizado (`0.99`) y el diámetro aparente/brillo en **Cielo** crecen a `~2×` / `~3.8×`.

## 5. Física N-cuerpos de todo el Sistema Solar (`src/physics/solarPlanetsPhysics.ts`)

Los **7 planetas** (`8` contando la Tierra) se integran mediante **Runge-Kutta 4** usando la masa solar dinámica `M_sun(t)`:

- **Planetas interiores (`Mercurio`, `Venus`, `Marte`):** sienten simultáneamente al **Sol**, el sistema **Tierra-Luna** (mientras la Tierra no sea engullida) y **Júpiter**. Los encuentros cercanos (`< 0.085 UA`) alteran su órbita e incluso pueden expulsarlos.
- **Gigantes exteriores (`Júpiter`, `Saturno`, `Urano`, `Neptuno`):** se integran primero en RK4 heliocéntrico con `muSun = baseSunMu × massSolar`, para que también **expandan sus órbitas suavemente (`~1.8×`)** cuando el Sol pierde masa, actualizando la posición de Júpiter antes de calcular el tirón sobre los planetas interiores.
- **Excentricidad instantánea:** se calcula a partir de la energía específica `ε` y el momento angular específico `h`: `e = sqrt(max(0, 1 + 2 ε h² / muSun²))`, evitando falsos picos por expansión adiabática.
- **Corrección física clave:** `muEarth` y `muJupiter` se calculan con `baseSunMu` (sin multiplicar por `massSolar`), porque las masas planetarias no disminuyen cuando el Sol pierde su envoltura.
- **Engullimiento y expulsión:** cuando `engulfRadiusAU > 0` y un planeta (incluida la Tierra) entra en `0.98 × engulfRadiusAU`, se marca como `engulfed = true`. Los planetas expulsados que alcanzan `30.0 UA` quedan estacionados en el borde conservando su velocidad hiperbólica real (sin frenado artificial) y continúan actualizando `estimatedTempC`.

## 6. Evolución solar en 500 años (`src/physics/solarEvolution.ts`)

Modelo comprimido en 4 fases (sin supernova) definido en el perfil compartido `evaluateSolarDeathProfile(age)` (OCP), reutilizado tanto por el Sol como por **Alfa Centauri A**:

| Ventana | Fase | Masa solar | Luminosidad | Radio visual |
| --- | --- | --- | --- | --- |
| `0 – 120 a` | `Subgigante` | `1.00 → 0.98 M☉` | `1× → 8× L☉` | `0.10 → 0.25 UA` |
| `120 – 330 a` | `Gigante Roja` | `0.98 → 0.75 M☉` | `8× → 350× L☉` | `0.25 → 0.98 UA` |
| `330 – 430 a` | `Nebulosa Planetaria` | `0.75 → 0.55 M☉` | `350× → 0.08× L☉` | Contracción del núcleo (`→ 0.016 UA`) |
| `430 – 500 a+` | `Enana Blanca` | `0.55 M☉` | `0.08× → 0.004× L☉` | `0.016 → 0.014 UA` (`0.028 UA` en Agujero Negro) |

- **Época futura (`SOLAR_DEATH_EPOCH_YEARS = 5,400,000,000`):** al activar el evento solar se aplica un desplazamiento visual `epochYearOffset` en el HUD superior (`Año +5,400,000,xxx · Día y`) sin alterar `daysElapsed` ni la escala de la gráfica climática.
- **Sublimación de los anillos de Saturno:** al subir el flujo real en Saturno por encima de `0.35`, `saturnRingIntegrity` decae irreversiblemente (hasta pulsar **Restaurar**) hacia `0.12`.
- **Esfera de Hill ampliada:** `R_Hill` usa `SUN_MASS × massSolar`, por lo que al perder masa solar y expandirse la órbita terrestre, la Luna permanece aún más ligada.
- **Temperaturas planetarias estimadas:** `estimatePlanetSurfaceTempC` actualiza la temperatura aproximada de Mercurio, Venus, Marte, Júpiter, Saturno, Urano y Neptuno considerando su distancia real escalada (`auScaleRatio`).

### Sistema binario Alfa Centauri A & B y muerte de Alfa Centauri A (`orbitalMath.ts` + `solarEvolution.ts`)

- **Órbita kepleriana (`computeAlphaCentauriOrbit`):** resuelve la ecuación de Kepler (5 iteraciones de Newton) con `P = 79.91 años`, `e = 0.5179`, semieje mayor físico `a = 23.52 UA` (`ALPHA_CEN_VISUAL_SEMI_MAJOR = 92`) y masas base `1.0788 M☉` (A) y `0.9092 M☉` (B).
- **Expansión adiabática:** al activar `activateAlphaCentauriDeath` (época `ALPHA_CEN_DEATH_EPOCH_YEARS = 2_800_000_000`, `500 años` comprimidos), A pierde masa (`1.08 → 0.594 M☉`) reutilizando `evaluateSolarDeathProfile`, y la órbita binaria se ensancha automáticamente según `expansion = baseTotal / (massA + massB)` recalculando `fracA` y `fracB`.
- **Escala visual y efecto terrestre:** `visualScale` crece de `1.0×` a `2.65×` en `Gigante Roja` y se contrae a `0.24× → 0.20×` en `Enana Blanca`. Al encontrarse a `4.37 al`, el evento tiene efecto gravitatorio y térmico **exactamente nulo** sobre la Tierra y el Sistema Solar.

## 7. Estrella intrusa hiperbólica (`src/physics/intruderStar.ts`)

Simula el paso cercano (*flyby*) determinista de una enana naranja (`0.50 M☉`, `0.22 L☉`) entrando desde `7.5 UA` con velocidad hiperbólica (`v_inf = 1.05 × sqrt(baseSunMu)`) y perihelio calibrado en `1.85 UA` (`theta = earthHelioAngle - 0.9`, cero `Math.random()`).

- **Diferencia clara respecto a `rogue_earth`:** en lugar de expulsar la Tierra al vacío, la deja **ligada al Sol en una órbita muy excéntrica (`e ≈ 0.35`, entre `~0.71` y `~1.48 UA`)** con estaciones extremas, mientras deforma a Marte, Júpiter y el resto de planetas en elipses cruzadas (y oculta los anillos circulares guía cuando `e > 0.08` / `0.12`).
- **Aceleración heliocéntrica exacta (directa + indirecta):** `a = a_directa(cuerpo ← intrusa) - a_indirecta(Sol ← intrusa)`, aplicada a la **Tierra**, los **7 planetas** y los **36 asteroides** en `RK4`.
- **Esfera de Hill dual y "Segundo Sol" en Cielo:** mientras la intrusa está activa (`dEarth < 5.2 UA`), aparece como un segundo sol naranja en la pestaña **Cielo** y aporta `0.22 / d²` al flujo recibido por la Tierra.

## 8. Agujero Negro Solar de 1 M☉ (`SolarPhase.BlackHole`)

Al activar `activateBlackHoleSun(state)` en `src/physics/solarEvolution.ts`, el Sol colapsa manteniendo exactamente `massSolar = 1.00 M☉` y bajando `luminositySolar = 0`:

- **Órbitas intactas:** al no cambiar la masa central ni el parámetro gravitacional `μ`, todos los planetas y la Luna mantienen exactamente su misma trayectoria (rompe el mito del agujero negro "aspiradora").
- **Congelación global:** `estimatePlanetSurfaceTempC` escala el efecto invernadero por `min(1, flux × 20)`, de modo que Venus, Mercurio, Marte y los gigantes se congelan por debajo de `-240 °C`. La Tierra conserva `1.00 atm` y cae hacia `-240 °C` con un piso geotérmico de vida extremófila del `3.5%`.
- **Oscuridad lunar:** `computeTelemetrySnapshot` fuerza `lumScale = 0` bajo Agujero Negro o Púlsar para que el brillo reflejado por la Luna caiga a `0`.

## 9. Supernova hipotética y Púlsar (`src/physics/supernova.ts`)

Experimento físico contrafactual (el Sol real carece de masa suficiente para detonar) que demuestra el papel gravitatorio y radiativo de la masa central:

- **Pérdida súbita de masa (`1.00 → 0.22 M☉`):** al detonar cae drásticamente la gravedad solar; los planetas sobrevivientes (incluida la Tierra) superan la nueva velocidad de escape y pasan a órbitas hiperbólicas hacia el espacio interestelar.
- **Onda expansiva progresiva:** expande `shockwaveRadiusAU` vaporizando a **Mercurio**, despojando atmósfera y océanos de la Tierra (`solarAtmoRetention = 0.02`, vida estrictamente `0%`) y degradando los anillos de Saturno. En saltos de `+10a`, `completeSupernovaShockwaveNow` devuelve el resultado agregado para anunciar todos los eventos y deseleccionar un planeta enfocado si fue vaporizado.
- **Remanente central (`SolarPhase.NeutronStar`):** al concluir la expansión queda un **Púlsar** giratorio de `0.22 M☉` con haces polares y nebulosa remanente, sin luz térmica para iluminar la Luna.

## 10. Cometa Gigante hiper-excéntrico (`src/physics/comet.ts`)

Simula la entrada de un cometa de gran núcleo (`e = 0.88`, `q = 0.36 UA`, `a = 3.00 UA`, inclinación `7°`) integrado en **3D RK4** bajo la masa solar dinámica y la aceleración indirecta de la estrella intrusa.

- **Ruptura del *Sesgo de Estela de Avión*:** la cola no apunta detrás de la velocidad orbital. `ionDir` se calcula estrictamente como el vector unitario **antisolar** (`normalize(r)`), empujado por el viento solar; `dustDir` mezcla `0.72 × ionDir - 0.28 × normalize(v)` para curvar la cola de polvo dorada por presión de radiación e inercia kepleriana.
- **Actividad por flujo solar:** `activity` escala con `luminositySolar / rAU²` (cero bajo Agujero Negro o Púlsar), alcanzando su pico cerca del perihelio (`< 0.50 UA`).
- **Lluvia de meteoros inocua:** cuando `activity > 0.12` y la distancia Tierra-cometa cae por debajo de `0.65 UA`, aumenta `meteorShowerIntensity` y la pestaña **Cielo** dibuja meteoros cian y dorados sin alterar la órbita ni el clima terrestre.

## 11. Tormenta solar / CME (`src/physics/solarStorm.ts`)

- **Tránsito escalado a órbitas cercanas:** calcula `frontAU`, `targetAU`, `speedAU` (`max(0.015, targetAU / 3.6)`) y `hitMargin` (`min(0.04, rAU × 0.2)`), preservando `hitAtSec` y `hitEarthNow` incluso en el último paso del salto o con órbitas muy cerradas.
- **Bloqueo por fase estelar:** `launchSolarStorm` solo se permite en estrellas activas (`MainSequence`, `Subgiant` o `RedGiant`); queda bloqueada en `BlackHole`, `NeutronStar`, `Supernova`, `PlanetaryNebula` y `WhiteDwarf`.

## 12. Asteroides cercanos (`src/physics/asteroidBelt.ts`)

Los 36 asteroides naranjas se integran con Euler semi-implícito en `UA` bajo la gravedad solar dinámica (`baseSunMu × massSolar`), la estrella intrusa y un tirón gravitatorio del sistema Tierra-Luna (`×420`) cuando la Tierra no está engullida y la distancia 3D es menor a `0.28 UA`.

- **Sub-pasos anti-túnel:** a menos de `0.22 UA` de la Tierra cada asteroide se integra en `4` sub-pasos para evitar que atraviese el planeta en un frame.
- **Esquive gravitatorio y no penetración:** `stepAsteroidBelt` recibe las posiciones reales `earthMesh` y `moonMesh` en coordenadas de mundo. En rozamientos tangenciales empuja el asteroide fuera del radio visual (`earthHitAU × 1.16` / `moonHitAU × 1.15`) y refleja la componente radial entrante con impulso tangencial (`1.18×`).
- **Desintegración atmosférica:** un impacto frontal casi directo (`sinAlpha < 0.25` y `dist < earthHitAU × 0.92`) se desintegra y reinserta el asteroide en una órbita segura a `>= 0.45 UA` de la Tierra.
- **Límites solares:** si un asteroide escapa fuera de `9.5 UA` o cae dentro de `max(0.25, 1.06 × engulfRadiusAU)`, también se reinserta con `respawnAsteroidSafe`.
