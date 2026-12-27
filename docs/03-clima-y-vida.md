# 03. Motor de Clima, Atmósfera y Habitabilidad

El modelo climático reside en [climateEngine.ts](file:///c:/laragon/www/the%20earth/src/physics/climateEngine.ts) y opera en escalas de **años y décadas** usando relajación exponencial (`1 - exp(-dt / tau)`), lo que garantiza estabilidad numérica tanto en `Días/s` como en el salto de `+10 Años`.

## 1. Flujo solar y albedo calibrado

El flujo solar relativo a `1 UA` sigue la ley del inverso del cuadrado, admitiendo órbitas cerradas hasta `0.045 UA` (zona habitable de la Enana Blanca) más el aporte radiativo de la estrella intrusa cuando está activa:

$$F = \frac{L_\odot}{\max(0.045, r_{\text{UA}})^2} + F_{\text{intrusa}}$$

El albedo planetario dinámico combina superficie base, cobertura de hielo y polvo volcánico/aerosoles del escenario activo:

$$\alpha = \text{clamp}\bigl(0.14,\ 0.84,\ 0.225 + 0.56 \cdot \text{iceCover} + \text{dustAlbedoBoost} \cdot \text{decay}\bigr)$$

La temperatura de equilibrio sin atmósfera se calibra con `BASELINE_BARE_TEMP_K = 255.0 K` y `BASELINE_SOLAR_ABSORBED_FRACTION = 0.7078` para que a `1.00 UA` y `12%` de hielo la temperatura superficial exacta sea **`+14.8 °C`**:

$$T_{\text{bare}} = 255.0 \cdot \left(\frac{F \cdot (1 - \alpha)}{0.7078}\right)^{0.25}$$

> Este valor `0.7078` proviene de `1 - (0.225 + 0.56 × 0.12) = 0.7078`, asegurando que en estado inicial el planeta no derive térmicamente.

## 2. Retención atmosférica y efecto invernadero

- **Gravedad baja (`g_rel < 0.45`):** la atmósfera escapa progresivamente según `(g_rel / 0.45)^1.8` (mínimo `0.03 atm`).
- **Gravedad alta (`g_rel > 1.1`):** retiene atmósferas mucho más densas según `min(6.0, 1.0 + (g_rel - 1.1)^1.25 × 3.1)` (`~3.2 atm` para una Supertierra de `4.5 M⊕ / 1.55 R⊕`).
- **Erosión por flujo solar alto:** cuando `solarFlux > 3.5` (excepto en `SolarPhase.WhiteDwarf`), la atmósfera objetivo se atenúa por `max(0.25, sqrt(3.5 / solarFlux))`.
- **Interruptor de Atmósfera (`atmosphereEnabled`):** al apagarlo en `Laboratorio → Planeta Tierra`, arranca la presión **de golpe a `0.00 atm`**; a partir de ahí el efecto invernadero desaparece (`0 K`), los océanos y el hielo se subliman dejando roca árida y la vida cae estrictamente a `0%` (sin piso geotérmico de `3.5%`). Al encenderlo de nuevo, re-inyecta la atmósfera al **`100%`** (`solarAtmoRetention = 1.0` y presión devuelta por `getTargetBaseAtmosphereAtm`). El umbral de vacío está unificado en `PHYSICS_CONSTANTS.ATMO_VACUUM_THRESHOLD = 0.05` mediante el helper compartido `isAtmosphereVacuum(state)`.
- **Interruptor de Campo Magnético (`magneticFieldEnabled`):** sin escudo magnético el viento solar erosiona de forma continua `solarAtmoRetention` (hacia `0.02`, penalizando además la habitabilidad en `0.62×`), y si se lanza una **Tormenta Solar** desde el **Laboratorio**, el impacto directo (`unshieldedImpact`) reduce bruscamente la presión (`×0.62`), `solarAtmoRetention` (`×0.52`), `lifeProb` (`×0.35`), sube `+6.5 °C` y aplica `radiationDamage` con recuperación gradual (`tau = 18–45 años`).
- **Estrés por rotación extrema:** si el día terrestre cae por debajo de `8 h` (`spinFactor` hasta `0.45×`) o supera `60 h` (`spinFactor` hasta `0.55×`), se penaliza el factor térmico y la habitabilidad global.
- **Multiplicador del escenario:** definido en `CLIMATE_SCENARIOS` (p. ej. `1.35` en `Tierra Caliente`).
- **Constante de tiempo:** `tau = 16 años`.

El calentamiento por invernadero combina tres términos:

1. **Base atmosférica:** `33.0 × (1 + 0.52 × ln(atm)) K` cuando `atm > 1.0` (crecimiento logarítmico realista para altas presiones), o `33.0 × atm^0.68 K` por debajo de `1.0 atm`.
2. **Retroalimentación húmeda:** si `T > 30 °C` y `liquidWater > 1%`, suma hasta `95 K` escalado suavemente por `min(1, liquidWater / 0.25)` (sin histéresis de paso discreto).
3. **Invernadero desbocado cercano al Sol:** si `F > 1.45` y `atm > 0.25`, suma hasta `200 K` (`(F - 1.45) × 115`).

## 3. Calentamiento por mareas y escenarios

- **Mareas extremas:** solo aporta calor cuando `tideMult > 25× Luna` (`min(180, ((tideMult - 25) / 35)^0.85 × 3.8) K`).
- **Escenarios (`src/config/catalogs.ts`):**

| Escenario | Forzamiento (`thermalForcingK`) | Multiplicador atm. | Decaimiento (`decayYears`) | Boost de albedo |
| --- | --- | --- | --- | --- |
| `Normal` | `0 K` | `1.0` | Constante (`null`) | `0` |
| `IceAge` | `-19.5 K` | `1.0` | Constante (`null`) | `0` |
| `HotEarth` | `+42.0 K` | `1.35` | Constante (`null`) | `0` |
| `Winter` | `-34.0 K` | `1.0` | `5.0` años | `+0.28` |

## 3.1. Impacto tipo Chicxulub (`src/physics/asteroidImpact.ts`)

Cuando se lanza el experimento **¿Y si cae el asteroide de los dinosaurios?**, un bólido de 10 km se aproxima durante `2.2 s` hacia la cara iluminada de la Tierra y desencadena `ClimateScenario.Winter`:

- **Invierno de impacto (~20 años):** el hollín y polvo estratosféricos aumentan el albedo (`+0.28`) y aplican un forzamiento de `-34.0 K` con decaimiento exponencial `tau = 5.0` años e inercia de congelación continental `iceTau = 22.0` años al crecer el hielo.
- **Rebote térmico por CO₂ de carbonatos:** `winterReboundK = 22.0 * (1 - decay)^2 * exp(-age / 22)` evita que la Tierra quede atrapada en un estado permanente de *Tierra Bola de Nieve* una vez despejado el polvo.
- **Extinción masiva parcial y recuperación real:** durante el bloqueo fotosintético la habitabilidad efectiva se multiplica por `max(0.18, 1 - 0.85 * decay^0.45)` (`96% → ~29%`), y cuando las condiciones mejoran la recuperación biológica avanza con `tau = 14.0` años a lo largo de varias décadas.

En modos lentos (`Días/s`, `Meses/s`) se añade una onda estacional `sin(2 × earthHelioAngle) × (1 - axialStability) × 18 °C`. En saltos rápidos (`Años/s`, `Décadas/s`, `+10 Años`) esa onda se promedia a `0` para evitar artefactos.

## 4. Hielo y océanos líquidos

- **Inercia térmica:** `tau = 4.2 años` con océanos (`liquidWater > 0.2`) y `1.4 años` en planeta seco o helado.
- **Cobertura de hielo:** curva logística centrada en `1.5 °C` (`100%` bajo `-28 °C`, `0%` sobre `32 °C`, `tau = 7.5 años`).
- **Ebullición:** empieza en `64 + min(30, atm × 20) °C` y se completa `32 °C` después (`tau = 5.5 años`).
- **Conservación del agua (`waterInventory`):** el planeta rastrea su reserva total de agua (`0.0 – 2.0`). Congelar conserva el agua como hielo (al calentarse vuelven los océanos), pero la ebullición o el vacío la pierden permanentemente (`waterInventory → 0`): aunque se restaure la atmósfera y una temperatura templada, **no vuelve a aparecer agua** hasta inyectarla con cometas de hielo (`deliverIceCometWater`, `+0.42` por impacto). Al pulsar `+10a` con un cometa activo, `completeIceCometNow` entrega el agua y desactiva limpiamente el cometa (`active = false`, `elapsedSec = durationSec`) para evitar impactos fantasma posteriores.
- **Exceso hídrico y Mundo Oceánico (`waterInventory > 1.0`):** lanzar cometas de hielo sobre un planeta con agua inunda gradualmente los continentes hasta cubrir el 100% del globo (`200%`). Calentar el planeta hierve primero el exceso hídrico y luego los océanos normales hasta `0`.

## 5. Probabilidad de vida (0% a 100%)

Se calcula como el producto de cuatro factores normalizados:

$$\text{Vida} = S_{\text{temp}} \cdot S_{\text{grav/atm}} \cdot S_{\text{mareas}} \cdot S_{\text{axial}} \cdot 100$$

| Factor | Óptimo (`100%`) | Penalización |
| --- | --- | --- |
| Temperatura / Agua (`S_temp`) | `4 °C` a `26 °C` | Cae hacia `0%` por congelación profunda (`< -85 °C`) o esterilización (`>= 105 °C`). Se multiplica por `0.15` si no queda agua líquida y `T > 75 °C`. |
| Gravedad / Atmósfera (`S_grav/atm`) | `0.55 <= g_rel <= 1.35` y `0.45 <= atm <= 1.85` | Penalización continua sobre `1.35 g` (`-0.34/g`) y sobre `1.85 atm` (`-0.14/atm`, piso `0.28`). |
| Mareas (`S_mareas`) | `0.3× – 3× Luna` con agua líquida | `0%` sin agua líquida (`< 2%`); `55%` sin Luna (`0×`); decae suavemente con mareas gigantes (`>= 0.12`). |
| Estabilidad axial (`S_axial`) | Luna ligada (`0.96`) | `0.48 + 0.52 × axialStability`; perder la Luna reduce la estabilidad hacia `0.22`. |

Excepción extremófila: si la Tierra escapa del Sol (`T < -80 °C`), conserva masa `>= 0.4 M⊕` y **retiene su hidrosfera** (`solarAtmoRetention >= 0.15` y `liquidWater + iceCover >= 0.05`), se mantiene un piso de `3.5%` representando vida microbiana en fuentes geotérmicas subsuperficiales. Si perdió océanos y atmósfera (p. ej. al quedarse en `1.00 UA` durante la Gigante Roja o recibir una Supernova), `Temp/Agua` y la vida caen estrictamente a **`0%`**.

Tras una colisión lunar, la Tierra **no desaparece**: la energía de la Luna (`~2%` de la energía de ligadura terrestre) funde la superficie creando un **océano de magma a `2,250 °C`** y desgasifica una **atmósfera volcánica densa** (`~1.85 atm` a `1 M⊕`, modulada por gravedad y distancia solar), manteniendo `lifeProb = 0%`.

- **Enfriamiento y punto de Draper (`525 °C`):** el calor interno decae como `1520 e^(-t/26) + 650 e^(-t/190)`. Al bajar de **`525 °C`** la incandescencia roja cae estrictamente a **`0`**.
- **Re-condensación:** cuando `T` cae bajo el punto de ebullición dependiente de la presión atmosférica, el vapor retenido vuelve a formar océanos oscuros estériles o capas de hielo polar si baja de `0 °C`.
- **Proto-Luna y migración tidal:** entre los años `120` y `540` post-impacto, el material exterior al límite de Roche se agrupa en una nueva Proto-Luna (`~18%` de la masa lunar, `~58%` del radio). Nace en `60,000 km` y se aleja por fricción de marea hasta `175,000 km` entre `550` y `10,000` años, estabilizando el eje (`0.18 → 0.74`).
- **Habitabilidad viva vs. recuperación biológica:** los 4 factores (`Temp/Agua`, `Grav/Atmós`, `Mareas`, `Eje Axial`) siempre se calculan en tiempo real mediante `evaluateHabitability`. Tras la esterilización, la biosfera (`bioRecovery`) permanece en `0%` y solo comienza a renacer a partir de `1,500` años (escala geológica comprimida) si el planeta mantiene condiciones habitables (`potentialLife >= 25`, `liquidWater >= 0.12`, `T < 85 °C`).

## 6. Efectos térmicos y atmosféricos de la muerte del Sol

- El flujo solar efectivo usa `state.sun.luminositySolar / rAU²` (en `SolarPhase.MainSequence` vale `1 / rAU²`).
- **Erosión acumulativa por flujo (`solarAtmoRetention`):** en lugar de borrar la atmósfera solo por cambiar de fase, la erosión ocurre únicamente cuando el flujo solar real supera `45×` (p. ej. la Tierra a `1.00 UA` durante la Gigante Roja). Si la Tierra se aleja a `>= 2.40 UA` antes de la Gigante Roja, conserva su atmósfera (`~1.00 atm`) y sus océanos congelados (`100%` hielo).
- **Zona habitable de la Enana Blanca (`0.05 – 0.07 UA`):** al entrar en `SolarPhase.WhiteDwarf`, se habilita acercar la Tierra hasta `0.05 UA` (preset `0.06 UA`). Una Tierra rescatada descongela sus océanos allí, aunque la Esfera de Hill se encoge drásticamente y la Luna tiende a escapar por marea solar.
- **Incandescencia no-colisional:** incluso sin impacto lunar, si la temperatura terrestre supera `525 °C` (punto de Draper) durante la Gigante Roja, `computeClimateVisualFactors` eleva `magmaFactor` para mostrar el brillo incandescente de la corteza hasta `1,650 °C`.
- **Tierra engullida:** si `state.solar.engulfed` es verdadero (por ejemplo si la Tierra fue acercada a `<= 0.72 UA`), el clima se fija en `3,200 °C`, sin atmósfera, agua ni vida (`0%` en todos los factores).
- **Agujero Negro Solar (`L = 0`):** conserva las órbitas y la atmósfera (`1.00 atm`) mientras la temperatura cae hacia `-240 °C`, manteniendo un piso extremófilo geotérmico de `3.5%` porque no pierde su hidrosfera.
- **Impacto de onda de Supernova (`supernova.earthHit`):** reduce la retención atmosférica al mínimo (`solarAtmoRetention = 0.02`), evaporando océanos y llevando hielo, agua y vida estrictamente a `0%` mientras el planeta escapa al espacio interestelar.

## 7. Viento planetario en superficie (`computePlanetaryWind`)

El modelo de viento vive en `src/physics/orbitalMath.ts` y usa **velocidad superficial (`km/h`)** (referencia Tierra: `~32 km/h`) junto con la **fuerza equivalente por densidad** ($\sqrt{\text{atm}}$):

- **Requisitos base:** si el planeta fue engullido o `isAtmosphereVacuum(state)` (`atm < 0.05`, `ATMO_VACUUM_THRESHOLD`), el viento es `0 km/h` (`Vacío (sin aire)`).
- **Motor térmico:** escala con el flujo solar y el calor latente de los océanos; en `Agujero Negro` o `Púlsar` sin radiación cae a `Calma helada`.
- **Rotación / Coriolis:** a rotación rápida (`3× – 8×`) forma **bandas zonales** tipo Júpiter (`bandingFactor`); a rotación lenta (`0.2×`) domina una `Brisa día-noche`.
- **Densidad y fricción:** en Supertierras densas la presión amortigua levemente los `km/h` en suelo pero multiplica la **fuerza equivalente**; en **Mundo Oceánico** la ausencia de continentes eleva la velocidad (`+42%` máximo); en planetas secos con aire se activan **tormentas de polvo** ocres (`dustTint`).
- **Súper-Luna y Tormenta Solar:** no inflan artificialmente el viento superficial; la Luna solo incide indirectamente cuando su pérdida desestabiliza el eje axial (`axialStability`).
