(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();var be=(n=>(n.Stable="stable",n.Perturbed="perturbed",n.Ruptured="ruptured",n.Collided="collided",n))(be||{}),Xe=(n=>(n.Earth="earth",n.Inner="inner",n.Solar="solar",n))(Xe||{}),Ct=(n=>(n.Days="days",n.Months="months",n.Years="years",n.Decades="decades",n))(Ct||{}),On=(n=>(n.Normal="normal",n.IceAge="ice_age",n.HotEarth="hot_earth",n.Winter="winter",n))(On||{}),et=(n=>(n.Info="info",n.Warn="warn",n.Danger="danger",n))(et||{}),_a=(n=>(n.Climate="climate",n.Orbit="orbit",n.Planets="planets",n.Sky="sky",n))(_a||{}),oa=(n=>(n.Mars="mars",n.Earth="earth",n.Super="super",n))(oa||{}),we=(n=>(n.MainSequence="main_sequence",n.Subgiant="subgiant",n.RedGiant="red_giant",n.PlanetaryNebula="planetary_nebula",n.WhiteDwarf="white_dwarf",n))(we||{});const ti=Object.freeze([Object.freeze({name:"Mercurio",au:.39,periodDays:87.97,visualRadius:.72,colorHex:11051678,initialAngle:.9,massEarthUnits:.055,isInnerNBody:!0}),Object.freeze({name:"Venus",au:.72,periodDays:224.7,visualRadius:1.25,colorHex:16569165,initialAngle:2.4,massEarthUnits:.815,isInnerNBody:!0}),Object.freeze({name:"Marte",au:1.52,periodDays:686.98,visualRadius:.92,colorHex:16347926,initialAngle:-.7,massEarthUnits:.107,isInnerNBody:!0}),Object.freeze({name:"Júpiter",au:2.85,periodDays:4332.59,visualRadius:3.85,colorHex:14251782,initialAngle:1.1,massEarthUnits:317.8,isInnerNBody:!1}),Object.freeze({name:"Saturno",au:4.15,periodDays:10759.22,visualRadius:3.15,colorHex:15381256,initialAngle:-2.1,massEarthUnits:95.16,isInnerNBody:!1,hasRings:!0})]),ki=Object.freeze({[On.Normal]:Object.freeze({label:"Equilibrio",thermalForcingK:0,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.IceAge]:Object.freeze({label:"Era de Hielo",thermalForcingK:-19.5,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.HotEarth]:Object.freeze({label:"Tierra Caliente",thermalForcingK:42,atmosphereMultiplier:1.35,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.Winter]:Object.freeze({label:"Invierno Global",thermalForcingK:-24,atmosphereMultiplier:1,decayYears:18,dustAlbedoBoost:.3,visualDustIntensity:1})}),Su=Object.freeze({[oa.Mars]:Object.freeze({mass:.11,radius:.53}),[oa.Earth]:Object.freeze({mass:1,radius:1}),[oa.Super]:Object.freeze({mass:4.5,radius:1.55})}),yu=Object.freeze({[Xe.Earth]:Object.freeze({computeTargetDistance:(n,e)=>Math.max(20,n*e*2.5)}),[Xe.Inner]:Object.freeze({computeTargetDistance:()=>235}),[Xe.Solar]:Object.freeze({computeTargetDistance:()=>540})}),Eu=Object.freeze({[Ct.Days]:Object.freeze({baseDaysPerSecond:5,isFastForward:!1}),[Ct.Months]:Object.freeze({baseDaysPerSecond:30,isFastForward:!1}),[Ct.Years]:Object.freeze({baseDaysPerSecond:365.25,isFastForward:!0}),[Ct.Decades]:Object.freeze({baseDaysPerSecond:1826.25,isFastForward:!0})}),vc=Object.freeze([Object.freeze({id:"moon_impact",tag:"Impacto",title:"¿Y si la Luna cae a la Tierra?",description:"Lanza la Luna contra la Tierra y observa nacer un planeta de magma con anillo.",cameraMode:Xe.Earth,timeScale:Ct.Days,speedMultiplier:1,launchCollision:!0}),Object.freeze({id:"dying_sun",tag:"Estrella",title:"¿Y si el Sol muere?",description:"Observa 500 años de Gigante Roja, Nebulosa Planetaria y Enana Blanca en todo el sistema.",cameraMode:Xe.Inner,timeScale:Ct.Decades,speedMultiplier:2,startSolarDeath:!0}),Object.freeze({id:"lose_moon",tag:"Órbita",title:"¿Y si perdemos la Luna?",description:"Aleja la Luna al límite de Hill hasta que el Sol la arranque de su órbita.",cameraMode:Xe.Earth,timeScale:Ct.Months,speedMultiplier:1.4,moonDistanceDL:3.25}),Object.freeze({id:"venus_orbit",tag:"Calor",title:"¿Y si orbitáramos como Venus?",description:"Acerca la Tierra a 0.72 UA: hierven los océanos y puede perturbar a Venus.",cameraMode:Xe.Earth,timeScale:Ct.Years,speedMultiplier:1.2,sunDistanceAU:.72}),Object.freeze({id:"rogue_earth",tag:"Escape",title:"¿Y si salimos del Sistema Solar?",description:"Expulsa la Tierra al espacio interestelar y mira cómo se congela sin Sol.",cameraMode:Xe.Inner,timeScale:Ct.Years,speedMultiplier:1,ejectSolar:!0}),Object.freeze({id:"ice_age",tag:"Clima",title:"¿Y si vuelve la Era de Hielo?",description:"Activa el enfriamiento global y observa cómo el hielo avanza hacia el ecuador.",cameraMode:Xe.Earth,timeScale:Ct.Years,speedMultiplier:1.4,climateScenario:On.IceAge}),Object.freeze({id:"super_earth",tag:"Gravedad",title:"¿Y si la Tierra fuera una Supertierra?",description:"Multiplica la masa a 4.5 M⊕ para ver una atmósfera densa y órbitas rápidas.",cameraMode:Xe.Earth,timeScale:Ct.Days,speedMultiplier:1,earthMass:4.5,earthRadius:1.55})]),fe=Object.freeze({LUNAR_DISTANCE_KM:384400,ASTRONOMICAL_UNIT_KM:149597870,EARTH_RADIUS_KM:6371,MOON_RADIUS_KM:1737.4,MOON_MASS_IN_EARTH_MASSES:1/81.30059,EARTH_MASS_KG:59722e20,SUN_MASS_IN_EARTH_MASSES:332946,JUPITER_MASS_IN_EARTH_MASSES:317.8,GRAVITATIONAL_CONSTANT_SI:66743e-15,EARTH_MU_KM3_PER_DAY2:398600.4418*86400*86400,SUN_MU_AU3_PER_DAY2:4*Math.PI*Math.PI/(365.25636*365.25636),SIDEREAL_YEAR_DAYS:365.25636,CHICXULUB_IMPACT_JOULES:42e22,EARTH_SURFACE_GRAVITY_MS2:9.81,EARTH_MEAN_DENSITY_GCM3:5.51,BASELINE_SOLAR_ABSORBED_FRACTION:.7078,BASELINE_BARE_TEMP_K:255}),He=Object.freeze({AU_TO_UNITS:95,LUNAR_DISTANCE_TO_UNITS:6.2,EARTH_VISUAL_RADIUS:1.55,MOON_VISUAL_RADIUS:.56,SUN_VISUAL_RADIUS:9.5}),bu=.15;function Sc(n){const e=Math.max(.045,n.solar.rAU),t=fe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar;return e*fe.ASTRONOMICAL_UNIT_KM*Math.cbrt(n.earthMass/(3*t))}function fr(n){return n.status===be.Collided&&n.collision.protoMoonProgress>=bu&&Sc(n)>=42e3}function yc(n){return Math.max(0,Math.min(1,(n.collision.postCollisionYears-550)/9450))}function xo(n){const e=yc(n),t=(6e4+115e3*Math.pow(e,.65))*n.earthRadius,i=Sc(n)*.78;return Math.max(36e3*n.earthRadius,Math.min(t,i))}function Aa(n){return fe.MOON_MASS_IN_EARTH_MASSES*.18*Math.pow(n.collision.protoMoonProgress,1.5)}function Au(n){return fe.MOON_RADIUS_KM*.58*(.35+.65*n.collision.protoMoonProgress)}function Ta(n){const e=n.earthMass+fe.MOON_MASS_IN_EARTH_MASSES;return n.gravityMultiplier*e*fe.EARTH_MU_KM3_PER_DAY2}function Ec(n){const e=Math.max(.045,n.solar.rAU),t=n.gravityMultiplier*n.sun.massSolar*fe.SUN_MU_AU3_PER_DAY2;return Math.sqrt(t/(e*e*e))}function Mo(n){const e=Math.max(.045,n.solar.rAU),t=fr(n)?Aa(n):fe.MOON_MASS_IN_EARTH_MASSES,i=n.earthMass+t,r=fe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar;return e*fe.ASTRONOMICAL_UNIT_KM*Math.cbrt(i/(3*r))}function vo(n){const e=n.earthRadius*fe.EARTH_RADIUS_KM,t=fe.MOON_RADIUS_KM,i=(He.EARTH_VISUAL_RADIUS*n.earthRadius+He.MOON_VISUAL_RADIUS)*(fe.LUNAR_DISTANCE_KM/He.LUNAR_DISTANCE_TO_UNITS);return Math.max((e+t)*1.45,i*.92)}function xa(n,e){if(n.status===be.Ruptured)return 0;if(n.status===be.Collided){if(!fr(n))return 0;const t=Aa(n)/fe.MOON_MASS_IN_EARTH_MASSES,i=xo(n)/fe.LUNAR_DISTANCE_KM;return n.gravityMultiplier*t*n.earthRadius/Math.pow(Math.max(.08,i),3)}return n.gravityMultiplier*n.earthRadius/Math.pow(Math.max(.2,e),3)}function ko(n,e,t,i,r){const s=.5*(1+Math.max(-1,Math.min(1,n))),o=Math.round(s*100);let l=t;return s<.04?l=i:s>.96?l=t:e?s<.42?l="Creciente":s<=.58?l="Cuarto Creciente":l="Gibosa Creciente":s>.58?l="Gibosa Menguante":s>=.42?l="Cuarto Menguante":l="Menguante",{illum:s,illumPct:o,isWaxing:e,name:l,isSolarEclipse:r&&s<.015}}function Tu(n){if(n.status===be.Collided){if(!fr(n))return{illum:0,illumPct:0,isWaxing:!0,name:n.collision.postCollisionYears<25?"Anillo incandescente":"Anillo rocoso",isSolarEclipse:!1};const t=n.collision.protoMoonAngleRad;return ko(Math.cos(t),Math.sin(t)<0,"Proto-Luna Llena","Proto-Luna Nueva",!0)}const e=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z));return ko(n.rel.x/e,n.rel.y<0,"Luna Llena","Luna Nueva",n.status!==be.Ruptured)}function Vo(n){const e=n.earthMass,t=fr(n),i=n.status===be.Collided&&!t,r=t?Aa(n):i?0:fe.MOON_MASS_IN_EARTH_MASSES,a=e+r,s=Mo(n),o=t?xo(n):i?0:Math.max(1e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),l=o/fe.LUNAR_DISTANCE_KM,c=o/Math.max(1,s)*100,u=n.gravityMultiplier*a*fe.EARTH_MU_KM3_PER_DAY2,h=i?0:2*Math.PI*Math.sqrt(Math.pow(o,3)/Math.max(1e6,u)),f=xa(n,l),m=i?0:o*(r/Math.max(1e-6,a)),_=n.gravityMultiplier*(e/(n.earthRadius*n.earthRadius)),g=fe.EARTH_MEAN_DENSITY_GCM3*(e/Math.pow(n.earthRadius,3)),p=t?Au(n):fe.MOON_RADIUS_KM,d=p/fe.EARTH_RADIUS_KM,M=i?0:n.gravityMultiplier*(r/(d*d)),x=i?0:fe.EARTH_MEAN_DENSITY_GCM3*(r/Math.pow(d,3)),v=a/fe.JUPITER_MASS_IN_EARTH_MASSES*100,A=a/(fe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar)*100,w=a*n.gravityMultiplier,R=n.solar.engulfed?0:n.sun.luminositySolar/Math.max(.002,n.solar.rAU*n.solar.rAU),P=Tu(n),E=i?0:p/fe.MOON_RADIUS_KM/Math.max(.08,l),S=E*.52,T=Math.min(80,Math.max(.004,n.sun.luminositySolar)),D=i?0:E*E*T/Math.max(.002,n.solar.rAU*n.solar.rAU),B=D*Math.pow(P.illum,1.35),G=t?"Proto-Luna":i?"Sin satélite":"La Luna";return{yearsElapsed:n.daysElapsed/fe.SIDEREAL_YEAR_DAYS,primaryMass:e,moonMass:r,totalMass:a,currentDistanceKm:o,currentDistanceDL:l,hillRadiusKm:s,hillOccupancyPct:c,orbitalPeriodDays:h,tidalMultiplier:f,barycenterOffsetKm:m,earthSurfaceGravityRel:_,earthDensityGcm3:g,moonSurfaceGravityRel:M,moonDensityGcm3:x,jupiterMassPct:v,sunMassPct:A,planetaryPullFactor:w,solarFlux:R,angularSizeMultiplier:E,angularSizeDegrees:S,fullBrightnessMultiplier:D,liveBrightnessMultiplier:B,phase:P,satelliteLabel:G,hasActiveSatellite:!i}}const Wo=-1.15;function vr(n,e,t,i,r,a,s){const o=n*n+e*e+t*t,l=Math.max(2500,Math.sqrt(o)),c=-a/(l*l*l),u=s*s;return{ax:n*c+2*s*r+3*u*n,ay:e*c-2*s*i,az:t*c-u*t}}function wu(n){const e=n.initialDistanceDL*fe.LUNAR_DISTANCE_KM,t=Ta(n),i=n.solar.escaped?0:Ec(n),r=Math.sqrt(t/e),a=Math.max(0,r-i*e),s=Math.cos(Wo),o=Math.sin(Wo);return n.rel={x:e*s,y:e*o,z:0,vx:-a*o,vy:a*s,vz:0},n.minDistanceKm=e,n.maxDistanceKm=e,n.status=be.Stable,e<=vo(n)?{collided:!0,impactVelocityKmPerDay:r,rupturedNow:!1}:{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1}}function Xo(n,e){if(n.status===be.Collided||e<=0)return{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1};const t=Ta(n),i=n.solar.escaped?0:Ec(n),r=vo(n),a=Mo(n);let s=e,{x:o,y:l,z:c,vx:u,vy:h,vz:f}=n.rel,m=0;for(;s>1e-6&&m<1200;){m++;const p=Math.max(8e3,Math.hypot(o,l,c)),d=2*Math.PI*Math.sqrt(p*p*p/Math.max(1e6,t)),M=Math.max(.02,Math.min(.45,d/75)),x=Math.min(s,M),v=vr(o,l,c,u,h,t,i),A=o+.5*x*u,w=l+.5*x*h,R=c+.5*x*f,P=u+.5*x*v.ax,E=h+.5*x*v.ay,S=f+.5*x*v.az,T=vr(A,w,R,P,E,t,i),D=o+.5*x*P,B=l+.5*x*E,G=c+.5*x*S,X=u+.5*x*T.ax,W=h+.5*x*T.ay,Y=f+.5*x*T.az,O=vr(D,B,G,X,W,t,i),Q=o+x*X,ie=l+x*W,ce=c+x*Y,Me=u+x*O.ax,Ce=h+x*O.ay,$=f+x*O.az,te=vr(Q,ie,ce,Me,Ce,t,i);o+=x/6*(u+2*P+2*X+Me),l+=x/6*(h+2*E+2*W+Ce),c+=x/6*(f+2*S+2*Y+$),u+=x/6*(v.ax+2*T.ax+2*O.ax+te.ax),h+=x/6*(v.ay+2*T.ay+2*O.ay+te.ay),f+=x/6*(v.az+2*T.az+2*O.az+te.az),s-=x;const se=Math.hypot(o,l,c);if(se<=r)return n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f},{collided:!0,impactVelocityKmPerDay:Math.hypot(u,h,f),rupturedNow:!1};const re=a*3.8;if(se>re){const Ee=re/se;o*=Ee,l*=Ee,c*=Ee,u*=.85,h*=.85,f*=.85;break}}n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f};const _=Math.hypot(o,l,c);_<n.minDistanceKm&&(n.minDistanceKm=_),_>n.maxDistanceKm&&(n.maxDistanceKm=_);const g=n.status;return _>a*1.02?n.status=be.Ruptured:_>a*.56||n.maxDistanceKm/Math.max(1,n.minDistanceKm)>1.48?n.status=be.Perturbed:n.status=be.Stable,{collided:!1,impactVelocityKmPerDay:0,rupturedNow:n.status===be.Ruptured&&g!==be.Ruptured}}function qo(n){const e=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),t=Ta(n),i=Math.sqrt(2*t/e)*.65;n.rel.vx=-(n.rel.x/e)*i,n.rel.vy=-(n.rel.y/e)*i,n.rel.vz=-(n.rel.z/e)*i}const Ru=140,Cu=.08,Sr=525;function bc(n){const e=n.gravityMultiplier*(n.earthMass/(n.earthRadius*n.earthRadius)),t=Math.max(.045,n.solar.rAU),i=n.sun.luminositySolar/(t*t),r=e<.45?Math.max(.03,Math.pow(e/.45,1.8)):Math.min(1.45,1+Math.max(0,e-1.25)*.3),a=i>3.5&&n.sun.phase!==we.WhiteDwarf?Math.max(.25,Math.sqrt(3.5/i)):1;return r*a}function Ac(n){const e=ki[n.event];return e.decayYears===null?1:Math.exp(-n.eventAgeYears/e.decayYears)}function Yo(n,e,t,i,r,a){let s=1;n>=4&&n<=26?s=1:n<4?n>-25?s=.38+.62*((n+25)/29):n>-85?s=.1+.28*((n+85)/60):s=Math.max(.03,.1*Math.exp((n+85)/65)):n<58?s=.32+.68*((58-n)/32):n<105?s=.04+.28*((105-n)/47):s=0,e<.05&&n>75&&(s*=.15);let o=1;t<.55?o=Math.max(.08,t/.55):t>1.75&&(o=Math.max(.15,1-(t-1.75)*.28));const l=i<.45?Math.max(.1,i/.45):i>1.85?.72:1,c=Math.max(.02,Math.min(1,o*l));let u=1;r>3&&(u=Math.max(.12,1/(1+Math.pow((r-3)/55,.85))));const h=.48+.52*a;return{factors:{temp:Math.round(s*100),grav:Math.round(c*100),tides:Math.round(u*100),axial:Math.round(h*100)},potentialLife:Math.max(0,Math.min(100,s*c*u*h*100))}}function la(n,e=!1){const t=n.climate.history,i=n.daysElapsed/fe.SIDEREAL_YEAR_DAYS,r=t[t.length-1];n.status===be.Collided&&r&&Math.abs(r.tempC-n.climate.tempC)<12&&Math.abs(r.lifeProb-n.climate.lifeProb)<1.5&&i-r.years<2||!e&&r&&i-r.years<Cu||(t.push({years:i,tempC:n.climate.tempC,lifeProb:n.climate.lifeProb}),t.length>Ru&&t.shift())}function Pu(n){const e=n.climate,t=bc(n);e.tempC=2250,e.targetTempC=2250,e.seasonalWaveC=0,e.iceCover=0,e.liquidWater=0,e.atmosphere=Math.min(2.2,1.85*t),e.axialStability=.18,e.lifeProb=0,e.factors={temp:0,grav:100,tides:100,axial:57},e.lastTextureIce=-1,e.lastTextureHeat=-1,e.lastTextureWater=-1,e.lastTextureLife=-1,n.collision.postCollisionYears=0,n.collision.protoMoonProgress=0,n.collision.protoMoonAngleRad=-1.15,n.collision.ringRemaining=1,n.collision.bioRecovery=0,la(n,!0)}function $o(n,e,t){const i=n.climate,r=Math.max(0,e/fe.SIDEREAL_YEAR_DAYS);if(i.eventAgeYears+=r,n.solar.engulfed){i.tempC=3200,i.targetTempC=3200,i.seasonalWaveC=0,i.iceCover=0,i.liquidWater=0,i.atmosphere=0,i.lifeProb=0,i.factors={temp:0,grav:0,tides:0,axial:0},la(n,!1);return}const a=n.earthMass,s=n.earthRadius,o=n.gravityMultiplier*(a/(s*s)),l=Math.max(.045,n.solar.rAU),c=n.sun.luminositySolar/(l*l);if(c>45){const Ce=Math.min(1,(c-45)/110);i.solarAtmoRetention+=(.04-i.solarAtmoRetention)*(1-Math.exp(-r*Ce/28))}if(n.status===be.Collided){n.collision.postCollisionYears+=r;const Ce=n.collision.postCollisionYears;if(n.collision.protoMoonProgress=Math.max(0,Math.min(1,(Ce-120)/420)),n.collision.ringRemaining=Ce<=1e3?1:Math.max(.03,Math.exp(-(Ce-1e3)/3400)),n.collision.protoMoonProgress>.02){const C=xo(n),y=Aa(n),H=n.gravityMultiplier*(a+y)*fe.EARTH_MU_KM3_PER_DAY2,K=Math.max(1.2,2*Math.PI*Math.sqrt(Math.pow(C,3)/Math.max(1e6,H))),J=t?Math.min(e,.35*K):e;n.collision.protoMoonAngleRad=(n.collision.protoMoonAngleRad+2*Math.PI*J/K)%(Math.PI*2)}const $=bc(n),te=Math.min(2.2,(.92+.93*Math.exp(-Ce/240))*$)*i.solarAtmoRetention;i.atmosphere+=(te-i.atmosphere)*(1-Math.exp(-r/18));const se=xa(n,1),re=se>25?Math.min(180,Math.pow((se-25)/35,.85)*3.8):0,Ee=Math.min(.84,Math.max(.14,.16+.58*i.iceCover+.12*Math.exp(-Ce/80))),Pe=fe.BASELINE_BARE_TEMP_K*Math.pow(c*(1-Ee)/fe.BASELINE_SOLAR_ABSORBED_FRACTION,.25),Ge=33*Math.pow(Math.max(.01,i.atmosphere),.68)+45*Math.exp(-Ce/220)*Math.min(1,i.atmosphere),ut=1520*Math.exp(-Ce/26)+650*Math.exp(-Ce/190);i.targetTempC=Math.max(-245,Math.min(2400,Pe+Ge+ut+re-273.15)),i.tempC+=(i.targetTempC-i.tempC)*(1-Math.exp(-r/3)),i.seasonalWaveC=0;const ke=Math.max(0,Math.min(1,(i.atmosphere-.08)/.35));let st=0;i.tempC<=-28?st=1:i.tempC>=12?st=0:st=1/(1+Math.exp((i.tempC-1)/6.5)),st*=ke,i.iceCover+=(st-i.iceCover)*(1-Math.exp(-r/24));const L=75+Math.min(45,i.atmosphere*24),Ft=L+42,Ve=i.tempC>L?Math.max(0,1-(i.tempC-L)/(Ft-L)):1,We=Math.max(0,Math.min(.78,(1-i.iceCover*.96)*Ve*ke*.78));i.liquidWater+=(We-i.liquidWater)*(1-Math.exp(-r/28)),i.axialStability=.18+.56*n.collision.protoMoonProgress;const ve=Yo(i.tempC,i.liquidWater,o,i.atmosphere,se,i.axialStability);i.factors=ve.factors,Ce>=1500&&ve.potentialLife>=25&&i.liquidWater>=.12&&i.tempC<85?n.collision.bioRecovery+=(1-n.collision.bioRecovery)*(1-Math.exp(-r/1600)):(i.tempC>105||i.liquidWater<.04)&&(n.collision.bioRecovery*=Math.exp(-r/120));const ot=ve.potentialLife*n.collision.bioRecovery,Se=t?18:24;i.lifeProb+=(ot-i.lifeProb)*(1-Math.exp(-Math.max(r,t?r:.04)/Se)),la(n,!1);return}const u=ki[i.event],h=Ac(i),m=Math.max(12e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z))/fe.LUNAR_DISTANCE_KM,_=xa(n,m);let g=1;o<.45?g=Math.max(.03,Math.pow(o/.45,1.8)):o>1.25&&(g=Math.min(2.2,1+(o-1.25)*.42)),c>3.5&&n.sun.phase!==we.WhiteDwarf&&(g*=Math.max(.25,Math.sqrt(3.5/c))),g=Math.min(2.2,g*u.atmosphereMultiplier)*i.solarAtmoRetention,i.atmosphere+=(g-i.atmosphere)*(1-Math.exp(-r/16));let p=.96;n.status===be.Ruptured?p=.22:n.status===be.Perturbed&&(p=.62),i.axialStability+=(p-i.axialStability)*(1-Math.exp(-r/22));const d=u.dustAlbedoBoost*h,M=Math.min(.84,Math.max(.14,.225+.56*i.iceCover+d)),x=fe.BASELINE_BARE_TEMP_K*Math.pow(c*(1-M)/fe.BASELINE_SOLAR_ABSORBED_FRACTION,.25);let v=33*Math.pow(Math.max(.01,i.atmosphere),.68);i.tempC>30&&i.liquidWater>.05&&(v+=Math.min(95,(i.tempC-30)*.55)),c>1.45&&i.atmosphere>.25&&(v+=Math.min(180,(c-1.45)*65));const A=_>25?Math.min(180,Math.pow((_-25)/35,.85)*3.8):0,w=u.thermalForcingK*h,R=(1-i.axialStability)*18;i.seasonalWaveC=t?0:Math.sin(n.earthHelioAngle*2)*R;const P=Math.max(-245,Math.min(1650,x+v+A+w-273.15));i.targetTempC=P;const E=i.liquidWater>.2?4.2:1.4;i.tempC+=(P-i.tempC)*(1-Math.exp(-r/E));const S=i.tempC+i.seasonalWaveC*.35,T=i.solarAtmoRetention<.45?Math.min(1,i.atmosphere/.35):1;let D=.12;S<=-28?D=1:S>=32?D=0:D=1/(1+Math.exp((S-1.5)/6.8));const B=D*T;i.iceCover+=(B-i.iceCover)*(1-Math.exp(-r/7.5));const G=68+Math.min(35,i.atmosphere*22),X=G+42;let W=1;S>G&&(W=Math.max(0,1-(S-G)/(X-G)));const Y=S<=-20?0:Math.max(0,1-D*.96),O=Math.max(0,Math.min(1,Y*W))*T;i.liquidWater+=(O-i.liquidWater)*(1-Math.exp(-r/5.5));const Q=Yo(S,i.liquidWater,o,i.atmosphere,_,i.axialStability);i.factors=Q.factors;let ie=Q.potentialLife;n.solar.escaped&&S<-80&&a>=.4&&(ie=Math.max(ie,3.5));const ce=t?1.5:2.2,Me=Math.max(r,t?r:.04);i.lifeProb+=(ie-i.lifeProb)*(1-Math.exp(-Me/ce)),la(n,!1)}function Lu(n){const e=n.climate;if(n.status===be.Collided){const a=e.tempC<=Sr?0:Math.min(1,(e.tempC-Sr)/1600);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-40)/120)),dustFactor:.45*Math.exp(-n.collision.postCollisionYears/120),magmaFactor:a}}const t=ki[e.event],i=Ac(e),r=e.tempC<=Sr?0:Math.min(1,(e.tempC-Sr)/1100);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-35)/75)),dustFactor:t.visualDustIntensity*i,magmaFactor:r}}function Uu(n,e){const t=n.earthMass*fe.EARTH_MASS_KG,i=fe.MOON_MASS_IN_EARTH_MASSES*fe.EARTH_MASS_KG,r=t*i/(t+i),a=(n.earthRadius*fe.EARTH_RADIUS_KM+fe.MOON_RADIUS_KM)*1e3,s=Math.sqrt(2*fe.GRAVITATIONAL_CONSTANT_SI*n.gravityMultiplier*(t+i)/Math.max(1e6,a)),o=e*1e3/86400,l=Math.max(s,o),c=.5*r*l*l;return{impactVelocityKmS:l/1e3,energyJoules:c,chicxulubEquivalent:c/fe.CHICXULUB_IMPACT_JOULES,timer:0,shake:1.4,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0}}const jo=54e8;function Nt(n,e,t){return n+(e-n)*t}function yr(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}function Fa(n,e,t){const i=Math.max(0,Math.min(1,t)),r=n>>16&255,a=n>>8&255,s=n&255,o=e>>16&255,l=e>>8&255,c=e&255,u=Math.round(Nt(r,o,i)),h=Math.round(Nt(a,l,i)),f=Math.round(Nt(s,c,i));return u<<16|h<<8|f}function Du(){return{active:!1,elapsedYears:0,epochYearOffset:0,phase:we.MainSequence,massSolar:1,luminositySolar:1,visualRadiusAU:.1,engulfRadiusAU:0,nebulaProgress:0,colorHex:16765565,lightIntensity:3.2,saturnRingIntegrity:1}}function Tc(n){switch(n){case we.Subgiant:return"Subgigante";case we.RedGiant:return"Gigante Roja";case we.PlanetaryNebula:return"Nebulosa Planetaria";case we.WhiteDwarf:return"Enana Blanca";default:return"Secuencia Principal"}}function wc(n,e,t,i,r=1){const a=Math.max(.18,n*r),s=Math.max(0,e)/(a*a),o=fe.BASELINE_BARE_TEMP_K*Math.pow(s*(1-t)/fe.BASELINE_SOLAR_ABSORBED_FRACTION,.25);return Math.max(-255,Math.min(2600,o+i-273.15))}function Ko(n,e){const t=n.sun;if(!t.active||e<=0)return{phaseChangedTo:null};const i=e/fe.SIDEREAL_YEAR_DAYS;t.elapsedYears+=i;const r=t.elapsedYears,a=t.phase;if(r<120){const u=yr(r/120);t.phase=we.Subgiant,t.massSolar=Nt(1,.98,u),t.luminositySolar=Math.pow(8,u),t.visualRadiusAU=Nt(.1,.25,u),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Fa(16767114,16754253,u),t.lightIntensity=Nt(3.2,4.1,u)}else if(r<330){const u=(r-120)/210,h=yr(u);t.phase=we.RedGiant,t.massSolar=Nt(.98,.75,Math.pow(u,1.25)),t.luminositySolar=8*Math.pow(350/8,h),t.visualRadiusAU=Nt(.25,.98,h),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Fa(16754253,15680547,h),t.lightIntensity=Nt(4.1,5.2,h)}else if(r<430){const u=(r-330)/100,h=yr(u);t.phase=we.PlanetaryNebula,t.massSolar=Nt(.75,.55,h),t.luminositySolar=350*Math.pow(.08/350,h),t.visualRadiusAU=Nt(.98,.016,Math.pow(u,.65)),t.engulfRadiusAU=0,t.nebulaProgress=u,t.colorHex=Fa(15680547,12575999,h),t.lightIntensity=Nt(5.2,1.35,h)}else{const u=Math.min(1,(r-430)/70),h=yr(u);t.phase=we.WhiteDwarf,t.massSolar=.55,t.luminositySolar=Nt(.08,.004,h),t.visualRadiusAU=Nt(.016,.014,h),t.engulfRadiusAU=0,t.nebulaProgress=Math.max(0,1-u),t.colorHex=14412542,t.lightIntensity=Nt(1.35,.62,h)}const s=n.solarPlanets.find(u=>u.name==="Saturno"),l=(s?Math.hypot(s.xAU,s.zAU):4.15)*(9.5/4.15);return t.luminositySolar/Math.max(1,l*l)>.35&&(t.saturnRingIntegrity+=(.12-t.saturnRingIntegrity)*(1-Math.exp(-i/38))),{phaseChangedTo:t.phase!==a?t.phase:null}}function Iu(n,e){const t=n.sun.phase===we.WhiteDwarf?.05:.35,i=Math.max(t,Math.min(3.2,e)),r=n.gravityMultiplier*n.sun.massSolar*fe.SUN_MU_AU3_PER_DAY2,a=Math.sqrt(r/i),s=n.earthHelioAngle||0,o=Math.cos(s),l=Math.sin(s);n.solar.xAU=i*o,n.solar.zAU=-i*l,n.solar.vxAU=-a*l,n.solar.vzAU=-a*o,n.solar.rAU=i,n.solar.escaped=!1,n.solar.engulfed=!1}function Zo(n,e){if(e<=0||n.solar.engulfed)return{escapedNow:!1,engulfedNow:!1};const t=n.gravityMultiplier*n.sun.massSolar*fe.SUN_MU_AU3_PER_DAY2;let i=e,{xAU:r,zAU:a,vxAU:s,vzAU:o}=n.solar;const l=(_,g)=>{const p=_*_+g*g,d=Math.max(.04,Math.sqrt(p)),M=-t/(d*d*d);return{ax:_*M,az:g*M}};let c=0;for(;i>1e-6&&c<4e3;){c++;const _=Math.max(.04,Math.hypot(r,a)),g=2*Math.PI*Math.sqrt(_*_*_/Math.max(1e-9,t)),p=Math.max(.02,Math.min(2.5,g/90)),d=Math.min(i,p),M=l(r,a),x=l(r+.5*d*s,a+.5*d*o),v=l(r+.5*d*(s+.5*d*M.ax),a+.5*d*(o+.5*d*M.az)),A=l(r+d*(s+.5*d*x.ax),a+d*(o+.5*d*x.az));r+=d/6*(s+2*(s+.5*d*M.ax)+2*(s+.5*d*x.ax)+(s+d*v.ax)),a+=d/6*(o+2*(o+.5*d*M.az)+2*(o+.5*d*x.az)+(o+d*v.az)),s+=d/6*(M.ax+2*x.ax+2*v.ax+A.ax),o+=d/6*(M.az+2*x.az+2*v.az+A.az),i-=d}let u=Math.hypot(r,a);const f=.5*(s*s+o*o)-t/Math.max(.04,u);if(!n.solar.engulfed&&n.sun.engulfRadiusAU>0&&u<=n.sun.engulfRadiusAU*.98)return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.solar.escaped=!1,n.solar.engulfed=!0,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:!1,engulfedNow:!0};const m=n.solar.escaped;if(n.solar.escaped=f>=0||u>14,u>28){const _=28/u;r*=_,a*=_,s*=.96,o*=.96,u=Math.hypot(r,a)}return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:n.solar.escaped&&!m,engulfedNow:!1}}function Jo(n){const e=n.gravityMultiplier*n.sun.massSolar*fe.SUN_MU_AU3_PER_DAY2,t=Math.max(.25,n.solar.rAU),i=Math.sqrt(2*e/t)*1.18,r=Math.hypot(n.solar.vxAU,n.solar.vzAU);r>1e-6?(n.solar.vxAU=n.solar.vxAU/r*i,n.solar.vzAU=n.solar.vzAU/r*i):n.solar.vxAU=i,n.solar.escaped=!0}const Nu=.012*.012,Fu=.05*.05,Ou=.085,Bu=120,zu=Object.freeze({Mercurio:Object.freeze({albedo:.12,greenhouseK:0,auScaleRatio:1}),Venus:Object.freeze({albedo:.75,greenhouseK:480,auScaleRatio:1}),Marte:Object.freeze({albedo:.25,greenhouseK:6,auScaleRatio:1}),Júpiter:Object.freeze({albedo:.5,greenhouseK:15,auScaleRatio:5.2/2.85}),Saturno:Object.freeze({albedo:.47,greenhouseK:10,auScaleRatio:9.5/4.15})}),Hu=Object.freeze({albedo:.3,greenhouseK:0,auScaleRatio:1});function Rc(n){return zu[n]??Hu}function Gu(){return ti.map(n=>{const e=Math.sqrt(fe.SUN_MU_AU3_PER_DAY2/n.au),t=Math.cos(n.initialAngle),i=Math.sin(n.initialAngle),r=Rc(n.name);return{name:n.name,xAU:n.au*t,zAU:-n.au*i,vxAU:-e*i,vzAU:-e*t,angle:n.initialAngle,initialAU:n.au,minAU:n.au,maxAU:n.au,eccentricity:0,closeEncounters:0,encounterCooldownDays:0,ejected:!1,engulfed:!1,estimatedTempC:wc(n.au,1,r.albedo,r.greenhouseK,r.auScaleRatio)}})}function Qo(n,e,t,i){let{xAU:r,zAU:a,vxAU:s,vzAU:o}=n,l=e,c=0;for(;l>1e-6&&c<2500;){c++;const u=Math.min(l,t),h=i(r,a),f=i(r+.5*u*s,a+.5*u*o),m=i(r+.5*u*(s+.5*u*h.ax),a+.5*u*(o+.5*u*h.az)),_=i(r+u*(s+.5*u*f.ax),a+u*(o+.5*u*f.az));r+=u/6*(s+2*(s+.5*u*h.ax)+2*(s+.5*u*f.ax)+(s+u*m.ax)),a+=u/6*(o+2*(o+.5*u*h.az)+2*(o+.5*u*f.az)+(o+u*m.az)),s+=u/6*(h.ax+2*f.ax+2*m.ax+_.ax),o+=u/6*(h.az+2*f.az+2*m.az+_.az),l-=u}return{x:r,z:a,vx:s,vz:o}}function el(n,e,t,i,r,a){let{x:s,z:o,vx:l,vz:c}=t,u=Math.hypot(s,o);if(!n.engulfed&&r.sun.engulfRadiusAU>0&&u<=r.sun.engulfRadiusAU*.98){n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.engulfed=!0,a.push({planetName:e,type:"engulfed"});return}const f=.5*(l*l+c*c)-i/Math.max(.16,u),m=n.ejected;if((f>=0||u>16)&&(n.ejected=!0,m||a.push({planetName:e,type:"ejected"})),u>24){const d=24/u;s*=d,o*=d,l*=.94,c*=.94,u=Math.hypot(s,o)}n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.angle=Math.atan2(-o,s),u<n.minAU&&(n.minAU=u),u>n.maxAU&&(n.maxAU=u);const _=s*c-o*l,g=1+2*f*_*_/Math.max(1e-12,i*i);n.eccentricity=Math.sqrt(Math.max(0,g));const p=Rc(e);n.estimatedTempC=wc(u,r.sun.luminositySolar,p.albedo,p.greenhouseK,p.auScaleRatio)}function tl(n,e){if(e<=0)return[];const t=[],i=n.gravityMultiplier*fe.SUN_MU_AU3_PER_DAY2,r=i*n.sun.massSolar,a=n.earthMass+fe.MOON_MASS_IN_EARTH_MASSES,s=i*(a/fe.SUN_MASS_IN_EARTH_MASSES),o=i*(fe.JUPITER_MASS_IN_EARTH_MASSES/fe.SUN_MASS_IN_EARTH_MASSES),l=(d,M)=>{const x=Math.max(.16,Math.hypot(d,M)),v=-r/(x*x*x);return{ax:d*v,az:M*v}};for(let d=0;d<ti.length;d++){const M=ti[d];if(M.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;const v=Math.max(.5,Math.hypot(x.xAU,x.zAU)),A=2*Math.PI*Math.sqrt(v*v*v/Math.max(1e-9,r)),w=Math.max(.5,Math.min(18,A/90)),R=Qo(x,e,w,l);el(x,M.name,R,r,n,t)}const c=n.solarPlanets.find(d=>d.name==="Júpiter"),u=c?c.xAU:2.85,h=c?c.zAU:0,f=c?!c.engulfed:!0,m=!n.solar.engulfed,_=n.solar.xAU,g=n.solar.zAU,p=(d,M)=>{const x=Math.max(.16,Math.hypot(d,M)),v=-r/(x*x*x);let A=d*v,w=M*v;if(m){const R=d-_,P=M-g,E=R*R+P*P+Nu,S=-s/(E*Math.sqrt(E));A+=R*S,w+=P*S}if(f){const R=d-u,P=M-h,E=R*R+P*P+Fu,S=-o/(E*Math.sqrt(E));A+=R*S,w+=P*S}return{ax:A,az:w}};for(let d=0;d<ti.length;d++){const M=ti[d];if(!M.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;x.encounterCooldownDays>0&&(x.encounterCooldownDays=Math.max(0,x.encounterCooldownDays-e));const v=Math.max(.08,Math.min(2,M.periodDays/85)),A=Qo(x,e,v,p);el(x,M.name,A,r,n,t),m&&!x.engulfed&&Math.hypot(x.xAU-_,x.zAU-g)<Ou&&x.encounterCooldownDays<=0&&(x.closeEncounters++,x.encounterCooldownDays=Bu,t.push({planetName:M.name,type:"encounter"}))}return t}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const So="172",ku=0,nl=1,Vu=2,Cc=1,Wu=2,yn=3,An=0,Ht=1,Bt=2,zn=0,Ui=1,zt=2,il=3,rl=4,Xu=5,Qn=100,qu=101,Yu=102,$u=103,ju=104,Ku=200,Zu=201,Ju=202,Qu=203,Ts=204,ws=205,ed=206,td=207,nd=208,id=209,rd=210,ad=211,sd=212,od=213,ld=214,Rs=0,Cs=1,Ps=2,Ni=3,Ls=4,Us=5,Ds=6,Is=7,Pc=0,cd=1,ud=2,Hn=0,dd=1,hd=2,fd=3,pd=4,md=5,gd=6,_d=7,Lc=300,Fi=301,Oi=302,Ns=303,Fs=304,wa=306,ur=1e3,Bn=1001,Os=1002,Xt=1003,xd=1004,Er=1005,un=1006,Oa=1007,ni=1008,Tn=1009,Uc=1010,Dc=1011,dr=1012,yo=1013,ri=1014,dn=1015,pr=1016,Eo=1017,bo=1018,Bi=1020,Ic=35902,Nc=1021,Fc=1022,rn=1023,Oc=1024,Bc=1025,Di=1026,zi=1027,Ao=1028,To=1029,zc=1030,wo=1031,Ro=1033,ca=33776,ua=33777,da=33778,ha=33779,Bs=35840,zs=35841,Hs=35842,Gs=35843,ks=36196,Vs=37492,Ws=37496,Xs=37808,qs=37809,Ys=37810,$s=37811,js=37812,Ks=37813,Zs=37814,Js=37815,Qs=37816,eo=37817,to=37818,no=37819,io=37820,ro=37821,fa=36492,ao=36494,so=36495,Hc=36283,oo=36284,lo=36285,co=36286,Md=3200,vd=3201,Gc=0,Sd=1,Fn="",Mt="srgb",Hi="srgb-linear",Ma="linear",it="srgb",ci=7680,al=519,yd=512,Ed=513,bd=514,kc=515,Ad=516,Td=517,wd=518,Rd=519,uo=35044,sl="300 es",En=2e3,va=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=Math.PI/180,ho=180/Math.PI;function Gn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function Cd(n,e){return(n%e+e)%e}function za(n,e,t){return(1-t)*n+t*e}function ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,i,r,a,s,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],M=r[1],x=r[4],v=r[7],A=r[2],w=r[5],R=r[8];return a[0]=s*g+o*M+l*A,a[3]=s*p+o*x+l*w,a[6]=s*d+o*v+l*R,a[1]=c*g+u*M+h*A,a[4]=c*p+u*x+h*w,a[7]=c*d+u*v+h*R,a[2]=f*g+m*M+_*A,a[5]=f*p+m*x+_*w,a[8]=f*d+m*v+_*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,m=c*a-s*l,_=t*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*s)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new Oe;function Vc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){const n=Sa("canvas");return n.style.display="block",n}const ol={};function Ci(n){n in ol||(ol[n]=!0,console.warn(n))}function Ld(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Ud(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ll=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){const n={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===it&&(r.r=bn(r.r),r.g=bn(r.g),r.b=bn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===it&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fn?Ma:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hi]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}const Ze=Id();function bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ii(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ui;class Nd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ui===void 0&&(ui=Sa("canvas")),ui.width=e.width,ui.height=e.height;const i=ui.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=bn(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bn(t[i]/255)*255):t[i]=bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fd=0;class Wc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ga(r[s].image)):a.push(Ga(r[s]))}else a=Ga(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;class Lt extends Vi{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=Bn,r=Bn,a=un,s=ni,o=rn,l=Tn,c=Lt.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gn(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Lc;Lt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],_=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(m+1)/2,A=(d+1)/2,w=(u+f)/4,R=(h+g)/4,P=(_+p)/4;return x>v&&x>A?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=R/i):v>A?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=w/r,a=P/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=R/a,r=P/a),this.set(i,r,a,t),this}let M=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends Vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Lt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Wc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Bd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xc extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zd extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==f||c!==m||u!==_){let p=1-o;const d=l*f+c*m+u*_+h*g,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,d*M);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}const v=o*M;if(l=l*p+f*v,c=c*p+m*v,u=u*p+_*v,h=h*p+g*v,p===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],f=a[s+1],m=a[s+2],_=a[s+3];return e[t]=o*_+u*h+l*m-c*f,e[t+1]=l*_+u*f+c*h-o*m,e[t+2]=c*_+u*m+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),f=l(i/2),m=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h-f*m*_;break;case"YXZ":this._x=f*u*h+c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h+f*m*_;break;case"ZXY":this._x=f*u*h-c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h-f*m*_;break;case"ZYX":this._x=f*u*h-c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h+f*m*_;break;case"YZX":this._x=f*u*h+c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h-f*m*_;break;case"XZY":this._x=f*u*h-c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=a*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new U,ul=new mr;class si{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Qt):Qt.fromBufferAttribute(a,s),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Ar.subVectors(this.max,Yi),di.subVectors(e.a,Yi),hi.subVectors(e.b,Yi),fi.subVectors(e.c,Yi),wn.subVectors(hi,di),Rn.subVectors(fi,hi),Xn.subVectors(di,fi);let t=[0,-wn.z,wn.y,0,-Rn.z,Rn.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,Rn.z,0,-Rn.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-Rn.y,Rn.x,0,-Xn.y,Xn.x,0];return!Va(t,di,hi,fi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,di,hi,fi,Ar))?!1:(Tr.crossVectors(wn,Rn),t=[Tr.x,Tr.y,Tr.z],Va(t,di,hi,fi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gn=[new U,new U,new U,new U,new U,new U,new U,new U],Qt=new U,br=new si,di=new U,hi=new U,fi=new U,wn=new U,Rn=new U,Xn=new U,Yi=new U,Ar=new U,Tr=new U,qn=new U;function Va(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){qn.fromArray(n,a);const o=r.x*Math.abs(qn.x)+r.y*Math.abs(qn.y)+r.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=i.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Hd=new si,$i=new U,Wa=new U;class oi{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$i.subVectors(e,this.center);const t=$i.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($i,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($i.copy(e.center).add(Wa)),this.expandByPoint($i.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new U,Xa=new U,wr=new U,Cn=new U,qa=new U,Rr=new U,Ya=new U;class Co{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xa.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(Xa);const a=e.distanceTo(t)*.5,s=-this.direction.dot(wr),o=Cn.dot(this.direction),l=-Cn.dot(wr),c=Cn.lengthSq(),u=Math.abs(1-s*s);let h,f,m,_;if(u>0)if(h=s*l-o,f=s*o-l,_=a*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,m=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Xa).addScaledVector(wr,f),m}intersectSphere(e,t){_n.subVectors(e.center,this.origin);const i=_n.dot(this.direction),r=_n.dot(_n)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,i,r,a){qa.subVectors(t,e),Rr.subVectors(i,e),Ya.crossVectors(qa,Rr);let s=this.direction.dot(Ya),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Cn.subVectors(this.origin,e);const l=o*this.direction.dot(Rr.crossVectors(Cn,Rr));if(l<0)return null;const c=o*this.direction.dot(qa.cross(Cn));if(c<0||l+c>s)return null;const u=-o*Cn.dot(Ya);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p)}set(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/pi.setFromMatrixColumn(e,0).length(),a=1/pi.setFromMatrixColumn(e,1).length(),s=1/pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const f=s*u,m=s*h,_=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+_*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=_+m*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,_=c*u,g=c*h;t[0]=f+g*o,t[4]=_*o-m,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,_=c*u,g=c*h;t[0]=f-g*o,t[4]=-s*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=s*u,t[9]=g-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,m=s*h,_=o*u,g=o*h;t[0]=l*u,t[4]=_*c-m,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,m=s*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-f*h,t[8]=_*h+m,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+_,t[10]=f-g*h}else if(e.order==="XZY"){const f=s*l,m=s*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=s*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,kd)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Pn.crossVectors(i,kt),Pn.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Pn.crossVectors(i,kt)),Pn.normalize(),Cr.crossVectors(kt,Pn),r[0]=Pn.x,r[4]=Cr.x,r[8]=kt.x,r[1]=Pn.y,r[5]=Cr.y,r[9]=kt.y,r[2]=Pn.z,r[6]=Cr.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],M=i[3],x=i[7],v=i[11],A=i[15],w=r[0],R=r[4],P=r[8],E=r[12],S=r[1],T=r[5],D=r[9],B=r[13],G=r[2],X=r[6],W=r[10],Y=r[14],O=r[3],Q=r[7],ie=r[11],ce=r[15];return a[0]=s*w+o*S+l*G+c*O,a[4]=s*R+o*T+l*X+c*Q,a[8]=s*P+o*D+l*W+c*ie,a[12]=s*E+o*B+l*Y+c*ce,a[1]=u*w+h*S+f*G+m*O,a[5]=u*R+h*T+f*X+m*Q,a[9]=u*P+h*D+f*W+m*ie,a[13]=u*E+h*B+f*Y+m*ce,a[2]=_*w+g*S+p*G+d*O,a[6]=_*R+g*T+p*X+d*Q,a[10]=_*P+g*D+p*W+d*ie,a[14]=_*E+g*B+p*Y+d*ce,a[3]=M*w+x*S+v*G+A*O,a[7]=M*R+x*T+v*X+A*Q,a[11]=M*P+x*D+v*W+A*ie,a[15]=M*E+x*B+v*Y+A*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+a*l*h-r*c*h-a*o*f+i*c*f+r*o*m-i*l*m)+g*(+t*l*m-t*c*f+a*s*f-r*s*m+r*c*u-a*l*u)+p*(+t*c*h-t*o*m-a*s*h+i*s*m+a*o*u-i*c*u)+d*(-r*o*u-t*l*h+t*o*f+r*s*h-i*s*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],_=e[12],g=e[13],p=e[14],d=e[15],M=h*p*c-g*f*c+g*l*m-o*p*m-h*l*d+o*f*d,x=_*f*c-u*p*c-_*l*m+s*p*m+u*l*d-s*f*d,v=u*g*c-_*h*c+_*o*m-s*g*m-u*o*d+s*h*d,A=_*h*l-u*g*l-_*o*f+s*g*f+u*o*p-s*h*p,w=t*M+i*x+r*v+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=M*R,e[1]=(g*f*a-h*p*a-g*r*m+i*p*m+h*r*d-i*f*d)*R,e[2]=(o*p*a-g*l*a+g*r*c-i*p*c-o*r*d+i*l*d)*R,e[3]=(h*l*a-o*f*a-h*r*c+i*f*c+o*r*m-i*l*m)*R,e[4]=x*R,e[5]=(u*p*a-_*f*a+_*r*m-t*p*m-u*r*d+t*f*d)*R,e[6]=(_*l*a-s*p*a-_*r*c+t*p*c+s*r*d-t*l*d)*R,e[7]=(s*f*a-u*l*a+u*r*c-t*f*c-s*r*m+t*l*m)*R,e[8]=v*R,e[9]=(_*h*a-u*g*a-_*i*m+t*g*m+u*i*d-t*h*d)*R,e[10]=(s*g*a-_*o*a+_*i*c-t*g*c-s*i*d+t*o*d)*R,e[11]=(u*o*a-s*h*a-u*i*c+t*h*c+s*i*m-t*o*m)*R,e[12]=A*R,e[13]=(u*g*r-_*h*r+_*i*f-t*g*f-u*i*p+t*h*p)*R,e[14]=(_*o*r-s*g*r-_*i*l+t*g*l+s*i*p-t*o*p)*R,e[15]=(s*h*r-u*o*r+u*i*l-t*h*l-s*i*f+t*o*f)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,m=a*u,_=a*h,g=s*u,p=s*h,d=o*h,M=l*c,x=l*u,v=l*h,A=i.x,w=i.y,R=i.z;return r[0]=(1-(g+d))*A,r[1]=(m+v)*A,r[2]=(_-x)*A,r[3]=0,r[4]=(m-v)*w,r[5]=(1-(f+d))*w,r[6]=(p+M)*w,r[7]=0,r[8]=(_+x)*R,r[9]=(p-M)*R,r[10]=(1-(f+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let a=pi.set(r[0],r[1],r[2]).length();const s=pi.set(r[4],r[5],r[6]).length(),o=pi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);const c=1/a,u=1/s,h=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=h,en.elements[9]*=h,en.elements[10]*=h,t.setFromRotationMatrix(en),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=En){const l=this.elements,c=2*a/(t-e),u=2*a/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(o===En)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===va)m=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=En){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(s-a),f=(t+e)*c,m=(i+r)*u;let _,g;if(o===En)_=(s+a)*h,g=-2*h;else if(o===va)_=a*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const pi=new U,en=new nt,Gd=new U(0,0,0),kd=new U(1,1,1),Pn=new U,Cr=new U,kt=new U,dl=new nt,hl=new mr;class fn{constructor(e=0,t=0,i=0,r=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const fl=new U,mi=new mr,xn=new nt,Pr=new U,ji=new U,Wd=new U,Xd=new mr,pl=new U(1,0,0),ml=new U(0,1,0),gl=new U(0,0,1),_l={type:"added"},qd={type:"removed"},gi={type:"childadded",child:null},$a={type:"childremoved",child:null};class vt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new U,t=new fn,i=new mr,r=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Oe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(pl,e)}rotateY(e){return this.rotateOnAxis(ml,e)}rotateZ(e){return this.rotateOnAxis(gl,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pl,e)}translateY(e){return this.translateOnAxis(ml,e)}translateZ(e){return this.translateOnAxis(gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pr.copy(e):Pr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ji,Pr,this.up):xn.lookAt(Pr,ji,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),mi.setFromRotationMatrix(xn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),m=s(e.animations),_=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}vt.DEFAULT_UP=new U(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new U,Mn=new U,ja=new U,vn=new U,_i=new U,xi=new U,xl=new U,Ka=new U,Za=new U,Ja=new U,Qa=new at,es=new at,ts=new at;class Kt{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tn.subVectors(e,t),r.cross(tn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){tn.subVectors(r,t),Mn.subVectors(i,t),ja.subVectors(e,t);const s=tn.dot(tn),o=tn.dot(Mn),l=tn.dot(ja),c=Mn.dot(Mn),u=Mn.dot(ja),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const f=1/h,m=(c*l-o*u)*f,_=(s*u-o*l)*f;return a.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,vn.x),l.addScaledVector(s,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Qa.setScalar(0),es.setScalar(0),ts.setScalar(0),Qa.fromBufferAttribute(e,t),es.fromBufferAttribute(e,i),ts.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Qa,a.x),s.addScaledVector(es,a.y),s.addScaledVector(ts,a.z),s}static isFrontFacing(e,t,i,r){return tn.subVectors(i,t),Mn.subVectors(e,t),tn.cross(Mn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),tn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return Kt.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return Kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;_i.subVectors(r,i),xi.subVectors(a,i),Ka.subVectors(e,i);const l=_i.dot(Ka),c=xi.dot(Ka);if(l<=0&&c<=0)return t.copy(i);Za.subVectors(e,r);const u=_i.dot(Za),h=xi.dot(Za);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(_i,s);Ja.subVectors(e,a);const m=_i.dot(Ja),_=xi.dot(Ja);if(_>=0&&m<=_)return t.copy(a);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(xi,o);const p=u*_-m*h;if(p<=0&&h-u>=0&&m-_>=0)return xl.subVectors(a,r),o=(h-u)/(h-u+(m-_)),t.copy(r).addScaledVector(xl,o);const d=1/(p+g+f);return s=g*d,o=f*d,t.copy(i).addScaledVector(_i,s).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ns(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ie{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=Cd(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=ns(s,a,e+1/3),this.g=ns(s,a,e),this.b=ns(s,a,e-1/3)}return Ze.toWorkingColorSpace(this,r),this}setStyle(e,t=Mt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const i=Yc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ze.fromWorkingColorSpace(Rt.copy(this),e),Math.round(qe(Rt.r*255,0,255))*65536+Math.round(qe(Rt.g*255,0,255))*256+Math.round(qe(Rt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Rt.copy(this),t);const i=Rt.r,r=Rt.g,a=Rt.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Mt){Ze.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,r=Rt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Lr);const i=za(Ln.h,Lr.h,t),r=za(Ln.s,Lr.s,t),a=za(Ln.l,Lr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new Ie;Ie.NAMES=Yc;let Yd=0;class kn extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Ui,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ts,this.blendDst=ws,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(i.blending=this.blending),this.side!==An&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ts&&(i.blendSrc=this.blendSrc),this.blendDst!==ws&&(i.blendDst=this.blendDst),this.blendEquation!==Qn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nn extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new U,Ur=new Ne;class mt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),a=rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}}class $c extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class jc extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class At extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let $d=0;const $t=new nt,is=new vt,Mi=new U,Vt=new si,Ki=new si,Et=new U;class xt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?jc:$c)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Oe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return is.lookAt(e),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new At(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];Vt.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Vt.min,Ki.min),Vt.expandByPoint(Et),Et.addVectors(Vt.max,Ki.max),Vt.expandByPoint(Et)):(Vt.expandByPoint(Ki.min),Vt.expandByPoint(Ki.max))}Vt.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Et.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Et));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Et.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(e,c),Et.add(Mi)),r=Math.max(r,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;const c=new U,u=new U,h=new U,f=new Ne,m=new Ne,_=new Ne,g=new U,p=new U;function d(P,E,S){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),f.fromBufferAttribute(a,P),m.fromBufferAttribute(a,E),_.fromBufferAttribute(a,S),u.sub(c),h.sub(c),m.sub(f),_.sub(f);const T=1/(m.x*_.y-_.x*m.y);isFinite(T)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(T),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(T),o[P].add(g),o[E].add(g),o[S].add(g),l[P].add(p),l[E].add(p),l[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,E=M.length;P<E;++P){const S=M[P],T=S.start,D=S.count;for(let B=T,G=T+D;B<G;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const x=new U,v=new U,A=new U,w=new U;function R(P){A.fromBufferAttribute(r,P),w.copy(A);const E=o[P];x.copy(E),x.sub(A.multiplyScalar(A.dot(E))).normalize(),v.crossVectors(w,E);const T=v.dot(l[P])<0?-1:1;s.setXYZW(P,x.x,x.y,x.z,T)}for(let P=0,E=M.length;P<E;++P){const S=M[P],T=S.start,D=S.count;for(let B=T,G=T+D;B<G;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new U,a=new U,s=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*u;for(let d=0;d<u;d++)f[_++]=c[m++]}return new mt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ml=new nt,Yn=new Co,Dr=new oi,vl=new U,Ir=new U,Nr=new U,Fr=new U,rs=new U,Or=new U,Sl=new U,Br=new U;class ct extends vt{constructor(e=new xt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Or.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(rs.fromBufferAttribute(h,e),s?Or.addScaledVector(rs,u):Or.addScaledVector(rs.sub(t),u))}t.add(Or)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(a),Yn.copy(e.ray).recast(e.near),!(Dr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Dr,vl)===null||Yn.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(Ml.copy(a).invert(),Yn.copy(e.ray).applyMatrix4(Ml),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=s[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,A=x;v<A;v+=3){const w=o.getX(v),R=o.getX(v+1),P=o.getX(v+2);r=zr(this,d,e,i,c,u,h,w,R,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const M=o.getX(p),x=o.getX(p+1),v=o.getX(p+2);r=zr(this,s,e,i,c,u,h,M,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=s[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,A=x;v<A;v+=3){const w=v,R=v+1,P=v+2;r=zr(this,d,e,i,c,u,h,w,R,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const M=p,x=p+1,v=p+2;r=zr(this,s,e,i,c,u,h,M,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function jd(n,e,t,i,r,a,s,o){let l;if(e.side===Ht?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===An,o),l===null)return null;Br.copy(o),Br.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:n}}function zr(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Ir),n.getVertexPosition(l,Nr),n.getVertexPosition(c,Fr);const u=jd(n,e,t,i,Ir,Nr,Fr,Sl);if(u){const h=new U;Kt.getBarycoord(Sl,Ir,Nr,Fr,h),r&&(u.uv=Kt.getInterpolatedAttribute(r,o,l,c,h,new Ne)),a&&(u.uv1=Kt.getInterpolatedAttribute(a,o,l,c,h,new Ne)),s&&(u.normal=Kt.getInterpolatedAttribute(s,o,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Kt.getNormal(Ir,Nr,Fr,f.normal),u.face=f,u.barycoord=h}return u}class gr extends xt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,s,a,0),_("z","y","x",1,-1,i,t,-e,s,a,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,a,4),_("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(h,2));function _(g,p,d,M,x,v,A,w,R,P,E){const S=v/R,T=A/P,D=v/2,B=A/2,G=w/2,X=R+1,W=P+1;let Y=0,O=0;const Q=new U;for(let ie=0;ie<W;ie++){const ce=ie*T-B;for(let Me=0;Me<X;Me++){const Ce=Me*S-D;Q[g]=Ce*M,Q[p]=ce*x,Q[d]=G,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[p]=0,Q[d]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Me/R),h.push(1-ie/P),Y+=1}}for(let ie=0;ie<P;ie++)for(let ce=0;ce<R;ce++){const Me=f+ce+X*ie,Ce=f+ce+X*(ie+1),$=f+(ce+1)+X*(ie+1),te=f+(ce+1)+X*ie;l.push(Me,Ce,te),l.push(Ce,$,te),O+=6}o.addGroup(m,O,E),m+=O,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function It(n){const e={};for(let t=0;t<n.length;t++){const i=Gi(n[t]);for(const r in i)e[r]=i[r]}return e}function Kd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Zd={clone:Gi,merge:It};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=En}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Un=new U,yl=new Ne,El=new Ne;class Wt extends Zc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,yl,El),t.subVectors(El,yl)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vi=-90,Si=1;class eh extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wt(vi,Si,e,t);r.layers=this.layers,this.add(r);const a=new Wt(vi,Si,e,t);a.layers=this.layers,this.add(a);const s=new Wt(vi,Si,e,t);s.layers=this.layers,this.add(s);const o=new Wt(vi,Si,e,t);o.layers=this.layers,this.add(o);const l=new Wt(vi,Si,e,t);l.layers=this.layers,this.add(l);const c=new Wt(vi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===En)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Po extends Lt{constructor(e,t,i,r,a,s,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Fi,super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class th extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Po(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gr(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:zn});a.uniforms.tEquirect.value=t;const s=new ct(r,a),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=un),new eh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}class nh extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ih{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dt=new U;class ya{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),a=rt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ya(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cr extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const Zi=new U,Ei=new U,bi=new U,Ai=new Ne,Ji=new Ne,Jc=new nt,Hr=new U,Qi=new U,Gr=new U,bl=new Ne,as=new Ne,Al=new Ne;class pa extends vt{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ih(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new ya(i,3,0,!1)),yi.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),Jc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-bi.z);const i=this.material.rotation;let r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));const s=this.center;kr(Hr.set(-.5,-.5,0),bi,s,Ei,r,a),kr(Qi.set(.5,-.5,0),bi,s,Ei,r,a),kr(Gr.set(.5,.5,0),bi,s,Ei,r,a),bl.set(0,0),as.set(1,0),Al.set(1,1);let o=e.ray.intersectTriangle(Hr,Qi,Gr,!1,Zi);if(o===null&&(kr(Qi.set(-.5,.5,0),bi,s,Ei,r,a),as.set(0,1),o=e.ray.intersectTriangle(Hr,Gr,Qi,!1,Zi),o===null))return;const l=e.ray.origin.distanceTo(Zi);l<e.near||l>e.far||t.push({distance:l,point:Zi.clone(),uv:Kt.getInterpolation(Zi,Hr,Qi,Gr,bl,as,Al,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function kr(n,e,t,i,r,a){Ai.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ji.x=a*Ai.x-r*Ai.y,Ji.y=r*Ai.x+a*Ai.y):Ji.copy(Ai),n.copy(e),n.x+=Ji.x,n.y+=Ji.y,n.applyMatrix4(Jc)}class rh extends Lt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=Xt,u=Xt,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tl extends mt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ti=new nt,wl=new nt,Vr=[],Rl=new si,ah=new nt,er=new ct,tr=new oi;class Qc extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ah)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),Rl.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Rl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),tr.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(i),e.ray.intersectsSphere(tr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ti),wl.multiplyMatrices(i,Ti),er.matrixWorld=wl,er.raycast(e,Vr);for(let s=0,o=Vr.length;s<o;s++){const l=Vr[s];l.instanceId=a,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rh(new Float32Array(r*this.count),r,this.count,Ao,dn));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<i.length;c++)s+=i[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ss=new U,sh=new U,oh=new Oe;class Zn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ss.subVectors(i,t).cross(sh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ss),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oh.getNormalMatrix(e),r=this.coplanarPoint(ss).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new oi,Wr=new U;class Lo{constructor(e=new Zn,t=new Zn,i=new Zn,r=new Zn,a=new Zn,s=new Zn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=En){const i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],M=r[13],x=r[14],v=r[15];if(i[0].setComponents(l-a,f-c,p-m,v-d).normalize(),i[1].setComponents(l+a,f+c,p+m,v+d).normalize(),i[2].setComponents(l+s,f+u,p+_,v+M).normalize(),i[3].setComponents(l-s,f-u,p-_,v-M).normalize(),i[4].setComponents(l-o,f-h,p-g,v-x).normalize(),t===En)i[5].setComponents(l+o,f+h,p+g,v+x).normalize();else if(t===va)i[5].setComponents(o,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Wr.x=r.normal.x>0?e.max.x:e.min.x,Wr.y=r.normal.y>0?e.max.y:e.min.y,Wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ra extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ea=new U,ba=new U,Cl=new nt,nr=new Co,Xr=new oi,os=new U,Pl=new U;class Uo extends vt{constructor(e=new xt,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Ea.fromBufferAttribute(t,r-1),ba.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ea.distanceTo(ba);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Xr.radius+=a,e.ray.intersectsSphere(Xr)===!1)return;Cl.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Cl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=m,p=_-1;g<p;g+=c){const d=u.getX(g),M=u.getX(g+1),x=qr(this,e,nr,l,d,M);x&&t.push(x)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(m),d=qr(this,e,nr,l,g,p);d&&t.push(d)}}else{const m=Math.max(0,s.start),_=Math.min(f.count,s.start+s.count);for(let g=m,p=_-1;g<p;g+=c){const d=qr(this,e,nr,l,g,g+1);d&&t.push(d)}if(this.isLineLoop){const g=qr(this,e,nr,l,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function qr(n,e,t,i,r,a){const s=n.geometry.attributes.position;if(Ea.fromBufferAttribute(s,r),ba.fromBufferAttribute(s,a),t.distanceSqToSegment(Ea,ba,os,Pl)>i)return;os.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(os);if(!(l<e.near||l>e.far))return{distance:l,point:Pl.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}class Ca extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ll=new nt,fo=new Co,Yr=new oi,$r=new U;class Pa extends vt{constructor(e=new xt,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Yr.radius+=a,e.ray.intersectsSphere(Yr)===!1)return;Ll.copy(r).invert(),fo.copy(e.ray).applyMatrix4(Ll);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let _=f,g=m;_<g;_++){const p=c.getX(_);$r.fromBufferAttribute(h,p),Ul($r,p,l,r,e,t,this)}}else{const f=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let _=f,g=m;_<g;_++)$r.fromBufferAttribute(h,_),Ul($r,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ul(n,e,t,i,r,a,s){const o=fo.distanceSqToPoint(n);if(o<t){const l=new U;fo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class hn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Wi extends Lt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eu extends Lt{constructor(e,t,i,r,a,s,o,l,c,u=Di){if(u!==Di&&u!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Di&&(i=ri),i===void 0&&u===zi&&(i=Bi),super(null,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class La extends xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(a.slice(),3)),this.setAttribute("uv",new At(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new U,v=new U,A=new U;for(let w=0;w<t.length;w+=3)m(t[w+0],x),m(t[w+1],v),m(t[w+2],A),l(x,v,A,M)}function l(M,x,v,A){const w=A+1,R=[];for(let P=0;P<=w;P++){R[P]=[];const E=M.clone().lerp(v,P/w),S=x.clone().lerp(v,P/w),T=w-P;for(let D=0;D<=T;D++)D===0&&P===w?R[P][D]=E:R[P][D]=E.clone().lerp(S,D/T)}for(let P=0;P<w;P++)for(let E=0;E<2*(w-P)-1;E++){const S=Math.floor(E/2);E%2===0?(f(R[P][S+1]),f(R[P+1][S]),f(R[P][S])):(f(R[P][S+1]),f(R[P+1][S+1]),f(R[P+1][S]))}}function c(M){const x=new U;for(let v=0;v<a.length;v+=3)x.x=a[v+0],x.y=a[v+1],x.z=a[v+2],x.normalize().multiplyScalar(M),a[v+0]=x.x,a[v+1]=x.y,a[v+2]=x.z}function u(){const M=new U;for(let x=0;x<a.length;x+=3){M.x=a[x+0],M.y=a[x+1],M.z=a[x+2];const v=p(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;s.push(v,1-A)}_(),h()}function h(){for(let M=0;M<s.length;M+=6){const x=s[M+0],v=s[M+2],A=s[M+4],w=Math.max(x,v,A),R=Math.min(x,v,A);w>.9&&R<.1&&(x<.2&&(s[M+0]+=1),v<.2&&(s[M+2]+=1),A<.2&&(s[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function m(M,x){const v=M*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function _(){const M=new U,x=new U,v=new U,A=new U,w=new Ne,R=new Ne,P=new Ne;for(let E=0,S=0;E<a.length;E+=9,S+=6){M.set(a[E+0],a[E+1],a[E+2]),x.set(a[E+3],a[E+4],a[E+5]),v.set(a[E+6],a[E+7],a[E+8]),w.set(s[S+0],s[S+1]),R.set(s[S+2],s[S+3]),P.set(s[S+4],s[S+5]),A.copy(M).add(x).add(v).divideScalar(3);const T=p(A);g(w,S+0,M,T),g(R,S+2,x,T),g(P,S+4,v,T)}}function g(M,x,v,A){A<0&&M.x===1&&(s[x]=M.x-1),v.x===0&&v.z===0&&(s[x]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.vertices,e.indices,e.radius,e.details)}}class _r extends La{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _r(e.radius,e.detail)}}class Do extends La{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Do(e.radius,e.detail)}}class Ua extends xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const M=d*f-s;for(let x=0;x<c;x++){const v=x*h-a;_.push(v,-M,0),g.push(0,0,1),p.push(x/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const x=M+c*d,v=M+c*(d+1),A=M+1+c*(d+1),w=M+1+c*d;m.push(x,v,w),m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.width,e.height,e.widthSegments,e.heightSegments)}}class hr extends xt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const f=(t-e)/r,m=new U,_=new Ne;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const d=a+p/i*s;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,u.push(_.x,_.y)}h+=f}for(let g=0;g<r;g++){const p=g*(i+1);for(let d=0;d<i;d++){const M=d+p,x=M,v=M+i+1,A=M+i+2,w=M+1;o.push(x,v,w),o.push(v,A,w)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class jt extends xt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+o,Math.PI);let c=0;const u=[],h=new U,f=new U,m=[],_=[],g=[],p=[];for(let d=0;d<=i;d++){const M=[],x=d/i;let v=0;d===0&&s===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const w=A/t;h.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),h.y=e*Math.cos(s+x*o),h.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),_.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(w+v,1-x),M.push(c++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){const x=u[d][M+1],v=u[d][M],A=u[d+1][M],w=u[d+1][M+1];(d!==0||s>0)&&m.push(x,v,w),(d!==i-1||l<Math.PI)&&m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ii extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lh extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ch extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class tu extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ls=new nt,Dl=new U,Il=new U;class uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Dl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dl),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),ls.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ls),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nl=new nt,ir=new U,cs=new U;class dh extends uh{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ir.setFromMatrixPosition(e.matrixWorld),i.position.copy(ir),cs.copy(i.position),cs.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(cs),i.updateMatrixWorld(),r.makeTranslation(-ir.x,-ir.y,-ir.z),Nl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl)}}class nu extends tu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class hh extends Zc{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fh extends tu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ph extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function Fl(n,e,t,i){const r=mh(i);switch(t){case Nc:return n*e;case Oc:return n*e;case Bc:return n*e*2;case Ao:return n*e/r.components*r.byteLength;case To:return n*e/r.components*r.byteLength;case zc:return n*e*2/r.components*r.byteLength;case wo:return n*e*2/r.components*r.byteLength;case Fc:return n*e*3/r.components*r.byteLength;case rn:return n*e*4/r.components*r.byteLength;case Ro:return n*e*4/r.components*r.byteLength;case ca:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case da:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zs:case Gs:return Math.max(n,16)*Math.max(e,8)/4;case Bs:case Hs:return Math.max(n,8)*Math.max(e,8)/2;case ks:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qs:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ys:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $s:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case js:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ks:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zs:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Js:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qs:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case to:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case io:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fa:case ao:case so:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hc:case oo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lo:case co:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mh(n){switch(n){case Tn:case Uc:return{byteLength:1,components:1};case dr:case Dc:case pr:return{byteLength:2,components:1};case Eo:case bo:return{byteLength:2,components:4};case ri:case yo:case dn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iu(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function gh(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var _h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ah=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Th=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ch=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ph=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",$h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_f=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,np=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ap=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:_h,alphahash_pars_fragment:xh,alphamap_fragment:Mh,alphamap_pars_fragment:vh,alphatest_fragment:Sh,alphatest_pars_fragment:yh,aomap_fragment:Eh,aomap_pars_fragment:bh,batching_pars_vertex:Ah,batching_vertex:Th,begin_vertex:wh,beginnormal_vertex:Rh,bsdfs:Ch,iridescence_fragment:Ph,bumpmap_pars_fragment:Lh,clipping_planes_fragment:Uh,clipping_planes_pars_fragment:Dh,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Nh,color_fragment:Fh,color_pars_fragment:Oh,color_pars_vertex:Bh,color_vertex:zh,common:Hh,cube_uv_reflection_fragment:Gh,defaultnormal_vertex:kh,displacementmap_pars_vertex:Vh,displacementmap_vertex:Wh,emissivemap_fragment:Xh,emissivemap_pars_fragment:qh,colorspace_fragment:Yh,colorspace_pars_fragment:$h,envmap_fragment:jh,envmap_common_pars_fragment:Kh,envmap_pars_fragment:Zh,envmap_pars_vertex:Jh,envmap_physical_pars_fragment:uf,envmap_vertex:Qh,fog_vertex:ef,fog_pars_vertex:tf,fog_fragment:nf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_pars_fragment:sf,lights_lambert_fragment:of,lights_lambert_pars_fragment:lf,lights_pars_begin:cf,lights_toon_fragment:df,lights_toon_pars_fragment:hf,lights_phong_fragment:ff,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:_f,lights_fragment_maps:xf,lights_fragment_end:Mf,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:yf,logdepthbuf_vertex:Ef,map_fragment:bf,map_pars_fragment:Af,map_particle_fragment:Tf,map_particle_pars_fragment:wf,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Pf,morphcolor_vertex:Lf,morphnormal_vertex:Uf,morphtarget_pars_vertex:Df,morphtarget_vertex:If,normal_fragment_begin:Nf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Wf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:Yf,project_vertex:$f,dithering_fragment:jf,dithering_pars_fragment:Kf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:hp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:_p,background_frag:xp,backgroundCube_vert:Mp,backgroundCube_frag:vp,cube_vert:Sp,cube_frag:yp,depth_vert:Ep,depth_frag:bp,distanceRGBA_vert:Ap,distanceRGBA_frag:Tp,equirect_vert:wp,equirect_frag:Rp,linedashed_vert:Cp,linedashed_frag:Pp,meshbasic_vert:Lp,meshbasic_frag:Up,meshlambert_vert:Dp,meshlambert_frag:Ip,meshmatcap_vert:Np,meshmatcap_frag:Fp,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:kp,meshtoon_vert:Vp,meshtoon_frag:Wp,points_vert:Xp,points_frag:qp,shadow_vert:Yp,shadow_frag:$p,sprite_vert:jp,sprite_frag:Kp},ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},on={basic:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:It([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:It([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:It([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:It([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:It([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:It([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:It([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:It([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:It([ae.common,ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:It([ae.lights,ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};on.physical={uniforms:It([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const jr={r:0,b:0,g:0},jn=new fn,Zp=new nt;function Jp(n,e,t,i,r,a,s){const o=new Ie(0);let l=a===!0?0:1,c,u,h=null,f=0,m=null;function _(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function g(x){let v=!1;const A=_(x);A===null?d(o,l):A&&A.isColor&&(d(A,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,v){const A=_(v);A&&(A.isCubeTexture||A.mapping===wa)?(u===void 0&&(u=new ct(new gr(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Gi(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),jn.copy(v.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(jn)),u.material.toneMapped=Ze.getTransfer(A.colorSpace)!==it,(h!==A||f!==A.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ct(new Ua(2,2),new pn({name:"BackgroundMaterial",uniforms:Gi(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(A.colorSpace)!==it,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,v){x.getRGB(jr,Kc(n)),i.buffers.color.setClear(jr.r,jr.g,jr.b,v,s)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:g,addToRenderList:p,dispose:M}}function Qp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,s=!1;function o(S,T,D,B,G){let X=!1;const W=h(B,D,T);a!==W&&(a=W,c(a.object)),X=m(S,B,D,G),X&&_(S,B,D,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,v(S,T,D,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,T,D){const B=D.wireframe===!0;let G=i[S.id];G===void 0&&(G={},i[S.id]=G);let X=G[T.id];X===void 0&&(X={},G[T.id]=X);let W=X[B];return W===void 0&&(W=f(l()),X[B]=W),W}function f(S){const T=[],D=[],B=[];for(let G=0;G<t;G++)T[G]=0,D[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:B,object:S,attributes:{},index:null}}function m(S,T,D,B){const G=a.attributes,X=T.attributes;let W=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){const ie=G[O];let ce=X[O];if(ce===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;W++}return a.attributesNum!==W||a.index!==B}function _(S,T,D,B){const G={},X=T.attributes;let W=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){let ie=X[O];ie===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));const ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),G[O]=ce,W++}a.attributes=G,a.attributesNum=W,a.index=B}function g(){const S=a.newAttributes;for(let T=0,D=S.length;T<D;T++)S[T]=0}function p(S){d(S,0)}function d(S,T){const D=a.newAttributes,B=a.enabledAttributes,G=a.attributeDivisors;D[S]=1,B[S]===0&&(n.enableVertexAttribArray(S),B[S]=1),G[S]!==T&&(n.vertexAttribDivisor(S,T),G[S]=T)}function M(){const S=a.newAttributes,T=a.enabledAttributes;for(let D=0,B=T.length;D<B;D++)T[D]!==S[D]&&(n.disableVertexAttribArray(D),T[D]=0)}function x(S,T,D,B,G,X,W){W===!0?n.vertexAttribIPointer(S,T,D,G,X):n.vertexAttribPointer(S,T,D,B,G,X)}function v(S,T,D,B){g();const G=B.attributes,X=D.getAttributes(),W=T.defaultAttributeValues;for(const Y in X){const O=X[Y];if(O.location>=0){let Q=G[Y];if(Q===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const ie=Q.normalized,ce=Q.itemSize,Me=e.get(Q);if(Me===void 0)continue;const Ce=Me.buffer,$=Me.type,te=Me.bytesPerElement,se=$===n.INT||$===n.UNSIGNED_INT||Q.gpuType===yo;if(Q.isInterleavedBufferAttribute){const re=Q.data,Ee=re.stride,Pe=Q.offset;if(re.isInstancedInterleavedBuffer){for(let Ge=0;Ge<O.locationSize;Ge++)d(O.location+Ge,re.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ge=0;Ge<O.locationSize;Ge++)p(O.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Ge=0;Ge<O.locationSize;Ge++)x(O.location+Ge,ce/O.locationSize,$,ie,Ee*te,(Pe+ce/O.locationSize*Ge)*te,se)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)d(O.location+re,Q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<O.locationSize;re++)p(O.location+re);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let re=0;re<O.locationSize;re++)x(O.location+re,ce/O.locationSize,$,ie,ce*te,ce/O.locationSize*re*te,se)}}else if(W!==void 0){const ie=W[Y];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(O.location,ie);break;case 3:n.vertexAttrib3fv(O.location,ie);break;case 4:n.vertexAttrib4fv(O.location,ie);break;default:n.vertexAttrib1fv(O.location,ie)}}}}M()}function A(){P();for(const S in i){const T=i[S];for(const D in T){const B=T[D];for(const G in B)u(B[G].object),delete B[G];delete T[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const T=i[S.id];for(const D in T){const B=T[D];for(const G in B)u(B[G].object),delete B[G];delete T[D]}delete i[S.id]}function R(S){for(const T in i){const D=i[T];if(D[S.id]===void 0)continue;const B=D[S.id];for(const G in B)u(B[G].object),delete B[G];delete D[S.id]}}function P(){E(),s=!0,a!==r&&(a=r,c(a.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function em(n,e,t){let i;function r(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)s(c[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tm(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==rn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Tn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function nm(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new Zn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||_===null||_.length===0||a&&!p)a?u(null):c();else{const M=a?0:i,x=M*4;let v=d.clippingState||null;l.value=v,v=u(_,f,x,m);for(let A=0;A!==x;++A)v[A]=t[A];d.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const d=m+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,v=m;x!==g;++x,v+=4)s.copy(h[x]).applyMatrix4(M,o),s.normal.toArray(p,v),p[v+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function im(n){let e=new WeakMap;function t(s,o){return o===Ns?s.mapping=Fi:o===Fs&&(s.mapping=Oi),s}function i(s){if(s&&s.isTexture){const o=s.mapping;if(o===Ns||o===Fs)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new th(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const Pi=4,Ol=[.125,.215,.35,.446,.526,.582],ei=20,us=new hh,Bl=new Ie;let ds=null,hs=0,fs=0,ps=!1;const Jn=(1+Math.sqrt(5))/2,wi=1/Jn,zl=[new U(-Jn,wi,0),new U(Jn,wi,0),new U(-wi,0,Jn),new U(wi,0,Jn),new U(0,Jn,-wi),new U(0,Jn,wi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Hl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ds=this._renderer.getRenderTarget(),hs=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ds,hs,fs),this._renderer.xr.enabled=ps,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ds=this._renderer.getRenderTarget(),hs=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:pr,format:rn,colorSpace:Hi,depthBuffer:!1},r=Gl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(a)),this._blurMaterial=am(a,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,us)}_sceneToCubeUV(e,t,i,r){const o=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Bl),u.toneMapping=Hn,u.autoClear=!1;const m=new nn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),_=new ct(new gr,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Bl),g=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const x=this._cubeSize;Kr(r,M*x,d>2?x:0,x,x),u.setRenderTarget(r),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Fi||e.mapping===Oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kl());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Kr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,us)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=zl[(r-a-1)%zl.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ct(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ei-1),g=a/_,p=isFinite(a)?1+Math.floor(u*g):ei;p>ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ei}`);const d=[];let M=0;for(let R=0;R<ei;++R){const P=R/g,E=Math.exp(-P*P/2);d.push(E),R===0?M+=E:R<p&&(M+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-i;const v=this._sizeLods[r],A=3*v*(r>x-Pi?r-x+Pi:0),w=4*(this._cubeSize-v);Kr(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(h,us)}}function rm(n){const e=[],t=[],i=[];let r=n;const a=n-Pi+1+Ol.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let l=1/o;s>n-Pi?l=Ol[s-n+Pi-1]:s===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,g=3,p=2,d=1,M=new Float32Array(g*_*m),x=new Float32Array(p*_*m),v=new Float32Array(d*_*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,P=w>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(E,g*_*w),x.set(f,p*_*w);const S=[w,w,w,w,w,w];v.set(S,d*_*w)}const A=new xt;A.setAttribute("position",new mt(M,g)),A.setAttribute("uv",new mt(x,p)),A.setAttribute("faceIndex",new mt(v,d)),e.push(A),r>Pi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gl(n,e,t){const i=new ai(n,e,t);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function am(n,e,t){const i=new Float32Array(ei),r=new U(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function kl(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Vl(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Io(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ns||l===Fs,u=l===Fi||l===Oi;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Hl(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Hl(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function om(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ci("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lm(n,e,t,i){const r={},a=new WeakMap;function s(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",s),delete r[f.id];const m=a.get(f);m&&(e.remove(m),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const M=m.array;g=m.version;for(let x=0,v=M.length;x<v;x+=3){const A=M[x+0],w=M[x+1],R=M[x+2];f.push(A,w,w,R,R,A)}}else if(_!==void 0){const M=_.array;g=_.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const A=x+0,w=x+1,R=x+2;f.push(A,w,w,R,R,A)}}else return;const p=new(Vc(f)?jc:$c)(f,1);p.version=g;const d=a.get(h);d&&e.remove(d),a.set(h,p)}function u(h){const f=a.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function cm(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,m){n.drawElements(i,m,a,f*s),t.update(m,i,1)}function c(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,a,f*s,_),t.update(m,i,_))}function u(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,i,1)}function h(f,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/s,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,f,0,g,0,_);let d=0;for(let M=0;M<_;M++)d+=m[M]*g[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function um(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function dm(n,e,t){const i=new WeakMap,r=new at;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),p===!0&&(v=3);let A=o.attributes.position.count*v,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const R=new Float32Array(A*w*4*h),P=new Xc(R,A,w,h);P.type=dn,P.needsUpdate=!0;const E=v*4;for(let T=0;T<h;T++){const D=d[T],B=M[T],G=x[T],X=A*w*4*T;for(let W=0;W<D.count;W++){const Y=W*E;_===!0&&(r.fromBufferAttribute(D,W),R[X+Y+0]=r.x,R[X+Y+1]=r.y,R[X+Y+2]=r.z,R[X+Y+3]=0),g===!0&&(r.fromBufferAttribute(B,W),R[X+Y+4]=r.x,R[X+Y+5]=r.y,R[X+Y+6]=r.z,R[X+Y+7]=0),p===!0&&(r.fromBufferAttribute(G,W),R[X+Y+8]=r.x,R[X+Y+9]=r.y,R[X+Y+10]=r.z,R[X+Y+11]=G.itemSize===4?r.w:1)}}f={count:h,texture:P,size:new Ne(A,w)},i.set(o,f),o.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function hm(n,e,t,i){let r=new WeakMap;function a(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function s(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}const ru=new Lt,Wl=new eu(1,1),au=new Xc,su=new zd,ou=new Po,Xl=[],ql=[],Yl=new Float32Array(16),$l=new Float32Array(9),jl=new Float32Array(4);function Xi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=Xl[r];if(a===void 0&&(a=new Float32Array(r),Xl[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Da(n,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),yt(t,e)}}function mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),yt(t,e)}}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),yt(t,e)}}function _m(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;jl.set(i),n.uniformMatrix2fv(this.addr,!1,jl),yt(t,i)}}function xm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;$l.set(i),n.uniformMatrix3fv(this.addr,!1,$l),yt(t,i)}}function Mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;Yl.set(i),n.uniformMatrix4fv(this.addr,!1,Yl),yt(t,i)}}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),yt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),yt(t,e)}}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),yt(t,e)}}function bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),yt(t,e)}}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),yt(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),yt(t,e)}}function Rm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Wl.compareFunction=kc,a=Wl):a=ru,t.setTexture2D(e||a,r)}function Cm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||su,r)}function Pm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ou,r)}function Lm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||au,r)}function Um(n){switch(n){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return xm;case 35676:return Mm;case 5124:case 35670:return vm;case 35667:case 35671:return Sm;case 35668:case 35672:return ym;case 35669:case 35673:return Em;case 5125:return bm;case 36294:return Am;case 36295:return Tm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Dm(n,e){n.uniform1fv(this.addr,e)}function Im(n,e){const t=Xi(e,this.size,2);n.uniform2fv(this.addr,t)}function Nm(n,e){const t=Xi(e,this.size,3);n.uniform3fv(this.addr,t)}function Fm(n,e){const t=Xi(e,this.size,4);n.uniform4fv(this.addr,t)}function Om(n,e){const t=Xi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bm(n,e){const t=Xi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zm(n,e){const t=Xi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hm(n,e){n.uniform1iv(this.addr,e)}function Gm(n,e){n.uniform2iv(this.addr,e)}function km(n,e){n.uniform3iv(this.addr,e)}function Vm(n,e){n.uniform4iv(this.addr,e)}function Wm(n,e){n.uniform1uiv(this.addr,e)}function Xm(n,e){n.uniform2uiv(this.addr,e)}function qm(n,e){n.uniform3uiv(this.addr,e)}function Ym(n,e){n.uniform4uiv(this.addr,e)}function $m(n,e,t){const i=this.cache,r=e.length,a=Da(t,r);St(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||ru,a[s])}function jm(n,e,t){const i=this.cache,r=e.length,a=Da(t,r);St(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||su,a[s])}function Km(n,e,t){const i=this.cache,r=e.length,a=Da(t,r);St(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ou,a[s])}function Zm(n,e,t){const i=this.cache,r=e.length,a=Da(t,r);St(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||au,a[s])}function Jm(n){switch(n){case 5126:return Dm;case 35664:return Im;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return km;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Zm}}class Qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}}class eg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jm(t.type)}}class tg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const ms=/(\w+)(\])?(\[|\.)?/g;function Kl(n,e){n.seq.push(e),n.map[e.id]=e}function ng(n,e,t){const i=n.name,r=i.length;for(ms.lastIndex=0;;){const a=ms.exec(i),s=ms.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Kl(t,c===void 0?new Qm(o,n,e):new eg(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new tg(o),Kl(t,h)),t=h}}}class ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);ng(a,s,this)}}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Zl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ig=37297;let rg=0;function ag(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Jl=new Oe;function sg(n){Ze._getMatrix(Jl,Ze.workingColorSpace,n);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ql(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ag(n.getShaderSource(e),s)}else return r}function og(n,e){const t=sg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lg(n,e){let t;switch(e){case dd:t="Linear";break;case hd:t="Reinhard";break;case fd:t="Cineon";break;case pd:t="ACESFilmic";break;case gd:t="AgX";break;case _d:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zr=new U;function cg(){Ze.getLuminanceCoefficients(Zr);const n=Zr.x.toFixed(4),e=Zr.y.toFixed(4),t=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function dg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function lr(n){return n!==""}function ec(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(n){return n.replace(fg,mg)}const pg=new Map;function mg(n,e){let t=ze[e];if(t===void 0){const i=pg.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return po(t)}const gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(n){return n.replace(gg,_g)}function _g(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ic(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yn&&(e="SHADOWMAP_TYPE_VSM"),e}function Mg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fi:case Oi:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Oi:e="ENVMAP_MODE_REFRACTION";break}return e}function Sg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case cd:e="ENVMAP_BLENDING_MIX";break;case ud:e="ENVMAP_BLENDING_ADD";break}return e}function yg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Eg(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=xg(t),c=Mg(t),u=vg(t),h=Sg(t),f=yg(t),m=ug(t),_=dg(a),g=r.createProgram();let p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(lr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(lr).join(`
`),d.length>0&&(d+=`
`)):(p=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),d=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Hn?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),s=po(s),s=ec(s,t),s=tc(s,t),o=po(o),o=ec(o,t),o=tc(o,t),s=nc(s),o=nc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+p+s,v=M+d+o,A=Zl(r,r.VERTEX_SHADER,x),w=Zl(r,r.FRAGMENT_SHADER,v);r.attachShader(g,A),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(T){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(g).trim(),B=r.getShaderInfoLog(A).trim(),G=r.getShaderInfoLog(w).trim();let X=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,w);else{const Y=Ql(r,A,"vertex"),O=Ql(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+Y+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||G==="")&&(W=!1);W&&(T.diagnostics={runnable:X,programLog:D,vertexShader:{log:B,prefix:p},fragmentShader:{log:G,prefix:d}})}r.deleteShader(A),r.deleteShader(w),P=new ma(r,g),E=hg(r,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,ig)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}let bg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Tg(e),t.set(e,i)),i}}class Tg{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}}function wg(n,e,t,i,r,a,s){const o=new qc,l=new Ag,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,T,D,B){const G=D.fog,X=B.geometry,W=E.isMeshStandardMaterial?D.environment:null,Y=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),O=Y&&Y.mapping===wa?Y.image.height:null,Q=_[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=ie!==void 0?ie.length:0;let Me=0;X.morphAttributes.position!==void 0&&(Me=1),X.morphAttributes.normal!==void 0&&(Me=2),X.morphAttributes.color!==void 0&&(Me=3);let Ce,$,te,se;if(Q){const tt=on[Q];Ce=tt.vertexShader,$=tt.fragmentShader}else Ce=E.vertexShader,$=E.fragmentShader,l.update(E),te=l.getVertexShaderID(E),se=l.getFragmentShaderID(E);const re=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,Ge=B.isBatchedMesh===!0,ut=!!E.map,ke=!!E.matcap,st=!!Y,L=!!E.aoMap,Ft=!!E.lightMap,Ve=!!E.bumpMap,We=!!E.normalMap,ve=!!E.displacementMap,ot=!!E.emissiveMap,Se=!!E.metalnessMap,C=!!E.roughnessMap,y=E.anisotropy>0,H=E.clearcoat>0,K=E.dispersion>0,J=E.iridescence>0,j=E.sheen>0,ye=E.transmission>0,ue=y&&!!E.anisotropyMap,me=H&&!!E.clearcoatMap,$e=H&&!!E.clearcoatNormalMap,ne=H&&!!E.clearcoatRoughnessMap,ge=J&&!!E.iridescenceMap,Re=J&&!!E.iridescenceThicknessMap,Le=j&&!!E.sheenColorMap,_e=j&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,Be=!!E.specularColorMap,lt=!!E.specularIntensityMap,I=ye&&!!E.transmissionMap,oe=ye&&!!E.thicknessMap,q=!!E.gradientMap,Z=!!E.alphaMap,he=E.alphaTest>0,de=!!E.alphaHash,Fe=!!E.extensions;let ft=Hn;E.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ft=n.toneMapping);const Tt={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:Ce,fragmentShader:$,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Hi,alphaToCoverage:!!E.alphaToCoverage,map:ut,matcap:ke,envMap:st,envMapMode:st&&Y.mapping,envMapCubeUVHeight:O,aoMap:L,lightMap:Ft,bumpMap:Ve,normalMap:We,displacementMap:f&&ve,emissiveMap:ot,normalMapObjectSpace:We&&E.normalMapType===Sd,normalMapTangentSpace:We&&E.normalMapType===Gc,metalnessMap:Se,roughnessMap:C,anisotropy:y,anisotropyMap:ue,clearcoat:H,clearcoatMap:me,clearcoatNormalMap:$e,clearcoatRoughnessMap:ne,dispersion:K,iridescence:J,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:j,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:Ye,specularColorMap:Be,specularIntensityMap:lt,transmission:ye,transmissionMap:I,thicknessMap:oe,gradientMap:q,opaque:E.transparent===!1&&E.blending===Ui&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:he,alphaHash:de,combine:E.combine,mapUv:ut&&g(E.map.channel),aoMapUv:L&&g(E.aoMap.channel),lightMapUv:Ft&&g(E.lightMap.channel),bumpMapUv:Ve&&g(E.bumpMap.channel),normalMapUv:We&&g(E.normalMap.channel),displacementMapUv:ve&&g(E.displacementMap.channel),emissiveMapUv:ot&&g(E.emissiveMap.channel),metalnessMapUv:Se&&g(E.metalnessMap.channel),roughnessMapUv:C&&g(E.roughnessMap.channel),anisotropyMapUv:ue&&g(E.anisotropyMap.channel),clearcoatMapUv:me&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:$e&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(E.sheenRoughnessMap.channel),specularMapUv:Ye&&g(E.specularMap.channel),specularColorMapUv:Be&&g(E.specularColorMap.channel),specularIntensityMapUv:lt&&g(E.specularIntensityMap.channel),transmissionMapUv:I&&g(E.transmissionMap.channel),thicknessMapUv:oe&&g(E.thicknessMap.channel),alphaMapUv:Z&&g(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(We||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(ut||Z),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:ut&&E.map.isVideoTexture===!0&&Ze.getTransfer(E.map.colorSpace)===it,decodeVideoTextureEmissive:ot&&E.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(E.emissiveMap.colorSpace)===it,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Bt,flipSided:E.side===Ht,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Fe&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&E.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const T in E.defines)S.push(T),S.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(M(S,E),x(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function x(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const S=_[E.type];let T;if(S){const D=on[S];T=Zd.clone(D.uniforms)}else T=E.uniforms;return T}function A(E,S){let T;for(let D=0,B=u.length;D<B;D++){const G=u[D];if(G.cacheKey===S){T=G,++T.usedTimes;break}}return T===void 0&&(T=new Eg(n,S,E,a),u.push(T)),T}function w(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:P}}function Rg(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function Cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ac(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h,f,m,_,g,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=g,d.group=p),e++,d}function o(h,f,m,_,g,p){const d=s(h,f,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(h,f,m,_,g,p){const d=s(h,f,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Cg),i.length>1&&i.sort(f||rc),r.length>1&&r.sort(f||rc)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:c}}function Pg(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new ac,n.set(i,[s])):r>=a.length?(s=new ac,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ie};break;case"SpotLight":t={position:new U,direction:new U,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Ug(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Dg=0;function Ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ng(n){const e=new Lg,t=Ug(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,a=new nt,s=new nt;function o(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,M=0,x=0,v=0,A=0,w=0,R=0;c.sort(Ig);for(let E=0,S=c.length;E<S;E++){const T=c[E],D=T.color,B=T.intensity,G=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=D.r*B,h+=D.g*B,f+=D.b*B;else if(T.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(T.sh.coefficients[W],B);R++}else if(T.isDirectionalLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,O=t.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=T.shadow.matrix,M++}i.directional[m]=W,m++}else if(T.isSpotLight){const W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(D).multiplyScalar(B),W.distance=G,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,i.spot[g]=W;const Y=T.shadow;if(T.map&&(i.spotLightMap[A]=T.map,A++,Y.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[g]=Y.matrix,T.castShadow){const O=t.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=X,v++}g++}else if(T.isRectAreaLight){const W=e.get(T);W.color.copy(D).multiplyScalar(B),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=W,p++}else if(T.isPointLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){const Y=T.shadow,O=t.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,i.pointShadow[_]=O,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=T.shadow.matrix,x++}i.point[_]=W,_++}else if(T.isHemisphereLight){const W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(B),W.groundColor.copy(T.groundColor).multiplyScalar(B),i.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,P.directionalLength=m,P.pointLength=_,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=R,i.version=Dg++)}function l(c,u){let h=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const x=c[d];if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),h++}else if(x.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),s.identity(),a.copy(x.matrixWorld),a.premultiply(p),s.extractRotation(a),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(x.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function sc(n){const e=new Ng(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Fg(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new sc(n),e.set(r,[o])):a>=s.length?(o=new sc(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zg(n,e,t){let i=new Lo;const r=new Ne,a=new Ne,s=new at,o=new lh({depthPacking:vd}),l=new ch,c={},u=t.maxTextureSize,h={[An]:Ht,[Ht]:An,[Bt]:Bt},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new xt;_.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ct(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let d=this.type;this.render=function(w,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const E=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),D=n.state;D.setBlending(zn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=d!==yn&&this.type===yn,G=d===yn&&this.type!==yn;for(let X=0,W=w.length;X<W;X++){const Y=w[X],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const Q=O.getFrameExtents();if(r.multiply(Q),a.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/Q.x),r.x=a.x*Q.x,O.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/Q.y),r.y=a.y*Q.y,O.mapSize.y=a.y)),O.map===null||B===!0||G===!0){const ce=this.type!==yn?{minFilter:Xt,magFilter:Xt}:{};O.map!==null&&O.map.dispose(),O.map=new ai(r.x,r.y,ce),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const ie=O.getViewportCount();for(let ce=0;ce<ie;ce++){const Me=O.getViewport(ce);s.set(a.x*Me.x,a.y*Me.y,a.x*Me.z,a.y*Me.w),D.viewport(s),O.updateMatrices(Y,ce),i=O.getFrustum(),v(R,P,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===yn&&M(O,P),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,T)};function M(w,R){const P=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ai(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,P,m,g,null)}function x(w,R,P,E){let S=null;const T=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)S=T;else if(S=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const D=S.uuid,B=R.uuid;let G=c[D];G===void 0&&(G={},c[D]=G);let X=G[B];X===void 0&&(X=S.clone(),G[B]=X,R.addEventListener("dispose",A)),S=X}if(S.visible=R.visible,S.wireframe=R.wireframe,E===yn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=P}return S}function v(w,R,P,E,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===yn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const B=e.update(w),G=w.material;if(Array.isArray(G)){const X=B.groups;for(let W=0,Y=X.length;W<Y;W++){const O=X[W],Q=G[O.materialIndex];if(Q&&Q.visible){const ie=x(w,Q,E,S);w.onBeforeShadow(n,w,R,P,B,ie,O),n.renderBufferDirect(P,null,B,ie,w,O),w.onAfterShadow(n,w,R,P,B,ie,O)}}}else if(G.visible){const X=x(w,G,E,S);w.onBeforeShadow(n,w,R,P,B,X,null),n.renderBufferDirect(P,null,B,X,w,null),w.onAfterShadow(n,w,R,P,B,X,null)}}const D=w.children;for(let B=0,G=D.length;B<G;B++)v(D[B],R,P,E,S)}function A(w){w.target.removeEventListener("dispose",A);for(const P in c){const E=c[P],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Hg={[Rs]:Cs,[Ps]:Ds,[Ls]:Is,[Ni]:Us,[Cs]:Rs,[Ds]:Ps,[Is]:Ls,[Us]:Ni};function Gg(n,e){function t(){let I=!1;const oe=new at;let q=null;const Z=new at(0,0,0,0);return{setMask:function(he){q!==he&&!I&&(n.colorMask(he,he,he,he),q=he)},setLocked:function(he){I=he},setClear:function(he,de,Fe,ft,Tt){Tt===!0&&(he*=ft,de*=ft,Fe*=ft),oe.set(he,de,Fe,ft),Z.equals(oe)===!1&&(n.clearColor(he,de,Fe,ft),Z.copy(oe))},reset:function(){I=!1,q=null,Z.set(-1,0,0,0)}}}function i(){let I=!1,oe=!1,q=null,Z=null,he=null;return{setReversed:function(de){if(oe!==de){const Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const ft=he;he=null,this.setClear(ft)}oe=de},getReversed:function(){return oe},setTest:function(de){de?re(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(de){q!==de&&!I&&(n.depthMask(de),q=de)},setFunc:function(de){if(oe&&(de=Hg[de]),Z!==de){switch(de){case Rs:n.depthFunc(n.NEVER);break;case Cs:n.depthFunc(n.ALWAYS);break;case Ps:n.depthFunc(n.LESS);break;case Ni:n.depthFunc(n.LEQUAL);break;case Ls:n.depthFunc(n.EQUAL);break;case Us:n.depthFunc(n.GEQUAL);break;case Ds:n.depthFunc(n.GREATER);break;case Is:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=de}},setLocked:function(de){I=de},setClear:function(de){he!==de&&(oe&&(de=1-de),n.clearDepth(de),he=de)},reset:function(){I=!1,q=null,Z=null,he=null,oe=!1}}}function r(){let I=!1,oe=null,q=null,Z=null,he=null,de=null,Fe=null,ft=null,Tt=null;return{setTest:function(tt){I||(tt?re(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(tt){oe!==tt&&!I&&(n.stencilMask(tt),oe=tt)},setFunc:function(tt,Zt,mn){(q!==tt||Z!==Zt||he!==mn)&&(n.stencilFunc(tt,Zt,mn),q=tt,Z=Zt,he=mn)},setOp:function(tt,Zt,mn){(de!==tt||Fe!==Zt||ft!==mn)&&(n.stencilOp(tt,Zt,mn),de=tt,Fe=Zt,ft=mn)},setLocked:function(tt){I=tt},setClear:function(tt){Tt!==tt&&(n.clearStencil(tt),Tt=tt)},reset:function(){I=!1,oe=null,q=null,Z=null,he=null,de=null,Fe=null,ft=null,Tt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,x=null,v=null,A=null,w=null,R=new Ie(0,0,0),P=0,E=!1,S=null,T=null,D=null,B=null,G=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=Y>=2);let Q=null,ie={};const ce=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Ce=new at().fromArray(ce),$=new at().fromArray(Me);function te(I,oe,q,Z){const he=new Uint8Array(4),de=n.createTexture();n.bindTexture(I,de),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<q;Fe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(oe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}const se={};se[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),re(n.DEPTH_TEST),s.setFunc(Ni),Ve(!1),We(nl),re(n.CULL_FACE),L(zn);function re(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Ee(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Pe(I,oe){return h[I]!==oe?(n.bindFramebuffer(I,oe),h[I]=oe,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ge(I,oe){let q=m,Z=!1;if(I){q=f.get(oe),q===void 0&&(q=[],f.set(oe,q));const he=I.textures;if(q.length!==he.length||q[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Fe=he.length;de<Fe;de++)q[de]=n.COLOR_ATTACHMENT0+de;q.length=he.length,Z=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,Z=!0);Z&&n.drawBuffers(q)}function ut(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const ke={[Qn]:n.FUNC_ADD,[qu]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};ke[$u]=n.MIN,ke[ju]=n.MAX;const st={[Ku]:n.ZERO,[Zu]:n.ONE,[Ju]:n.SRC_COLOR,[Ts]:n.SRC_ALPHA,[rd]:n.SRC_ALPHA_SATURATE,[nd]:n.DST_COLOR,[ed]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[ws]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[sd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ld]:n.ONE_MINUS_CONSTANT_ALPHA};function L(I,oe,q,Z,he,de,Fe,ft,Tt,tt){if(I===zn){g===!0&&(Ee(n.BLEND),g=!1);return}if(g===!1&&(re(n.BLEND),g=!0),I!==Xu){if(I!==p||tt!==E){if((d!==Qn||v!==Qn)&&(n.blendEquation(n.FUNC_ADD),d=Qn,v=Qn),tt)switch(I){case Ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zt:n.blendFunc(n.ONE,n.ONE);break;case il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,x=null,A=null,w=null,R.set(0,0,0),P=0,p=I,E=tt}return}he=he||oe,de=de||q,Fe=Fe||Z,(oe!==d||he!==v)&&(n.blendEquationSeparate(ke[oe],ke[he]),d=oe,v=he),(q!==M||Z!==x||de!==A||Fe!==w)&&(n.blendFuncSeparate(st[q],st[Z],st[de],st[Fe]),M=q,x=Z,A=de,w=Fe),(ft.equals(R)===!1||Tt!==P)&&(n.blendColor(ft.r,ft.g,ft.b,Tt),R.copy(ft),P=Tt),p=I,E=!1}function Ft(I,oe){I.side===Bt?Ee(n.CULL_FACE):re(n.CULL_FACE);let q=I.side===Ht;oe&&(q=!q),Ve(q),I.blending===Ui&&I.transparent===!1?L(zn):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),a.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function We(I){I!==ku?(re(n.CULL_FACE),I!==T&&(I===nl?n.cullFace(n.BACK):I===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),T=I}function ve(I){I!==D&&(W&&n.lineWidth(I),D=I)}function ot(I,oe,q){I?(re(n.POLYGON_OFFSET_FILL),(B!==oe||G!==q)&&(n.polygonOffset(oe,q),B=oe,G=q)):Ee(n.POLYGON_OFFSET_FILL)}function Se(I){I?re(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function C(I){I===void 0&&(I=n.TEXTURE0+X-1),Q!==I&&(n.activeTexture(I),Q=I)}function y(I,oe,q){q===void 0&&(Q===null?q=n.TEXTURE0+X-1:q=Q);let Z=ie[q];Z===void 0&&(Z={type:void 0,texture:void 0},ie[q]=Z),(Z.type!==I||Z.texture!==oe)&&(Q!==q&&(n.activeTexture(q),Q=q),n.bindTexture(I,oe||se[I]),Z.type=I,Z.texture=oe)}function H(){const I=ie[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(I){Ce.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Ce.copy(I))}function _e(I){$.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function Ye(I,oe){let q=c.get(oe);q===void 0&&(q=new WeakMap,c.set(oe,q));let Z=q.get(I);Z===void 0&&(Z=n.getUniformBlockIndex(oe,I.name),q.set(I,Z))}function Be(I,oe){const Z=c.get(oe).get(I);l.get(oe)!==Z&&(n.uniformBlockBinding(oe,Z,I.__bindingPointIndex),l.set(oe,Z))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,ie={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,x=null,v=null,A=null,w=null,R=new Ie(0,0,0),P=0,E=!1,S=null,T=null,D=null,B=null,G=null,Ce.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:re,disable:Ee,bindFramebuffer:Pe,drawBuffers:Ge,useProgram:ut,setBlending:L,setMaterial:Ft,setFlipSided:Ve,setCullFace:We,setLineWidth:ve,setPolygonOffset:ot,setScissorTest:Se,activeTexture:C,bindTexture:y,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:ge,texImage3D:Re,updateUBOMapping:Ye,uniformBlockBinding:Be,texStorage2D:$e,texStorage3D:ne,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:ue,compressedTexSubImage3D:me,scissor:Le,viewport:_e,reset:lt}}function kg(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Sa("canvas")}function g(C,y,H){let K=1;const J=Se(C);if((J.width>H||J.height>H)&&(K=H/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(K*J.width),ye=Math.floor(K*J.height);h===void 0&&(h=_(j,ye));const ue=y?_(j,ye):h;return ue.width=j,ue.height=ye,ue.getContext("2d").drawImage(C,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+ye+")."),ue}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function p(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,y,H,K,J=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),y===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),y===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),y===n.RGBA){const ye=J?Ma:Ze.getTransfer(K);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=ye===it?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,y){let H;return C?y===null||y===ri||y===Bi?H=n.DEPTH24_STENCIL8:y===dn?H=n.DEPTH32F_STENCIL8:y===dr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ri||y===Bi?H=n.DEPTH_COMPONENT24:y===dn?H=n.DEPTH_COMPONENT32F:y===dr&&(H=n.DEPTH_COMPONENT16),H}function A(C,y){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function w(C){const y=C.target;y.removeEventListener("dispose",w),P(y),y.isVideoTexture&&u.delete(y)}function R(C){const y=C.target;y.removeEventListener("dispose",R),S(y)}function P(C){const y=i.get(C);if(y.__webglInit===void 0)return;const H=C.source,K=f.get(H);if(K){const J=K[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(C),Object.keys(K).length===0&&f.delete(H)}i.remove(C)}function E(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const H=C.source,K=f.get(H);delete K[y.__cacheKey],s.memory.textures--}function S(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let J=0;J<y.__webglFramebuffer[K].length;J++)n.deleteFramebuffer(y.__webglFramebuffer[K][J]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let K=0,J=H.length;K<J;K++){const j=i.get(H[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),s.memory.textures--),i.remove(H[K])}i.remove(C)}let T=0;function D(){T=0}function B(){const C=T;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),T+=1,C}function G(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function X(C,y){const H=i.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,C,y);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function W(C,y){const H=i.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function Y(C,y){const H=i.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function O(C,y){const H=i.get(C);if(C.version>0&&H.__version!==C.version){te(H,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const Q={[ur]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[Os]:n.MIRRORED_REPEAT},ie={[Xt]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},ce={[yd]:n.NEVER,[Rd]:n.ALWAYS,[Ed]:n.LESS,[kc]:n.LEQUAL,[bd]:n.EQUAL,[wd]:n.GEQUAL,[Ad]:n.GREATER,[Td]:n.NOTEQUAL};function Me(C,y){if(y.type===dn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===un||y.magFilter===Oa||y.magFilter===Er||y.magFilter===ni||y.minFilter===un||y.minFilter===Oa||y.minFilter===Er||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ie[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ie[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ce[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xt||y.minFilter!==Er&&y.minFilter!==ni||y.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ce(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",w));const K=y.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const j=G(y);if(j!==C.__cacheKey){J[j]===void 0&&(J[j]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,H=!0),J[j].usedTimes++;const ye=J[C.__cacheKey];ye!==void 0&&(J[C.__cacheKey].usedTimes--,ye.usedTimes===0&&E(y)),C.__cacheKey=j,C.__webglTexture=J[j].texture}return H}function $(C,y,H){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);const J=Ce(C,y),j=y.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+H);const ye=i.get(j);if(j.version!==ye.__version||J===!0){t.activeTexture(n.TEXTURE0+H);const ue=Ze.getPrimaries(Ze.workingColorSpace),me=y.colorSpace===Fn?null:Ze.getPrimaries(y.colorSpace),$e=y.colorSpace===Fn||ue===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ne=g(y.image,!1,r.maxTextureSize);ne=ot(y,ne);const ge=a.convert(y.format,y.colorSpace),Re=a.convert(y.type);let Le=x(y.internalFormat,ge,Re,y.colorSpace,y.isVideoTexture);Me(K,y);let _e;const Ye=y.mipmaps,Be=y.isVideoTexture!==!0,lt=ye.__version===void 0||J===!0,I=j.dataReady,oe=A(y,ne);if(y.isDepthTexture)Le=v(y.format===zi,y.type),lt&&(Be?t.texStorage2D(n.TEXTURE_2D,1,Le,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Re,null));else if(y.isDataTexture)if(Ye.length>0){Be&&lt&&t.texStorage2D(n.TEXTURE_2D,oe,Le,Ye[0].width,Ye[0].height);for(let q=0,Z=Ye.length;q<Z;q++)_e=Ye[q],Be?I&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,Re,_e.data):t.texImage2D(n.TEXTURE_2D,q,Le,_e.width,_e.height,0,ge,Re,_e.data);y.generateMipmaps=!1}else Be?(lt&&t.texStorage2D(n.TEXTURE_2D,oe,Le,ne.width,ne.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Re,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Re,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Be&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Le,Ye[0].width,Ye[0].height,ne.depth);for(let q=0,Z=Ye.length;q<Z;q++)if(_e=Ye[q],y.format!==rn)if(ge!==null)if(Be){if(I)if(y.layerUpdates.size>0){const he=Fl(_e.width,_e.height,y.format,y.type);for(const de of y.layerUpdates){const Fe=_e.data.subarray(de*he/_e.data.BYTES_PER_ELEMENT,(de+1)*he/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,de,_e.width,_e.height,1,ge,Fe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ne.depth,ge,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Le,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ne.depth,ge,Re,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Le,_e.width,_e.height,ne.depth,0,ge,Re,_e.data)}else{Be&&lt&&t.texStorage2D(n.TEXTURE_2D,oe,Le,Ye[0].width,Ye[0].height);for(let q=0,Z=Ye.length;q<Z;q++)_e=Ye[q],y.format!==rn?ge!==null?Be?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?I&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,Re,_e.data):t.texImage2D(n.TEXTURE_2D,q,Le,_e.width,_e.height,0,ge,Re,_e.data)}else if(y.isDataArrayTexture)if(Be){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Le,ne.width,ne.height,ne.depth),I)if(y.layerUpdates.size>0){const q=Fl(ne.width,ne.height,y.format,y.type);for(const Z of y.layerUpdates){const he=ne.data.subarray(Z*q/ne.data.BYTES_PER_ELEMENT,(Z+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,ge,Re,he)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Re,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ne.width,ne.height,ne.depth,0,ge,Re,ne.data);else if(y.isData3DTexture)Be?(lt&&t.texStorage3D(n.TEXTURE_3D,oe,Le,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Re,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ne.width,ne.height,ne.depth,0,ge,Re,ne.data);else if(y.isFramebufferTexture){if(lt)if(Be)t.texStorage2D(n.TEXTURE_2D,oe,Le,ne.width,ne.height);else{let q=ne.width,Z=ne.height;for(let he=0;he<oe;he++)t.texImage2D(n.TEXTURE_2D,he,Le,q,Z,0,ge,Re,null),q>>=1,Z>>=1}}else if(Ye.length>0){if(Be&&lt){const q=Se(Ye[0]);t.texStorage2D(n.TEXTURE_2D,oe,Le,q.width,q.height)}for(let q=0,Z=Ye.length;q<Z;q++)_e=Ye[q],Be?I&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ge,Re,_e):t.texImage2D(n.TEXTURE_2D,q,Le,ge,Re,_e);y.generateMipmaps=!1}else if(Be){if(lt){const q=Se(ne);t.texStorage2D(n.TEXTURE_2D,oe,Le,q.width,q.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Re,ne)}else t.texImage2D(n.TEXTURE_2D,0,Le,ge,Re,ne);p(y)&&d(K),ye.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function te(C,y,H){if(y.image.length!==6)return;const K=Ce(C,y),J=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const j=i.get(J);if(J.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+H);const ye=Ze.getPrimaries(Ze.workingColorSpace),ue=y.colorSpace===Fn?null:Ze.getPrimaries(y.colorSpace),me=y.colorSpace===Fn||ye===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const $e=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let Z=0;Z<6;Z++)!$e&&!ne?ge[Z]=g(y.image[Z],!0,r.maxCubemapSize):ge[Z]=ne?y.image[Z].image:y.image[Z],ge[Z]=ot(y,ge[Z]);const Re=ge[0],Le=a.convert(y.format,y.colorSpace),_e=a.convert(y.type),Ye=x(y.internalFormat,Le,_e,y.colorSpace),Be=y.isVideoTexture!==!0,lt=j.__version===void 0||K===!0,I=J.dataReady;let oe=A(y,Re);Me(n.TEXTURE_CUBE_MAP,y);let q;if($e){Be&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ye,Re.width,Re.height);for(let Z=0;Z<6;Z++){q=ge[Z].mipmaps;for(let he=0;he<q.length;he++){const de=q[he];y.format!==rn?Le!==null?Be?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,de.width,de.height,Le,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,de.width,de.height,Le,_e,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Ye,de.width,de.height,0,Le,_e,de.data)}}}else{if(q=y.mipmaps,Be&&lt){q.length>0&&oe++;const Z=Se(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ye,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Be?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ge[Z].width,ge[Z].height,Le,_e,ge[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,ge[Z].width,ge[Z].height,0,Le,_e,ge[Z].data);for(let he=0;he<q.length;he++){const Fe=q[he].image[Z].image;Be?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,Fe.width,Fe.height,Le,_e,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Ye,Fe.width,Fe.height,0,Le,_e,Fe.data)}}else{Be?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Le,_e,ge[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,Le,_e,ge[Z]);for(let he=0;he<q.length;he++){const de=q[he];Be?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,Le,_e,de.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Ye,Le,_e,de.image[Z])}}}p(y)&&d(n.TEXTURE_CUBE_MAP),j.__version=J.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function se(C,y,H,K,J,j){const ye=a.convert(H.format,H.colorSpace),ue=a.convert(H.type),me=x(H.internalFormat,ye,ue,H.colorSpace),$e=i.get(y),ne=i.get(H);if(ne.__renderTarget=y,!$e.__hasExternalTextures){const ge=Math.max(1,y.width>>j),Re=Math.max(1,y.height>>j);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,j,me,ge,Re,y.depth,0,ye,ue,null):t.texImage2D(J,j,me,ge,Re,0,ye,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),We(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,J,ne.__webglTexture,0,Ve(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,J,ne.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(C,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const K=y.depthTexture,J=K&&K.isDepthTexture?K.type:null,j=v(y.stencilBuffer,J),ye=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Ve(y);We(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,C)}else{const K=y.textures;for(let J=0;J<K.length;J++){const j=K[J],ye=a.convert(j.format,j.colorSpace),ue=a.convert(j.type),me=x(j.internalFormat,ye,ue,j.colorSpace),$e=Ve(y);H&&We(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,me,y.width,y.height):We(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,me,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const J=K.__webglTexture,j=Ve(y);if(y.depthTexture.format===Di)We(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(y.depthTexture.format===zi)We(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pe(C){const y=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=K}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ee(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),re(y.__webglDepthbuffer[K],C,!1);else{const J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),re(y.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(C,y,H){const K=i.get(C);y!==void 0&&se(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Pe(C)}function ut(C){const y=C.texture,H=i.get(C),K=i.get(y);C.addEventListener("dispose",R);const J=C.textures,j=C.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,s.memory.textures++),j){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let me=0;me<y.mipmaps.length;me++)H.__webglFramebuffer[ue][me]=n.createFramebuffer()}else H.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)H.__webglFramebuffer[ue]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ue=0,me=J.length;ue<me;ue++){const $e=i.get(J[ue]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),s.memory.textures++)}if(C.samples>0&&We(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<J.length;ue++){const me=J[ue];H.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const $e=a.convert(me.format,me.colorSpace),ne=a.convert(me.type),ge=x(me.internalFormat,$e,ne,me.colorSpace,C.isXRRenderTarget===!0),Re=Ve(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ge,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),re(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Me(n.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)se(H.__webglFramebuffer[ue][me],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else se(H.__webglFramebuffer[ue],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(y)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ue=0,me=J.length;ue<me;ue++){const $e=J[ue],ne=i.get($e);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Me(n.TEXTURE_2D,$e),se(H.__webglFramebuffer,C,$e,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),p($e)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Me(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)se(H.__webglFramebuffer[me],C,y,n.COLOR_ATTACHMENT0,ue,me);else se(H.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ue,0);p(y)&&d(ue),t.unbindTexture()}C.depthBuffer&&Pe(C)}function ke(C){const y=C.textures;for(let H=0,K=y.length;H<K;H++){const J=y[H];if(p(J)){const j=M(C),ye=i.get(J).__webglTexture;t.bindTexture(j,ye),d(j),t.unbindTexture()}}}const st=[],L=[];function Ft(C){if(C.samples>0){if(We(C)===!1){const y=C.textures,H=C.width,K=C.height;let J=n.COLOR_BUFFER_BIT;const j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(C),ue=y.length>1;if(ue)for(let me=0;me<y.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<y.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);const $e=i.get(y[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,J,n.NEAREST),l===!0&&(st.length=0,L.length=0,st.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(j),L.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let me=0;me<y.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);const $e=i.get(y[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ve(C){return Math.min(r.maxSamples,C.samples)}function We(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ve(C){const y=s.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function ot(C,y){const H=C.colorSpace,K=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Hi&&H!==Fn&&(Ze.getTransfer(H)===it?(K!==rn||J!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=Ge,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=We}function Vg(n,e){function t(i,r=Fn){let a;const s=Ze.getTransfer(r);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Eo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ic)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return n.BYTE;if(i===Dc)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===yo)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===pr)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===rn)return n.RGBA;if(i===Oc)return n.LUMINANCE;if(i===Bc)return n.LUMINANCE_ALPHA;if(i===Di)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===Ao)return n.RED;if(i===To)return n.RED_INTEGER;if(i===zc)return n.RG;if(i===wo)return n.RG_INTEGER;if(i===Ro)return n.RGBA_INTEGER;if(i===ca||i===ua||i===da||i===ha)if(s===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ca)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ca)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bs||i===zs||i===Hs||i===Gs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Bs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ks||i===Vs||i===Ws)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ks||i===Vs)return s===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ws)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xs||i===qs||i===Ys||i===$s||i===js||i===Ks||i===Zs||i===Js||i===Qs||i===eo||i===to||i===no||i===io||i===ro)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xs)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qs)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ys)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$s)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===js)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ks)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zs)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Js)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qs)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eo)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===to)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===no)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===io)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ro)return s===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===ao||i===so)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===fa)return s===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ao)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===so)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===oo||i===lo||i===co)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===fa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===oo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Wg={type:"move"};class gs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Lt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $g extends Vi{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,_=null;const g=new Yg,p=t.getContextAttributes();let d=null,M=null;const x=[],v=[],A=new Ne;let w=null;const R=new Wt;R.viewport=new at;const P=new Wt;P.viewport=new at;const E=[R,P],S=new ph;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=x[$];return te===void 0&&(te=new gs,x[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=x[$];return te===void 0&&(te=new gs,x[$]=te),te.getGripSpace()},this.getHand=function($){let te=x[$];return te===void 0&&(te=new gs,x[$]=te),te.getHandSpace()};function B($){const te=v.indexOf($.inputSource);if(te===-1)return;const se=x[te];se!==void 0&&(se.update($.inputSource,$.frame,c||s),se.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",X);for(let $=0;$<x.length;$++){const te=v[$];te!==null&&(v[$]=null,x[$].disconnect(te))}T=null,D=null,g.reset(),e.setRenderTarget(d),m=null,f=null,h=null,r=null,M=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",G),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let se=null,re=null,Ee=null;p.depth&&(Ee=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?zi:Di,re=p.stencil?Bi:ri);const Pe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ai(f.textureWidth,f.textureHeight,{format:rn,type:Tn,depthTexture:new eu(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ai(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let te=0;te<$.removed.length;te++){const se=$.removed[te],re=v.indexOf(se);re>=0&&(v[re]=null,x[re].disconnect(se))}for(let te=0;te<$.added.length;te++){const se=$.added[te];let re=v.indexOf(se);if(re===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=v.length){v.push(se),re=Pe;break}else if(v[Pe]===null){v[Pe]=se,re=Pe;break}if(re===-1)break}const Ee=x[re];Ee&&Ee.connect(se)}}const W=new U,Y=new U;function O($,te,se){W.setFromMatrixPosition(te.matrixWorld),Y.setFromMatrixPosition(se.matrixWorld);const re=W.distanceTo(Y),Ee=te.projectionMatrix.elements,Pe=se.projectionMatrix.elements,Ge=Ee[14]/(Ee[10]-1),ut=Ee[14]/(Ee[10]+1),ke=(Ee[9]+1)/Ee[5],st=(Ee[9]-1)/Ee[5],L=(Ee[8]-1)/Ee[0],Ft=(Pe[8]+1)/Pe[0],Ve=Ge*L,We=Ge*Ft,ve=re/(-L+Ft),ot=ve*-L;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ot),$.translateZ(ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Se=Ge+ve,C=ut+ve,y=Ve-ot,H=We+(re-ot),K=ke*ut/C*Se,J=st*ut/C*Se;$.projectionMatrix.makePerspective(y,H,K,J,Se,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let te=$.near,se=$.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(se=g.depthFar)),S.near=P.near=R.near=te,S.far=P.far=R.far=se,(T!==S.near||D!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,D=S.far),R.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;const re=$.parent,Ee=S.cameras;Q(S,re);for(let Pe=0;Pe<Ee.length;Pe++)Q(Ee[Pe],re);Ee.length===2?O(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),ie($,S,re)};function ie($,te,se){se===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let ce=null;function Me($,te){if(u=te.getViewerPose(c||s),_=te,u!==null){const se=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let re=!1;se.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Pe=0;Pe<se.length;Pe++){const Ge=se[Pe];let ut=null;if(m!==null)ut=m.getViewport(Ge);else{const st=h.getViewSubImage(f,Ge);ut=st.viewport,Pe===0&&(e.setRenderTargetTextures(M,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(M))}let ke=E[Pe];ke===void 0&&(ke=new Wt,ke.layers.enable(Pe),ke.viewport=new at,E[Pe]=ke),ke.matrix.fromArray(Ge.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ge.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ut.x,ut.y,ut.width,ut.height),Pe===0&&(S.matrix.copy(ke.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(ke)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Pe=h.getDepthInformation(se[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(e,Pe,r.renderState)}}for(let se=0;se<x.length;se++){const re=v[se],Ee=x[se];re!==null&&Ee!==void 0&&Ee.update(re,te,c||s)}ce&&ce($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),_=null}const Ce=new iu;Ce.setAnimationLoop(Me),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}}const Kn=new fn,jg=new nt;function Kg(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Kc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),h(p,d)):d.isMeshPhongMaterial?(a(p,d),u(p,d)):d.isMeshStandardMaterial?(a(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(a(p,d),_(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),g(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,M,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ht&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ht&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=e.get(d),x=M.envMap,v=M.envMapRotation;x&&(p.envMap.value=x,Kn.copy(v),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),p.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Kn)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=x*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zg(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;i.uniformBlockBinding(M,v)}function c(M,x){let v=r[M.id];v===void 0&&(_(M),v=u(M),r[M.id]=v,M.addEventListener("dispose",p));const A=x.program;i.updateUBOMapping(M,A);const w=e.render.frame;a[M.id]!==w&&(f(M),a[M.id]=w)}function u(M){const x=h();M.__bindingPointIndex=x;const v=n.createBuffer(),A=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function h(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=r[M.id],v=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,R=v.length;w<R;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,S=P.length;E<S;E++){const T=P[E];if(m(T,w,E,A)===!0){const D=T.__offset,B=Array.isArray(T.value)?T.value:[T.value];let G=0;for(let X=0;X<B.length;X++){const W=B[X],Y=g(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,D+G,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,x,v,A){const w=M.value,R=x+"_"+v;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{const P=A[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function _(M){const x=M.uniforms;let v=0;const A=16;for(let R=0,P=x.length;R<P;R++){const E=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,T=E.length;S<T;S++){const D=E[S],B=Array.isArray(D.value)?D.value:[D.value];for(let G=0,X=B.length;G<X;G++){const W=B[G],Y=g(W),O=v%A,Q=O%Y.boundary,ie=O+Q;v+=Q,ie!==0&&A-ie<Y.storage&&(v+=A-ie),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Y.storage}}}const w=v%A;return w>0&&(v+=A-w),M.__size=v,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){const x=M.target;x.removeEventListener("dispose",p);const v=s.indexOf(x.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete a[x.id]}function d(){for(const M in r)n.deleteBuffer(r[M]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}class Jg{constructor(e={}){const{canvas:t=Pd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=Hn,this.toneMappingExposure=1;const v=this;let A=!1,w=0,R=0,P=null,E=-1,S=null;const T=new at,D=new at;let B=null;const G=new Ie(0);let X=0,W=t.width,Y=t.height,O=1,Q=null,ie=null;const ce=new at(0,0,W,Y),Me=new at(0,0,W,Y);let Ce=!1;const $=new Lo;let te=!1,se=!1;this.transmissionResolutionScale=1;const re=new nt,Ee=new nt,Pe=new U,Ge=new at,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function st(){return P===null?O:1}let L=i;function Ft(b,N){return t.getContext(b,N)}try{const b={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${So}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){const N="webgl2";if(L=Ft(N,b),L===null)throw Ft(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,We,ve,ot,Se,C,y,H,K,J,j,ye,ue,me,$e,ne,ge,Re,Le,_e,Ye,Be,lt,I;function oe(){Ve=new om(L),Ve.init(),Be=new Vg(L,Ve),We=new tm(L,Ve,e,Be),ve=new Gg(L,Ve),We.reverseDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),ot=new um(L),Se=new Rg,C=new kg(L,Ve,ve,Se,We,Be,ot),y=new im(v),H=new sm(v),K=new gh(L),lt=new Qp(L,K),J=new lm(L,K,ot,lt),j=new hm(L,J,K,ot),Le=new dm(L,We,C),ne=new nm(Se),ye=new wg(v,y,H,Ve,We,lt,ne),ue=new Kg(v,Se),me=new Pg,$e=new Fg(Ve),Re=new Jp(v,y,H,ve,j,m,l),ge=new zg(v,j,We),I=new Zg(L,ot,We,ve),_e=new em(L,Ve,ot),Ye=new cm(L,Ve,ot),ot.programs=ye.programs,v.capabilities=We,v.extensions=Ve,v.properties=Se,v.renderLists=me,v.shadowMap=ge,v.state=ve,v.info=ot}oe();const q=new $g(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(W,Y,!1))},this.getSize=function(b){return b.set(W,Y)},this.setSize=function(b,N,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,Y=N,t.width=Math.floor(b*O),t.height=Math.floor(N*O),k===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(W*O,Y*O).floor()},this.setDrawingBufferSize=function(b,N,k){W=b,Y=N,O=k,t.width=Math.floor(b*k),t.height=Math.floor(N*k),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(ce)},this.setViewport=function(b,N,k,V){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,N,k,V),ve.viewport(T.copy(ce).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy(Me)},this.setScissor=function(b,N,k,V){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,N,k,V),ve.scissor(D.copy(Me).multiplyScalar(O).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){ve.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(b=!0,N=!0,k=!0){let V=0;if(b){let F=!1;if(P!==null){const ee=P.texture.format;F=ee===Ro||ee===wo||ee===To}if(F){const ee=P.texture.type,le=ee===Tn||ee===ri||ee===dr||ee===Bi||ee===Eo||ee===bo,pe=Re.getClearColor(),xe=Re.getClearAlpha(),Ue=pe.r,De=pe.g,Ae=pe.b;le?(_[0]=Ue,_[1]=De,_[2]=Ae,_[3]=xe,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Ue,g[1]=De,g[2]=Ae,g[3]=xe,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),k&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Re.dispose(),me.dispose(),$e.dispose(),Se.dispose(),y.dispose(),H.dispose(),j.dispose(),lt.dispose(),I.dispose(),ye.dispose(),q.dispose(),q.removeEventListener("sessionstart",No),q.removeEventListener("sessionend",Fo),Vn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=ot.autoReset,N=ge.enabled,k=ge.autoUpdate,V=ge.needsUpdate,F=ge.type;oe(),ot.autoReset=b,ge.enabled=N,ge.autoUpdate=k,ge.needsUpdate=V,ge.type=F}function de(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Fe(b){const N=b.target;N.removeEventListener("dispose",Fe),ft(N)}function ft(b){Tt(b),Se.remove(b)}function Tt(b){const N=Se.get(b).programs;N!==void 0&&(N.forEach(function(k){ye.releaseProgram(k)}),b.isShaderMaterial&&ye.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,V,F,ee){N===null&&(N=ut);const le=F.isMesh&&F.matrixWorld.determinant()<0,pe=mu(b,N,k,V,F);ve.setMaterial(V,le);let xe=k.index,Ue=1;if(V.wireframe===!0){if(xe=J.getWireframeAttribute(k),xe===void 0)return;Ue=2}const De=k.drawRange,Ae=k.attributes.position;let je=De.start*Ue,Je=(De.start+De.count)*Ue;ee!==null&&(je=Math.max(je,ee.start*Ue),Je=Math.min(Je,(ee.start+ee.count)*Ue)),xe!==null?(je=Math.max(je,0),Je=Math.min(Je,xe.count)):Ae!=null&&(je=Math.max(je,0),Je=Math.min(Je,Ae.count));const gt=Je-je;if(gt<0||gt===1/0)return;lt.setup(F,V,pe,k,xe);let pt,Ke=_e;if(xe!==null&&(pt=K.get(xe),Ke=Ye,Ke.setIndex(pt)),F.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*st()),Ke.setMode(L.LINES)):Ke.setMode(L.TRIANGLES);else if(F.isLine){let Te=V.linewidth;Te===void 0&&(Te=1),ve.setLineWidth(Te*st()),F.isLineSegments?Ke.setMode(L.LINES):F.isLineLoop?Ke.setMode(L.LINE_LOOP):Ke.setMode(L.LINE_STRIP)}else F.isPoints?Ke.setMode(L.POINTS):F.isSprite&&Ke.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ke.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Ke.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Te=F._multiDrawStarts,bt=F._multiDrawCounts,Qe=F._multiDrawCount,Jt=xe?K.get(xe).bytesPerElement:1,li=Se.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<Qe;Gt++)li.setValue(L,"_gl_DrawID",Gt),Ke.render(Te[Gt]/Jt,bt[Gt])}else if(F.isInstancedMesh)Ke.renderInstances(je,gt,F.count);else if(k.isInstancedBufferGeometry){const Te=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,bt=Math.min(k.instanceCount,Te);Ke.renderInstances(je,gt,bt)}else Ke.render(je,gt)};function tt(b,N,k){b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=Ht,b.needsUpdate=!0,Mr(b,N,k),b.side=An,b.needsUpdate=!0,Mr(b,N,k),b.side=Bt):Mr(b,N,k)}this.compile=function(b,N,k=null){k===null&&(k=b),d=$e.get(k),d.init(N),x.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const V=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ee=F.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const pe=ee[le];tt(pe,k,F),V.add(pe)}else tt(ee,k,F),V.add(ee)}),x.pop(),d=null,V},this.compileAsync=function(b,N,k=null){const V=this.compile(b,N,k);return new Promise(F=>{function ee(){if(V.forEach(function(le){Se.get(le).currentProgram.isReady()&&V.delete(le)}),V.size===0){F(b);return}setTimeout(ee,10)}Ve.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Zt=null;function mn(b){Zt&&Zt(b)}function No(){Vn.stop()}function Fo(){Vn.start()}const Vn=new iu;Vn.setAnimationLoop(mn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(b){Zt=b,q.setAnimationLoop(b),b===null?Vn.stop():Vn.start()},q.addEventListener("sessionstart",No),q.addEventListener("sessionend",Fo),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,P),d=$e.get(b,x.length),d.init(N),x.push(d),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Ee),se=this.localClippingEnabled,te=ne.init(this.clippingPlanes,se),p=me.get(b,M.length),p.init(),M.push(p),q.enabled===!0&&q.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&Ia(ee,N,-1/0,v.sortObjects)}Ia(b,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Q,ie),ke=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ke&&Re.addToRenderList(p,b),this.info.render.frame++,te===!0&&ne.beginShadows();const k=d.state.shadowsArray;ge.render(k,b,N),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,F=p.transmissive;if(d.setupLights(),N.isArrayCamera){const ee=N.cameras;if(F.length>0)for(let le=0,pe=ee.length;le<pe;le++){const xe=ee[le];Bo(V,F,b,xe)}ke&&Re.render(b);for(let le=0,pe=ee.length;le<pe;le++){const xe=ee[le];Oo(p,b,xe,xe.viewport)}}else F.length>0&&Bo(V,F,b,N),ke&&Re.render(b),Oo(p,b,N);P!==null&&R===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,N),lt.resetDefaultState(),E=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],te===!0&&ne.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ia(b,N,k,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){V&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);const le=j.update(b),pe=b.material;pe.visible&&p.push(b,le,pe,k,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const le=j.update(b),pe=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ge.copy(le.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(pe)){const xe=le.groups;for(let Ue=0,De=xe.length;Ue<De;Ue++){const Ae=xe[Ue],je=pe[Ae.materialIndex];je&&je.visible&&p.push(b,le,je,k,Ge.z,Ae)}}else pe.visible&&p.push(b,le,pe,k,Ge.z,null)}}const ee=b.children;for(let le=0,pe=ee.length;le<pe;le++)Ia(ee[le],N,k,V)}function Oo(b,N,k,V){const F=b.opaque,ee=b.transmissive,le=b.transparent;d.setupLightsView(k),te===!0&&ne.setGlobalState(v.clippingPlanes,k),V&&ve.viewport(T.copy(V)),F.length>0&&xr(F,N,k),ee.length>0&&xr(ee,N,k),le.length>0&&xr(le,N,k),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Bo(b,N,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?pr:Tn,minFilter:ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ee=d.state.transmissionRenderTarget[V.id],le=V.viewport||T;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const pe=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(G),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Re.render(k);const xe=v.toneMapping;v.toneMapping=Hn;const Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),te===!0&&ne.setGlobalState(v.clippingPlanes,V),xr(b,k,V),C.updateMultisampleRenderTarget(ee),C.updateRenderTargetMipmap(ee),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ae=0,je=N.length;Ae<je;Ae++){const Je=N[Ae],gt=Je.object,pt=Je.geometry,Ke=Je.material,Te=Je.group;if(Ke.side===Bt&&gt.layers.test(V.layers)){const bt=Ke.side;Ke.side=Ht,Ke.needsUpdate=!0,zo(gt,k,V,pt,Ke,Te),Ke.side=bt,Ke.needsUpdate=!0,De=!0}}De===!0&&(C.updateMultisampleRenderTarget(ee),C.updateRenderTargetMipmap(ee))}v.setRenderTarget(pe),v.setClearColor(G,X),Ue!==void 0&&(V.viewport=Ue),v.toneMapping=xe}function xr(b,N,k){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ee=b.length;F<ee;F++){const le=b[F],pe=le.object,xe=le.geometry,Ue=V===null?le.material:V,De=le.group;pe.layers.test(k.layers)&&zo(pe,N,k,xe,Ue,De)}}function zo(b,N,k,V,F,ee){b.onBeforeRender(v,N,k,V,F,ee),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,N,k,V,b,ee),F.transparent===!0&&F.side===Bt&&F.forceSinglePass===!1?(F.side=Ht,F.needsUpdate=!0,v.renderBufferDirect(k,N,V,F,b,ee),F.side=An,F.needsUpdate=!0,v.renderBufferDirect(k,N,V,F,b,ee),F.side=Bt):v.renderBufferDirect(k,N,V,F,b,ee),b.onAfterRender(v,N,k,V,F,ee)}function Mr(b,N,k){N.isScene!==!0&&(N=ut);const V=Se.get(b),F=d.state.lights,ee=d.state.shadowsArray,le=F.state.version,pe=ye.getParameters(b,F.state,ee,N,k),xe=ye.getProgramCacheKey(pe);let Ue=V.programs;V.environment=b.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(b.isMeshStandardMaterial?H:y).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",Fe),Ue=new Map,V.programs=Ue);let De=Ue.get(xe);if(De!==void 0){if(V.currentProgram===De&&V.lightsStateVersion===le)return Go(b,pe),De}else pe.uniforms=ye.getUniforms(b),b.onBeforeCompile(pe,v),De=ye.acquireProgram(pe,xe),Ue.set(xe,De),V.uniforms=pe.uniforms;const Ae=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),Go(b,pe),V.needsLights=_u(b),V.lightsStateVersion=le,V.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=De,V.uniformsList=null,De}function Ho(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=ma.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Go(b,N){const k=Se.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function mu(b,N,k,V,F){N.isScene!==!0&&(N=ut),C.resetTextureUnits();const ee=N.fog,le=V.isMeshStandardMaterial?N.environment:null,pe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Hi,xe=(V.isMeshStandardMaterial?H:y).get(V.envMap||le),Ue=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,De=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!k.morphAttributes.position,je=!!k.morphAttributes.normal,Je=!!k.morphAttributes.color;let gt=Hn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=v.toneMapping);const pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ke=pt!==void 0?pt.length:0,Te=Se.get(V),bt=d.state.lights;if(te===!0&&(se===!0||b!==S)){const Ut=b===S&&V.id===E;ne.setState(V,b,Ut)}let Qe=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==bt.state.version||Te.outputColorSpace!==pe||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==xe||V.fog===!0&&Te.fog!==ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==De||Te.morphTargets!==Ae||Te.morphNormals!==je||Te.morphColors!==Je||Te.toneMapping!==gt||Te.morphTargetsCount!==Ke)&&(Qe=!0):(Qe=!0,Te.__version=V.version);let Jt=Te.currentProgram;Qe===!0&&(Jt=Mr(V,N,F));let li=!1,Gt=!1,qi=!1;const dt=Jt.getUniforms(),qt=Te.uniforms;if(ve.useProgram(Jt.program)&&(li=!0,Gt=!0,qi=!0),V.id!==E&&(E=V.id,Gt=!0),li||S!==b){ve.buffers.depth.getReversed()?(re.copy(b.projectionMatrix),Ud(re),Dd(re),dt.setValue(L,"projectionMatrix",re)):dt.setValue(L,"projectionMatrix",b.projectionMatrix),dt.setValue(L,"viewMatrix",b.matrixWorldInverse);const Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(L,Pe.setFromMatrixPosition(b.matrixWorld)),We.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Gt=!0,qi=!0)}if(F.isSkinnedMesh){dt.setOptional(L,F,"bindMatrix"),dt.setOptional(L,F,"bindMatrixInverse");const Ut=F.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),dt.setValue(L,"boneTexture",Ut.boneTexture,C))}F.isBatchedMesh&&(dt.setOptional(L,F,"batchingTexture"),dt.setValue(L,"batchingTexture",F._matricesTexture,C),dt.setOptional(L,F,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",F._indirectTexture,C),dt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",F._colorsTexture,C));const Yt=k.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&Le.update(F,k,Jt),(Gt||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,dt.setValue(L,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qt.envMap.value=xe,qt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(qt.envMapIntensity.value=N.environmentIntensity),Gt&&(dt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&gu(qt,qi),ee&&V.fog===!0&&ue.refreshFogUniforms(qt,ee),ue.refreshMaterialUniforms(qt,V,O,Y,d.state.transmissionRenderTarget[b.id]),ma.upload(L,Ho(Te),qt,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ma.upload(L,Ho(Te),qt,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(L,"center",F.center),dt.setValue(L,"modelViewMatrix",F.modelViewMatrix),dt.setValue(L,"normalMatrix",F.normalMatrix),dt.setValue(L,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ut=V.uniformsGroups;for(let Ot=0,Na=Ut.length;Ot<Na;Ot++){const Wn=Ut[Ot];I.update(Wn,Jt),I.bind(Wn,Jt)}}return Jt}function gu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function _u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,N,k){Se.get(b.texture).__webglTexture=N,Se.get(b.depthTexture).__webglTexture=k;const V=Se.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const k=Se.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const xu=L.createFramebuffer();this.setRenderTarget=function(b,N=0,k=0){P=b,w=N,R=k;let V=!0,F=null,ee=!1,le=!1;if(b){const xe=Se.get(b);if(xe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(xe.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(xe.__hasExternalTextures)C.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ae=b.depthTexture;if(xe.__boundDepthTexture!==Ae){if(Ae!==null&&Se.has(Ae)&&(b.width!==Ae.image.width||b.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(le=!0);const De=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[N])?F=De[N][k]:F=De[N],ee=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?F=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[k]:F=De,T.copy(b.viewport),D.copy(b.scissor),B=b.scissorTest}else T.copy(ce).multiplyScalar(O).floor(),D.copy(Me).multiplyScalar(O).floor(),B=Ce;if(k!==0&&(F=xu),ve.bindFramebuffer(L.FRAMEBUFFER,F)&&V&&ve.drawBuffers(b,F),ve.viewport(T),ve.scissor(D),ve.setScissorTest(B),ee){const xe=Se.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,k)}else if(le){const xe=Se.get(b.texture),Ue=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,k,Ue)}else if(b!==null&&k!==0){const xe=Se.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(b,N,k,V,F,ee,le){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){ve.bindFramebuffer(L.FRAMEBUFFER,pe);try{const xe=b.texture,Ue=xe.format,De=xe.type;if(!We.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&k>=0&&k<=b.height-F&&L.readPixels(N,k,V,F,Be.convert(Ue),Be.convert(De),ee)}finally{const xe=P!==null?Se.get(P).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,V,F,ee,le){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){const xe=b.texture,Ue=xe.format,De=xe.type;if(!We.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-V&&k>=0&&k<=b.height-F){ve.bindFramebuffer(L.FRAMEBUFFER,pe);const Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ee.byteLength,L.STREAM_READ),L.readPixels(N,k,V,F,Be.convert(Ue),Be.convert(De),0);const je=P!==null?Se.get(P).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,je);const Je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ld(L,Je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ee),L.deleteBuffer(Ae),L.deleteSync(Je),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,k=0){b.isTexture!==!0&&(Ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-k),F=Math.floor(b.image.width*V),ee=Math.floor(b.image.height*V),le=N!==null?N.x:0,pe=N!==null?N.y:0;C.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,le,pe,F,ee),ve.unbindTexture()};const Mu=L.createFramebuffer(),vu=L.createFramebuffer();this.copyTextureToTexture=function(b,N,k=null,V=null,F=0,ee=null){b.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],N=arguments[2],ee=arguments[3]||0,k=null),ee===null&&(F!==0?(Ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let le,pe,xe,Ue,De,Ae,je,Je,gt;const pt=b.isCompressedTexture?b.mipmaps[ee]:b.image;if(k!==null)le=k.max.x-k.min.x,pe=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Ue=k.min.x,De=k.min.y,Ae=k.isBox3?k.min.z:0;else{const Yt=Math.pow(2,-F);le=Math.floor(pt.width*Yt),pe=Math.floor(pt.height*Yt),b.isDataArrayTexture?xe=pt.depth:b.isData3DTexture?xe=Math.floor(pt.depth*Yt):xe=1,Ue=0,De=0,Ae=0}V!==null?(je=V.x,Je=V.y,gt=V.z):(je=0,Je=0,gt=0);const Ke=Be.convert(N.format),Te=Be.convert(N.type);let bt;N.isData3DTexture?(C.setTexture3D(N,0),bt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),bt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const Qe=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),li=L.getParameter(L.UNPACK_SKIP_PIXELS),Gt=L.getParameter(L.UNPACK_SKIP_ROWS),qi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);const dt=b.isDataArrayTexture||b.isData3DTexture,qt=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Yt=Se.get(b),Ut=Se.get(N),Ot=Se.get(Yt.__renderTarget),Na=Se.get(Ut.__renderTarget);ve.bindFramebuffer(L.READ_FRAMEBUFFER,Ot.__webglFramebuffer),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let Wn=0;Wn<xe;Wn++)dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,F,Ae+Wn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,ee,gt+Wn)),L.blitFramebuffer(Ue,De,le,pe,je,Je,le,pe,L.DEPTH_BUFFER_BIT,L.NEAREST);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||Se.has(b)){const Yt=Se.get(b),Ut=Se.get(N);ve.bindFramebuffer(L.READ_FRAMEBUFFER,Mu),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,vu);for(let Ot=0;Ot<xe;Ot++)dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,F,Ae+Ot):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,F),qt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,gt+Ot):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ut.__webglTexture,ee),F!==0?L.blitFramebuffer(Ue,De,le,pe,je,Je,le,pe,L.COLOR_BUFFER_BIT,L.NEAREST):qt?L.copyTexSubImage3D(bt,ee,je,Je,gt+Ot,Ue,De,le,pe):L.copyTexSubImage2D(bt,ee,je,Je,Ue,De,le,pe);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qt?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(bt,ee,je,Je,gt,le,pe,xe,Ke,Te,pt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,ee,je,Je,gt,le,pe,xe,Ke,pt.data):L.texSubImage3D(bt,ee,je,Je,gt,le,pe,xe,Ke,Te,pt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ee,je,Je,le,pe,Ke,Te,pt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ee,je,Je,pt.width,pt.height,Ke,pt.data):L.texSubImage2D(L.TEXTURE_2D,ee,je,Je,le,pe,Ke,Te,pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,li),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qi),ee===0&&N.generateMipmaps&&L.generateMipmap(bt),ve.unbindTexture()},this.copyTextureToTexture3D=function(b,N,k=null,V=null,F=0){return b.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,b=arguments[2],N=arguments[3],F=arguments[4]||0),Ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,k,V,F)},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,ve.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}function Pt(n){let e=n%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}const cn=new vt;function Qg(n){const e=Pt(888),t=36,i=new _r(.26,0),r=new ii({color:16486972,emissive:12730636,emissiveIntensity:.45,roughness:.8}),a=new Qc(i,r,t),s=[];for(let o=0;o<t;o++){const l=.82+e()*.42,c=e()*Math.PI*2,u=l*He.AU_TO_UNITS,h=Math.sqrt(fe.SUN_MU_AU3_PER_DAY2/l),f=(e()-.5)*3.5;cn.position.set(Math.cos(c)*u,f,-Math.sin(c)*u),cn.rotation.set(0,0,0),cn.scale.setScalar(1),cn.updateMatrix(),a.setMatrixAt(o,cn.matrix),s.push({xAU:Math.cos(c)*l,zAU:-Math.sin(c)*l,vxAU:-Math.sin(c)*h*(.94+e()*.12),vzAU:-Math.cos(c)*h*(.94+e()*.12),yOffset:f,rotY:e()*Math.PI*2,cooldownDays:0})}return a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a),{mesh:a,bodies:s}}function e0(n,e,t){if(t<=0)return 0;const i=Math.min(t,4),r=e.gravityMultiplier*fe.SUN_MU_AU3_PER_DAY2,a=r*e.sun.massSolar,s=e.earthMass+fe.MOON_MASS_IN_EARTH_MASSES,o=!e.solar.engulfed,l=e.solar.xAU,c=e.solar.zAU,u=Math.max(.25,e.sun.engulfRadiusAU*1.06);let h=0;for(let f=0;f<n.bodies.length;f++){const m=n.bodies[f];m.cooldownDays>0&&(m.cooldownDays-=i);const _=Math.max(.25,Math.hypot(m.xAU,m.zAU));let g=-a*m.xAU/(_*_*_),p=-a*m.zAU/(_*_*_);if(o){const M=m.xAU-l,x=m.zAU-c,v=Math.hypot(M,x);if(v<.25){const A=Math.max(.035,v),w=r*(s/fe.SUN_MASS_IN_EARTH_MASSES)*120;g-=w*M/(A*A*A),p-=w*x/(A*A*A),v<.08&&m.cooldownDays<=0&&(h++,m.cooldownDays=45)}}m.vxAU+=g*i,m.vzAU+=p*i,m.xAU+=m.vxAU*i,m.zAU+=m.vzAU*i;const d=Math.hypot(m.xAU,m.zAU);if(d>9.5||d<u){const M=Math.random()*Math.PI*2,x=Math.max(.88,u+.35),v=Math.max(1.16,u+.85),A=x+Math.random()*(v-x),w=Math.sqrt(a/A);m.xAU=Math.cos(M)*A,m.zAU=-Math.sin(M)*A,m.vxAU=-Math.sin(M)*w,m.vzAU=-Math.cos(M)*w}m.rotY+=.02,cn.position.set(m.xAU*He.AU_TO_UNITS,m.yOffset,m.zAU*He.AU_TO_UNITS),cn.rotation.set(0,m.rotY,0),cn.scale.setScalar(1),cn.updateMatrix(),n.mesh.setMatrixAt(f,cn.matrix)}return n.mesh.instanceMatrix.needsUpdate=!0,h}function t0(n,e){e.cam.distance+=(e.cam.targetDistance-e.cam.distance)*.12;const t=new U(0,0,0);e.cameraMode===Xe.Earth&&!e.solar.engulfed&&t.copy(n.earthSystemGroup.position);const i=e.cameraMode===Xe.Earth&&e.cam.lockToSun&&!e.solar.engulfed?e.earthHelioAngle+Math.PI/2+e.cam.yaw:e.cam.yaw,r=Math.cos(e.cam.pitch),a=Math.sin(e.cam.pitch),s=Math.cos(i),o=Math.sin(i),l=new U(t.x+e.cam.distance*r*o,t.y+e.cam.distance*a,t.z+e.cam.distance*r*s);if(e.collision.shake>.01){const c=e.collision.shake*.9;l.x+=(Math.random()-.5)*c,l.y+=(Math.random()-.5)*c,l.z+=(Math.random()-.5)*c}n.camera.position.copy(l),n.camera.lookAt(t)}function n0(n,e,t,i){n.addEventListener("mousedown",r=>{i.cam.isDragging=!0,i.cam.lastX=r.clientX,i.cam.lastY=r.clientY}),window.addEventListener("mouseup",()=>{i.cam.isDragging=!1}),window.addEventListener("mousemove",r=>{if(!i.cam.isDragging)return;const a=r.clientX-i.cam.lastX,s=r.clientY-i.cam.lastY;i.cam.lastX=r.clientX,i.cam.lastY=r.clientY,i.cam.yaw-=a*.0065,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.0065))}),n.addEventListener("wheel",r=>{r.preventDefault();const a=r.deltaY>0?1.1:.91;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*a))},{passive:!1}),n.addEventListener("touchstart",r=>{r.touches.length===1?(i.cam.isDragging=!0,i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY):r.touches.length===2&&(i.cam.isDragging=!1,i.cam.pinchDistance=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY))},{passive:!0}),n.addEventListener("touchmove",r=>{if(r.touches.length===1&&i.cam.isDragging){const a=r.touches[0].clientX-i.cam.lastX,s=r.touches[0].clientY-i.cam.lastY;i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY,i.cam.yaw-=a*.007,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.007))}else if(r.touches.length===2){const a=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY);if(i.cam.pinchDistance>0){const s=i.cam.pinchDistance/a;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*s))}i.cam.pinchDistance=a}},{passive:!0}),n.addEventListener("touchend",()=>{i.cam.isDragging=!1,i.cam.pinchDistance=0}),window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)})}function lu(n,e){const t=n.getContext("2d");if(!t)return;const i=n.width,r=n.height,a=8,s=8,o=2,l=r-a-s,c=i-o*2;t.fillStyle="#0a1224",t.fillRect(0,0,i,r),t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=1;for(let x=0;x<=2;x++){const v=a+l*x/2;t.beginPath(),t.moveTo(o,v),t.lineTo(i-o,v),t.stroke()}const u=e.climate.history;if(u.length===0)return;let h=-30,f=50;for(const x of u)x.tempC<h&&(h=x.tempC),x.tempC>f&&(f=x.tempC);h-=5,f+=5;const m=Math.max(1,f-h);if(h<0&&f>0){const x=a+l-(0-h)/m*l;t.save(),t.setLineDash([2,3]),t.strokeStyle="rgba(148, 163, 184, 0.25)",t.beginPath(),t.moveTo(o,x),t.lineTo(i-o,x),t.stroke(),t.restore()}const _=x=>u.length===1?o+c:o+x/(u.length-1)*c,g=x=>a+l-Math.max(0,Math.min(100,x))/100*l,p=x=>a+l-(x-h)/m*l;if(u.length>1){t.beginPath(),t.moveTo(_(0),a+l);for(let x=0;x<u.length;x++)t.lineTo(_(x),g(u[x].lifeProb));t.lineTo(_(u.length-1),a+l),t.closePath(),t.fillStyle="rgba(63, 185, 122, 0.12)",t.fill(),t.beginPath();for(let x=0;x<u.length;x++){const v=_(x),A=g(u[x].lifeProb);x===0?t.moveTo(v,A):t.lineTo(v,A)}t.strokeStyle="#3fb97a",t.lineWidth=1.5,t.stroke(),t.beginPath();for(let x=0;x<u.length;x++){const v=_(x),A=p(u[x].tempC);x===0?t.moveTo(v,A):t.lineTo(v,A)}t.strokeStyle="#67b7ff",t.lineWidth=1.5,t.stroke()}const d=u[u.length-1],M=_(u.length-1);t.fillStyle="#3fb97a",t.beginPath(),t.arc(M,g(d.lifeProb),2.3,0,Math.PI*2),t.fill(),t.fillStyle="#67b7ff",t.beginPath(),t.arc(M,p(d.tempC),2.5,0,Math.PI*2),t.fill(),t.fillStyle="rgba(148, 163, 184, 0.55)",t.font='8px "JetBrains Mono", monospace',t.textAlign="left",t.fillText(`${Math.round(f)}°`,4,10),t.fillText(`${Math.round(h)}°`,4,r-3)}const i0=`
varying vec3 vViewNormal;
varying vec3 vViewDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vViewNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPosition.xyz);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * mvPosition;
}
`,r0=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uPower;

varying vec3 vViewNormal;
varying vec3 vViewDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  float ndotv = max(0.0, dot(normalize(vViewNormal), normalize(vViewDir)));
  float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
  vec3 toSun = normalize(-vWorldPos);
  float sunSide = smoothstep(-0.35, 0.55, dot(normalize(vWorldNormal), toSun));
  float intensity = rim * mix(0.28, 1.15, sunSide);
  gl_FragColor = vec4(uColor, clamp(intensity * uOpacity, 0.0, 0.95));
}
`;function a0(n,e,t=2.7){return new pn({uniforms:{uColor:{value:new Ie(n)},uOpacity:{value:e},uPower:{value:t}},vertexShader:i0,fragmentShader:r0,transparent:!0,blending:zt,depthWrite:!1,side:An})}function an(n,e,t){n.uniforms.uColor.value.setHex(e),n.uniforms.uOpacity.value=t}const s0=(()=>{const n=Pt(42),e=[];for(let t=0;t<42;t++)e.push({x:n(),y:.14+n()*.72,rx:.04+n()*.11,ry:.03+n()*.09,rot:n()*Math.PI});return e})();function o0(){const n=document.createElement("canvas");n.width=512,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for Earth texture");const t=new Wi(n);return t.wrapS=ur,t.colorSpace=Mt,{canvas:n,context:e,texture:t}}function cu(n,e,t,i){const{canvas:r,context:a,texture:s}=n,o=r.width,l=r.height,c=Math.round(11+t*145),u=Math.round(58+t*38),h=Math.round(135-t*95);a.fillStyle=`rgb(${c},${u},${h})`,a.fillRect(0,0,o,l);const f=Math.round(38+t*140+i*55),m=Math.round(125-t*32-i*40),_=Math.round(62-t*28+i*18);a.fillStyle=`rgb(${f},${m},${_})`;for(const d of s0)a.save(),a.translate(d.x*o,d.y*l),a.rotate(d.rot),a.beginPath(),a.ellipse(0,0,d.rx*o,d.ry*l,0,0,Math.PI*2),a.fill(),a.restore();if(e>.01){const d=Math.min(l*.52,e*l*.54),M=a.createLinearGradient(0,0,0,d);M.addColorStop(0,"rgba(241, 249, 255, 0.98)"),M.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),M.addColorStop(1,"rgba(224, 242, 254, 0)"),a.fillStyle=M,a.fillRect(0,0,o,d);const x=a.createLinearGradient(0,l,0,l-d);x.addColorStop(0,"rgba(241, 249, 255, 0.98)"),x.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),x.addColorStop(1,"rgba(224, 242, 254, 0)"),a.fillStyle=x,a.fillRect(0,l-d,o,d),e>.9&&(a.fillStyle=`rgba(224, 242, 254, ${Math.min(.92,(e-.85)*6)})`,a.fillRect(0,0,o,l))}const g=Pt(101),p=i>.2?`rgba(148, 138, 128, ${(.28+i*.45).toFixed(2)})`:`rgba(255, 255, 255, ${(.22+(1-t)*.14).toFixed(2)})`;a.fillStyle=p;for(let d=0;d<36;d++){const M=g()*o,x=g()*l;a.beginPath(),a.ellipse(M,x,18+g()*42,3+g()*7,0,0,Math.PI*2),a.fill()}s.needsUpdate=!0}function l0(n,e,t,i,r){const{canvas:a,context:s,texture:o}=n,l=a.width,c=a.height,u=Math.max(0,Math.min(1,e)),h=Math.round(30+u*16),f=Math.round(33-u*5),m=Math.round(40-u*14);s.fillStyle=`rgb(${h},${f},${m})`,s.fillRect(0,0,l,c);const _=Pt(57);for(let g=0;g<65;g++){const p=_()*l,d=_()*c,M=6+_()*24,x=20+Math.floor(_()*28);s.fillStyle=`rgba(${x}, ${x+2}, ${x+6}, 0.45)`,s.beginPath(),s.arc(p,d,M,0,Math.PI*2),s.fill()}if(i>.03){const g=Math.min(.92,i*1.15);s.fillStyle=`rgba(15, 72, 112, ${g.toFixed(3)})`,s.fillRect(0,0,l,c);const p=Math.max(0,Math.min(1,(r-5)/55)),d=Math.round(44-p*4),M=Math.round(46+p*78),x=Math.round(52+p*12),v=`rgb(${d}, ${M}, ${x})`,A=Pt(42);for(let R=0;R<36;R++){s.save(),s.translate(A()*l,(.14+A()*.72)*c),s.rotate(A()*Math.PI);const P=(.04+A()*.09)*l,E=(.03+A()*.07)*c;s.fillStyle=v,s.beginPath(),s.ellipse(0,0,P,E,0,0,Math.PI*2),s.fill(),s.restore()}const w=Pt(101);s.fillStyle=`rgba(226, 236, 245, ${(.12+i*.22).toFixed(3)})`;for(let R=0;R<30;R++)s.beginPath(),s.ellipse(w()*l,w()*c,18+w()*42,3+w()*7,0,0,Math.PI*2),s.fill()}if(u>.005){const g=Pt(49);for(let d=0;d<48;d++){const M=g()*l,x=g()*c,v=12+g()*34,A=s.createRadialGradient(M,x,0,M,x,v),w=u*.65*(.45+g()*.55);A.addColorStop(0,`rgba(255, ${Math.round(105+u*115)}, ${Math.round(25+u*40)}, ${w.toFixed(3)})`),A.addColorStop(.55,`rgba(217, ${Math.round(52+u*40)}, 10, ${(w*.5).toFixed(3)})`),A.addColorStop(1,"rgba(120, 20, 10, 0)"),s.fillStyle=A,s.beginPath(),s.arc(M,x,v,0,Math.PI*2),s.fill()}const p=Pt(73);for(let d=0;d<62;d++){let M=p()*l,x=p()*c,v=p()*Math.PI*2;const A=5+Math.floor(p()*7);s.beginPath(),s.moveTo(M,x);for(let w=0;w<A;w++){v+=(p()-.5)*1.1;const R=10+p()*20;M+=Math.cos(v)*R,x+=Math.sin(v)*R,s.lineTo(M,x)}s.strokeStyle=`rgba(234, 88, 12, ${(u*.85).toFixed(3)})`,s.lineWidth=1.6+u*2.4,s.stroke(),s.strokeStyle=`rgba(254, ${Math.round(150+u*95)}, ${Math.round(50+u*90)}, ${(u*.95).toFixed(3)})`,s.lineWidth=.7+u*1.2,s.stroke()}}if(t>.02){const g=Math.min(c*.52,t*c*.54),p=s.createLinearGradient(0,0,0,g);p.addColorStop(0,"rgba(226, 238, 248, 0.95)"),p.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),p.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=p,s.fillRect(0,0,l,g);const d=s.createLinearGradient(0,c,0,c-g);d.addColorStop(0,"rgba(226, 238, 248, 0.95)"),d.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),d.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=d,s.fillRect(0,c-g,l,g),t>.88&&(s.fillStyle=`rgba(214, 230, 245, ${Math.min(.88,(t-.82)*5)})`,s.fillRect(0,0,l,c))}o.needsUpdate=!0}function Jr(n){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");if(!t)throw new Error(`Could not acquire 2D canvas context for ${n} texture`);const i=Pt(n==="moon"?303:555);if(n==="moon"){t.fillStyle="#94a3b8",t.fillRect(0,0,512,256),t.fillStyle="rgba(71, 85, 105, 0.55)";for(let a=0;a<16;a++)t.beginPath(),t.arc(i()*512,i()*256,15+i()*35,0,Math.PI*2),t.fill();for(let a=0;a<95;a++){const s=i()*512,o=i()*256,l=2+i()*10;t.fillStyle="rgba(51, 65, 85, 0.45)",t.beginPath(),t.arc(s,o,l,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(226, 232, 240, 0.35)",t.lineWidth=1,t.stroke()}}else{const a=t.createLinearGradient(0,0,0,256);a.addColorStop(0,"#d8d8de"),a.addColorStop(.28,"#ededf2"),a.addColorStop(.5,"#ffffff"),a.addColorStop(.72,"#ededf2"),a.addColorStop(1,"#cfcfd6"),t.fillStyle=a,t.fillRect(0,0,512,256);for(let s=0;s<6;s++){const o=30+i()*196,l=12+i()*26,c=t.createLinearGradient(0,o-l,0,o+l);c.addColorStop(0,"rgba(255, 255, 255, 0)"),c.addColorStop(.5,"rgba(255, 255, 255, 0.24)"),c.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=c,t.fillRect(0,o-l,512,l*2)}for(let s=0;s<220;s++){const o=i()*512,l=i()*256,c=8+i()*26,u=i()>.42,h=t.createRadialGradient(o,l,0,o,l,c);u?(h.addColorStop(0,`rgba(255, 255, 255, ${(.16+i()*.16).toFixed(3)})`),h.addColorStop(.55,`rgba(235, 235, 240, ${(.08+i()*.08).toFixed(3)})`),h.addColorStop(1,"rgba(235, 235, 240, 0)")):(h.addColorStop(0,`rgba(148, 148, 158, ${(.14+i()*.12).toFixed(3)})`),h.addColorStop(.6,`rgba(120, 120, 130, ${(.07+i()*.06).toFixed(3)})`),h.addColorStop(1,"rgba(120, 120, 130, 0)")),t.fillStyle=h,t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}}const r=new Wi(e);return r.wrapS=ur,r.wrapT=Bn,r.colorSpace=Mt,r}function Li(n,e){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");if(!i)throw new Error("Could not acquire 2D canvas context for glow texture");const r=i.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,n),r.addColorStop(.4,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const a=new Wi(t);return a.colorSpace=Mt,a}function mo(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for star dot texture");const t=e.createRadialGradient(32,32,1,32,32,30);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.28,"rgba(255, 255, 255, 0.78)"),t.addColorStop(.62,"rgba(210, 228, 255, 0.18)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new Wi(n);return i.colorSpace=Mt,i}function oc(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for solar corona texture");const t=128,i=128,r=e.createRadialGradient(t,i,12,t,i,126);r.addColorStop(0,"rgba(255, 250, 220, 0.92)"),r.addColorStop(.26,"rgba(253, 224, 130, 0.45)"),r.addColorStop(.55,"rgba(249, 138, 42, 0.14)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,256,256);const a=Pt(612);e.save(),e.translate(t,i);for(let o=0;o<28;o++){const l=o/28*Math.PI*2+(a()-.5)*.12,c=72+a()*52,u=4+a()*11,h=.04+a()*.11;e.save(),e.rotate(l);const f=e.createLinearGradient(0,0,c,0);f.addColorStop(0,`rgba(255, 240, 180, ${h.toFixed(3)})`),f.addColorStop(.5,`rgba(251, 166, 72, ${(h*.45).toFixed(3)})`),f.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=f,e.beginPath(),e.moveTo(10,-u*.35),e.lineTo(c,-u*.08),e.lineTo(c,u*.08),e.lineTo(10,u*.35),e.closePath(),e.fill(),e.restore()}e.restore();const s=new Wi(n);return s.colorSpace=Mt,s}function c0(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Could not acquire 2D canvas context for debris ring texture");const i=256/2,r=256/2,a=Pt(314);t.clearRect(0,0,256,256);for(let o=0;o<64;o++){const l=46+o/64*80,c=a()<.14?.15:1,u=(.18+a()*.52)*c,h=185+Math.floor(a()*70);t.strokeStyle=`rgba(${h}, ${Math.max(130,h-18)}, ${Math.max(115,h-35)}, ${u.toFixed(3)})`,t.lineWidth=1.6+a()*1.6,t.beginPath(),t.arc(i,r,l,0,Math.PI*2),t.stroke()}const s=new Wi(e);return s.colorSpace=Mt,s}function Qr(n){return n-Math.floor(n)}function uu(n){return n<0?0:n>1?1:n}function lc(n,e,t){const i=uu((t-n)/(e-n));return i*i*(3-2*i)}function Dn(n,e,t){let i=Qr(n*.1031),r=Qr(e*.1031),a=Qr(t*.1031);const s=i*(r+33.33)+r*(a+33.33)+a*(i+33.33);return i+=s,r+=s,a+=s,Qr((i+r)*a)}function u0(n,e,t){const i=Math.floor(n),r=Math.floor(e),a=Math.floor(t);let s=n-i,o=e-r,l=t-a;s=s*s*(3-2*s),o=o*o*(3-2*o),l=l*l*(3-2*l);const c=Dn(i,r,a),u=Dn(i+1,r,a),h=Dn(i,r+1,a),f=Dn(i+1,r+1,a),m=Dn(i,r,a+1),_=Dn(i+1,r,a+1),g=Dn(i,r+1,a+1),p=Dn(i+1,r+1,a+1),d=c+(u-c)*s,M=h+(f-h)*s,x=m+(_-m)*s,v=g+(p-g)*s,A=d+(M-d)*o,w=x+(v-x)*o;return A+(w-A)*l}function cc(n,e,t){let i=0,r=.5,a=n,s=e,o=t;for(let l=0;l<3;l++)i+=r*u0(a,s,o),a*=2.04,s*=2.04,o*=2.04,r*=.5;return i}function du(){const e=Math.cos(-1.05),t=Math.sin(-1.05),i=Math.cos(-.28),r=Math.sin(-.28),s=[(l,c)=>[1,-c,-l],(l,c)=>[-1,-c,l],(l,c)=>[l,1,c],(l,c)=>[l,-1,-c],(l,c)=>[l,-c,1],(l,c)=>[-l,-c,-1]].map(l=>{const c=document.createElement("canvas");c.width=128,c.height=128;const u=c.getContext("2d");if(!u)throw new Error("Could not acquire 2D canvas context for Milky Way cubemap");const h=u.createImageData(128,128),f=h.data;for(let m=0;m<128;m++){const _=(m+.5)/128*2-1;for(let g=0;g<128;g++){const p=(g+.5)/128*2-1,[d,M,x]=l(p,_),v=1/Math.hypot(d,M,x),A=d*v,w=M*v,R=x*v,P=w*e-R*t,E=w*t+R*e,S=A*i+E*r,T=P,D=-A*r+E*i,B=Math.exp(-T*T*20),G=Math.exp(-T*T*5.5),X=cc(S*4,T*4,D*4),W=lc(.36,.72,cc(S*6.8+3.1,T*6.8+1.7,D*6.8+2.4))*Math.exp(-T*T*68),Y=Math.max(1e-4,Math.hypot(S,D)),O=Math.max(0,S/Y*.75+D/Y*.66),Q=Math.pow(O,2.5),ie=B*(.28+.72*lc(.28,.82,X))*(1-W*.7),ce=Math.min(.11,ie*.088+G*.012+ie*Q*.042),Me=uu(Q*.65),Ce=(.24+(.56-.24)*Me)*ce*255*1.4,$=(.37+(.45-.37)*Me)*ce*255*1.4,te=(.58+(.34-.58)*Me)*ce*255*1.4,se=(m*128+g)*4;f[se]=Math.min(255,Math.round(8+Ce)),f[se+1]=Math.min(255,Math.round(14+$)),f[se+2]=Math.min(255,Math.round(28+te)),f[se+3]=255}}return u.putImageData(h,0,0),c}),o=new Po(s);return o.colorSpace=Mt,o.needsUpdate=!0,o}const d0=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
uniform float uPixelRatio;
varying float vAlpha;
varying vec3 vColor;

void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPixelRatio;
  gl_Position = projectionMatrix * mvPosition;
}
`,h0=`
varying float vAlpha;
varying vec3 vColor;

void main() {
  float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
  if (d > 1.0) {
    discard;
  }
  float core = exp(-d * d * 7.5);
  float halo = 0.25 * exp(-d * d * 2.2);
  float strength = (core + halo) * vAlpha;
  gl_FragColor = vec4(vColor, strength);
}
`;function f0(n){const t=new Float32Array(10200),i=new Float32Array(3400*3),r=new Float32Array(3400),a=new Float32Array(3400),s=Pt(12345);for(let c=0;c<3400;c++){const u=6200+s()*2800,h=s()*Math.PI*2,f=Math.acos(2*s()-1);t[c*3]=u*Math.sin(f)*Math.cos(h),t[c*3+1]=u*Math.cos(f),t[c*3+2]=u*Math.sin(f)*Math.sin(h);const m=Math.pow(s(),4.2);r[c]=1.15+m*3.1,a[c]=.3+m*.68;const _=s();_<.14?(i[c*3]=.68,i[c*3+1]=.82,i[c*3+2]=1):_<.34?(i[c*3]=.84,i[c*3+1]=.91,i[c*3+2]=1):_>.88?(i[c*3]=1,i[c*3+1]=.78,i[c*3+2]=.58):_>.74?(i[c*3]=1,i[c*3+1]=.93,i[c*3+2]=.78):(i[c*3]=.96,i[c*3+1]=.97,i[c*3+2]=1)}const o=new xt;o.setAttribute("position",new mt(t,3)),o.setAttribute("aColor",new mt(i,3)),o.setAttribute("aSize",new mt(r,1)),o.setAttribute("aAlpha",new mt(a,1));const l=new pn({vertexShader:d0,fragmentShader:h0,uniforms:{uPixelRatio:{value:n}},transparent:!0,depthWrite:!1,blending:zt});return new Pa(o,l)}function uc(n,e,t,i,r,a,s,o,l,c){const u=new _r(1,0),h=new ii({color:16777215,roughness:o,metalness:.05}),f=new Qc(u,h,n),m=Pt(l),_=new vt,g=new Ie,p=t-e;for(let d=0;d<n;d++){const M=c?m():(m()+m())*.5,x=(e+M*p)*He.AU_TO_UNITS,v=m()*Math.PI*2,A=(m()-.5)*i*(c?.55+M*.45:1);_.position.set(Math.cos(v)*x,A,Math.sin(v)*x),_.rotation.set(m()*Math.PI,m()*Math.PI,m()*Math.PI);const w=r+m()*(a-r);_.scale.set(w*(.72+m()*.52),w*(.58+m()*.46),w*(.72+m()*.52)),_.updateMatrix(),f.setMatrixAt(d,_.matrix);const R=s[Math.floor(m()*s.length)];g.setHex(R),g.multiplyScalar(.82+m()*.3),f.setColorAt(d,g)}return f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f}function dc(n,e,t,i,r,a,s,o,l){const c=new Float32Array(n*3),u=new Float32Array(n*3),h=Pt(s),f=t-e;for(let g=0;g<n;g++){const p=o?h():(h()+h())*.5,d=(e+p*f)*He.AU_TO_UNITS,M=h()*Math.PI*2,x=(h()-.5)*i;c[g*3]=Math.cos(M)*d,c[g*3+1]=x,c[g*3+2]=Math.sin(M)*d;const v=.5+h()*.32;o?(u[g*3]=v*.72,u[g*3+1]=v*.84,u[g*3+2]=v):(u[g*3]=v,u[g*3+1]=v*.88,u[g*3+2]=v*.76)}const m=new xt;m.setAttribute("position",new mt(c,3)),m.setAttribute("color",new mt(u,3));const _=new Ca({size:r,sizeAttenuation:!1,map:l,vertexColors:!0,transparent:!0,opacity:a,depthWrite:!1});return new Pa(m,_)}function p0(n){const t=new Float32Array(3300),i=new Float32Array(1100*3),r=Pt(9201);for(let l=0;l<1100;l++){const c=1500+r()*1100,u=r()*Math.PI*2,h=Math.acos(2*r()-1);t[l*3]=c*Math.sin(h)*Math.cos(u),t[l*3+1]=c*Math.cos(h),t[l*3+2]=c*Math.sin(h)*Math.sin(u);const f=.58+r()*.28;i[l*3]=f*.76,i[l*3+1]=f*.88,i[l*3+2]=f}const a=new xt;a.setAttribute("position",new mt(t,3)),a.setAttribute("color",new mt(i,3));const s=new Ca({size:1.4,sizeAttenuation:!1,map:n,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:zt}),o=new Pa(a,s);return o.visible=!1,{points:o,material:s}}function m0(n,e=1){const t=new hn,i=du(),r=f0(e);t.add(r);const a=new hn,s=uc(320,1.95,2.45,7,.22,.52,[7893356,9076338,6578268],.92,5150,!1),o=dc(750,1.95,2.45,7.5,1.2,.22,5151,!1,n);a.add(s),a.add(o),t.add(a);const l=new hn,c=uc(260,4.85,6.85,30,.38,.85,[8097702,9347509,6583435],.82,7310,!0),u=dc(900,4.85,6.85,34,1.3,.18,7311,!0,n);l.add(c),l.add(u),l.rotation.x=.03,t.add(l);const h=p0(n);t.add(h.points);const f=Li("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)"),m=[],_=new U(2850,520,-2450),g=(p,d,M,x)=>{const v=new pa(new cr({map:f,color:d,blending:zt,transparent:!0,opacity:x,depthWrite:!1}));return v.position.copy(p),v.scale.set(M,M,1),t.add(v),m.push(v),v};return g(_,16739146,34,.9),g(_,16766663,12,1),g(_.clone().add(new U(-170,95,-80)),16774358,44,.92),g(_.clone().add(new U(-130,70,-60)),16763520,30,.88),{group:t,milkyWayCube:i,mainBeltGroup:a,kuiperBeltGroup:l,oortCloud:h.points,oortMaterial:h.material,dustMaterials:[o.material,u.material],proximaWorldPos:_,oortLabelPos:new U(-1320,420,620),kuiperLabelPos:new U(-4.2*He.AU_TO_UNITS,22,3.8*He.AU_TO_UNITS),glowTexture:f,starSprites:m}}function g0(n,e,t){n.mainBeltGroup.rotation.y+=18e-5,n.kuiperBeltGroup.rotation.y+=6e-5,n.oortCloud.rotation.y+=15e-6;const i=t&&e>=750;if(n.oortCloud.visible=i,i){const r=Math.max(0,Math.min(1,(e-750)/1450));n.oortMaterial.opacity=.22*r}else n.oortMaterial.opacity=0}function _0(n,e,t){const i=n.milkyWayCube,r=n.glowTexture;n.milkyWayCube=du(),t.background=n.milkyWayCube;for(const a of n.dustMaterials)a.map=e,a.needsUpdate=!0;n.oortMaterial.map=e,n.oortMaterial.needsUpdate=!0,n.glowTexture=Li("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)");for(const a of n.starSprites)a.material.map=n.glowTexture,a.material.needsUpdate=!0;i.dispose(),r.dispose()}function hc(n,e,t){const i=[];for(let r=0;r<=128;r++){const a=r/128*Math.PI*2;i.push(new U(Math.cos(a)*n,0,-Math.sin(a)*n))}return new Uo(new xt().setFromPoints(i),new Ra({color:e,transparent:!0,opacity:t}))}function ea(n,e){return{line:new Uo(new xt,new Ra({color:n,transparent:!0,opacity:e})),points:[]}}function ta(n,e,t,i){(n.points.length===0||n.points[n.points.length-1].distanceTo(e)>t)&&(n.points.push(e.clone()),n.points.length>i&&n.points.shift(),n.line.geometry.setFromPoints(n.points))}function x0(n,e){const t=new nh;t.background=new Ie(527900);const i=new Wt(48,window.innerWidth/window.innerHeight,.1,14e3),r=new Jg({antialias:!0,powerPreference:"high-performance"});r.setSize(window.innerWidth,window.innerHeight),r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setClearColor(527900,1),n.innerHTML="",n.appendChild(r.domElement);const a=new fh(1976635,.65);t.add(a);const s=new nu(16776171,3.2,0,0);s.position.set(0,0,0),t.add(s);let o=mo();const l=m0(o,r.getPixelRatio());t.background=l.milkyWayCube,t.add(l.group);let c=Jr("sun");const u=new ct(new jt(He.SUN_VISUAL_RADIUS,36,36),new nn({map:c,color:16765565}));t.add(u);let h=Li("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)");const f=new pa(new cr({map:h,color:16765565,blending:zt,transparent:!0,depthWrite:!1}));f.scale.set(He.SUN_VISUAL_RADIUS*2.9,He.SUN_VISUAL_RADIUS*2.9,1),t.add(f);let m=oc();const _=new pa(new cr({map:m,color:16765565,blending:zt,transparent:!0,depthWrite:!1,opacity:.88}));_.scale.set(He.SUN_VISUAL_RADIUS*5.6,He.SUN_VISUAL_RADIUS*5.6,1),t.add(_);let g=Li("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)");const p=new pa(new cr({map:g,color:16757611,blending:zt,transparent:!0,depthWrite:!1}));p.scale.set(He.SUN_VISUAL_RADIUS*9.8,He.SUN_VISUAL_RADIUS*9.8,1),t.add(p);const d=new ct(new jt(1,32,24),new nn({color:3718648,transparent:!0,opacity:0,depthWrite:!1,blending:zt,side:Bt}));d.visible=!1,t.add(d);const M=new ct(new jt(1,32,24),new nn({color:16347926,transparent:!0,opacity:0,depthWrite:!1,blending:zt,side:Bt}));M.visible=!1,t.add(M);const x=ti.map(O=>{t.add(hc(O.au*He.AU_TO_UNITS,O.colorHex,.22));const Q=new ct(new jt(O.visualRadius,24,24),new ii({color:O.colorHex,roughness:.75,metalness:.05}));let ie;O.hasRings&&(ie=new ct(new hr(O.visualRadius*1.35,O.visualRadius*2.2,48),new nn({color:14075804,side:Bt,transparent:!0,opacity:.55})),ie.rotation.x=Math.PI/2.4,Q.add(ie)),t.add(Q);const ce=ea(O.colorHex,O.isInnerNBody?.45:.32);return t.add(ce.line),{config:O,mesh:Q,trail:ce,saturnRingsMesh:ie}});t.add(hc(He.AU_TO_UNITS,3718648,.14));const v=ea(3718648,.65);t.add(v.line);const A=new hn;t.add(A);const w=o0();cu(w,e,0,0);let R=Jr("moon");const P=new ct(new jt(He.EARTH_VISUAL_RADIUS,36,36),new ii({map:w.texture,emissive:726825,emissiveIntensity:.34,roughness:.68,metalness:.08}));A.add(P);const E=new ct(new jt(He.EARTH_VISUAL_RADIUS*1.055,32,32),a0(6797311,.72,2.7));A.add(E);const S=new ct(new jt(He.EARTH_VISUAL_RADIUS*1.03,24,24),new nn({color:959977,transparent:!0,opacity:.16,wireframe:!1}));A.add(S);const T=new ct(new jt(He.MOON_VISUAL_RADIUS,32,32),new ii({map:R,emissive:1120295,emissiveIntensity:.24,roughness:.78,metalness:.04}));A.add(T);const D=new ct(new Do(.32,0),new nn({color:16707722,wireframe:!0}));A.add(D);const B=[];for(let O=0;O<=96;O++){const Q=O/96*Math.PI*2;B.push(new U(Math.cos(Q),0,Math.sin(Q)))}const G=new Uo(new xt().setFromPoints(B),new Ra({color:8490232,transparent:!0,opacity:.35}));A.add(G);const X=ea(3462041,.55);A.add(X.line);const W=ea(3718648,.72);A.add(W.line);const Y={scene:t,camera:i,renderer:r,sunLight:s,sunMesh:u,sunInnerHalo:f,sunCoronaSprite:_,sunOuterAura:p,nebulaInnerMesh:d,nebulaOuterMesh:M,earthSystemGroup:A,earthMesh:P,earthAtmoMesh:E,earthTideBulge:S,moonMesh:T,barycenterMarker:D,hillRingMesh:G,earthTrail:X,moonTrail:W,earthHelioTrail:v,planets:x,deepSpace:l,earthSurface:w,moonTexture:R};return r.domElement.addEventListener("webglcontextlost",O=>{O.preventDefault()}),r.domElement.addEventListener("webglcontextrestored",()=>{r.setClearColor(527900,1);const O=[o,c,h,m,g,R];o=mo(),_0(l,o,t),c=Jr("sun"),u.material.map=c,u.material.needsUpdate=!0,h=Li("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)"),f.material.map=h,f.material.needsUpdate=!0,m=oc(),_.material.map=m,_.material.needsUpdate=!0,g=Li("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)"),p.material.map=g,p.material.needsUpdate=!0,R=Jr("moon"),T.material.map=R,T.material.needsUpdate=!0,Y.moonTexture=R,w.texture.needsUpdate=!0;for(const Q of O)Q.dispose()}),Y}function _s(n){n.earthHelioTrail.points=[],n.earthHelioTrail.line.geometry.setFromPoints([])}function fc(n){n.earthTrail.points=[],n.moonTrail.points=[],n.earthTrail.line.geometry.setFromPoints([]),n.moonTrail.line.geometry.setFromPoints([])}function pc(n){for(const e of n.planets)e.trail&&(e.trail.points=[],e.trail.line.geometry.setFromPoints([]))}function rr(n,e){n.earthMesh.scale.setScalar(e.earthRadius),n.earthAtmoMesh.scale.setScalar(e.earthRadius)}function hu(n){const e=n.solar.rAU*He.AU_TO_UNITS,t=Math.max(1.25,n.sun.visualRadiusAU*He.AU_TO_UNITS);return Math.max(He.EARTH_VISUAL_RADIUS*n.earthRadius+.55,e-t-.55)}function go(n,e){const t=e.sun,i=Math.max(1.25,t.visualRadiusAU*He.AU_TO_UNITS);n.sunMesh.scale.setScalar(i/He.SUN_VISUAL_RADIUS),n.sunMesh.material.color.setHex(t.colorHex);const r=t.visualRadiusAU>.35,a=t.phase===we.WhiteDwarf,s=r?2.15:a?3.2:2.9,o=r?3.2:a?5:5.6,l=r?4.4:a?7.2:9.8;n.sunInnerHalo.scale.set(i*s,i*s,1),n.sunInnerHalo.material.color.setHex(t.colorHex),n.sunCoronaSprite.scale.set(i*o,i*o,1),n.sunCoronaSprite.material.color.setHex(t.colorHex),n.sunOuterAura.scale.set(i*l,i*l,1),n.sunOuterAura.material.color.setHex(t.colorHex),t.phase===we.RedGiant?n.sunLight.color.setHex(16756872):t.phase===we.WhiteDwarf?n.sunLight.color.setHex(14412542):n.sunLight.color.setHex(16776171),n.sunLight.intensity=t.lightIntensity;const c=t.nebulaProgress>.005;if(n.nebulaInnerMesh.visible=c,n.nebulaOuterMesh.visible=c,c){const u=Math.max(0,Math.min(1,(t.elapsedYears-330)/170)),h=18+260*u,f=28+410*u;n.nebulaInnerMesh.scale.set(h,h*.86,h),n.nebulaOuterMesh.scale.set(f,f*.92,f),n.nebulaInnerMesh.material.opacity=.18*t.nebulaProgress,n.nebulaOuterMesh.material.opacity=.14*t.nebulaProgress,n.nebulaInnerMesh.rotation.y+=.0014,n.nebulaOuterMesh.rotation.y-=9e-4}for(const u of n.planets)u.saturnRingsMesh&&(u.saturnRingsMesh.material.opacity=.55*t.saturnRingIntegrity)}function Ri(n,e){const t=e.climate,i=e.status===be.Collided,{iceCover:r,heatFactor:a,dustFactor:s,magmaFactor:o}=Lu(e);if(i){(Math.abs(o-t.lastTextureHeat)>.02||Math.abs(r-t.lastTextureIce)>.02||Math.abs(t.liquidWater-t.lastTextureWater)>.02||Math.abs(t.lifeProb-t.lastTextureLife)>2.5||t.lastTextureWater<0)&&(l0(n.earthSurface,o,r,t.liquidWater,t.lifeProb),t.lastTextureHeat=o,t.lastTextureIce=r,t.lastTextureWater=t.liquidWater,t.lastTextureLife=t.lifeProb),o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.1):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.28),o>.08?an(n.earthAtmoMesh.material,16347926,.35+o*.55):r>.5?an(n.earthAtmoMesh.material,12248829,.72):t.liquidWater>.2?an(n.earthAtmoMesh.material,6207743,.62):t.atmosphere>.35?an(n.earthAtmoMesh.material,9741240,.48):an(n.earthAtmoMesh.material,6583435,.18);return}o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.15):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34),(Math.abs(r-t.lastTextureIce)>.025||Math.abs(a-t.lastTextureHeat)>.025||s>.05)&&(cu(n.earthSurface,r,a,s),t.lastTextureIce=r,t.lastTextureHeat=a),o>.05?an(n.earthAtmoMesh.material,16347926,Math.min(.9,.32+o*.52)):a>.35?an(n.earthAtmoMesh.material,16347926,Math.min(.92,.52+a*.36)):r>.65?an(n.earthAtmoMesh.material,12248829,.78):s>.25?an(n.earthAtmoMesh.material,9741240,.7):an(n.earthAtmoMesh.material,6797311,Math.max(.24,Math.min(.88,.72*t.atmosphere)))}function M0(n,e){go(n,e),g0(n.deepSpace,e.cam.distance,e.cameraMode===Xe.Solar),n.sunMesh.rotation.y+=.002,n.sunCoronaSprite.material.rotation+=8e-4;const t=e.solar.xAU*He.AU_TO_UNITS,i=e.solar.zAU*He.AU_TO_UNITS;n.earthSystemGroup.visible=!e.solar.engulfed,n.earthSystemGroup.position.set(t,0,i),e.solar.engulfed||ta(n.earthHelioTrail,n.earthSystemGroup.position,1.8,260);for(let w=0;w<n.planets.length;w++){const R=n.planets[w],P=e.solarPlanets[w];R.mesh.visible=!P.engulfed,R.trail&&(R.trail.line.visible=!P.engulfed),!P.engulfed&&(R.mesh.position.set(P.xAU*He.AU_TO_UNITS,0,P.zAU*He.AU_TO_UNITS),R.mesh.rotation.y+=.008,R.trail&&ta(R.trail,R.mesh.position,2.2,220))}const r=e.earthHelioAngle,a=Math.cos(r),s=-Math.sin(r),o=-Math.sin(r),l=-Math.cos(r),c=hu(e),u=Math.min(1,c/7),h=He.LUNAR_DISTANCE_TO_UNITS/fe.LUNAR_DISTANCE_KM*u,f=Math.max(1.25,e.sun.visualRadiusAU*He.AU_TO_UNITS),m=e.earthMass,_=fe.MOON_MASS_IN_EARTH_MASSES,g=m+_,p=(e.rel.x*a+e.rel.y*o)*h,d=e.rel.z*h,M=(e.rel.x*s+e.rel.y*l)*h,x=-_/g,v=m/g;if(e.status!==be.Collided){n.earthMesh.position.set(p*x,d*x,M*x),n.earthAtmoMesh.position.copy(n.earthMesh.position),n.earthTideBulge.position.copy(n.earthMesh.position),n.moonMesh.position.set(p*v,d*v,M*v);const w=n.moonMesh.getWorldPosition(new U);n.moonMesh.visible=!e.solar.engulfed&&w.length()>f+He.MOON_VISUAL_RADIUS*.9;const R=Math.max(.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)/fe.LUNAR_DISTANCE_KM),P=xa(e,R),E=1+Math.min(.45,Math.log10(1+P)*.14);n.earthTideBulge.scale.set(e.earthRadius,e.earthRadius,e.earthRadius*E),n.earthTideBulge.lookAt(w),n.earthMesh.rotation.y+=.012,n.moonMesh.rotation.y+=.01,ta(n.earthTrail,n.earthMesh.position,.25,180),ta(n.moonTrail,n.moonMesh.position,.25,220)}else n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0),n.earthMesh.rotation.y+=.018;const A=Mo(e)*h;n.hillRingMesh.scale.setScalar(Math.min(180,A)),n.hillRingMesh.visible=e.cameraMode===Xe.Earth&&!e.solar.escaped,n.barycenterMarker.rotation.y+=.025,n.barycenterMarker.visible=e.cameraMode===Xe.Earth}const v0=new Ie(16347926),S0=new Ie(9741240),xs=Math.PI/2-.14;function y0(){return{debrisGroup:null,debrisRing:null,protoMoonMesh:null,protoMoonBaseOrbitRadius:5.1,fragments:[],particles:null,particleAngles:new Float32Array(0),particleRadii:new Float32Array(0),particleSpeeds:new Float32Array(0),particleHeights:new Float32Array(0),particleEscaping:new Uint8Array(0),particleEscapeVels:[],lastParticleHeat:-1,shockwaveSphere:null,shockwaveRing:null,flashLight:null}}function mc(n,e,t){e.debrisGroup&&n.earthSystemGroup.remove(e.debrisGroup),e.debrisGroup=null,e.debrisRing=null,e.protoMoonMesh=null,e.fragments=[],e.particles=null,e.particleAngles=new Float32Array(0),e.particleRadii=new Float32Array(0),e.particleSpeeds=new Float32Array(0),e.particleHeights=new Float32Array(0),e.particleEscaping=new Uint8Array(0),e.particleEscapeVels=[],e.lastParticleHeat=-1,e.shockwaveSphere=null,e.shockwaveRing=null,e.flashLight=null,t.collision.timer=0,t.collision.shake=0,t.collision.postCollisionYears=0,t.collision.protoMoonProgress=0,t.collision.protoMoonAngleRad=-1.15,t.collision.ringRemaining=1,t.collision.bioRecovery=0,n.earthMesh.visible=!0,n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!0,n.moonMesh.visible=!0}function E0(n,e,t){n.earthMesh.visible=!0,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!1,n.moonMesh.visible=!1,n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0);const i=new hn;i.position.set(0,0,0),n.earthSystemGroup.add(i);const r=He.EARTH_VISUAL_RADIUS*t,a=new nu(16772565,11,55,0);i.add(a);const s=new ct(new jt(r*.95,24,24),new nn({color:16707722,transparent:!0,opacity:.9,blending:zt,depthWrite:!1}));i.add(s);const o=new ct(new hr(r*.9,r*1.55,48),new nn({color:16347926,side:Bt,transparent:!0,opacity:.85,blending:zt,depthWrite:!1}));o.rotation.x=xs,i.add(o);const l=new ct(new hr(r*1.48,r*3.15,72),new nn({map:c0(),color:16347926,side:Bt,transparent:!0,opacity:0,depthWrite:!1}));l.rotation.x=xs,i.add(l);const c=new hn;c.rotation.x=xs-Math.PI/2,i.add(c);const u=r*3.25,h=new ct(new jt(He.MOON_VISUAL_RADIUS*.58,28,28),new ii({map:n.moonTexture,emissive:1120295,emissiveIntensity:.24,roughness:.84,metalness:.04}));h.visible=!1,h.scale.setScalar(.01),c.add(h);const f=new _r(.16,0),m=[];for(let S=0;S<64;S++){const T=Math.random()>.35,D=new Ie(T?15357964:12730636),B=new Ie(T?9741240:6583435),G=new ii({color:D.clone(),emissive:new Ie(16347926),emissiveIntensity:T?1.2:.4,roughness:.88}),X=new ct(f,G),W=.4+Math.random()*1.1,Y=new U(W,W*(.55+Math.random()*.5),W*(.55+Math.random()*.5));X.scale.copy(Y);const O=Math.random()*Math.PI*2,Q=r*(1.45+Math.random()*1.7),ie=.72/Math.sqrt(Math.max(1,Q)),ce=(Math.random()-.5)*r*.32,Me=S>=54,Ce=2.6+Math.random()*3.8,$=new U(Math.cos(O)*Ce,(Math.random()-.5)*Ce*.4,Math.sin(O)*Ce);X.position.set(Math.cos(O)*r*1.05,ce*.4,Math.sin(O)*r*1.05);const te=new U((Math.random()-.5)*3.5,(Math.random()-.5)*3.5,(Math.random()-.5)*3.5);c.add(X),m.push({mesh:X,baseScale:Y,hotColor:D,coolColor:B,orbitRadius:Q,orbitAngle:O,orbitSpeed:ie,heightOffset:ce,escaping:Me,escapeVelocity:$,angularVelocity:te})}const _=960,g=new Float32Array(_*3),p=new Float32Array(_*3),d=new Float32Array(_),M=new Float32Array(_),x=new Float32Array(_),v=new Float32Array(_),A=new Uint8Array(_),w=[];for(let S=0;S<_;S++){const T=Math.random()*Math.PI*2,D=r*(1.42+Math.random()*1.75),B=(Math.random()-.5)*r*.28,G=.78/Math.sqrt(Math.max(1,D)),X=Math.random()<.14?1:0;d[S]=T,M[S]=D,x[S]=G,v[S]=B,A[S]=X;const W=2+Math.random()*5.2;w.push(new U(Math.cos(T)*W,(Math.random()-.5)*W*.45,Math.sin(T)*W)),g[S*3]=Math.cos(T)*r*1.02,g[S*3+1]=B,g[S*3+2]=Math.sin(T)*r*1.02,p[S*3]=1,p[S*3+1]=.55,p[S*3+2]=.22}const R=new xt;R.setAttribute("position",new mt(g,3)),R.setAttribute("color",new mt(p,3));const P=new Ca({size:.36,map:mo(),vertexColors:!0,transparent:!0,opacity:.88,blending:zt,depthWrite:!1}),E=new Pa(R,P);c.add(E),e.debrisGroup=i,e.debrisRing=l,e.protoMoonMesh=h,e.protoMoonBaseOrbitRadius=u,e.fragments=m,e.particles=E,e.particleAngles=d,e.particleRadii=M,e.particleSpeeds=x,e.particleHeights=v,e.particleEscaping=A,e.particleEscapeVels=w,e.lastParticleHeat=1,e.shockwaveSphere=s,e.shockwaveRing=o,e.flashLight=a}function b0(n,e,t){if(e.status!==be.Collided||!n.debrisGroup)return;e.collision.timer+=t;const i=e.collision.timer,r=e.collision.postCollisionYears,a=Math.exp(-r/9),s=1-a,o=e.collision.ringRemaining,l=e.collision.protoMoonProgress,c=yc(e),u=He.EARTH_VISUAL_RADIUS*e.earthRadius,h=hu(e),f=u*3.15,m=Math.min(1,h/Math.max(.1,f));if(n.debrisGroup.scale.setScalar(m),e.collision.shake=Math.max(0,e.collision.shake-t*1.1),n.flashLight&&(n.flashLight.intensity=Math.max(0,11*Math.exp(-i*1.9))),n.shockwaveSphere){const d=1+i*6.5;n.shockwaveSphere.scale.set(d,d,d),n.shockwaveSphere.material.opacity=Math.max(0,.9*Math.exp(-i*1.6))}if(n.shockwaveRing){const d=1+i*7.8;n.shockwaveRing.scale.set(d,d,1),n.shockwaveRing.material.opacity=Math.max(0,.85*Math.exp(-i*.8))}if(n.debrisRing){const d=Math.min(1,Math.max(0,(i-.3)*.45));n.debrisRing.material.opacity=d*.62*o,n.debrisRing.material.color.copy(v0).lerp(S0,s),n.debrisRing.rotation.z+=t*.14}if(n.protoMoonMesh)if(l>.02&&fr(e)){n.protoMoonMesh.visible=!0;const d=.18+l*.82;n.protoMoonMesh.scale.setScalar(d);const M=n.protoMoonBaseOrbitRadius+c*1.65,x=Math.min(M,h/Math.max(.1,m)),v=e.collision.protoMoonAngleRad;n.protoMoonMesh.position.set(Math.cos(v)*x,0,Math.sin(v)*x),n.protoMoonMesh.rotation.y+=t*.25}else n.protoMoonMesh.visible=!1;const _=1-Math.exp(-t*2.2),g=a>.01?a*1.15:0,p=Math.max(.18,Math.sqrt(o))*(1-l*.28);for(let d=0;d<n.fragments.length;d++){const M=n.fragments[d];if(M.escaping)M.mesh.position.addScaledVector(M.escapeVelocity,t),M.escapeVelocity.multiplyScalar(Math.exp(-t*.18)),M.mesh.visible=o>.25;else{M.mesh.visible=d/54<=o*1.15,M.orbitAngle+=M.orbitSpeed*t;const x=Math.cos(M.orbitAngle)*M.orbitRadius,v=Math.sin(M.orbitAngle)*M.orbitRadius,A=M.heightOffset*(1-Math.min(1,r/80)*.82);M.mesh.position.x+=(x-M.mesh.position.x)*_,M.mesh.position.y+=(A-M.mesh.position.y)*_,M.mesh.position.z+=(v-M.mesh.position.z)*_,M.mesh.scale.copy(M.baseScale).multiplyScalar(p)}M.mesh.material.color.copy(M.hotColor).lerp(M.coolColor,s),M.mesh.material.emissiveIntensity=g,M.mesh.rotation.x+=M.angularVelocity.x*t,M.mesh.rotation.y+=M.angularVelocity.y*t,M.mesh.rotation.z+=M.angularVelocity.z*t}if(n.particles){const d=n.particles.geometry.attributes.position,M=d.array,x=Math.exp(-t*.22);for(let A=0;A<n.particleAngles.length;A++)if(n.particleEscaping[A]===1){const w=n.particleEscapeVels[A];M[A*3]+=w.x*t,M[A*3+1]+=w.y*t,M[A*3+2]+=w.z*t,w.multiplyScalar(x)}else{n.particleAngles[A]+=n.particleSpeeds[A]*t;const w=n.particleRadii[A],R=n.particleAngles[A],P=Math.cos(R)*w,E=Math.sin(R)*w,S=n.particleHeights[A]*(1-Math.min(1,r/80)*.78);M[A*3]+=(P-M[A*3])*_,M[A*3+1]+=(S-M[A*3+1])*_,M[A*3+2]+=(E-M[A*3+2])*_}if(d.needsUpdate=!0,Math.abs(a-n.lastParticleHeat)>.025){const A=n.particles.geometry.attributes.color,w=A.array,R=.68+a*.32,P=.74-a*.19,E=.82-a*.6;for(let S=0;S<n.particleAngles.length;S++)w[S*3]=R,w[S*3+1]=P,w[S*3+2]=E;A.needsUpdate=!0,n.lastParticleHeat=a}const v=n.particles.material;v.opacity=.88*Math.max(.04,o)}}const Sn=new U,sn=new U;function In(n,e,t){const i=document.createElement("div");i.className="absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap",i.style.willChange="transform",i.style.display="none";const r=document.createElement("span");r.className=e;const a=document.createElement("span");return a.className=t,a.textContent=n,i.appendChild(r),i.appendChild(a),{root:i,textSpan:a}}function A0(n){n.innerHTML="";const e=In("Sol","w-1.5 h-1.5 rounded-full bg-amber-300/90","text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase");n.appendChild(e.root);const t=In("Tierra","w-2 h-2 rounded-full border border-[#5eb8ff] bg-[#5eb8ff]/15","text-[10px] font-mono-tech font-medium text-[#f1f5f9] tracking-wider uppercase");n.appendChild(t.root);const i=In("Luna","w-1.5 h-1.5 rounded-full border border-slate-300/80","text-[10px] font-mono-tech text-slate-200 tracking-wider uppercase");n.appendChild(i.root);const r=In("Proto-Luna","w-1.5 h-1.5 rounded-full border border-[#f4b860]/80","text-[10px] font-mono-tech text-[#f4b860]/90 tracking-wider uppercase");n.appendChild(r.root);const a=In("Cinturón de Kuiper","w-1 h-1 rounded-full bg-sky-300/60","text-[9px] font-mono-tech text-sky-200/70 tracking-widest uppercase");n.appendChild(a.root);const s=In("Nube de Oort","w-1.5 h-1.5 rounded-full border border-sky-200/50","text-[9px] font-mono-tech text-sky-100/75 tracking-widest uppercase");n.appendChild(s.root);const o=In("Próxima Centauri · 4.24 al","w-1.5 h-1.5 rounded-full bg-orange-400","text-[10px] font-mono-tech text-orange-200/90 tracking-wider uppercase");n.appendChild(o.root);const l=new Map;for(const c of ti){const u=In(c.name,"w-1 h-1 rounded-full bg-slate-300/70","text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase");n.appendChild(u.root),l.set(c.name,u.root)}return{container:n,sun:e.root,sunText:e.textSpan,earth:t.root,earthText:t.textSpan,moon:i.root,protoMoon:r.root,kuiper:a.root,oort:s.root,proxima:o.root,planets:l}}function Nn(n,e,t,i,r,a){if(Sn.copy(e),Sn.y+=a,Sn.project(t),Sn.z<-1||Sn.z>1||Math.abs(Sn.x)>1.05||Math.abs(Sn.y)>1.05){n.style.display="none";return}const s=(Sn.x*.5+.5)*i,o=(-Sn.y*.5+.5)*r;n.style.display="flex",n.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -135%)`}function T0(n,e,t,i){if(!i.showLabels){n.container.style.display="none";return}n.container.style.display="block";const r=window.innerWidth,a=window.innerHeight,s=i.cameraMode!==Xe.Earth;if(s||i.cam.lockToSun){i.sun.phase===we.Subgiant?n.sunText.textContent="Sol · Subgigante":i.sun.phase===we.RedGiant?n.sunText.textContent="Gigante Roja":i.sun.phase===we.PlanetaryNebula?n.sunText.textContent="Nebulosa":i.sun.phase===we.WhiteDwarf?n.sunText.textContent="Enana Blanca":n.sunText.textContent="Sol",sn.set(0,0,0);const c=i.sun.visualRadiusAU*He.AU_TO_UNITS+3.5;Nn(n.sun,sn,e.camera,r,a,c)}else n.sun.style.display="none";if(i.solar.engulfed)n.earth.style.display="none",n.moon.style.display="none",n.protoMoon.style.display="none";else{i.status===be.Collided?i.climate.tempC>525?n.earthText.textContent="Tierra · Magma":i.climate.lifeProb>=15?n.earthText.textContent="Tierra · Renacida":i.climate.iceCover>.35?n.earthText.textContent="Tierra · Helada":i.climate.liquidWater>.2?n.earthText.textContent="Tierra · Primordial":n.earthText.textContent="Tierra · Basalto":i.climate.tempC>525?n.earthText.textContent="Tierra · Incandescente":i.sun.phase===we.WhiteDwarf&&i.climate.tempC<-100?n.earthText.textContent="Tierra · Congelada":n.earthText.textContent="Tierra",e.earthMesh.getWorldPosition(sn);const c=i.cameraMode===Xe.Earth?i.earthRadius*2.2:3.2;Nn(n.earth,sn,e.camera,r,a,c),i.cameraMode===Xe.Earth&&i.status!==be.Collided?(e.moonMesh.getWorldPosition(sn),Nn(n.moon,sn,e.camera,r,a,1.5)):n.moon.style.display="none",i.cameraMode===Xe.Earth&&i.status===be.Collided&&i.collision.protoMoonProgress>=.2&&t.protoMoonMesh&&t.protoMoonMesh.visible?(t.protoMoonMesh.getWorldPosition(sn),Nn(n.protoMoon,sn,e.camera,r,a,1.15)):n.protoMoon.style.display="none"}for(let c=0;c<e.planets.length;c++){const u=e.planets[c],h=i.solarPlanets[c],f=n.planets.get(u.config.name);if(f){if(!s||h.engulfed){f.style.display="none";continue}u.mesh.getWorldPosition(sn),Nn(f,sn,e.camera,r,a,u.config.visualRadius+2.4)}}const o=i.cameraMode===Xe.Solar,l=i.cam.distance;o&&l>=480&&l<1900?Nn(n.kuiper,e.deepSpace.kuiperLabelPos,e.camera,r,a,0):n.kuiper.style.display="none",o&&l>=1100?Nn(n.oort,e.deepSpace.oortLabelPos,e.camera,r,a,0):n.oort.style.display="none",o&&l>=900?Nn(n.proxima,e.deepSpace.proximaWorldPos,e.camera,r,a,65):n.proxima.style.display="none"}function Ms(n,e,t,i,r,a,s,o){if(n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(148, 163, 184, 0.24)",n.lineWidth=.8,n.stroke(),!(r<=.005)){if(n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip(),n.fillStyle=s,n.beginPath(),r>=.995)n.arc(e,t,i,0,Math.PI*2);else{const l=i*Math.abs(2*r-1);a?(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!1),r>.5?n.ellipse(e,t,l,i,0,Math.PI/2,Math.PI*1.5,!1):n.ellipse(e,t,l,i,0,Math.PI/2,-Math.PI/2,!0)):(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!0),r>.5?n.ellipse(e,t,l,i,0,Math.PI/2,-Math.PI/2,!0):n.ellipse(e,t,l,i,0,Math.PI/2,Math.PI*1.5,!1))}n.closePath(),n.fill(),n.restore()}}function fu(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,a=n.height,s=t.phase;if(e.solar.engulfed){const P=i.createRadialGradient(r*.5,a*.5,10,r*.5,a*.5,r*.72);P.addColorStop(0,"#fef08a"),P.addColorStop(.42,"#ef4423"),P.addColorStop(1,"#7c1a08"),i.fillStyle=P,i.fillRect(0,0,r,a),i.fillStyle="#fff7ed",i.font="bold 12px Inter, sans-serif",i.textAlign="center",i.fillText("Planeta absorbido por el Sol",r*.5,a*.52);return}const o=e.status===be.Collided?.35:.04+s.illum*.22,l=i.createLinearGradient(0,0,0,a);e.sun.phase===we.RedGiant?(l.addColorStop(0,"#2a0f14"),l.addColorStop(.68,"#5c1f16"),l.addColorStop(1,"#8c3119")):e.sun.phase===we.WhiteDwarf?(l.addColorStop(0,"#04070f"),l.addColorStop(.7,"#09101f"),l.addColorStop(1,"#111c33")):(l.addColorStop(0,"#0a1224"),l.addColorStop(.7,`rgba(17, 26, 46, ${(.95-o*.3).toFixed(2)})`),l.addColorStop(1,"#1e2f4f")),i.fillStyle=l,i.fillRect(0,0,r,a);const c=Pt(777),u=Math.max(.28,.85-s.illum*.45);i.fillStyle=`rgba(255,255,255,${u.toFixed(2)})`;for(let P=0;P<48;P++)i.fillRect(c()*r,c()*(a-26),1.2,1.2);i.fillStyle="#080e1c",i.beginPath(),i.moveTo(0,a),i.lineTo(0,a-22),i.quadraticCurveTo(r*.25,a-34,r*.5,a-20),i.quadraticCurveTo(r*.78,a-10,r,a-26),i.lineTo(r,a),i.closePath(),i.fill();const h=14,f=r*.23,m=a*.46,_=i.createRadialGradient(f-4,m-4,2,f,m,h);_.addColorStop(0,"#e2e8f0"),_.addColorStop(1,"#94a3b8"),Ms(i,f,m,h,s.illum,s.isWaxing,_,"#0f172a"),i.fillStyle="#94a3b8",i.font="10px Inter, sans-serif",i.textAlign="center",i.fillText("Luna ref. (0.52°)",f,m+h+16);const g=r*.7,p=a*.45;if(e.status===be.Collided){const P=Math.exp(-e.collision.postCollisionYears/9),E=e.collision.ringRemaining,S=Math.max(.08,.72*E),T=Math.round(168+P*86),D=Math.round(182-P*46),B=Math.round(202-P*150);if(i.save(),i.translate(r*.52,a*.88),i.rotate(-.18),i.strokeStyle=`rgba(${T}, ${D}, ${B}, ${S.toFixed(3)})`,i.lineWidth=Math.max(2,11*E+P*5),i.beginPath(),i.ellipse(0,0,r*.78,a*.58,0,Math.PI*1.06,Math.PI*1.94),i.stroke(),i.strokeStyle=`rgba(${T}, ${D}, ${B}, ${(S*.45).toFixed(3)})`,i.lineWidth=Math.max(1,5*E),i.beginPath(),i.ellipse(0,0,r*.72,a*.53,0,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.restore(),t.hasActiveSatellite){const G=Math.max(4,Math.min(52,h*t.angularSizeMultiplier));if(s.isSolarEclipse){const Y=i.createRadialGradient(g,p,G*.9,g,p,G*1.85);Y.addColorStop(0,"rgba(254, 240, 138, 0.85)"),Y.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),Y.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=Y,i.beginPath(),i.arc(g,p,G*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const Y=i.createRadialGradient(g,p,G*.6,g,p,G*2);Y.addColorStop(0,`rgba(203, 213, 225, ${(.28*s.illum).toFixed(2)})`),Y.addColorStop(1,"rgba(148, 163, 184, 0)"),i.fillStyle=Y,i.beginPath(),i.arc(g,p,G*2,0,Math.PI*2),i.fill()}const X=s.isWaxing?G*.3:-G*.3,W=i.createRadialGradient(g+X,p-G*.25,G*.1,g,p,G);W.addColorStop(0,"#f1f5f9"),W.addColorStop(.7,"#94a3b8"),W.addColorStop(1,"#475569"),Ms(i,g,p,G,s.illum,s.isWaxing,W,"#0b1120"),i.fillStyle="#e2e8f0",i.fillText(s.isSolarEclipse?"Eclipse Solar":"Proto-Luna",g,Math.min(a-30,p+G+16))}else i.fillStyle=P>.25?"#fdba74":"#cbd5e1",i.fillText(P>.25?"Anillo incandescente":"Anillo rocoso",g,a-32);return}const M=Math.max(12e3,t.currentDistanceKm)/fe.LUNAR_DISTANCE_KM,x=1/Math.max(.25,M),v=Math.max(3,Math.min(52,h*x));if(s.isSolarEclipse){const P=i.createRadialGradient(g,p,v*.9,g,p,v*1.85);P.addColorStop(0,"rgba(254, 240, 138, 0.85)"),P.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),P.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=P,i.beginPath(),i.arc(g,p,v*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const P=.28*s.illum,E=i.createRadialGradient(g,p,v*.6,g,p,v*2.1);E.addColorStop(0,`rgba(203, 213, 225, ${P.toFixed(2)})`),E.addColorStop(1,"rgba(56, 189, 248, 0)"),i.fillStyle=E,i.beginPath(),i.arc(g,p,v*2.1,0,Math.PI*2),i.fill()}const A=s.isWaxing?v*.3:-v*.3,w=i.createRadialGradient(g+A,p-v*.25,v*.1,g,p,v);w.addColorStop(0,"#f8fafc"),w.addColorStop(.7,"#cbd5e1"),w.addColorStop(1,"#64748b"),Ms(i,g,p,v,s.illum,s.isWaxing,w,"#0b1120"),i.fillStyle="#e2e8f0";const R=e.status===be.Ruptured?"Escapando al espacio":s.isSolarEclipse?"Eclipse Solar":"Luna simulada";i.fillText(R,g,Math.min(a-30,p+v+16))}function w0(){return{event:On.Normal,eventAgeYears:0,tempC:14.8,targetTempC:14.8,seasonalWaveC:0,iceCover:.12,liquidWater:.88,atmosphere:1,solarAtmoRetention:1,axialStability:.96,lifeProb:96,factors:{temp:100,grav:100,tides:100,axial:96},lastTextureIce:-1,lastTextureHeat:-1,lastTextureWater:-1,lastTextureLife:-1,history:[{years:0,tempC:14.8,lifeProb:96}]}}function pu(){return{initialDistanceDL:1,earthMass:1,earthRadius:1,gravityMultiplier:1,sunInitialDistanceAU:1,sun:Du(),solar:{xAU:1,zAU:0,vxAU:0,vzAU:-Math.sqrt(fe.SUN_MU_AU3_PER_DAY2),rAU:1,escaped:!1,engulfed:!1},earthHelioAngle:0,rel:{x:0,y:0,z:0,vx:0,vy:0,vz:0},minDistanceKm:0,maxDistanceKm:0,status:be.Stable,collision:{impactVelocityKmS:0,energyJoules:0,chicxulubEquivalent:0,timer:0,shake:0,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0},paused:!1,timeScale:Ct.Days,speedMultiplier:1,daysElapsed:0,asteroidsDeflected:0,climate:w0(),cameraMode:Xe.Earth,cam:{yaw:.65,pitch:.42,distance:30,targetDistance:30,lockToSun:!1,isDragging:!1,lastX:0,lastY:0,pinchDistance:0},showLabels:!0,activeExperimentId:null,solarPlanets:Gu()}}function gc(n){const e=n.cameraMode,t=n.cam,i=n.showLabels,r=pu();Object.assign(n,r),n.cameraMode=e,n.cam=t,n.showLabels=i}function z(n){const e=document.getElementById(n);if(!e)throw new Error(`Required DOM element not found: #${n}`);return e}const R0='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',C0='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';function na(n){z("mass-slider").value=n.earthMass.toFixed(2),z("mass-val").textContent=`${n.earthMass.toFixed(2)} M⊕`,z("radius-slider").value=n.earthRadius.toFixed(2),z("radius-val").textContent=`${n.earthRadius.toFixed(2)} R⊕`,z("gravity-slider").value=n.gravityMultiplier.toFixed(2),z("gravity-val").textContent=`${n.gravityMultiplier.toFixed(2)}× G`}function ia(n){z("time-scale-select").value=n.timeScale,z("speed-slider").value=n.speedMultiplier.toFixed(1),z("speed-val").textContent=`${n.speedMultiplier.toFixed(1)}×`}function ra(n){z("dist-slider").value=n.toFixed(2),z("dist-val").textContent=`${n.toFixed(2)}× DL`,z("dist-km-val").textContent=`${Math.round(n*fe.LUNAR_DISTANCE_KM).toLocaleString("es")} km`}function vs(n){z("sun-dist-slider").value=n.toFixed(2),z("sun-dist-val").textContent=`${n.toFixed(2)} UA`}function aa(n){const e=z("sun-dist-slider");e.min=n?"0.05":"0.35",e.step=n?"0.01":"0.05",z("btn-wd-hz").classList.toggle("hidden",!n)}function P0(n){document.querySelectorAll(".cam-btn").forEach(e=>{const t=e.dataset.cam===n;e.className=t?"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex items-center gap-1.5":"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5";const i=e.querySelector("svg");i&&i.classList.toggle("text-[#5eb8ff]",t)})}function Ss(n){z("climate-event-badge").textContent=ki[n].label,document.querySelectorAll(".event-btn").forEach(e=>{e.className=e.dataset.event===n?"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-[#5eb8ff]/15 text-slate-100 border border-[#5eb8ff]/45 transition":"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-300 border border-blue-200/15 transition"})}function ar(n){z("btn-play-pause").innerHTML=n?R0:C0}function sr(n){const e=z("btn-lock-sun");e.className=n?"px-2 py-1 rounded-lg text-[11px] font-medium text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5"}function _c(n){const e=z("btn-toggle-perf");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function xc(n){const e=z("btn-toggle-labels");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function ys(n){const e=z("btn-dying-sun"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-[#f4b860]/50 bg-[#f4b860]/15 text-[#f4b860] transition flex items-center justify-center gap-1.5",t&&(t.textContent="Evolución solar activa")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-red-400/35 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Iniciar Muerte del Sol (500 a)"))}function Es(n){document.querySelectorAll(".experiment-card").forEach(e=>{const t=n!==null&&e.dataset.experiment===n;e.className=t?"experiment-card w-full text-left p-2.5 rounded-lg bg-[#f4b860]/12 border border-[#f4b860]/50 transition space-y-1":"experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1"})}function L0(n){const e=z("experiments-list");e.innerHTML="";for(const t of vc){const i=document.createElement("button");i.type="button",i.dataset.experiment=t.id,i.className="experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1";const r=document.createElement("div");r.className="flex items-center justify-between gap-2";const a=document.createElement("span");a.className="text-[9px] font-mono-tech uppercase tracking-wider text-[#f4b860]",a.textContent=t.tag;const s=document.createElement("span");s.className="text-[9px] font-mono-tech text-slate-400",s.textContent="Probar →",r.appendChild(a),r.appendChild(s);const o=document.createElement("div");o.className="text-[12px] font-semibold text-slate-100 leading-snug",o.textContent=t.title;const l=document.createElement("p");l.className="text-[10px] text-slate-300/85 leading-snug",l.textContent=t.description,i.appendChild(r),i.appendChild(o),i.appendChild(l),i.addEventListener("click",()=>{n.onRunExperiment(t.id)}),e.appendChild(i)}}function sa(n,e,t){n.classList.toggle("lg:flex",t),n.classList.toggle("lg:hidden",!t),e.className=t?"px-2 py-1 rounded-lg text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition":"px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-blue-300/10 transition"}function bs(n){const e=n==="explore";z("left-tab-explore").classList.toggle("hidden",!e),z("left-tab-lab").classList.toggle("hidden",e),z("btn-left-explore").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#f4b860] transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition",z("btn-left-lab").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#5eb8ff] transition"}function U0(){const n=document.querySelectorAll(".lab-accordion-trigger");n.forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.accordion;if(!t)return;const i=document.querySelector(`[data-accordion-body="${t}"]`),r=i!==null&&!i.classList.contains("hidden");n.forEach(a=>{const s=a.dataset.accordion;if(!s)return;const o=document.querySelector(`[data-accordion-body="${s}"]`),l=a.querySelector(".accordion-chevron"),c=s===t&&!r;o&&o.classList.toggle("hidden",!c),l&&l.classList.toggle("rotate-180",c)})})})}function D0(n){L0(n),U0(),z("btn-left-explore").addEventListener("click",()=>bs("explore")),z("btn-left-lab").addEventListener("click",()=>bs("lab")),z("btn-open-lab-from-explore").addEventListener("click",()=>bs("lab"));let e=!0,t=!0;const i=z("left-panel"),r=z("right-panel"),a=z("btn-toggle-left"),s=z("btn-toggle-right"),o=z("btn-toggle-hud"),l=()=>{const u=e||t;o.classList.toggle("text-slate-200",u),o.classList.toggle("text-[#5eb8ff]",!u)};a.addEventListener("click",()=>{e=!e,sa(i,a,e),l()}),s.addEventListener("click",()=>{t=!t,sa(r,s,t),l()});const c=()=>{const u=!(e||t);e=u,t=u,sa(i,a,u),sa(r,s,u),l()};o.addEventListener("click",c),z("btn-toggle-perf").addEventListener("click",()=>{n.onTogglePerf()}),z("btn-toggle-labels").addEventListener("click",()=>{n.onToggleLabels()}),window.addEventListener("keydown",u=>{const h=u.target;if(h&&(h.tagName==="INPUT"||h.tagName==="SELECT"||h.tagName==="TEXTAREA")||u.metaKey||u.ctrlKey||u.altKey)return;const f=u.key.toLowerCase();u.code==="Space"?(u.preventDefault(),n.onTogglePlayPause()):f==="1"?n.onSelectCameraMode(Xe.Earth):f==="2"?n.onSelectCameraMode(Xe.Inner):f==="3"?n.onSelectCameraMode(Xe.Solar):f==="f"?n.onToggleSunLock():f==="l"?n.onToggleLabels():f==="p"?n.onTogglePerf():f==="h"?c():f==="r"&&n.onResetSimulation()}),z("dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeMoonDistance(h)}),document.querySelectorAll(".dist-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.dist??"1.0");n.onChangeMoonDistance(h)})}),z("btn-collision-course").addEventListener("click",()=>n.onLaunchCollisionCourse()),z("mass-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyMass(h)}),z("radius-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyRadius(h)}),z("gravity-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeGravity(h)}),document.querySelectorAll(".body-preset").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.bodyPreset;h&&n.onApplyBodyPreset(h)})}),z("btn-reset-phys").addEventListener("click",()=>n.onResetPhysics()),z("sun-dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeSunDistance(h)}),document.querySelectorAll(".au-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.au??"1.0");n.onChangeSunDistance(h)})}),z("btn-eject-solar").addEventListener("click",()=>n.onEjectSolarOrbit()),z("btn-wd-hz").addEventListener("click",()=>n.onChangeSunDistance(.06)),z("btn-dying-sun").addEventListener("click",()=>n.onStartSolarDeath()),document.querySelectorAll(".event-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.event;h&&n.onSelectClimateScenario(h)})}),document.querySelectorAll(".cam-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.cam;h&&n.onSelectCameraMode(h)})}),z("btn-lock-sun").addEventListener("click",()=>n.onToggleSunLock()),z("btn-play-pause").addEventListener("click",()=>n.onTogglePlayPause()),z("time-scale-select").addEventListener("change",u=>{const h=u.currentTarget.value;n.onChangeTimeScale(h)}),z("speed-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);z("speed-val").textContent=`${h.toFixed(1)}×`,n.onChangeSpeed(h)}),z("btn-jump-decade").addEventListener("click",()=>n.onJumpDecade()),z("btn-reset").addEventListener("click",()=>n.onResetSimulation()),document.querySelectorAll(".tab-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.tab;h&&(Object.values(_a).forEach(f=>{z(`tab-${f}`).classList.toggle("hidden",f!==h)}),document.querySelectorAll(".tab-btn").forEach(f=>{f.className=f.dataset.tab===h?"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 border-b-2 border-[#5eb8ff] transition":"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition"}),n.onSelectTelemetryTab(h))})}),z("mobile-toggle-left").addEventListener("click",()=>{i.classList.toggle("hidden"),i.classList.toggle("flex"),r.classList.add("hidden"),r.classList.remove("flex")}),z("mobile-toggle-right").addEventListener("click",()=>{r.classList.toggle("hidden"),r.classList.toggle("flex"),i.classList.add("hidden"),i.classList.remove("flex")}),z("close-left-mobile").addEventListener("click",()=>{i.classList.add("hidden"),i.classList.remove("flex")}),z("close-right-mobile").addEventListener("click",()=>{r.classList.add("hidden"),r.classList.remove("flex")})}function I0(n){const e=z("perf-hud"),t=z("perf-fps"),i=z("perf-ram"),r=z("perf-cpu"),a=z("perf-gpu"),s=n.getContext(),o=s instanceof WebGL2RenderingContext,l=o?s.getExtension("EXT_disjoint_timer_query_webgl2"):null;let c=!0,u=performance.now(),h=0,f=0,m=0,_=null,g=!1,p=null;const d=()=>{if(!o||!l||!_||s.isContextLost())return;const M=s.getQueryParameter(_,s.QUERY_RESULT_AVAILABLE),x=s.getParameter(l.GPU_DISJOINT_EXT);if(M){if(!x){const v=s.getQueryParameter(_,s.QUERY_RESULT);Number.isFinite(v)&&v>=0&&(p=v/1e6)}s.deleteQuery(_),_=null}};return{beginFrame(M){f=performance.now(),h===0&&M>0&&(u=M),d()},beginGpuPass(){if(g=!1,!o||!l||_||s.isContextLost())return;const M=s.createQuery();M&&(s.beginQuery(l.TIME_ELAPSED_EXT,M),_=M,g=!0)},endGpuPass(){!o||!l||!g||s.isContextLost()||(s.endQuery(l.TIME_ELAPSED_EXT),g=!1)},endFrame(){var v;const M=performance.now();m+=Math.max(0,M-f),h++;const x=M-u;if(!(x<400)){if(c){const A=Math.round(h*1e3/Math.max(1,x));t.textContent=`${A}`,t.className=A>=50?"text-emerald-300 font-semibold":A>=30?"text-[#f4b860] font-semibold":"text-red-300 font-semibold";const w=performance.memory;w&&w.usedJSHeapSize>0?i.textContent=`${Math.round(w.usedJSHeapSize/1048576)} MB`:i.textContent="N/D";const R=m/Math.max(1,h),P=Math.min(100,Math.round(R/16.67*100));r.textContent=`${P}% (${R.toFixed(1)}ms)`,r.className=P>=80?"text-red-300 font-semibold":P>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold";const E=n.info.render.calls,S=n.info.render.triangles;if(p!==null){const T=Math.min(100,Math.round(p/16.67*100));a.textContent=`${T}% · ${E}c`,a.className=T>=80?"text-red-300 font-semibold":T>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold",(v=a.parentElement)==null||v.setAttribute("title",`GPU: ${p.toFixed(1)} ms (${T}% de 16.7 ms) · ${E} draw calls · ${(S/1e3).toFixed(1)}k tri`)}else a.textContent=`${E}c · ${(S/1e3).toFixed(1)}k tri`,a.className="text-slate-100"}u=M,h=0,m=0}},setVisible(M){c=M,e.classList.toggle("hidden",!c),e.classList.toggle("md:flex",c),c||e.classList.remove("flex")}}}function Mc(n){return`${n>=0?"+":""}${n.toFixed(1)} °C`}function or(n){return`${n>=0?"+":""}${Math.round(n)} °C`}function _o(n){const e=z("hdr-status-dot"),t=z("hdr-sim-state");n.solar.engulfed?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="ENGULLIDA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===we.RedGiant?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="GIGANTE ROJA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===we.PlanetaryNebula?(e.className="w-2 h-2 rounded-full bg-cyan-300 shrink-0",t.textContent="NEBULOSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none"):n.sun.phase===we.WhiteDwarf?(e.className="w-2 h-2 rounded-full bg-[#5eb8ff] shrink-0",t.textContent="ENANA BLANCA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#5eb8ff] leading-none"):n.sun.phase===we.Subgiant?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="SUBGIGANTE",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.status===be.Collided?n.climate.tempC>525?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="COLISIÓN",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.climate.lifeProb>=5?(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="RENACIMIENTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none"):(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="POST-IMPACTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.paused?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="PAUSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="EN VIVO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none")}function N0(n,e){const t=z("live-story-banner"),i=z("live-story-title"),r=z("live-story-text");let a="Planeta en equilibrio",s="Clima templado, océanos líquidos y órbita lunar estable.",o="border-l-emerald-400";if(n.solar.engulfed)a="Tierra y Luna engullidas",s="El radio de la Gigante Roja absorbió la órbita terrestre; observa el destino de Marte, Júpiter y Saturno.",o="border-l-red-400";else if(n.sun.phase===we.PlanetaryNebula)a="Nebulosa Planetaria",s="El Sol expulsa sus capas exteriores; todos los planetas sobrevivientes migran hacia afuera al caer la masa solar.",o="border-l-cyan-300";else if(n.sun.phase===we.WhiteDwarf)n.climate.lifeProb>=20?(a="Refugio junto a la Enana Blanca",s="La Tierra rescatada descongela sus océanos en la estrecha zona habitable (0.06 UA), aunque la marea solar arranca a la Luna.",o="border-l-emerald-400"):n.climate.liquidWater>=.15||n.climate.tempC>=5?(a="Océanos junto a la Enana Blanca",s=n.status===be.Collided?"La Tierra rescatada mantiene agua líquida en 0.06 UA; tras el impacto, la biosfera tarda siglos en recuperarse.":"La Tierra rescatada descongela sus océanos gracias al calor compacto de la Enana Blanca en 0.06 UA.",o="border-l-[#5eb8ff]"):n.climate.atmosphere>=.5?(a="Tierra rescatada congelada",s="Al alejarla durante la Gigante Roja conservó su atmósfera y hielo. Acércala a 0.06 UA para probar la zona habitable.",o="border-l-[#5eb8ff]"):(a="Enana Blanca fría",s="Queda un núcleo compacto de 0.55 M☉; el sistema solar sobreviviente queda congelado y en penumbra eterna.",o="border-l-[#5eb8ff]");else if(n.sun.phase===we.RedGiant)a="El Sol es una Gigante Roja",s=`Luminosidad ${Math.round(n.sun.luminositySolar)}× L☉ y masa ${n.sun.massSolar.toFixed(2)} M☉: las órbitas se expanden mientras los planetas interiores arden o son engullidos.`,o="border-l-red-400";else if(n.sun.phase===we.Subgiant)a="El Sol entra en Subgigante",s="El brillo solar sube con fuerza; los océanos terrestres empiezan a hervir y el viento estelar erosiona la atmósfera.",o="border-l-[#f4b860]";else if(n.status===be.Collided){const f=n.climate.tempC,m=n.collision.protoMoonProgress;f>525?(a="Océano de magma global",s=`La Luna formó un anillo incandescente; la Tierra brilla sobre 525 °C en ${n.solar.rAU.toFixed(2)} UA.`,o="border-l-red-400"):n.climate.lifeProb>=15?(a="Tierra renacida con Proto-Luna",s="La biosfera resurge sobre los océanos mientras el anillo se disipa y la Proto-Luna migra hacia afuera.",o="border-l-emerald-400"):n.climate.iceCover>=.25?(a=m>=.25?"Planeta helado con Proto-Luna":"Planeta helado con anillo",s="La corteza ya no emite luz roja; el vapor re-condensado se congela bajo un anillo rocoso fino.",o="border-l-[#5eb8ff]"):n.climate.liquidWater>=.15?(a=m>=.25?"Océanos primordiales y Proto-Luna":"Océanos primordiales estériles",s="El vapor retenido volvió a llover formando mares sobre basalto oscuro; una nueva luna orbita afuera.",o="border-l-[#5eb8ff]"):(a="Corteza basáltica oscura",s="Por debajo de 525 °C la incandescencia se apagó; el anillo se enfría a roca gris y polvo fino.",o="border-l-[#f4b860]")}else n.solar.escaped?(a="Tierra errante sin Sol",s="La radiación solar cae hacia cero y los océanos se congelan en el espacio.",o="border-l-[#5eb8ff]"):n.status===be.Ruptured?(a="La Luna escapó",s="Sin su satélite, el eje terrestre oscila y las estaciones se vuelven extremas.",o="border-l-[#f4b860]"):n.climate.tempC>65?(a="Invernadero desbocado",s="El calor extremo evapora los océanos y reduce la probabilidad de vida.",o="border-l-red-400"):n.climate.iceCover>.75?(a="Glaciación profunda",s="El hielo refleja la luz solar y atrapa a la Tierra en un frío severo.",o="border-l-[#5eb8ff]"):n.climate.event!==On.Normal?(a=`Escenario: ${ki[n.climate.event].label}`,s="Observa la gráfica de historial o pulsa +10a para ver la evolución climática.",o="border-l-[#f4b860]"):n.earthMass>=3?(a="Mundo tipo Supertierra",s="La alta gravedad retiene una atmósfera densa y acelera la órbita lunar.",o="border-l-[#5eb8ff]"):e.earthSurfaceGravityRel<.45?(a="Gravedad insuficiente",s="La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.",o="border-l-[#f4b860]"):n.status===be.Perturbed&&(a="Órbita lunar perturbada",s="La gravedad del Sol deforma la trayectoria de la Luna y amenaza con romperla.",o="border-l-[#f4b860]");t.className=`px-3.5 py-2.5 bg-blue-300/[0.05] border-b border-blue-200/15 border-l-2 ${o} space-y-0.5`,i.textContent=a,r.textContent=s;const l=z("lab-moon-hint");if(n.solar.engulfed)l.textContent="La Tierra y la Luna fueron absorbidas por la envoltura solar.";else if(n.status===be.Collided){const f=n.collision.protoMoonProgress;n.collision.postCollisionYears<25?l.textContent="Anillo lunar caliente enfriándose rápido hacia roca gris.":f>=.25?l.textContent=`Más allá del límite de Roche se agrupa una Proto-Luna (${Math.round(f*100)}%).`:l.textContent="Restos lunares enfriados formando un anillo rocoso cada vez más fino."}else n.status===be.Ruptured?l.textContent="La Luna superó la Esfera de Hill y se aleja de la Tierra.":n.sun.active&&n.sun.massSolar<.95?l.textContent="Al bajar la masa solar, la Esfera de Hill crece y retiene mejor a la Luna.":e.currentDistanceDL<.65?l.textContent="Muy cerca: mareas gigantes y riesgo alto de colisión.":e.hillOccupancyPct>55?l.textContent="Cerca del límite de Hill: el Sol puede arrancar la Luna de su órbita.":l.textContent="Órbita estable con mareas oceánicas regulares.";const c=z("lab-earth-hint"),u=e.earthSurfaceGravityRel;u<.45?c.textContent=`Gravedad ${u.toFixed(2)} g: demasiado baja, la atmósfera escapa al espacio.`:u>1.75?c.textContent=`Gravedad ${u.toFixed(2)} g: atmósfera muy densa y fuerte peso superficial.`:c.textContent=`Gravedad ${u.toFixed(2)} g: retiene bien una atmósfera habitable.`;const h=z("lab-sun-hint");if(n.solar.engulfed)h.textContent="La Tierra fue absorbida por la Gigante Roja. Pulsa Restaurar para reiniciar.";else if(n.sun.active){const f=Math.min(500,Math.round(n.sun.elapsedYears));h.textContent=`${Tc(n.sun.phase)} (${f}/500 a) · Masa ${n.sun.massSolar.toFixed(2)} M☉.`}else n.solar.escaped?h.textContent="Fuera de órbita solar: sin calor del Sol la superficie se congela.":n.solar.rAU<.85?h.textContent="Demasiado cerca del Sol: calor extremo y evaporación oceánica.":n.solar.rAU>1.38?h.textContent="Zona fría: la luz solar es débil y el agua tiende a congelarse.":h.textContent="Zona habitable: permite océanos líquidos estables."}function F0(n,e){const t=z("hdr-time");if(n.sun.epochYearOffset>0){const i=n.sun.epochYearOffset+n.sun.elapsedYears,r=Math.floor(i),a=Math.floor((i-r)*fe.SIDEREAL_YEAR_DAYS);t.textContent=`Año +${r.toLocaleString("es")} · Día ${a}`}else t.textContent=`Día ${Math.floor(n.daysElapsed).toLocaleString("es")} · Año ${e.yearsElapsed.toFixed(1)}`;_o(n)}function O0(n){const e=z("solar-status-pill");n.solar.engulfed?(e.textContent="Engullida",e.className="text-[9px] font-mono-tech text-red-300"):n.solar.escaped?(e.textContent="Escape",e.className="text-[9px] font-mono-tech text-red-300"):(e.textContent=`${n.solar.rAU.toFixed(2)} UA`,e.className="text-[9px] font-mono-tech text-emerald-300")}function B0(n,e){const t=n.climate,i=Math.round(t.lifeProb);z("clim-temp-val").textContent=n.solar.engulfed?"> 3,000 °C":Mc(t.tempC),z("clim-eq-temp").textContent=n.solar.engulfed?"Interior solar":`Eq. ${Mc(t.targetTempC)}`;const r=Math.max(0,Math.min(100,(t.tempC+120)/270*100));z("clim-temp-marker").style.left=`${r.toFixed(1)}%`,z("clim-flux").textContent=n.solar.engulfed?"Flujo solar: plasma":`Flujo solar: ${e.solarFlux>=10?Math.round(e.solarFlux):e.solarFlux.toFixed(2)}×`;let a="Templado Habitable",s="font-medium text-emerald-300";n.solar.engulfed?(a="Planeta Engullido",s="font-medium text-red-300"):n.status===be.Collided?t.tempC>525?(a="Océano de Magma",s="font-medium text-red-300"):t.lifeProb>=15?(a="Renacimiento Biológico",s="font-medium text-emerald-300"):t.iceCover>=.25?(a="Mundo Helado Estéril",s="font-medium text-[#5eb8ff]"):t.liquidWater>=.15?(a="Océano Primordial",s="font-medium text-[#5eb8ff]"):(a="Basalto Oscuro",s="font-medium text-slate-300"):t.tempC>525?(a="Roca Incandescente",s="font-medium text-red-300"):n.sun.phase===we.WhiteDwarf&&t.tempC<-100?(a=t.atmosphere>=.5?"Bola de Nieve Rescatada":"Roca Congelada Sin Aire",s="font-medium text-[#5eb8ff]"):t.tempC<-30?(a="Tierra Bola de Nieve",s="font-medium text-[#5eb8ff]"):t.tempC<2?(a="Glaciación Severa",s="font-medium text-[#5eb8ff]"):t.tempC>85?(a="Invernadero Desbocado",s="font-medium text-red-300"):t.tempC>38&&(a="Tierra Hipercálida",s="font-medium text-[#f4b860]");const o=z("clim-state-label");o.textContent=a,o.className=s;const l=i>=65?"text-emerald-300":i>=30?"text-[#f4b860]":"text-red-300",c=i>=65?"bg-emerald-400":i>=30?"bg-[#f4b860]":"bg-red-400",u=z("clim-life-val");u.textContent=`${i}%`,u.className=`text-lg font-semibold font-mono-tech ${l} leading-none`;const h=z("clim-life-bar");h.style.width=`${i}%`,h.className=`h-full rounded-full ${c} transition-all duration-300`,z("fac-temp").textContent=`${t.factors.temp}%`,z("fac-temp-bar").style.width=`${t.factors.temp}%`,z("fac-grav").textContent=`${t.factors.grav}%`,z("fac-grav-bar").style.width=`${t.factors.grav}%`,z("fac-tides").textContent=`${t.factors.tides}%`,z("fac-tides-bar").style.width=`${t.factors.tides}%`,z("fac-axial").textContent=`${t.factors.axial}%`,z("fac-axial-bar").style.width=`${t.factors.axial}%`,z("clim-ice-val").textContent=`${Math.round(t.iceCover*100)}%`,z("clim-water-val").textContent=`${Math.round(t.liquidWater*100)}%`,z("clim-atmo-val").textContent=`${t.atmosphere.toFixed(2)} atm`,z("clim-axial-val").textContent=`${Math.round(t.axialStability*100)}%`;let f="Ecosistemas estables con océanos líquidos y clima moderado.";if(n.solar.engulfed?f="Al estar demasiado cerca del Sol, la Tierra cayó dentro de la fotosfera de la Gigante Roja y se vaporizó junto con la Luna.":n.sun.phase===we.WhiteDwarf?t.lifeProb>=20?f="En 0.06 UA alrededor de la Enana Blanca, la Tierra rescatada mantiene agua líquida gracias al calor compacto, aunque pierde estabilidad lunar por la Esfera de Hill.":t.liquidWater>=.15||t.tempC>=5?f=n.status===be.Collided?"Los océanos volvieron a ser líquidos bajo la Enana Blanca, pero la biosfera aún se está recuperando tras el impacto lunar.":"En la zona habitable de la Enana Blanca el agua líquida persiste gracias a la atmósfera que salvaste durante la Gigante Roja.":t.atmosphere>=.5?f="Al evitar la radiación extrema de la Gigante Roja, la Tierra conservó su atmósfera y océanos congelados. Prueba acercarla a 0.06 UA.":f="Tras perder su atmósfera y océanos durante la Gigante Roja, la Tierra orbita como un mundo helado y oscuro.":n.sun.phase===we.PlanetaryNebula?f="El superviento solar expulsa la atmósfera residual mientras la luz cae abruptamente y la corteza se enfría.":n.sun.phase===we.RedGiant&&t.tempC>525?f="La radiación extrema de la Gigante Roja funde parte de la corteza y arrasa la atmósfera pese a que la órbita se expande.":n.status===be.Collided?t.tempC>525?f="Por encima de 525 °C (punto de Draper) la lava emite luz roja visible. La gravedad retiene una atmósfera densa de vapor y CO2.":t.lifeProb>=15?f="La vida microbiana y vegetal vuelve a colonizar continentes y océanos bajo la Proto-Luna mientras el anillo residual se desvanece.":t.iceCover>=.25?f="Bajo 525 °C desaparece la incandescencia; el vapor retenido se congela sobre el basalto oscuro mientras el anillo se adelgaza.":t.liquidWater>=.15?f=t.factors.temp>=50&&t.factors.grav>=50?"La habitabilidad física ya se recuperó, pero el planeta sigue estéril: el renacimiento biológico inicia tras ~1,500 años.":"El vapor de agua volvió a condensarse en océanos oscuros estériles.":f="La corteza ya se enfrió bajo 525 °C y se ve negra/gris sin brillo rojo, envuelta por vapor residual y un anillo de roca gris.":n.solar.escaped?f="Al perder al Sol, la Tierra se congela hacia el cero absoluto; solo sobreviviría vida microbiana en fosas geotérmicas profundas.":t.iceCover>.75?f="Retroalimentación hielo-albedo: los glaciares reflejan la luz solar atrapando al planeta en una Era de Hielo profunda.":t.tempC>65?f="La evaporación acelerada dispara el efecto invernadero, hirviendo los océanos y reduciendo drásticamente la habitabilidad.":n.status===be.Ruptured?f="Sin su satélite estabilizador, el eje terrestre oscila de forma caótica a lo largo de décadas, generando estaciones extremas.":t.atmosphere<.35&&(f="La baja gravedad superficial permite el escape atmosférico al espacio, desprotegiendo el agua líquida."),z("clim-summary").textContent=f,!z("tab-climate").classList.contains("hidden")){const m=z("climate-chart");lu(m,n);const _=t.history,g=z("clim-chart-span");if(_.length>=2){const p=_[0].years,d=_[_.length-1].years;g.textContent=`${p.toFixed(1)}–${d.toFixed(1)}a`}else _.length===1?g.textContent=`${_[0].years.toFixed(1)}a`:g.textContent="0.0a"}}function z0(n,e){const t=z("orb-status-badge"),i=z("collision-card"),r=z("coll-desc"),a=n.status===be.Collided,s=e.hasActiveSatellite&&!n.solar.engulfed;if(n.solar.engulfed)i.classList.add("hidden"),t.textContent="Engullida por el Sol",t.className="text-[11px] font-medium text-red-300";else if(a){const u=n.collision.protoMoonProgress,h=n.climate.tempC>525;t.textContent=n.climate.lifeProb>=15?"Renacida + Proto-Luna":s?"Tierra + Proto-Luna":"Tierra + Anillo",t.className=n.climate.lifeProb>=15?"text-[11px] font-medium text-emerald-300":"text-[11px] font-medium text-[#f4b860]",i.classList.remove("hidden"),i.className=h?"px-3.5 py-3 bg-red-500/10 border-l-2 border-red-400 space-y-1":"px-3.5 py-3 bg-blue-300/[0.06] border-l-2 border-[#f4b860] space-y-1",z("coll-vel").textContent=`Velocidad: ${n.collision.impactVelocityKmS.toFixed(1)} km/s`,z("coll-energy").textContent=`Energía: ${n.collision.energyJoules.toExponential(2)} J (${n.collision.chicxulubEquivalent.toExponential(1)}× Chicxulub)`,z("coll-age").textContent=u>=.02?`Tras impacto: ${Math.round(n.collision.postCollisionYears).toLocaleString("es")} a · Proto-Luna ${Math.round(u*100)}%`:`Tras el impacto: ${n.collision.postCollisionYears.toFixed(1)} años`,r.textContent=h?"La Tierra sigue en su órbita solar como océano de magma bajo un anillo caliente recién formado.":n.climate.lifeProb>=15?"El anillo residual se disipa lentamente mientras la Proto-Luna se aleja por fricción de marea y estabiliza el eje.":s?"La Proto-Luna ya orbita fuera del límite de Roche generando mareas reales y alejándose gradualmente.":"La corteza ya se enfrió bajo 525 °C; los restos lunares orbitan como anillo rocoso cada vez más plano."}else i.classList.add("hidden"),n.status===be.Ruptured?(t.textContent="Órbita rota",t.className="text-[11px] font-medium text-red-300"):n.status===be.Perturbed?(t.textContent="Perturbada",t.className="text-[11px] font-medium text-[#f4b860]"):n.sun.active&&n.sun.massSolar<.98?(t.textContent=`Expandiendo (${n.solar.rAU.toFixed(2)} UA)`,t.className="text-[11px] font-medium text-[#f4b860]"):(t.textContent="Estable",t.className="text-[11px] font-medium text-emerald-300");z("orb-dist-now").textContent=n.solar.engulfed?"--":s?`${e.currentDistanceDL.toFixed(2)}× DL`:"Anillo",z("orb-dist-km").textContent=n.solar.engulfed?"Vaporizada":s?`${Math.round(e.currentDistanceKm).toLocaleString("es")} km`:`Anillo ${Math.round(n.collision.ringRemaining*100)}%`,z("orb-hill-pct").textContent=s?`${e.hillOccupancyPct.toFixed(1)}%`:"--",z("orb-hill-km").textContent=n.solar.engulfed?"Sin esfera activa":`R_Hill: ${(e.hillRadiusKm/1e6).toFixed(2)}M km`;const o=n.solar.engulfed?0:e.tidalMultiplier;z("orb-tide").textContent=`${o>=100?Math.round(o):o.toFixed(1)}× Luna`,z("orb-tide-desc").textContent=o>40?"Fricción geológica extrema":o>6?"Megamareas continentales":o<.2?"Sin mareas lunares":"Mareas moderadas",z("orb-period").textContent=n.status===be.Ruptured||!s?"Sin órbita":e.orbitalPeriodDays<2?`${(e.orbitalPeriodDays*24).toFixed(1)} h`:`${e.orbitalPeriodDays.toFixed(1)} días`,z("orb-bary").textContent=s?`Baricentro: ${e.barycenterOffsetKm<1e3?`${Math.round(e.barycenterOffsetKm)} km`:`${(e.barycenterOffsetKm/1e3).toFixed(1)}k km`}`:"Sin satélite";const l=e.earthSurfaceGravityRel,c=e.moonSurfaceGravityRel;z("phys-earth-g").textContent=`${(l*fe.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${l.toFixed(2)} g)`,z("phys-earth-dens").textContent=`${e.earthDensityGcm3.toFixed(2)} g/cm³`,z("phys-moon-label").textContent=e.satelliteLabel,z("phys-moon-g").textContent=s?`${(c*fe.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${c.toFixed(2)} g)`:"--",z("phys-moon-dens").textContent=s?`${e.moonDensityGcm3.toFixed(2)} g/cm³`:"--"}function As(n){if(n.engulfed)return{text:"Engullido",className:"font-mono-tech text-red-300"};if(n.ejected)return{text:"Expulsado",className:"font-mono-tech text-red-300"};const e=Math.hypot(n.xAU,n.zAU);return n.closeEncounters>0||n.eccentricity>.04?{text:`Desviado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:n.eccentricity>.015?{text:`Perturbado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:{text:`${e.toFixed(2)} UA · e=${n.eccentricity.toFixed(3)}`,className:"font-mono-tech text-[#5eb8ff]"}}function H0(n,e){const t=n.sun,i=z("sys-sun-phase");i.textContent=Tc(t.phase),i.className=t.phase===we.RedGiant?"text-[11px] font-medium text-red-300":t.phase===we.PlanetaryNebula?"text-[11px] font-medium text-cyan-200":t.phase===we.WhiteDwarf?"text-[11px] font-medium text-[#5eb8ff]":"text-[11px] font-medium text-[#f4b860]";const r=t.luminositySolar>=10?`${Math.round(t.luminositySolar)}×`:t.luminositySolar<.05?`${t.luminositySolar.toFixed(3)}×`:`${t.luminositySolar.toFixed(1)}×`,a=t.active?` · ${Math.min(500,Math.round(t.elapsedYears))}/500 a`:"";z("sys-sun-metrics").textContent=`${t.massSolar.toFixed(2)} M☉ · ${r} L☉ · R ${t.visualRadiusAU.toFixed(2)} UA${a}`;let s="Estrella estable fusionando hidrógeno en su núcleo.";t.phase===we.Subgiant?s="El hidrógeno central se agota y la fotosfera empieza a expandirse.":t.phase===we.RedGiant?s="Envoltura roja gigante perdiendo masa: expande las órbitas y engulle planetas interiores.":t.phase===we.PlanetaryNebula?s="Las capas exteriores se desprenden como gas luminoso dejando el núcleo expuesto.":t.phase===we.WhiteDwarf&&(s="Remanente estelar denso y tenue enfriándose lentamente en el centro del sistema."),z("sys-sun-desc").textContent=s;const o=e.planetaryPullFactor;z("sys-total-mass").textContent=`${e.totalMass.toFixed(2)} M⊕`,z("sys-jupiter-ratio").textContent=`${e.jupiterMassPct.toFixed(2)}% de Júpiter · ${e.sunMassPct.toFixed(4)}% del Sol`;const l=n.solarPlanets.find(g=>g.name==="Mercurio");if(l){const g=As(l),p=z("imp-mercury-pull");p.textContent=g.text,p.className=g.className,z("imp-mercury-desc").textContent=l.engulfed?"Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.":l.ejected?"Un encuentro cercano expulsó a Mercurio del Sistema Solar.":`Temp. aprox.: ${or(l.estimatedTempC)}. Órbita N-cuerpos activa.`}const c=n.solarPlanets.find(g=>g.name==="Venus");if(c){const g=As(c),p=z("imp-venus-pull");p.textContent=g.text,p.className=g.className,z("imp-venus-desc").textContent=c.engulfed?"Pese a expandirse levemente, Venus fue engullido por la Gigante Roja.":c.ejected?"Un encuentro cercano lanzó a Venus fuera de su órbita solar.":c.closeEncounters>0?`${c.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${or(c.estimatedTempC)}. Física N-cuerpos activa.`}const u=n.solarPlanets.find(g=>g.name==="Marte");if(u){const g=As(u),p=z("imp-mars-pull");p.textContent=g.text,p.className=g.className;const d=u.estimatedTempC,M=t.active&&d>=-5&&d<=55?" · Zona templada temporal: sus casquetes se descongelan.":t.phase===we.WhiteDwarf?" · Congelado bajo la Enana Blanca.":"";z("imp-mars-desc").textContent=u.engulfed?"Absorbido por el Sol en expansión.":u.ejected?"Un encuentro cercano lanzó a Marte hacia el espacio exterior.":u.closeEncounters>0?`${u.closeEncounters} encuentro(s) cercano(s) modificaron su excentricidad (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${or(d)}${M}`}const h=n.solarPlanets.find(g=>g.name==="Júpiter"),f=n.solarPlanets.find(g=>g.name==="Saturno"),m=z("imp-jup-status"),_=z("imp-jup-desc");if(h&&f){const g=Math.hypot(h.xAU,h.zAU),p=Math.hypot(f.xAU,f.zAU),d=Math.round(t.saturnRingIntegrity*100);if(t.active&&t.massSolar<.98){m.textContent="Expandiendo órbitas",m.className="font-mono-tech text-[#f4b860]";const M=t.phase===we.RedGiant&&t.luminositySolar>40?" Europa y Encélado se descongelan temporalmente.":t.phase===we.WhiteDwarf?" Sus lunas heladas vuelven a congelarse.":"";_.textContent=`Júpiter en ${g.toFixed(2)} UA (${or(h.estimatedTempC)}) · Saturno en ${p.toFixed(2)} UA (${or(f.estimatedTempC)}). Hielo en anillos de Saturno: ${d}%.${M}`}else m.textContent="Estables",m.className="font-mono-tech text-emerald-300",_.textContent=`Júpiter (${g.toFixed(2)} UA, 318 M⊕) y Saturno (${p.toFixed(2)} UA) integran sus órbitas vía RK4. Anillos de Saturno: ${d}%.`}z("imp-asteroids").textContent=`${n.asteroidsDeflected} desvíos`}function G0(n,e){const t=e.phase,i=z("sky-phase-badge");if(n.solar.engulfed)i.textContent="Sin cielo · Engullida",z("sky-ang-size").textContent="--",z("sky-deg").textContent="En el interior solar",z("sky-brightness").textContent="Plasma",z("sky-bright-max").textContent="Tierra vaporizada",z("sky-desc").textContent="La Tierra y la Luna dejaron de existir al quedar dentro de la Gigante Roja.";else if(i.textContent=e.hasActiveSatellite?`${t.name} · ${t.illumPct}%`:t.name,n.status===be.Collided&&!e.hasActiveSatellite)z("sky-ang-size").textContent="Anillo",z("sky-deg").textContent="Arco en el horizonte",z("sky-brightness").textContent=n.collision.postCollisionYears<25?"Resplandor ígneo":"Brillo rocoso",z("sky-bright-max").textContent=`Densidad ${Math.round(n.collision.ringRemaining*100)}%`,z("sky-desc").textContent="En lugar de la Luna, un enorme anillo de escombros cruza el cielo, enfriándose de naranja incandescente a polvo gris.";else{const r=e.liveBrightnessMultiplier,a=e.fullBrightnessMultiplier;z("sky-ang-size").textContent=`${e.angularSizeMultiplier.toFixed(2)}× Luna`,z("sky-deg").textContent=`${e.angularSizeDegrees.toFixed(2)}° en el cielo`,z("sky-brightness").textContent=r<.05?"Noche oscura":`${r>=100?Math.round(r):r.toFixed(1)}× Luna`,z("sky-bright-max").textContent=`Máx. llena: ${a>=100?Math.round(a):a.toFixed(1)}×`;const s=n.sun.phase===we.RedGiant?"La Gigante Roja tiñe el cielo de carmesí y multiplica el brillo reflejado sobre la Luna.":n.sun.phase===we.WhiteDwarf?"Bajo la tenue Enana Blanca, incluso la Luna llena se vuelve casi invisible en una noche perpetua.":n.status===be.Collided?`Anillo residual (${Math.round(n.collision.ringRemaining*100)}%) y Proto-Luna en fase ${t.name.toLowerCase()} (${t.illumPct}%), ocupando ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`:n.status===be.Ruptured?"Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.":t.isSolarEclipse?"Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.":`Fase ${t.name.toLowerCase()} (${t.illumPct}%): la Luna a ${e.currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`;z("sky-desc").textContent=s}if(!z("tab-sky").classList.contains("hidden")){const r=z("sky-canvas");fu(r,n,e)}}function k0(n,e){F0(n,e),N0(n,e),O0(n),B0(n,e),z0(n,e),H0(n,e),G0(n,e)}const V0=Object.freeze({[et.Info]:"border-l-[#5eb8ff]",[et.Warn]:"border-l-[#f4b860]",[et.Danger]:"border-l-red-400"});function ht(n,e=et.Info){const t=document.getElementById("toast-container");if(!t)return;const i=document.createElement("div");i.className=`toast-enter px-3.5 py-2 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${V0[e]} text-slate-100 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`,i.textContent=n,t.appendChild(i),window.setTimeout(()=>{i.style.transition="opacity 0.3s ease",i.style.opacity="0",window.setTimeout(()=>i.remove(),320)},3200)}function W0(){const n=z("canvas-container"),e=pu(),t=x0(n,e.climate.iceCover),i=A0(z("labels-overlay")),r=Qg(t.scene),a=y0(),s=I0(t.renderer);let o=performance.now(),l=0,c=0,u=!1,h=!0;const f=()=>{k0(e,Vo(e))},m=()=>{e.activeExperimentId!==null&&(e.activeExperimentId=null,Es(null))},_=T=>{T===we.Subgiant?ht("El Sol entra en fase Subgigante: su brillo empieza a aumentar.",et.Warn):T===we.RedGiant?ht("Gigante Roja: el Sol se expande, pierde masa y altera las órbitas.",et.Danger):T===we.PlanetaryNebula?ht("Nebulosa Planetaria: el Sol expulsa sus capas exteriores.",et.Info):T===we.WhiteDwarf&&(aa(!0),ht("Enana Blanca: ahora puedes acercar la Tierra hasta 0.05 UA para probar su zona habitable.",et.Info))},g=T=>{for(const D of T)D.type==="engulfed"?ht(`El Sol en fase de Gigante Roja engulló a ${D.planetName}.`,et.Danger):D.type==="ejected"?ht(`La gravedad alteró tanto la órbita que ${D.planetName} salió expulsado del Sistema Solar.`,et.Danger):ht(`Encuentro cercano: la Tierra perturbó la órbita de ${D.planetName}.`,et.Warn)},p=()=>{e.cameraMode===Xe.Earth&&A(Xe.Inner),f(),ht("La Gigante Roja engulló a la Tierra y a la Luna.",et.Danger)},d=()=>{if(m(),e.sun.active){ht("La evolución solar ya está en marcha.",et.Info);return}e.sun.active=!0,e.sun.epochYearOffset=jo,e.paused=!1,(e.timeScale===Ct.Days||e.timeScale===Ct.Months)&&(e.timeScale=Ct.Decades),e.speedMultiplier<1.5&&(e.speedMultiplier=1.5),e.cameraMode===Xe.Earth&&A(Xe.Inner),ar(!1),ia(e),ys(!0),f(),ht("Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).",et.Warn)},M=T=>{e.status!==be.Collided&&(e.status=be.Collided,e.collision=Uu(e,T),Pu(e),E0(t,a,e.earthRadius),Ri(t,e),f(),ht("Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.",et.Danger))},x=()=>{mc(t,a,e),fc(t);const T=wu(e);T.collided&&M(T.impactVelocityKmPerDay)},v=T=>{Iu(e,T),_s(t)},A=T=>{e.cameraMode=T,T!==Xe.Earth&&e.cam.lockToSun&&(e.cam.lockToSun=!1,sr(!1)),e.cam.targetDistance=yu[T].computeTargetDistance(e.initialDistanceDL,He.LUNAR_DISTANCE_TO_UNITS),P0(T)},w=()=>{if(e.solar.engulfed){ht("La Tierra fue engullida por el Sol.",et.Info);return}!e.cam.lockToSun||e.cameraMode!==Xe.Earth?(e.cam.lockToSun=!0,e.cam.yaw=.28,e.cam.pitch=.14,e.cameraMode!==Xe.Earth&&A(Xe.Earth),sr(!0),ht("Cámara fijada hacia el Sol desde la Tierra. Arrastra para ajustar el ángulo.",et.Info)):(e.cam.yaw=e.earthHelioAngle+Math.PI/2+e.cam.yaw,e.cam.lockToSun=!1,sr(!1),ht("Cámara libre restaurada.",et.Info))},R=()=>{const D=10*fe.SIDEREAL_YEAR_DAYS,B=120,G=D/B;e.daysElapsed+=D;const X=new Map;let W=null,Y=!1;for(let O=0;O<B;O++){const Q=Ko(e,G);Q.phaseChangedTo&&(W=Q.phaseChangedTo),Zo(e,G).engulfedNow&&(Y=!0);const ce=tl(e,G);for(const Me of ce)(Me.type==="engulfed"||Me.type==="ejected"||!X.has(Me.planetName))&&X.set(Me.planetName,Me.type);$o(e,G,!0)}if(W&&_(W),Y&&p(),g(Array.from(X,([O,Q])=>({planetName:O,type:Q}))),!e.solar.engulfed&&e.status!==be.Collided){const O=Ta(e),Q=Math.max(fe.LUNAR_DISTANCE_KM*.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)),ie=2*Math.PI*Math.sqrt(Math.pow(Q,3)/Math.max(1e6,O)),ce=e.status===be.Ruptured?24:Math.min(30,D%Math.max(5,ie)),Me=Xo(e,ce);Me.collided?M(Me.impactVelocityKmPerDay):Me.rupturedNow&&ht("La Luna escapó de la Esfera de Hill.",et.Danger)}_s(t),Ri(t,e),f(),ht(`Salto +10 años · Temp: ${e.climate.tempC.toFixed(1)} °C · Vida: ${Math.round(e.climate.lifeProb)}%`,et.Info)},P=()=>{gc(e),pc(t),ar(e.paused),ia(e),Ss(e.climate.event),vs(e.sunInitialDistanceAU),ra(e.initialDistanceDL),na(e),Es(null),ys(!1),aa(!1),e.cam.lockToSun=!1,sr(!1),rr(t,e),v(1),x(),A(Xe.Earth),go(t,e),Ri(t,e),t.earthSystemGroup.visible=!0,f(),ht("Todo restaurado a condiciones iniciales.",et.Info)},E=T=>{const D=vc.find(B=>B.id===T);D&&(gc(e),pc(t),mc(t,a,e),_s(t),fc(t),e.activeExperimentId=D.id,e.timeScale=D.timeScale,e.speedMultiplier=D.speedMultiplier,e.paused=!1,D.moonDistanceDL!==void 0&&(e.initialDistanceDL=D.moonDistanceDL),D.earthMass!==void 0&&(e.earthMass=D.earthMass),D.earthRadius!==void 0&&(e.earthRadius=D.earthRadius),D.sunDistanceAU!==void 0&&(e.sunInitialDistanceAU=D.sunDistanceAU),D.climateScenario!==void 0&&(e.climate.event=D.climateScenario,e.climate.eventAgeYears=0),v(e.sunInitialDistanceAU),x(),D.launchCollision&&qo(e),D.ejectSolar&&Jo(e),D.startSolarDeath&&(e.sun.active=!0,e.sun.epochYearOffset=jo),ia(e),ar(!1),Ss(e.climate.event),vs(e.sunInitialDistanceAU),ra(e.initialDistanceDL),na(e),Es(D.id),ys(!!D.startSolarDeath),aa(!1),rr(t,e),A(D.cameraMode),go(t,e),Ri(t,e),f(),ht(`Experimento activo: ${D.title}`,D.launchCollision||D.ejectSolar?et.Warn:et.Info))};n0(t.renderer.domElement,t.camera,t.renderer,e),D0({onRunExperiment:E,onChangeMoonDistance:T=>{m(),e.initialDistanceDL=T,ra(T),x(),f()},onLaunchCollisionCourse:()=>{m(),e.status===be.Collided&&x(),qo(e),e.paused=!1,ar(!1),_o(e),ht("Rumbo de colisión activado: la Tierra y la Luna en trayectoria de impacto.",et.Danger)},onChangeBodyMass:T=>{m(),e.earthMass=T,z("mass-val").textContent=`${T.toFixed(2)} M⊕`,f()},onChangeBodyRadius:T=>{m(),e.earthRadius=T,z("radius-val").textContent=`${T.toFixed(2)} R⊕`,rr(t,e);const D=Math.hypot(e.rel.x,e.rel.y,e.rel.z);e.status!==be.Collided&&D<=vo(e)&&M(Math.hypot(e.rel.vx,e.rel.vy,e.rel.vz)),f()},onChangeGravity:T=>{m(),e.gravityMultiplier=T,z("gravity-val").textContent=`${T.toFixed(2)}× G`,f()},onApplyBodyPreset:T=>{m();const D=Su[T];e.earthMass=D.mass,e.earthRadius=D.radius,na(e),rr(t,e),f()},onResetPhysics:P,onChangeSunDistance:T=>{m(),e.sunInitialDistanceAU=T,vs(T),v(T),f()},onEjectSolarOrbit:()=>{m(),Jo(e),A(Xe.Inner),ht("Impulso hiperbólico aplicado: la Tierra abandona la órbita solar.",et.Danger)},onStartSolarDeath:d,onSelectClimateScenario:T=>{m(),e.climate.event=T,e.climate.eventAgeYears=0,Ss(T),ht(`Escenario climático: ${ki[T].label}. Usa +10a o acelera el tiempo para ver su evolución.`,et.Info)},onSelectCameraMode:A,onToggleSunLock:w,onTogglePlayPause:()=>{e.paused=!e.paused,ar(e.paused),_o(e)},onChangeTimeScale:T=>{e.timeScale=T},onChangeSpeed:T=>{e.speedMultiplier=T},onJumpDecade:R,onResetSimulation:P,onSelectTelemetryTab:T=>{if(T===_a.Sky){const D=z("sky-canvas");fu(D,e,Vo(e))}else if(T===_a.Climate){const D=z("climate-chart");lu(D,e)}},onToggleLabels:()=>{e.showLabels=!e.showLabels,xc(e.showLabels)},onTogglePerf:()=>{h=!h,s.setVisible(h),_c(h)}});const S=T=>{if(u)return;c=requestAnimationFrame(S),s.beginFrame(T);const D=Math.min(.05,Math.max(.001,(T-o)/1e3));if(o=T,!e.paused){const B=Eu[e.timeScale],G=B.baseDaysPerSecond*e.speedMultiplier*D;e.daysElapsed+=G;const X=Ko(e,G);X.phaseChangedTo&&_(X.phaseChangedTo);const W=Zo(e,G);if(W.engulfedNow?p():W.escapedNow&&ht("La Tierra salió de la órbita solar y se aleja al espacio interestelar.",et.Danger),$o(e,G,B.isFastForward),g(tl(e,G)),!e.solar.engulfed&&e.status!==be.Collided){const Y=B.isFastForward?Math.min(G,8):G,O=Xo(e,Y);O.collided?M(O.impactVelocityKmPerDay):O.rupturedNow&&ht("La Luna escapó de la Esfera de Hill.",et.Danger)}e.asteroidsDeflected+=e0(r,e,G),Ri(t,e)}b0(a,e,D),M0(t,e),t0(t,e),s.beginGpuPass(),t.renderer.render(t.scene,t.camera),s.endGpuPass(),T0(i,t,a,e),l++,l%5===0&&f(),s.endFrame()};return v(1),ia(e),ra(e.initialDistanceDL),na(e),rr(t,e),x(),A(Xe.Earth),e.cam.lockToSun=!1,sr(!1),aa(!1),xc(e.showLabels),_c(h),s.setVisible(h),Ri(t,e),f(),o=performance.now(),c=requestAnimationFrame(S),()=>{u||(u=!0,cancelAnimationFrame(c),t.renderer.dispose(),n.innerHTML="")}}let ga;try{ga=W0()}catch(n){console.error("Error al iniciar la simulación:",n),ht("Ocurrió un error al inicializar la escena 3D.",et.Danger)}window.addEventListener("pagehide",()=>{ga==null||ga()});
