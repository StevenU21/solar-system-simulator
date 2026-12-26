(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();var Ae=(n=>(n.Stable="stable",n.Perturbed="perturbed",n.Ruptured="ruptured",n.Collided="collided",n))(Ae||{}),ke=(n=>(n.Earth="earth",n.Inner="inner",n.Solar="solar",n))(ke||{}),Mt=(n=>(n.Days="days",n.Months="months",n.Years="years",n.Decades="decades",n))(Mt||{}),On=(n=>(n.Normal="normal",n.IceAge="ice_age",n.HotEarth="hot_earth",n.Winter="winter",n))(On||{}),qe=(n=>(n.Info="info",n.Warn="warn",n.Danger="danger",n))(qe||{}),xa=(n=>(n.Climate="climate",n.Orbit="orbit",n.Planets="planets",n.Sky="sky",n))(xa||{}),ca=(n=>(n.Mars="mars",n.Earth="earth",n.Super="super",n))(ca||{}),Re=(n=>(n.MainSequence="main_sequence",n.Subgiant="subgiant",n.RedGiant="red_giant",n.PlanetaryNebula="planetary_nebula",n.WhiteDwarf="white_dwarf",n))(Re||{});const ti=Object.freeze([Object.freeze({name:"Mercurio",au:.39,periodDays:87.97,visualRadius:.72,colorHex:11051678,initialAngle:.9,massEarthUnits:.055,isInnerNBody:!0}),Object.freeze({name:"Venus",au:.72,periodDays:224.7,visualRadius:1.25,colorHex:16569165,initialAngle:2.4,massEarthUnits:.815,isInnerNBody:!0}),Object.freeze({name:"Marte",au:1.52,periodDays:686.98,visualRadius:.92,colorHex:16347926,initialAngle:-.7,massEarthUnits:.107,isInnerNBody:!0}),Object.freeze({name:"Júpiter",au:2.85,periodDays:4332.59,visualRadius:3.85,colorHex:14251782,initialAngle:1.1,massEarthUnits:317.8,isInnerNBody:!1}),Object.freeze({name:"Saturno",au:4.15,periodDays:10759.22,visualRadius:3.15,colorHex:15381256,initialAngle:-2.1,massEarthUnits:95.16,isInnerNBody:!1,hasRings:!0})]),Xi=Object.freeze({[On.Normal]:Object.freeze({label:"Equilibrio",thermalForcingK:0,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.IceAge]:Object.freeze({label:"Era de Hielo",thermalForcingK:-19.5,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.HotEarth]:Object.freeze({label:"Tierra Caliente",thermalForcingK:42,atmosphereMultiplier:1.35,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[On.Winter]:Object.freeze({label:"Invierno Global",thermalForcingK:-24,atmosphereMultiplier:1,decayYears:18,dustAlbedoBoost:.3,visualDustIntensity:1})}),Cu=Object.freeze({[ca.Mars]:Object.freeze({mass:.11,radius:.53}),[ca.Earth]:Object.freeze({mass:1,radius:1}),[ca.Super]:Object.freeze({mass:4.5,radius:1.55})}),Pu=Object.freeze({[ke.Earth]:Object.freeze({computeTargetDistance:(n,e)=>Math.max(20,n*e*2.5)}),[ke.Inner]:Object.freeze({computeTargetDistance:()=>235}),[ke.Solar]:Object.freeze({computeTargetDistance:()=>540})}),Uu=Object.freeze({[Mt.Days]:Object.freeze({baseDaysPerSecond:5,isFastForward:!1}),[Mt.Months]:Object.freeze({baseDaysPerSecond:30,isFastForward:!1}),[Mt.Years]:Object.freeze({baseDaysPerSecond:365.25,isFastForward:!0}),[Mt.Decades]:Object.freeze({baseDaysPerSecond:1826.25,isFastForward:!0})}),Rc=Object.freeze([Object.freeze({id:"moon_impact",tag:"Impacto",title:"¿Y si la Luna cae a la Tierra?",description:"Lanza la Luna contra la Tierra y observa nacer un planeta de magma con anillo.",cameraMode:ke.Earth,timeScale:Mt.Days,speedMultiplier:1,launchCollision:!0}),Object.freeze({id:"dying_sun",tag:"Estrella",title:"¿Y si el Sol muere?",description:"Observa 500 años de Gigante Roja, Nebulosa Planetaria y Enana Blanca en todo el sistema.",cameraMode:ke.Inner,timeScale:Mt.Decades,speedMultiplier:2,startSolarDeath:!0}),Object.freeze({id:"intruder_star",tag:"Caos N-Cuerpos",title:"¿Y si pasa una estrella intrusa?",description:"Una estrella de 0.75 M☉ cruza el sistema y desordena las órbitas de todos los planetas.",cameraMode:ke.Solar,timeScale:Mt.Months,speedMultiplier:1.5,launchIntruderStar:!0}),Object.freeze({id:"lose_moon",tag:"Órbita",title:"¿Y si perdemos la Luna?",description:"Aleja la Luna al límite de Hill hasta que el Sol la arranque de su órbita.",cameraMode:ke.Earth,timeScale:Mt.Months,speedMultiplier:1.4,moonDistanceDL:3.25}),Object.freeze({id:"venus_orbit",tag:"Calor",title:"¿Y si orbitáramos como Venus?",description:"Acerca la Tierra a 0.72 UA: hierven los océanos y puede perturbar a Venus.",cameraMode:ke.Earth,timeScale:Mt.Years,speedMultiplier:1.2,sunDistanceAU:.72}),Object.freeze({id:"rogue_earth",tag:"Escape",title:"¿Y si salimos del Sistema Solar?",description:"Expulsa la Tierra al espacio interestelar y mira cómo se congela sin Sol.",cameraMode:ke.Inner,timeScale:Mt.Years,speedMultiplier:1,ejectSolar:!0}),Object.freeze({id:"ice_age",tag:"Clima",title:"¿Y si vuelve la Era de Hielo?",description:"Activa el enfriamiento global y observa cómo el hielo avanza hacia el ecuador.",cameraMode:ke.Earth,timeScale:Mt.Years,speedMultiplier:1.4,climateScenario:On.IceAge}),Object.freeze({id:"super_earth",tag:"Gravedad",title:"¿Y si la Tierra fuera una Supertierra?",description:"Multiplica la masa a 4.5 M⊕ para ver una atmósfera densa y órbitas rápidas.",cameraMode:ke.Earth,timeScale:Mt.Days,speedMultiplier:1,earthMass:4.5,earthRadius:1.55})]),oe=Object.freeze({LUNAR_DISTANCE_KM:384400,ASTRONOMICAL_UNIT_KM:149597870,EARTH_RADIUS_KM:6371,MOON_RADIUS_KM:1737.4,MOON_MASS_IN_EARTH_MASSES:1/81.30059,EARTH_MASS_KG:59722e20,SUN_MASS_IN_EARTH_MASSES:332946,JUPITER_MASS_IN_EARTH_MASSES:317.8,GRAVITATIONAL_CONSTANT_SI:66743e-15,EARTH_MU_KM3_PER_DAY2:398600.4418*86400*86400,SUN_MU_AU3_PER_DAY2:4*Math.PI*Math.PI/(365.25636*365.25636),SIDEREAL_YEAR_DAYS:365.25636,CHICXULUB_IMPACT_JOULES:42e22,EARTH_SURFACE_GRAVITY_MS2:9.81,EARTH_MEAN_DENSITY_GCM3:5.51,BASELINE_SOLAR_ABSORBED_FRACTION:.7078,BASELINE_BARE_TEMP_K:255}),Ie=Object.freeze({AU_TO_UNITS:95,LUNAR_DISTANCE_TO_UNITS:6.2,EARTH_VISUAL_RADIUS:1.55,MOON_VISUAL_RADIUS:.56,SUN_VISUAL_RADIUS:9.5}),Cs=.75,Cc=.3,Lu=.06*.06,Du=.18*.18;function Iu(){return{active:!1,massSolar:Cs,luminositySolar:Cc,xAU:7.5,zAU:0,vxAU:0,vzAU:0,minSunDistanceAU:99,minEarthDistanceAU:99,elapsedYears:0,perihelionPassed:!1,departed:!1}}function $o(n,e){const i=1.42+Math.random()*.36,r=n.gravityMultiplier*oe.SUN_MU_AU3_PER_DAY2,a=r*(n.sun.massSolar+Cs),s=.72*Math.sqrt(r),o=Math.sqrt(s*s+2*a/i),l=i*o,c=Math.sqrt(s*s+2*a/7.5),u=l/7.5,h=-Math.sqrt(Math.max(0,c*c-u*u)),f=-2.35+(Math.random()-.5)*1.6,m=Math.cos(f),_=-Math.sin(f),g=-Math.sin(f),p=-Math.cos(f),d=7.5*m,v=7.5*_;n.intruder={active:!0,massSolar:Cs,luminositySolar:Cc,xAU:d,zAU:v,vxAU:h*m+u*g,vzAU:h*_+u*p,minSunDistanceAU:7.5,minEarthDistanceAU:Math.hypot(d-n.solar.xAU,v-n.solar.zAU),elapsedYears:0,perihelionPassed:!1,departed:!1}}function Ma(n,e,t){const i=n.intruder;if(!i.active)return{ax:0,az:0};const r=n.gravityMultiplier*i.massSolar*oe.SUN_MU_AU3_PER_DAY2,a=i.xAU,s=i.zAU,o=e-a,l=t-s,c=o*o+l*l+Lu,u=-r/(c*Math.sqrt(c)),h=a*a+s*s+Du,f=-r/(h*Math.sqrt(h));return{ax:o*u+a*f,az:l*u+s*f}}function Eo(n,e,t){const i=n.intruder;if(!i.active)return 0;const r=e-i.xAU,a=t-i.zAU;return i.luminositySolar/Math.max(.04,r*r+a*a)}function jo(n,e){const t=n.intruder;if(!t.active||e<=0)return{perihelionNow:!1,departedNow:!1};const i=n.gravityMultiplier*(n.sun.massSolar+t.massSolar)*oe.SUN_MU_AU3_PER_DAY2,r=(g,p)=>{const d=Math.max(.18,Math.hypot(g,p)),v=-i/(d*d*d);return{ax:g*v,az:p*v}};let a=e,{xAU:s,zAU:o,vxAU:l,vzAU:c}=t,u=0;for(;a>1e-6&&u<3e3;){u++;const g=Math.max(.18,Math.hypot(s,o)),p=Math.min(a,Math.max(.08,Math.min(3.5,g*.45))),d=r(s,o),v=r(s+.5*p*l,o+.5*p*c),x=r(s+.5*p*(l+.5*p*d.ax),o+.5*p*(c+.5*p*d.az)),M=r(s+p*(l+.5*p*v.ax),o+p*(c+.5*p*v.az));s+=p/6*(l+2*(l+.5*p*d.ax)+2*(l+.5*p*v.ax)+(l+p*x.ax)),o+=p/6*(c+2*(c+.5*p*d.az)+2*(c+.5*p*v.az)+(c+p*x.az)),l+=p/6*(d.ax+2*v.ax+2*x.ax+M.ax),c+=p/6*(d.az+2*v.az+2*x.az+M.az),a-=p}t.xAU=s,t.zAU=o,t.vxAU=l,t.vzAU=c,t.elapsedYears+=e/oe.SIDEREAL_YEAR_DAYS;const h=Math.hypot(s,o);if(h<t.minSunDistanceAU&&(t.minSunDistanceAU=h),!n.solar.engulfed){const g=Math.hypot(s-n.solar.xAU,o-n.solar.zAU);g<t.minEarthDistanceAU&&(t.minEarthDistanceAU=g)}let f=!1,m=!1;const _=s*l+o*c;return!t.perihelionPassed&&_>0&&h<4.5&&(t.perihelionPassed=!0,f=!0),t.perihelionPassed&&h>16&&!t.departed&&(t.departed=!0,m=!0),t.perihelionPassed&&h>24&&(t.active=!1),{perihelionNow:f,departedNow:m}}const Nu=.15;function Pc(n){const e=Math.max(.045,n.solar.rAU),t=oe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar;return e*oe.ASTRONOMICAL_UNIT_KM*Math.cbrt(n.earthMass/(3*t))}function xr(n){return n.status===Ae.Collided&&n.collision.protoMoonProgress>=Nu&&Pc(n)>=42e3}function Uc(n){return Math.max(0,Math.min(1,(n.collision.postCollisionYears-550)/9450))}function bo(n){const e=Uc(n),t=(6e4+115e3*Math.pow(e,.65))*n.earthRadius,i=Pc(n)*.78;return Math.max(36e3*n.earthRadius,Math.min(t,i))}function wa(n){return oe.MOON_MASS_IN_EARTH_MASSES*.18*Math.pow(n.collision.protoMoonProgress,1.5)}function Fu(n){return oe.MOON_RADIUS_KM*.58*(.35+.65*n.collision.protoMoonProgress)}function Ra(n){const e=n.earthMass+oe.MOON_MASS_IN_EARTH_MASSES;return n.gravityMultiplier*e*oe.EARTH_MU_KM3_PER_DAY2}function Lc(n){const e=Math.max(.045,n.solar.rAU),t=n.gravityMultiplier*n.sun.massSolar*oe.SUN_MU_AU3_PER_DAY2;return Math.sqrt(t/(e*e*e))}function Ao(n){const e=Math.max(.045,n.solar.rAU),t=xr(n)?wa(n):oe.MOON_MASS_IN_EARTH_MASSES,i=n.earthMass+t,r=oe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar,a=e*oe.ASTRONOMICAL_UNIT_KM*Math.cbrt(i/(3*r));if(!n.intruder.active)return a;const s=Math.max(.06,Math.hypot(n.solar.xAU-n.intruder.xAU,n.solar.zAU-n.intruder.zAU)),o=oe.SUN_MASS_IN_EARTH_MASSES*n.intruder.massSolar,l=s*oe.ASTRONOMICAL_UNIT_KM*Math.cbrt(i/(3*o));return Math.min(a,l)}function To(n){const e=n.earthRadius*oe.EARTH_RADIUS_KM,t=oe.MOON_RADIUS_KM,i=(Ie.EARTH_VISUAL_RADIUS*n.earthRadius+Ie.MOON_VISUAL_RADIUS)*(oe.LUNAR_DISTANCE_KM/Ie.LUNAR_DISTANCE_TO_UNITS);return Math.max((e+t)*1.45,i*.92)}function va(n,e){if(n.status===Ae.Ruptured)return 0;if(n.status===Ae.Collided){if(!xr(n))return 0;const t=wa(n)/oe.MOON_MASS_IN_EARTH_MASSES,i=bo(n)/oe.LUNAR_DISTANCE_KM;return n.gravityMultiplier*t*n.earthRadius/Math.pow(Math.max(.08,i),3)}return n.gravityMultiplier*n.earthRadius/Math.pow(Math.max(.2,e),3)}function Ko(n,e,t,i,r){const s=.5*(1+Math.max(-1,Math.min(1,n))),o=Math.round(s*100);let l=t;return s<.04?l=i:s>.96?l=t:e?s<.42?l="Creciente":s<=.58?l="Cuarto Creciente":l="Gibosa Creciente":s>.58?l="Gibosa Menguante":s>=.42?l="Cuarto Menguante":l="Menguante",{illum:s,illumPct:o,isWaxing:e,name:l,isSolarEclipse:r&&s<.015}}function Ou(n){if(n.status===Ae.Collided){if(!xr(n))return{illum:0,illumPct:0,isWaxing:!0,name:n.collision.postCollisionYears<25?"Anillo incandescente":"Anillo rocoso",isSolarEclipse:!1};const t=n.collision.protoMoonAngleRad;return Ko(Math.cos(t),Math.sin(t)<0,"Proto-Luna Llena","Proto-Luna Nueva",!0)}const e=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z));return Ko(n.rel.x/e,n.rel.y<0,"Luna Llena","Luna Nueva",n.status!==Ae.Ruptured)}function Zo(n){const e=n.earthMass,t=xr(n),i=n.status===Ae.Collided&&!t,r=t?wa(n):i?0:oe.MOON_MASS_IN_EARTH_MASSES,a=e+r,s=Ao(n),o=t?bo(n):i?0:Math.max(1e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),l=o/oe.LUNAR_DISTANCE_KM,c=o/Math.max(1,s)*100,u=n.gravityMultiplier*a*oe.EARTH_MU_KM3_PER_DAY2,h=i?0:2*Math.PI*Math.sqrt(Math.pow(o,3)/Math.max(1e6,u)),f=va(n,l),m=i?0:o*(r/Math.max(1e-6,a)),_=n.gravityMultiplier*(e/(n.earthRadius*n.earthRadius)),g=oe.EARTH_MEAN_DENSITY_GCM3*(e/Math.pow(n.earthRadius,3)),p=t?Fu(n):oe.MOON_RADIUS_KM,d=p/oe.EARTH_RADIUS_KM,v=i?0:n.gravityMultiplier*(r/(d*d)),x=i?0:oe.EARTH_MEAN_DENSITY_GCM3*(r/Math.pow(d,3)),M=a/oe.JUPITER_MASS_IN_EARTH_MASSES*100,T=a/(oe.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar)*100,A=a*n.gravityMultiplier,w=n.solar.engulfed?0:n.sun.luminositySolar/Math.max(.002,n.solar.rAU*n.solar.rAU)+Eo(n,n.solar.xAU,n.solar.zAU),C=Ou(n),y=i?0:p/oe.MOON_RADIUS_KM/Math.max(.08,l),S=y*.52,P=Math.min(80,Math.max(.004,n.sun.luminositySolar)),L=i?0:y*y*P/Math.max(.002,n.solar.rAU*n.solar.rAU),D=L*Math.pow(C.illum,1.35),k=t?"Proto-Luna":i?"Sin satélite":"La Luna";return{yearsElapsed:n.daysElapsed/oe.SIDEREAL_YEAR_DAYS,primaryMass:e,moonMass:r,totalMass:a,currentDistanceKm:o,currentDistanceDL:l,hillRadiusKm:s,hillOccupancyPct:c,orbitalPeriodDays:h,tidalMultiplier:f,barycenterOffsetKm:m,earthSurfaceGravityRel:_,earthDensityGcm3:g,moonSurfaceGravityRel:v,moonDensityGcm3:x,jupiterMassPct:M,sunMassPct:T,planetaryPullFactor:A,solarFlux:w,angularSizeMultiplier:y,angularSizeDegrees:S,fullBrightnessMultiplier:L,liveBrightnessMultiplier:D,phase:C,satelliteLabel:k,hasActiveSatellite:!i}}const Jo=-1.15;function Ar(n,e,t,i,r,a,s){const o=n*n+e*e+t*t,l=Math.max(2500,Math.sqrt(o)),c=-a/(l*l*l),u=s*s;return{ax:n*c+2*s*r+3*u*n,ay:e*c-2*s*i,az:t*c-u*t}}function Bu(n){const e=n.initialDistanceDL*oe.LUNAR_DISTANCE_KM,t=Ra(n),i=n.solar.escaped?0:Lc(n),r=Math.sqrt(t/e),a=Math.max(0,r-i*e),s=Math.cos(Jo),o=Math.sin(Jo);return n.rel={x:e*s,y:e*o,z:0,vx:-a*o,vy:a*s,vz:0},n.minDistanceKm=e,n.maxDistanceKm=e,n.status=Ae.Stable,e<=To(n)?{collided:!0,impactVelocityKmPerDay:r,rupturedNow:!1}:{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1}}function Qo(n,e){if(n.status===Ae.Collided||e<=0)return{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1};const t=Ra(n),i=n.solar.escaped?0:Lc(n),r=To(n),a=Ao(n);let s=e,{x:o,y:l,z:c,vx:u,vy:h,vz:f}=n.rel,m=0;for(;s>1e-6&&m<1200;){m++;const p=Math.max(8e3,Math.hypot(o,l,c)),d=2*Math.PI*Math.sqrt(p*p*p/Math.max(1e6,t)),v=Math.max(.02,Math.min(.45,d/75)),x=Math.min(s,v),M=Ar(o,l,c,u,h,t,i),T=o+.5*x*u,A=l+.5*x*h,w=c+.5*x*f,C=u+.5*x*M.ax,y=h+.5*x*M.ay,S=f+.5*x*M.az,P=Ar(T,A,w,C,y,t,i),L=o+.5*x*C,D=l+.5*x*y,k=c+.5*x*S,X=u+.5*x*P.ax,W=h+.5*x*P.ay,Y=f+.5*x*P.az,H=Ar(L,D,k,X,W,t,i),te=o+x*X,ie=l+x*W,le=c+x*Y,ce=u+x*H.ax,ve=h+x*H.ay,q=f+x*H.az,Q=Ar(te,ie,le,ce,ve,t,i);o+=x/6*(u+2*C+2*X+ce),l+=x/6*(h+2*y+2*W+ve),c+=x/6*(f+2*S+2*Y+q),u+=x/6*(M.ax+2*P.ax+2*H.ax+Q.ax),h+=x/6*(M.ay+2*P.ay+2*H.ay+Q.ay),f+=x/6*(M.az+2*P.az+2*H.az+Q.az),s-=x;const re=Math.hypot(o,l,c);if(re<=r)return n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f},{collided:!0,impactVelocityKmPerDay:Math.hypot(u,h,f),rupturedNow:!1};const ae=a*3.8;if(re>ae){const be=ae/re;o*=be,l*=be,c*=be,u*=.85,h*=.85,f*=.85;break}}n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f};const _=Math.hypot(o,l,c);_<n.minDistanceKm&&(n.minDistanceKm=_),_>n.maxDistanceKm&&(n.maxDistanceKm=_);const g=n.status;return _>a*1.02?n.status=Ae.Ruptured:_>a*.56||n.maxDistanceKm/Math.max(1,n.minDistanceKm)>1.48?n.status=Ae.Perturbed:n.status=Ae.Stable,{collided:!1,impactVelocityKmPerDay:0,rupturedNow:n.status===Ae.Ruptured&&g!==Ae.Ruptured}}function el(n){const e=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),t=Ra(n),i=Math.sqrt(2*t/e)*.65;n.rel.vx=-(n.rel.x/e)*i,n.rel.vy=-(n.rel.y/e)*i,n.rel.vz=-(n.rel.z/e)*i}const zu=140,Hu=.08,Tr=525;function Dc(n){const e=n.gravityMultiplier*(n.earthMass/(n.earthRadius*n.earthRadius)),t=Math.max(.045,n.solar.rAU),i=n.sun.luminositySolar/(t*t)+Eo(n,n.solar.xAU,n.solar.zAU),r=e<.45?Math.max(.03,Math.pow(e/.45,1.8)):Math.min(1.45,1+Math.max(0,e-1.25)*.3),a=i>3.5&&n.sun.phase!==Re.WhiteDwarf?Math.max(.25,Math.sqrt(3.5/i)):1;return r*a}function Ic(n){const e=Xi[n.event];return e.decayYears===null?1:Math.exp(-n.eventAgeYears/e.decayYears)}function tl(n,e,t,i,r,a){let s=1;n>=4&&n<=26?s=1:n<4?n>-25?s=.38+.62*((n+25)/29):n>-85?s=.1+.28*((n+85)/60):s=Math.max(.03,.1*Math.exp((n+85)/65)):n<58?s=.32+.68*((58-n)/32):n<105?s=.04+.28*((105-n)/47):s=0,e<.05&&n>75&&(s*=.15);let o=1;t<.55?o=Math.max(.08,t/.55):t>1.75&&(o=Math.max(.15,1-(t-1.75)*.28));const l=i<.45?Math.max(.1,i/.45):i>1.85?.72:1,c=Math.max(.02,Math.min(1,o*l));let u=1;r>3&&(u=Math.max(.12,1/(1+Math.pow((r-3)/55,.85))));const h=.48+.52*a;return{factors:{temp:Math.round(s*100),grav:Math.round(c*100),tides:Math.round(u*100),axial:Math.round(h*100)},potentialLife:Math.max(0,Math.min(100,s*c*u*h*100))}}function ua(n,e=!1){const t=n.climate.history,i=n.daysElapsed/oe.SIDEREAL_YEAR_DAYS,r=t[t.length-1];n.status===Ae.Collided&&r&&Math.abs(r.tempC-n.climate.tempC)<12&&Math.abs(r.lifeProb-n.climate.lifeProb)<1.5&&i-r.years<2||!e&&r&&i-r.years<Hu||(t.push({years:i,tempC:n.climate.tempC,lifeProb:n.climate.lifeProb}),t.length>zu&&t.shift())}function Gu(n){const e=n.climate,t=Dc(n);e.tempC=2250,e.targetTempC=2250,e.seasonalWaveC=0,e.iceCover=0,e.liquidWater=0,e.atmosphere=Math.min(2.2,1.85*t),e.axialStability=.18,e.lifeProb=0,e.factors={temp:0,grav:100,tides:100,axial:57},e.lastTextureIce=-1,e.lastTextureHeat=-1,e.lastTextureWater=-1,e.lastTextureLife=-1,n.collision.postCollisionYears=0,n.collision.protoMoonProgress=0,n.collision.protoMoonAngleRad=-1.15,n.collision.ringRemaining=1,n.collision.bioRecovery=0,ua(n,!0)}function nl(n,e,t){const i=n.climate,r=Math.max(0,e/oe.SIDEREAL_YEAR_DAYS);if(i.eventAgeYears+=r,n.solar.engulfed){i.tempC=3200,i.targetTempC=3200,i.seasonalWaveC=0,i.iceCover=0,i.liquidWater=0,i.atmosphere=0,i.lifeProb=0,i.factors={temp:0,grav:0,tides:0,axial:0},ua(n,!1);return}const a=n.earthMass,s=n.earthRadius,o=n.gravityMultiplier*(a/(s*s)),l=Math.max(.045,n.solar.rAU),c=n.sun.luminositySolar/(l*l)+Eo(n,n.solar.xAU,n.solar.zAU);if(c>45){const ve=Math.min(1,(c-45)/110);i.solarAtmoRetention+=(.04-i.solarAtmoRetention)*(1-Math.exp(-r*ve/28))}if(n.status===Ae.Collided){n.collision.postCollisionYears+=r;const ve=n.collision.postCollisionYears;if(n.collision.protoMoonProgress=Math.max(0,Math.min(1,(ve-120)/420)),n.collision.ringRemaining=ve<=1e3?1:Math.max(.03,Math.exp(-(ve-1e3)/3400)),n.collision.protoMoonProgress>.02){const R=bo(n),E=wa(n),z=n.gravityMultiplier*(a+E)*oe.EARTH_MU_KM3_PER_DAY2,K=Math.max(1.2,2*Math.PI*Math.sqrt(Math.pow(R,3)/Math.max(1e6,z))),J=t?Math.min(e,.35*K):e;n.collision.protoMoonAngleRad=(n.collision.protoMoonAngleRad+2*Math.PI*J/K)%(Math.PI*2)}const q=Dc(n),Q=Math.min(2.2,(.92+.93*Math.exp(-ve/240))*q)*i.solarAtmoRetention;i.atmosphere+=(Q-i.atmosphere)*(1-Math.exp(-r/18));const re=va(n,1),ae=re>25?Math.min(180,Math.pow((re-25)/35,.85)*3.8):0,be=Math.min(.84,Math.max(.14,.16+.58*i.iceCover+.12*Math.exp(-ve/80))),Pe=oe.BASELINE_BARE_TEMP_K*Math.pow(c*(1-be)/oe.BASELINE_SOLAR_ABSORBED_FRACTION,.25),Ge=33*Math.pow(Math.max(.01,i.atmosphere),.68)+45*Math.exp(-ve/220)*Math.min(1,i.atmosphere),dt=1520*Math.exp(-ve/26)+650*Math.exp(-ve/190);i.targetTempC=Math.max(-245,Math.min(2400,Pe+Ge+dt+ae-273.15)),i.tempC+=(i.targetTempC-i.tempC)*(1-Math.exp(-r/3)),i.seasonalWaveC=0;const Ve=Math.max(0,Math.min(1,(i.atmosphere-.08)/.35));let ot=0;i.tempC<=-28?ot=1:i.tempC>=12?ot=0:ot=1/(1+Math.exp((i.tempC-1)/6.5)),ot*=Ve,i.iceCover+=(ot-i.iceCover)*(1-Math.exp(-r/24));const U=75+Math.min(45,i.atmosphere*24),Ot=U+42,We=i.tempC>U?Math.max(0,1-(i.tempC-U)/(Ot-U)):1,Xe=Math.max(0,Math.min(.78,(1-i.iceCover*.96)*We*Ve*.78));i.liquidWater+=(Xe-i.liquidWater)*(1-Math.exp(-r/28)),i.axialStability=.18+.56*n.collision.protoMoonProgress;const Se=tl(i.tempC,i.liquidWater,o,i.atmosphere,re,i.axialStability);i.factors=Se.factors,ve>=1500&&Se.potentialLife>=25&&i.liquidWater>=.12&&i.tempC<85?n.collision.bioRecovery+=(1-n.collision.bioRecovery)*(1-Math.exp(-r/1600)):(i.tempC>105||i.liquidWater<.04)&&(n.collision.bioRecovery*=Math.exp(-r/120));const lt=Se.potentialLife*n.collision.bioRecovery,ye=t?18:24;i.lifeProb+=(lt-i.lifeProb)*(1-Math.exp(-Math.max(r,t?r:.04)/ye)),ua(n,!1);return}const u=Xi[i.event],h=Ic(i),m=Math.max(12e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z))/oe.LUNAR_DISTANCE_KM,_=va(n,m);let g=1;o<.45?g=Math.max(.03,Math.pow(o/.45,1.8)):o>1.25&&(g=Math.min(2.2,1+(o-1.25)*.42)),c>3.5&&n.sun.phase!==Re.WhiteDwarf&&(g*=Math.max(.25,Math.sqrt(3.5/c))),g=Math.min(2.2,g*u.atmosphereMultiplier)*i.solarAtmoRetention,i.atmosphere+=(g-i.atmosphere)*(1-Math.exp(-r/16));let p=.96;n.status===Ae.Ruptured?p=.22:n.status===Ae.Perturbed&&(p=.62),i.axialStability+=(p-i.axialStability)*(1-Math.exp(-r/22));const d=u.dustAlbedoBoost*h,v=Math.min(.84,Math.max(.14,.225+.56*i.iceCover+d)),x=oe.BASELINE_BARE_TEMP_K*Math.pow(c*(1-v)/oe.BASELINE_SOLAR_ABSORBED_FRACTION,.25);let M=33*Math.pow(Math.max(.01,i.atmosphere),.68);i.tempC>30&&i.liquidWater>.05&&(M+=Math.min(95,(i.tempC-30)*.55)),c>1.45&&i.atmosphere>.25&&(M+=Math.min(180,(c-1.45)*65));const T=_>25?Math.min(180,Math.pow((_-25)/35,.85)*3.8):0,A=u.thermalForcingK*h,w=(1-i.axialStability)*18;i.seasonalWaveC=t?0:Math.sin(n.earthHelioAngle*2)*w;const C=Math.max(-245,Math.min(1650,x+M+T+A-273.15));i.targetTempC=C;const y=i.liquidWater>.2?4.2:1.4;i.tempC+=(C-i.tempC)*(1-Math.exp(-r/y));const S=i.tempC+i.seasonalWaveC*.35,P=i.solarAtmoRetention<.45?Math.min(1,i.atmosphere/.35):1;let L=.12;S<=-28?L=1:S>=32?L=0:L=1/(1+Math.exp((S-1.5)/6.8));const D=L*P;i.iceCover+=(D-i.iceCover)*(1-Math.exp(-r/7.5));const k=68+Math.min(35,i.atmosphere*22),X=k+42;let W=1;S>k&&(W=Math.max(0,1-(S-k)/(X-k)));const Y=S<=-20?0:Math.max(0,1-L*.96),H=Math.max(0,Math.min(1,Y*W))*P;i.liquidWater+=(H-i.liquidWater)*(1-Math.exp(-r/5.5));const te=tl(S,i.liquidWater,o,i.atmosphere,_,i.axialStability);i.factors=te.factors;let ie=te.potentialLife;n.solar.escaped&&S<-80&&a>=.4&&(ie=Math.max(ie,3.5));const le=t?1.5:2.2,ce=Math.max(r,t?r:.04);i.lifeProb+=(ie-i.lifeProb)*(1-Math.exp(-ce/le)),ua(n,!1)}function ku(n){const e=n.climate;if(n.status===Ae.Collided){const a=e.tempC<=Tr?0:Math.min(1,(e.tempC-Tr)/1600);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-40)/120)),dustFactor:.45*Math.exp(-n.collision.postCollisionYears/120),magmaFactor:a}}const t=Xi[e.event],i=Ic(e),r=e.tempC<=Tr?0:Math.min(1,(e.tempC-Tr)/1100);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-35)/75)),dustFactor:t.visualDustIntensity*i,magmaFactor:r}}function Vu(n,e){const t=n.earthMass*oe.EARTH_MASS_KG,i=oe.MOON_MASS_IN_EARTH_MASSES*oe.EARTH_MASS_KG,r=t*i/(t+i),a=(n.earthRadius*oe.EARTH_RADIUS_KM+oe.MOON_RADIUS_KM)*1e3,s=Math.sqrt(2*oe.GRAVITATIONAL_CONSTANT_SI*n.gravityMultiplier*(t+i)/Math.max(1e6,a)),o=e*1e3/86400,l=Math.max(s,o),c=.5*r*l*l;return{impactVelocityKmS:l/1e3,energyJoules:c,chicxulubEquivalent:c/oe.CHICXULUB_IMPACT_JOULES,timer:0,shake:1.4,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0}}const il=54e8;function Nt(n,e,t){return n+(e-n)*t}function wr(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}function Ba(n,e,t){const i=Math.max(0,Math.min(1,t)),r=n>>16&255,a=n>>8&255,s=n&255,o=e>>16&255,l=e>>8&255,c=e&255,u=Math.round(Nt(r,o,i)),h=Math.round(Nt(a,l,i)),f=Math.round(Nt(s,c,i));return u<<16|h<<8|f}function Wu(){return{active:!1,elapsedYears:0,epochYearOffset:0,phase:Re.MainSequence,massSolar:1,luminositySolar:1,visualRadiusAU:.1,engulfRadiusAU:0,nebulaProgress:0,colorHex:16765565,lightIntensity:3.2,saturnRingIntegrity:1}}function Nc(n){switch(n){case Re.Subgiant:return"Subgigante";case Re.RedGiant:return"Gigante Roja";case Re.PlanetaryNebula:return"Nebulosa Planetaria";case Re.WhiteDwarf:return"Enana Blanca";default:return"Secuencia Principal"}}function Fc(n,e,t,i,r=1){const a=Math.max(.18,n*r),s=Math.max(0,e)/(a*a),o=oe.BASELINE_BARE_TEMP_K*Math.pow(s*(1-t)/oe.BASELINE_SOLAR_ABSORBED_FRACTION,.25);return Math.max(-255,Math.min(2600,o+i-273.15))}function rl(n,e){const t=n.sun;if(!t.active||e<=0)return{phaseChangedTo:null};const i=e/oe.SIDEREAL_YEAR_DAYS;t.elapsedYears+=i;const r=t.elapsedYears,a=t.phase;if(r<120){const u=wr(r/120);t.phase=Re.Subgiant,t.massSolar=Nt(1,.98,u),t.luminositySolar=Math.pow(8,u),t.visualRadiusAU=Nt(.1,.25,u),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Ba(16767114,16754253,u),t.lightIntensity=Nt(3.2,4.1,u)}else if(r<330){const u=(r-120)/210,h=wr(u);t.phase=Re.RedGiant,t.massSolar=Nt(.98,.75,Math.pow(u,1.25)),t.luminositySolar=8*Math.pow(350/8,h),t.visualRadiusAU=Nt(.25,.98,h),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Ba(16754253,15680547,h),t.lightIntensity=Nt(4.1,5.2,h)}else if(r<430){const u=(r-330)/100,h=wr(u);t.phase=Re.PlanetaryNebula,t.massSolar=Nt(.75,.55,h),t.luminositySolar=350*Math.pow(.08/350,h),t.visualRadiusAU=Nt(.98,.016,Math.pow(u,.65)),t.engulfRadiusAU=0,t.nebulaProgress=u,t.colorHex=Ba(15680547,12575999,h),t.lightIntensity=Nt(5.2,1.35,h)}else{const u=Math.min(1,(r-430)/70),h=wr(u);t.phase=Re.WhiteDwarf,t.massSolar=.55,t.luminositySolar=Nt(.08,.004,h),t.visualRadiusAU=Nt(.016,.014,h),t.engulfRadiusAU=0,t.nebulaProgress=Math.max(0,1-u),t.colorHex=14412542,t.lightIntensity=Nt(1.35,.62,h)}const s=n.solarPlanets.find(u=>u.name==="Saturno"),l=(s?Math.hypot(s.xAU,s.zAU):4.15)*(9.5/4.15);return t.luminositySolar/Math.max(1,l*l)>.35&&(t.saturnRingIntegrity+=(.12-t.saturnRingIntegrity)*(1-Math.exp(-i/38))),{phaseChangedTo:t.phase!==a?t.phase:null}}function Xu(n,e){const t=n.sun.phase===Re.WhiteDwarf?.05:.35,i=Math.max(t,Math.min(3.2,e)),r=n.gravityMultiplier*n.sun.massSolar*oe.SUN_MU_AU3_PER_DAY2,a=Math.sqrt(r/i),s=n.earthHelioAngle||0,o=Math.cos(s),l=Math.sin(s);n.solar.xAU=i*o,n.solar.zAU=-i*l,n.solar.vxAU=-a*l,n.solar.vzAU=-a*o,n.solar.rAU=i,n.solar.escaped=!1,n.solar.engulfed=!1}function al(n,e){if(e<=0||n.solar.engulfed)return{escapedNow:!1,engulfedNow:!1};const t=n.gravityMultiplier*n.sun.massSolar*oe.SUN_MU_AU3_PER_DAY2;let i=e,{xAU:r,zAU:a,vxAU:s,vzAU:o}=n.solar;const l=(_,g)=>{const p=_*_+g*g,d=Math.max(.04,Math.sqrt(p)),v=-t/(d*d*d),x=Ma(n,_,g);return{ax:_*v+x.ax,az:g*v+x.az}};let c=0;for(;i>1e-6&&c<4e3;){c++;const _=Math.max(.04,Math.hypot(r,a)),g=2*Math.PI*Math.sqrt(_*_*_/Math.max(1e-9,t)),p=Math.max(.02,Math.min(2.5,g/90)),d=Math.min(i,p),v=l(r,a),x=l(r+.5*d*s,a+.5*d*o),M=l(r+.5*d*(s+.5*d*v.ax),a+.5*d*(o+.5*d*v.az)),T=l(r+d*(s+.5*d*x.ax),a+d*(o+.5*d*x.az));r+=d/6*(s+2*(s+.5*d*v.ax)+2*(s+.5*d*x.ax)+(s+d*M.ax)),a+=d/6*(o+2*(o+.5*d*v.az)+2*(o+.5*d*x.az)+(o+d*M.az)),s+=d/6*(v.ax+2*x.ax+2*M.ax+T.ax),o+=d/6*(v.az+2*x.az+2*M.az+T.az),i-=d}let u=Math.hypot(r,a);const f=.5*(s*s+o*o)-t/Math.max(.04,u);if(!n.solar.engulfed&&n.sun.engulfRadiusAU>0&&u<=n.sun.engulfRadiusAU*.98)return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.solar.escaped=!1,n.solar.engulfed=!0,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:!1,engulfedNow:!0};const m=n.solar.escaped;if(n.solar.escaped=f>=0||u>14,u>28){const _=28/u;r*=_,a*=_,s*=.96,o*=.96,u=Math.hypot(r,a)}return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:n.solar.escaped&&!m,engulfedNow:!1}}function sl(n){const e=n.gravityMultiplier*n.sun.massSolar*oe.SUN_MU_AU3_PER_DAY2,t=Math.max(.25,n.solar.rAU),i=Math.sqrt(2*e/t)*1.18,r=Math.hypot(n.solar.vxAU,n.solar.vzAU);r>1e-6?(n.solar.vxAU=n.solar.vxAU/r*i,n.solar.vzAU=n.solar.vzAU/r*i):n.solar.vxAU=i,n.solar.escaped=!0}const qu=.012*.012,Yu=.05*.05,$u=.085,ju=120,Ku=Object.freeze({Mercurio:Object.freeze({albedo:.12,greenhouseK:0,auScaleRatio:1}),Venus:Object.freeze({albedo:.75,greenhouseK:480,auScaleRatio:1}),Marte:Object.freeze({albedo:.25,greenhouseK:6,auScaleRatio:1}),Júpiter:Object.freeze({albedo:.5,greenhouseK:15,auScaleRatio:5.2/2.85}),Saturno:Object.freeze({albedo:.47,greenhouseK:10,auScaleRatio:9.5/4.15})}),Zu=Object.freeze({albedo:.3,greenhouseK:0,auScaleRatio:1});function Oc(n){return Ku[n]??Zu}function Ju(){return ti.map(n=>{const e=Math.sqrt(oe.SUN_MU_AU3_PER_DAY2/n.au),t=Math.cos(n.initialAngle),i=Math.sin(n.initialAngle),r=Oc(n.name);return{name:n.name,xAU:n.au*t,zAU:-n.au*i,vxAU:-e*i,vzAU:-e*t,angle:n.initialAngle,initialAU:n.au,minAU:n.au,maxAU:n.au,eccentricity:0,closeEncounters:0,encounterCooldownDays:0,ejected:!1,engulfed:!1,estimatedTempC:Fc(n.au,1,r.albedo,r.greenhouseK,r.auScaleRatio)}})}function ol(n,e,t,i){let{xAU:r,zAU:a,vxAU:s,vzAU:o}=n,l=e,c=0;for(;l>1e-6&&c<2500;){c++;const u=Math.min(l,t),h=i(r,a),f=i(r+.5*u*s,a+.5*u*o),m=i(r+.5*u*(s+.5*u*h.ax),a+.5*u*(o+.5*u*h.az)),_=i(r+u*(s+.5*u*f.ax),a+u*(o+.5*u*f.az));r+=u/6*(s+2*(s+.5*u*h.ax)+2*(s+.5*u*f.ax)+(s+u*m.ax)),a+=u/6*(o+2*(o+.5*u*h.az)+2*(o+.5*u*f.az)+(o+u*m.az)),s+=u/6*(h.ax+2*f.ax+2*m.ax+_.ax),o+=u/6*(h.az+2*f.az+2*m.az+_.az),l-=u}return{x:r,z:a,vx:s,vz:o}}function ll(n,e,t,i,r,a){let{x:s,z:o,vx:l,vz:c}=t,u=Math.hypot(s,o);if(!n.engulfed&&r.sun.engulfRadiusAU>0&&u<=r.sun.engulfRadiusAU*.98){n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.engulfed=!0,a.push({planetName:e,type:"engulfed"});return}const f=.5*(l*l+c*c)-i/Math.max(.16,u),m=n.ejected;if((f>=0||u>16)&&(n.ejected=!0,m||a.push({planetName:e,type:"ejected"})),u>24){const d=24/u;s*=d,o*=d,l*=.94,c*=.94,u=Math.hypot(s,o)}n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.angle=Math.atan2(-o,s),u<n.minAU&&(n.minAU=u),u>n.maxAU&&(n.maxAU=u);const _=s*c-o*l,g=1+2*f*_*_/Math.max(1e-12,i*i);n.eccentricity=Math.sqrt(Math.max(0,g));const p=Oc(e);n.estimatedTempC=Fc(u,r.sun.luminositySolar,p.albedo,p.greenhouseK,p.auScaleRatio)}function cl(n,e){if(e<=0)return[];const t=[],i=n.gravityMultiplier*oe.SUN_MU_AU3_PER_DAY2,r=i*n.sun.massSolar,a=n.earthMass+oe.MOON_MASS_IN_EARTH_MASSES,s=i*(a/oe.SUN_MASS_IN_EARTH_MASSES),o=i*(oe.JUPITER_MASS_IN_EARTH_MASSES/oe.SUN_MASS_IN_EARTH_MASSES),l=(d,v)=>{const x=Math.max(.16,Math.hypot(d,v)),M=-r/(x*x*x),T=Ma(n,d,v);return{ax:d*M+T.ax,az:v*M+T.az}};for(let d=0;d<ti.length;d++){const v=ti[d];if(v.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;const M=Math.max(.5,Math.hypot(x.xAU,x.zAU)),T=2*Math.PI*Math.sqrt(M*M*M/Math.max(1e-9,r)),A=Math.max(.5,Math.min(18,T/90)),w=ol(x,e,A,l);ll(x,v.name,w,r,n,t)}const c=n.solarPlanets.find(d=>d.name==="Júpiter"),u=c?c.xAU:2.85,h=c?c.zAU:0,f=c?!c.engulfed:!0,m=!n.solar.engulfed,_=n.solar.xAU,g=n.solar.zAU,p=(d,v)=>{const x=Math.max(.16,Math.hypot(d,v)),M=-r/(x*x*x);let T=d*M,A=v*M;if(m){const C=d-_,y=v-g,S=C*C+y*y+qu,P=-s/(S*Math.sqrt(S));T+=C*P,A+=y*P}if(f){const C=d-u,y=v-h,S=C*C+y*y+Yu,P=-o/(S*Math.sqrt(S));T+=C*P,A+=y*P}const w=Ma(n,d,v);return T+=w.ax,A+=w.az,{ax:T,az:A}};for(let d=0;d<ti.length;d++){const v=ti[d];if(!v.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;x.encounterCooldownDays>0&&(x.encounterCooldownDays=Math.max(0,x.encounterCooldownDays-e));const M=Math.max(.08,Math.min(2,v.periodDays/85)),T=ol(x,e,M,p);ll(x,v.name,T,r,n,t),m&&!x.engulfed&&Math.hypot(x.xAU-_,x.zAU-g)<$u&&x.encounterCooldownDays<=0&&(x.closeEncounters++,x.encounterCooldownDays=ju,t.push({planetName:v.name,type:"encounter"}))}return t}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="172",Qu=0,ul=1,ed=2,Bc=1,td=2,bn=3,wn=0,Ht=1,zt=2,zn=0,Ni=1,Ft=2,dl=3,hl=4,nd=5,Qn=100,id=101,rd=102,ad=103,sd=104,od=200,ld=201,cd=202,ud=203,Ps=204,Us=205,dd=206,hd=207,fd=208,pd=209,md=210,gd=211,_d=212,xd=213,Md=214,Ls=0,Ds=1,Is=2,Bi=3,Ns=4,Fs=5,Os=6,Bs=7,zc=0,vd=1,Sd=2,Hn=0,yd=1,Ed=2,bd=3,Ad=4,Td=5,wd=6,Rd=7,Hc=300,zi=301,Hi=302,zs=303,Hs=304,Ca=306,mr=1e3,Bn=1001,Gs=1002,qt=1003,Cd=1004,Rr=1005,un=1006,za=1007,ni=1008,Rn=1009,Gc=1010,kc=1011,gr=1012,Ro=1013,ri=1014,dn=1015,Mr=1016,Co=1017,Po=1018,Gi=1020,Vc=35902,Wc=1021,Xc=1022,an=1023,qc=1024,Yc=1025,Fi=1026,ki=1027,Uo=1028,Lo=1029,$c=1030,Do=1031,Io=1033,da=33776,ha=33777,fa=33778,pa=33779,ks=35840,Vs=35841,Ws=35842,Xs=35843,qs=36196,Ys=37492,$s=37496,js=37808,Ks=37809,Zs=37810,Js=37811,Qs=37812,eo=37813,to=37814,no=37815,io=37816,ro=37817,ao=37818,so=37819,oo=37820,lo=37821,ma=36492,co=36494,uo=36495,jc=36283,ho=36284,fo=36285,po=36286,Pd=3200,Ud=3201,Kc=0,Ld=1,Fn="",vt="srgb",Vi="srgb-linear",Sa="linear",rt="srgb",ci=7680,fl=519,Dd=512,Id=513,Nd=514,Zc=515,Fd=516,Od=517,Bd=518,zd=519,mo=35044,pl="300 es",An=2e3,ya=2001;class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ha=Math.PI/180,go=180/Math.PI;function Gn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Hd(n,e){return(n%e+e)%e}function Ga(n,e,t){return(1-t)*n+t*e}function ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,i,r,a,s,o,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],v=r[1],x=r[4],M=r[7],T=r[2],A=r[5],w=r[8];return a[0]=s*g+o*v+l*T,a[3]=s*p+o*x+l*A,a[6]=s*d+o*M+l*w,a[1]=c*g+u*v+h*T,a[4]=c*p+u*x+h*A,a[7]=c*d+u*M+h*w,a[2]=f*g+m*v+_*T,a[5]=f*p+m*x+_*A,a[8]=f*d+m*M+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,m=c*a-s*l,_=t*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*s)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new Be;function Jc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gd(){const n=Ea("canvas");return n.style.display="block",n}const ml={};function Ui(n){n in ml||(ml[n]=!0,console.warn(n))}function kd(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Vd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===rt&&(r.r=Tn(r.r),r.g=Tn(r.g),r.b=Tn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fn?Sa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),n}const Je=Xd();function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ui;class qd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ui===void 0&&(ui=Ea("canvas")),ui.width=e.width,ui.height=e.height;const i=ui.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Tn(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class Qc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Va(r[s].image)):a.push(Va(r[s]))}else a=Va(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function Va(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $d=0;class Ut extends qi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=Bn,r=Bn,a=un,s=ni,o=an,l=Rn,c=Ut.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Gn(),this.name="",this.source=new Qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Hc;Ut.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,i=0,r=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],_=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(m+1)/2,T=(d+1)/2,A=(u+f)/4,w=(h+g)/4,C=(_+p)/4;return x>M&&x>T?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=A/i,a=w/i):M>T?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=A/r,a=C/r):T<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=w/a,r=C/a),this.set(i,r,a,t),this}let v=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(h-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Ut(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends jd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class eu extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==f||c!==m||u!==_){let p=1-o;const d=l*f+c*m+u*_+h*g,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,d*v);p=Math.sin(p*A)/T,o=Math.sin(o*A)/T}const M=o*v;if(l=l*p+f*M,c=c*p+m*M,u=u*p+_*M,h=h*p+g*M,p===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],f=a[s+1],m=a[s+2],_=a[s+3];return e[t]=o*_+u*h+l*m-c*f,e[t+1]=l*_+u*f+c*h-o*m,e[t+2]=c*_+u*m+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),f=l(i/2),m=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h-f*m*_;break;case"YXZ":this._x=f*u*h+c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h+f*m*_;break;case"ZXY":this._x=f*u*h-c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h-f*m*_;break;case"ZYX":this._x=f*u*h-c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h+f*m*_;break;case"YZX":this._x=f*u*h+c*m*_,this._y=c*m*h+f*u*_,this._z=c*u*_-f*m*h,this._w=c*u*h-f*m*_;break;case"XZY":this._x=f*u*h-c*m*_,this._y=c*m*h-f*u*_,this._z=c*u*_+f*m*h,this._w=c*u*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=a*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wa.copy(this).projectOnVector(e),this.sub(Wa)}reflect(e){return this.sub(Wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wa=new I,xl=new vr;class si{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,tn):tn.fromBufferAttribute(a,s),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cr.copy(i.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Pr.subVectors(this.max,Ki),di.subVectors(e.a,Ki),hi.subVectors(e.b,Ki),fi.subVectors(e.c,Ki),Cn.subVectors(hi,di),Pn.subVectors(fi,hi),Xn.subVectors(di,fi);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Xn.y,Xn.x,0];return!Xa(t,di,hi,fi,Pr)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,di,hi,fi,Pr))?!1:(Ur.crossVectors(Cn,Pn),t=[Ur.x,Ur.y,Ur.z],Xa(t,di,hi,fi,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gn=[new I,new I,new I,new I,new I,new I,new I,new I],tn=new I,Cr=new si,di=new I,hi=new I,fi=new I,Cn=new I,Pn=new I,Xn=new I,Ki=new I,Pr=new I,Ur=new I,qn=new I;function Xa(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){qn.fromArray(n,a);const o=r.x*Math.abs(qn.x)+r.y*Math.abs(qn.y)+r.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=i.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zd=new si,Zi=new I,qa=new I;class oi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(qa)),this.expandByPoint(Zi.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new I,Ya=new I,Lr=new I,Un=new I,$a=new I,Dr=new I,ja=new I;class No{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ya.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Ya);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Lr),o=Un.dot(this.direction),l=-Un.dot(Lr),c=Un.lengthSq(),u=Math.abs(1-s*s);let h,f,m,_;if(u>0)if(h=s*l-o,f=s*o-l,_=a*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,m=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ya).addScaledVector(Lr,f),m}intersectSphere(e,t){_n.subVectors(e.center,this.origin);const i=_n.dot(this.direction),r=_n.dot(_n)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,i,r,a){$a.subVectors(t,e),Dr.subVectors(i,e),ja.crossVectors($a,Dr);let s=this.direction.dot(ja),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Un.subVectors(this.origin,e);const l=o*this.direction.dot(Dr.crossVectors(Un,Dr));if(l<0)return null;const c=o*this.direction.dot($a.cross(Un));if(c<0||l+c>s)return null;const u=-o*Un.dot(ja);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p)}set(e,t,i,r,a,s,o,l,c,u,h,f,m,_,g,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/pi.setFromMatrixColumn(e,0).length(),a=1/pi.setFromMatrixColumn(e,1).length(),s=1/pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const f=s*u,m=s*h,_=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+_*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=_+m*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,_=c*u,g=c*h;t[0]=f+g*o,t[4]=_*o-m,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,_=c*u,g=c*h;t[0]=f-g*o,t[4]=-s*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=s*u,t[9]=g-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,m=s*h,_=o*u,g=o*h;t[0]=l*u,t[4]=_*c-m,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,m=s*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-f*h,t[8]=_*h+m,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+_,t[10]=f-g*h}else if(e.order==="XZY"){const f=s*l,m=s*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=s*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Qd)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Ln.crossVectors(i,kt),Ln.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Ln.crossVectors(i,kt)),Ln.normalize(),Ir.crossVectors(kt,Ln),r[0]=Ln.x,r[4]=Ir.x,r[8]=kt.x,r[1]=Ln.y,r[5]=Ir.y,r[9]=kt.y,r[2]=Ln.z,r[6]=Ir.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],v=i[3],x=i[7],M=i[11],T=i[15],A=r[0],w=r[4],C=r[8],y=r[12],S=r[1],P=r[5],L=r[9],D=r[13],k=r[2],X=r[6],W=r[10],Y=r[14],H=r[3],te=r[7],ie=r[11],le=r[15];return a[0]=s*A+o*S+l*k+c*H,a[4]=s*w+o*P+l*X+c*te,a[8]=s*C+o*L+l*W+c*ie,a[12]=s*y+o*D+l*Y+c*le,a[1]=u*A+h*S+f*k+m*H,a[5]=u*w+h*P+f*X+m*te,a[9]=u*C+h*L+f*W+m*ie,a[13]=u*y+h*D+f*Y+m*le,a[2]=_*A+g*S+p*k+d*H,a[6]=_*w+g*P+p*X+d*te,a[10]=_*C+g*L+p*W+d*ie,a[14]=_*y+g*D+p*Y+d*le,a[3]=v*A+x*S+M*k+T*H,a[7]=v*w+x*P+M*X+T*te,a[11]=v*C+x*L+M*W+T*ie,a[15]=v*y+x*D+M*Y+T*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+a*l*h-r*c*h-a*o*f+i*c*f+r*o*m-i*l*m)+g*(+t*l*m-t*c*f+a*s*f-r*s*m+r*c*u-a*l*u)+p*(+t*c*h-t*o*m-a*s*h+i*s*m+a*o*u-i*c*u)+d*(-r*o*u-t*l*h+t*o*f+r*s*h-i*s*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],_=e[12],g=e[13],p=e[14],d=e[15],v=h*p*c-g*f*c+g*l*m-o*p*m-h*l*d+o*f*d,x=_*f*c-u*p*c-_*l*m+s*p*m+u*l*d-s*f*d,M=u*g*c-_*h*c+_*o*m-s*g*m-u*o*d+s*h*d,T=_*h*l-u*g*l-_*o*f+s*g*f+u*o*p-s*h*p,A=t*v+i*x+r*M+a*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=v*w,e[1]=(g*f*a-h*p*a-g*r*m+i*p*m+h*r*d-i*f*d)*w,e[2]=(o*p*a-g*l*a+g*r*c-i*p*c-o*r*d+i*l*d)*w,e[3]=(h*l*a-o*f*a-h*r*c+i*f*c+o*r*m-i*l*m)*w,e[4]=x*w,e[5]=(u*p*a-_*f*a+_*r*m-t*p*m-u*r*d+t*f*d)*w,e[6]=(_*l*a-s*p*a-_*r*c+t*p*c+s*r*d-t*l*d)*w,e[7]=(s*f*a-u*l*a+u*r*c-t*f*c-s*r*m+t*l*m)*w,e[8]=M*w,e[9]=(_*h*a-u*g*a-_*i*m+t*g*m+u*i*d-t*h*d)*w,e[10]=(s*g*a-_*o*a+_*i*c-t*g*c-s*i*d+t*o*d)*w,e[11]=(u*o*a-s*h*a-u*i*c+t*h*c+s*i*m-t*o*m)*w,e[12]=T*w,e[13]=(u*g*r-_*h*r+_*i*f-t*g*f-u*i*p+t*h*p)*w,e[14]=(_*o*r-s*g*r-_*i*l+t*g*l+s*i*p-t*o*p)*w,e[15]=(s*h*r-u*o*r+u*i*l-t*h*l-s*i*f+t*o*f)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,m=a*u,_=a*h,g=s*u,p=s*h,d=o*h,v=l*c,x=l*u,M=l*h,T=i.x,A=i.y,w=i.z;return r[0]=(1-(g+d))*T,r[1]=(m+M)*T,r[2]=(_-x)*T,r[3]=0,r[4]=(m-M)*A,r[5]=(1-(f+d))*A,r[6]=(p+v)*A,r[7]=0,r[8]=(_+x)*w,r[9]=(p-v)*w,r[10]=(1-(f+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let a=pi.set(r[0],r[1],r[2]).length();const s=pi.set(r[4],r[5],r[6]).length(),o=pi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);const c=1/a,u=1/s,h=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=An){const l=this.elements,c=2*a/(t-e),u=2*a/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(o===An)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===ya)m=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=An){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(s-a),f=(t+e)*c,m=(i+r)*u;let _,g;if(o===An)_=(s+a)*h,g=-2*h;else if(o===ya)_=a*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const pi=new I,nn=new it,Jd=new I(0,0,0),Qd=new I(1,1,1),Ln=new I,Ir=new I,kt=new I,Ml=new it,vl=new vr;class fn{constructor(e=0,t=0,i=0,r=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ml,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vl.setFromEuler(this),this.setFromQuaternion(vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eh=0;const Sl=new I,mi=new vr,xn=new it,Nr=new I,Ji=new I,th=new I,nh=new vr,yl=new I(1,0,0),El=new I(0,1,0),bl=new I(0,0,1),Al={type:"added"},ih={type:"removed"},gi={type:"childadded",child:null},Ka={type:"childremoved",child:null};class St extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new I,t=new fn,i=new vr,r=new I(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Be}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Ji,Nr,this.up):xn.lookAt(Nr,Ji,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),mi.setFromRotationMatrix(xn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ih),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,nh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),m=s(e.animations),_=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new I,Mn=new I,Za=new I,vn=new I,_i=new I,xi=new I,Tl=new I,Ja=new I,Qa=new I,es=new I,ts=new st,ns=new st,is=new st;class Jt{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),rn.subVectors(e,t),r.cross(rn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){rn.subVectors(r,t),Mn.subVectors(i,t),Za.subVectors(e,t);const s=rn.dot(rn),o=rn.dot(Mn),l=rn.dot(Za),c=Mn.dot(Mn),u=Mn.dot(Za),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const f=1/h,m=(c*l-o*u)*f,_=(s*u-o*l)*f;return a.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,vn.x),l.addScaledVector(s,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return ts.setScalar(0),ns.setScalar(0),is.setScalar(0),ts.fromBufferAttribute(e,t),ns.fromBufferAttribute(e,i),is.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ts,a.x),s.addScaledVector(ns,a.y),s.addScaledVector(is,a.z),s}static isFrontFacing(e,t,i,r){return rn.subVectors(i,t),Mn.subVectors(e,t),rn.cross(Mn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),rn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return Jt.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;_i.subVectors(r,i),xi.subVectors(a,i),Ja.subVectors(e,i);const l=_i.dot(Ja),c=xi.dot(Ja);if(l<=0&&c<=0)return t.copy(i);Qa.subVectors(e,r);const u=_i.dot(Qa),h=xi.dot(Qa);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(_i,s);es.subVectors(e,a);const m=_i.dot(es),_=xi.dot(es);if(_>=0&&m<=_)return t.copy(a);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(xi,o);const p=u*_-m*h;if(p<=0&&h-u>=0&&m-_>=0)return Tl.subVectors(a,r),o=(h-u)/(h-u+(m-_)),t.copy(r).addScaledVector(Tl,o);const d=1/(p+g+f);return s=g*d,o=f*d,t.copy(i).addScaledVector(_i,s).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function rs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ne{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Hd(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=rs(s,a,e+1/3),this.g=rs(s,a,e),this.b=rs(s,a,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=vt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){const i=nu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Je.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Ye(Ct.r*255,0,255))*65536+Math.round(Ye(Ct.g*255,0,255))*256+Math.round(Ye(Ct.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,a=Ct.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=vt){Je.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Fr);const i=Ga(Dn.h,Fr.h,t),r=Ga(Dn.s,Fr.s,t),a=Ga(Dn.l,Fr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new Ne;Ne.NAMES=nu;let rh=0;class kn extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Ni,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ps,this.blendDst=Us,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(i.blending=this.blending),this.side!==wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ps&&(i.blendSrc=this.blendSrc),this.blendDst!==Us&&(i.blendDst=this.blendDst),this.blendEquation!==Qn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zt extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new I,Or=new Fe;class mt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),a=at(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}}class iu extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ru extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Tt extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ah=0;const jt=new it,as=new St,Mi=new I,Vt=new si,Qi=new si,bt=new I;class xt extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jc(e)?ru:iu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Be().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return as.lookAt(e),as.updateMatrix(),this.applyMatrix4(as.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Tt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];Vt.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Vt.min,Qi.min),Vt.expandByPoint(bt),bt.addVectors(Vt.max,Qi.max),Vt.expandByPoint(bt)):(Vt.expandByPoint(Qi.min),Vt.expandByPoint(Qi.max))}Vt.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)bt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bt.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(e,c),bt.add(Mi)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;const c=new I,u=new I,h=new I,f=new Fe,m=new Fe,_=new Fe,g=new I,p=new I;function d(C,y,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),f.fromBufferAttribute(a,C),m.fromBufferAttribute(a,y),_.fromBufferAttribute(a,S),u.sub(c),h.sub(c),m.sub(f),_.sub(f);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(P),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(P),o[C].add(g),o[y].add(g),o[S].add(g),l[C].add(p),l[y].add(p),l[S].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,y=v.length;C<y;++C){const S=v[C],P=S.start,L=S.count;for(let D=P,k=P+L;D<k;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new I,M=new I,T=new I,A=new I;function w(C){T.fromBufferAttribute(r,C),A.copy(T);const y=o[C];x.copy(y),x.sub(T.multiplyScalar(T.dot(y))).normalize(),M.crossVectors(A,y);const P=M.dot(l[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,y=v.length;C<y;++C){const S=v[C],P=S.start,L=S.count;for(let D=P,k=P+L;D<k;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*u;for(let d=0;d<u;d++)f[_++]=c[m++]}return new mt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new it,Yn=new No,Br=new oi,Rl=new I,zr=new I,Hr=new I,Gr=new I,ss=new I,kr=new I,Cl=new I,Vr=new I;class ct extends St{constructor(e=new xt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){kr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(ss.fromBufferAttribute(h,e),s?kr.addScaledVector(ss,u):kr.addScaledVector(ss.sub(t),u))}t.add(kr)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(a),Yn.copy(e.ray).recast(e.near),!(Br.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Br,Rl)===null||Yn.origin.distanceToSquared(Rl)>(e.far-e.near)**2))&&(wl.copy(a).invert(),Yn.copy(e.ray).applyMatrix4(wl),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=s[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=v,T=x;M<T;M+=3){const A=o.getX(M),w=o.getX(M+1),C=o.getX(M+2);r=Wr(this,d,e,i,c,u,h,A,w,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const v=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);r=Wr(this,s,e,i,c,u,h,v,x,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=s[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=v,T=x;M<T;M+=3){const A=M,w=M+1,C=M+2;r=Wr(this,d,e,i,c,u,h,A,w,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const v=p,x=p+1,M=p+2;r=Wr(this,s,e,i,c,u,h,v,x,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function sh(n,e,t,i,r,a,s,o){let l;if(e.side===Ht?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===wn,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:n}}function Wr(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,zr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Gr);const u=sh(n,e,t,i,zr,Hr,Gr,Cl);if(u){const h=new I;Jt.getBarycoord(Cl,zr,Hr,Gr,h),r&&(u.uv=Jt.getInterpolatedAttribute(r,o,l,c,h,new Fe)),a&&(u.uv1=Jt.getInterpolatedAttribute(a,o,l,c,h,new Fe)),s&&(u.normal=Jt.getInterpolatedAttribute(s,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Jt.getNormal(zr,Hr,Gr,f.normal),u.face=f,u.barycoord=h}return u}class Sr extends xt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,s,a,0),_("z","y","x",1,-1,i,t,-e,s,a,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,a,4),_("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function _(g,p,d,v,x,M,T,A,w,C,y){const S=M/w,P=T/C,L=M/2,D=T/2,k=A/2,X=w+1,W=C+1;let Y=0,H=0;const te=new I;for(let ie=0;ie<W;ie++){const le=ie*P-D;for(let ce=0;ce<X;ce++){const ve=ce*S-L;te[g]=ve*v,te[p]=le*x,te[d]=k,c.push(te.x,te.y,te.z),te[g]=0,te[p]=0,te[d]=A>0?1:-1,u.push(te.x,te.y,te.z),h.push(ce/w),h.push(1-ie/C),Y+=1}}for(let ie=0;ie<C;ie++)for(let le=0;le<w;le++){const ce=f+le+X*ie,ve=f+le+X*(ie+1),q=f+(le+1)+X*(ie+1),Q=f+(le+1)+X*ie;l.push(ce,ve,Q),l.push(ve,q,Q),H+=6}o.addGroup(m,H,y),m+=H,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function It(n){const e={};for(let t=0;t<n.length;t++){const i=Wi(n[t]);for(const r in i)e[r]=i[r]}return e}function oh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const lh={clone:Wi,merge:It};var ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class su extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new I,Pl=new Fe,Ul=new Fe;class Xt extends su{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Ul),t.subVectors(Ul,Pl)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vi=-90,Si=1;class dh extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xt(vi,Si,e,t);r.layers=this.layers,this.add(r);const a=new Xt(vi,Si,e,t);a.layers=this.layers,this.add(a);const s=new Xt(vi,Si,e,t);s.layers=this.layers,this.add(s);const o=new Xt(vi,Si,e,t);o.layers=this.layers,this.add(o);const l=new Xt(vi,Si,e,t);l.layers=this.layers,this.add(l);const c=new Xt(vi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Fo extends Ut{constructor(e,t,i,r,a,s,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:zi,super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hh extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sr(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:Wi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:zn});a.uniforms.tEquirect.value=t;const s=new ct(r,a),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=un),new dh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}class fh extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ph{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dt=new I;class ba{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),a=at(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Li extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const er=new I,Ei=new I,bi=new I,Ai=new Fe,tr=new Fe,ou=new it,Xr=new I,nr=new I,qr=new I,Ll=new Fe,os=new Fe,Dl=new Fe;class fr extends St{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ph(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new ba(i,3,0,!1)),yi.setAttribute("uv",new ba(i,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-bi.z);const i=this.material.rotation;let r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));const s=this.center;Yr(Xr.set(-.5,-.5,0),bi,s,Ei,r,a),Yr(nr.set(.5,-.5,0),bi,s,Ei,r,a),Yr(qr.set(.5,.5,0),bi,s,Ei,r,a),Ll.set(0,0),os.set(1,0),Dl.set(1,1);let o=e.ray.intersectTriangle(Xr,nr,qr,!1,er);if(o===null&&(Yr(nr.set(-.5,.5,0),bi,s,Ei,r,a),os.set(0,1),o=e.ray.intersectTriangle(Xr,qr,nr,!1,er),o===null))return;const l=e.ray.origin.distanceTo(er);l<e.near||l>e.far||t.push({distance:l,point:er.clone(),uv:Jt.getInterpolation(er,Xr,nr,qr,Ll,os,Dl,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(n,e,t,i,r,a){Ai.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(tr.x=a*Ai.x-r*Ai.y,tr.y=r*Ai.x+a*Ai.y):tr.copy(Ai),n.copy(e),n.x+=tr.x,n.y+=tr.y,n.applyMatrix4(ou)}class mh extends Ut{constructor(e=null,t=1,i=1,r,a,s,o,l,c=qt,u=qt,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends mt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ti=new it,Nl=new it,$r=[],Fl=new si,gh=new it,ir=new ct,rr=new oi;class lu extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),Fl.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),rr.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),e.ray.intersectsSphere(rr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ti),Nl.multiplyMatrices(i,Ti),ir.matrixWorld=Nl,ir.raycast(e,$r);for(let s=0,o=$r.length;s<o;s++){const l=$r[s];l.instanceId=a,l.object=this,t.push(l)}$r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mh(new Float32Array(r*this.count),r,this.count,Uo,dn));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<i.length;c++)s+=i[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ls=new I,_h=new I,xh=new Be;class Zn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ls.subVectors(i,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ls),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xh.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new oi,jr=new I;class Oo{constructor(e=new Zn,t=new Zn,i=new Zn,r=new Zn,a=new Zn,s=new Zn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An){const i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,f-c,p-m,M-d).normalize(),i[1].setComponents(l+a,f+c,p+m,M+d).normalize(),i[2].setComponents(l+s,f+u,p+_,M+v).normalize(),i[3].setComponents(l-s,f-u,p-_,M-v).normalize(),i[4].setComponents(l-o,f-h,p-g,M-x).normalize(),t===An)i[5].setComponents(l+o,f+h,p+g,M+x).normalize();else if(t===ya)i[5].setComponents(o,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(jr.x=r.normal.x>0?e.max.x:e.min.x,jr.y=r.normal.y>0?e.max.y:e.min.y,jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pa extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Aa=new I,Ta=new I,Ol=new it,ar=new No,Kr=new oi,cs=new I,Bl=new I;class Bo extends St{constructor(e=new xt,t=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Aa.fromBufferAttribute(t,r-1),Ta.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Aa.distanceTo(Ta);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(r),Kr.radius+=a,e.ray.intersectsSphere(Kr)===!1)return;Ol.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Ol);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=m,p=_-1;g<p;g+=c){const d=u.getX(g),v=u.getX(g+1),x=Zr(this,e,ar,l,d,v);x&&t.push(x)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(m),d=Zr(this,e,ar,l,g,p);d&&t.push(d)}}else{const m=Math.max(0,s.start),_=Math.min(f.count,s.start+s.count);for(let g=m,p=_-1;g<p;g+=c){const d=Zr(this,e,ar,l,g,g+1);d&&t.push(d)}if(this.isLineLoop){const g=Zr(this,e,ar,l,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Zr(n,e,t,i,r,a){const s=n.geometry.attributes.position;if(Aa.fromBufferAttribute(s,r),Ta.fromBufferAttribute(s,a),t.distanceSqToSegment(Aa,Ta,cs,Bl)>i)return;cs.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(cs);if(!(l<e.near||l>e.far))return{distance:l,point:Bl.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}class Ua extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zl=new it,_o=new No,Jr=new oi,Qr=new I;class La extends St{constructor(e=new xt,t=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(r),Jr.radius+=a,e.ray.intersectsSphere(Jr)===!1)return;zl.copy(r).invert(),_o.copy(e.ray).applyMatrix4(zl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let _=f,g=m;_<g;_++){const p=c.getX(_);Qr.fromBufferAttribute(h,p),Hl(Qr,p,l,r,e,t,this)}}else{const f=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let _=f,g=m;_<g;_++)Qr.fromBufferAttribute(h,_),Hl(Qr,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Hl(n,e,t,i,r,a,s){const o=_o.distanceSqToPoint(n);if(o<t){const l=new I;_o.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class hn extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yi extends Ut{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cu extends Ut{constructor(e,t,i,r,a,s,o,l,c,u=Fi){if(u!==Fi&&u!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Fi&&(i=ri),i===void 0&&u===ki&&(i=Gi),super(null,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Da extends xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(a.slice(),3)),this.setAttribute("uv",new Tt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new I,M=new I,T=new I;for(let A=0;A<t.length;A+=3)m(t[A+0],x),m(t[A+1],M),m(t[A+2],T),l(x,M,T,v)}function l(v,x,M,T){const A=T+1,w=[];for(let C=0;C<=A;C++){w[C]=[];const y=v.clone().lerp(M,C/A),S=x.clone().lerp(M,C/A),P=A-C;for(let L=0;L<=P;L++)L===0&&C===A?w[C][L]=y:w[C][L]=y.clone().lerp(S,L/P)}for(let C=0;C<A;C++)for(let y=0;y<2*(A-C)-1;y++){const S=Math.floor(y/2);y%2===0?(f(w[C][S+1]),f(w[C+1][S]),f(w[C][S])):(f(w[C][S+1]),f(w[C+1][S+1]),f(w[C+1][S]))}}function c(v){const x=new I;for(let M=0;M<a.length;M+=3)x.x=a[M+0],x.y=a[M+1],x.z=a[M+2],x.normalize().multiplyScalar(v),a[M+0]=x.x,a[M+1]=x.y,a[M+2]=x.z}function u(){const v=new I;for(let x=0;x<a.length;x+=3){v.x=a[x+0],v.y=a[x+1],v.z=a[x+2];const M=p(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;s.push(M,1-T)}_(),h()}function h(){for(let v=0;v<s.length;v+=6){const x=s[v+0],M=s[v+2],T=s[v+4],A=Math.max(x,M,T),w=Math.min(x,M,T);A>.9&&w<.1&&(x<.2&&(s[v+0]+=1),M<.2&&(s[v+2]+=1),T<.2&&(s[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function m(v,x){const M=v*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function _(){const v=new I,x=new I,M=new I,T=new I,A=new Fe,w=new Fe,C=new Fe;for(let y=0,S=0;y<a.length;y+=9,S+=6){v.set(a[y+0],a[y+1],a[y+2]),x.set(a[y+3],a[y+4],a[y+5]),M.set(a[y+6],a[y+7],a[y+8]),A.set(s[S+0],s[S+1]),w.set(s[S+2],s[S+3]),C.set(s[S+4],s[S+5]),T.copy(v).add(x).add(M).divideScalar(3);const P=p(T);g(A,S+0,v,P),g(w,S+2,x,P),g(C,S+4,M,P)}}function g(v,x,M,T){T<0&&v.x===1&&(s[x]=v.x-1),M.x===0&&M.z===0&&(s[x]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.vertices,e.indices,e.radius,e.details)}}class yr extends Da{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yr(e.radius,e.detail)}}class zo extends Da{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zo(e.radius,e.detail)}}class Ia extends xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const v=d*f-s;for(let x=0;x<c;x++){const M=x*h-a;_.push(M,-v,0),g.push(0,0,1),p.push(x/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){const x=v+c*d,M=v+c*(d+1),T=v+1+c*(d+1),A=v+1+c*d;m.push(x,M,A),m.push(M,T,A)}this.setIndex(m),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.width,e.height,e.widthSegments,e.heightSegments)}}class _r extends xt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const f=(t-e)/r,m=new I,_=new Fe;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const d=a+p/i*s;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,u.push(_.x,_.y)}h+=f}for(let g=0;g<r;g++){const p=g*(i+1);for(let d=0;d<i;d++){const v=d+p,x=v,M=v+i+1,T=v+i+2,A=v+1;o.push(x,M,A),o.push(M,T,A)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wt extends xt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+o,Math.PI);let c=0;const u=[],h=new I,f=new I,m=[],_=[],g=[],p=[];for(let d=0;d<=i;d++){const v=[],x=d/i;let M=0;d===0&&s===0?M=.5/t:d===i&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){const A=T/t;h.x=-e*Math.cos(r+A*a)*Math.sin(s+x*o),h.y=e*Math.cos(s+x*o),h.z=e*Math.sin(r+A*a)*Math.sin(s+x*o),_.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(A+M,1-x),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const x=u[d][v+1],M=u[d][v],T=u[d+1][v],A=u[d+1][v+1];(d!==0||s>0)&&m.push(x,M,A),(d!==i-1||l<Math.PI)&&m.push(M,T,A)}this.setIndex(m),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ii extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mh extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vh extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uu extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const us=new it,Gl=new I,kl=new I;class Sh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gl),kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kl),t.updateMatrixWorld(),us.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(us),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vl=new it,sr=new I,ds=new I;class yh extends Sh{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),i.position.copy(sr),ds.copy(i.position),ds.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ds),i.updateMatrixWorld(),r.makeTranslation(-sr.x,-sr.y,-sr.z),Vl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class xo extends uu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Eh extends su{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bh extends uu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ah extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function Wl(n,e,t,i){const r=Th(i);switch(t){case Wc:return n*e;case qc:return n*e;case Yc:return n*e*2;case Uo:return n*e/r.components*r.byteLength;case Lo:return n*e/r.components*r.byteLength;case $c:return n*e*2/r.components*r.byteLength;case Do:return n*e*2/r.components*r.byteLength;case Xc:return n*e*3/r.components*r.byteLength;case an:return n*e*4/r.components*r.byteLength;case Io:return n*e*4/r.components*r.byteLength;case da:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vs:case Xs:return Math.max(n,16)*Math.max(e,8)/4;case ks:case Ws:return Math.max(n,8)*Math.max(e,8)/2;case qs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Js:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qs:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ma:case co:case uo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jc:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fo:case po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Th(n){switch(n){case Rn:case Gc:return{byteLength:1,components:1};case gr:case kc:case Mr:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case ri:case Ro:case dn:return{byteLength:4,components:1};case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function du(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function wh(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ch=`#ifdef USE_ALPHAHASH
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
#endif`,Ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ih=`#ifdef USE_AOMAP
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
#endif`,Nh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fh=`#ifdef USE_BATCHING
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
#endif`,Oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gh=`#ifdef USE_IRIDESCENCE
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
#endif`,kh=`#ifdef USE_BUMPMAP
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
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zh=`#define PI 3.141592653589793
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
} // validated`,Jh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qh=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Rf=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Rh,alphahash_pars_fragment:Ch,alphamap_fragment:Ph,alphamap_pars_fragment:Uh,alphatest_fragment:Lh,alphatest_pars_fragment:Dh,aomap_fragment:Ih,aomap_pars_fragment:Nh,batching_pars_vertex:Fh,batching_vertex:Oh,begin_vertex:Bh,beginnormal_vertex:zh,bsdfs:Hh,iridescence_fragment:Gh,bumpmap_pars_fragment:kh,clipping_planes_fragment:Vh,clipping_planes_pars_fragment:Wh,clipping_planes_pars_vertex:Xh,clipping_planes_vertex:qh,color_fragment:Yh,color_pars_fragment:$h,color_pars_vertex:jh,color_vertex:Kh,common:Zh,cube_uv_reflection_fragment:Jh,defaultnormal_vertex:Qh,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:rf,colorspace_fragment:af,colorspace_pars_fragment:sf,envmap_fragment:of,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:df,fog_vertex:hf,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:_f,lights_lambert_fragment:xf,lights_lambert_pars_fragment:Mf,lights_pars_begin:vf,lights_toon_fragment:yf,lights_toon_pars_fragment:Ef,lights_phong_fragment:bf,lights_phong_pars_fragment:Af,lights_physical_fragment:Tf,lights_physical_pars_fragment:wf,lights_fragment_begin:Rf,lights_fragment_maps:Cf,lights_fragment_end:Pf,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Lf,logdepthbuf_pars_vertex:Df,logdepthbuf_vertex:If,map_fragment:Nf,map_pars_fragment:Ff,map_particle_fragment:Of,map_particle_pars_fragment:Bf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Gf,morphcolor_vertex:kf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:qf,normal_fragment_maps:Yf,normal_pars_fragment:$f,normal_pars_vertex:jf,normal_vertex:Kf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:sp,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:hp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:xp,specularmap_pars_fragment:Mp,tonemapping_fragment:vp,tonemapping_pars_fragment:Sp,transmission_fragment:yp,transmission_pars_fragment:Ep,uv_pars_fragment:bp,uv_pars_vertex:Ap,uv_vertex:Tp,worldpos_vertex:wp,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Pp,backgroundCube_frag:Up,cube_vert:Lp,cube_frag:Dp,depth_vert:Ip,depth_frag:Np,distanceRGBA_vert:Fp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:Hp,linedashed_frag:Gp,meshbasic_vert:kp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:$p,meshnormal_frag:jp,meshphong_vert:Kp,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:rm,shadow_frag:am,sprite_vert:sm,sprite_frag:om},se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},on={basic:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:It([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:It([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:It([se.points,se.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:It([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:It([se.common,se.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:It([se.sprite,se.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:It([se.common,se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:It([se.lights,se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};on.physical={uniforms:It([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const ea={r:0,b:0,g:0},jn=new fn,lm=new it;function cm(n,e,t,i,r,a,s){const o=new Ne(0);let l=a===!0?0:1,c,u,h=null,f=0,m=null;function _(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function g(x){let M=!1;const T=_(x);T===null?d(o,l):T&&T.isColor&&(d(T,1),M=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,M){const T=_(M);T&&(T.isCubeTexture||T.mapping===Ca)?(u===void 0&&(u=new ct(new Sr(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Wi(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),jn.copy(M.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(jn)),u.material.toneMapped=Je.getTransfer(T.colorSpace)!==rt,(h!==T||f!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ct(new Ia(2,2),new pn({name:"BackgroundMaterial",uniforms:Wi(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Je.getTransfer(T.colorSpace)!==rt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,M){x.getRGB(ea,au(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,M,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:g,addToRenderList:p,dispose:v}}function um(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,s=!1;function o(S,P,L,D,k){let X=!1;const W=h(D,L,P);a!==W&&(a=W,c(a.object)),X=m(S,D,L,k),X&&_(S,D,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,M(S,P,L,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,P,L){const D=L.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let X=k[P.id];X===void 0&&(X={},k[P.id]=X);let W=X[D];return W===void 0&&(W=f(l()),X[D]=W),W}function f(S){const P=[],L=[],D=[];for(let k=0;k<t;k++)P[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:D,object:S,attributes:{},index:null}}function m(S,P,L,D){const k=a.attributes,X=P.attributes;let W=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){const ie=k[H];let le=X[H];if(le===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),ie===void 0||ie.attribute!==le||le&&ie.data!==le.data)return!0;W++}return a.attributesNum!==W||a.index!==D}function _(S,P,L,D){const k={},X=P.attributes;let W=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){let ie=X[H];ie===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));const le={};le.attribute=ie,ie&&ie.data&&(le.data=ie.data),k[H]=le,W++}a.attributes=k,a.attributesNum=W,a.index=D}function g(){const S=a.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function p(S){d(S,0)}function d(S,P){const L=a.newAttributes,D=a.enabledAttributes,k=a.attributeDivisors;L[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),k[S]!==P&&(n.vertexAttribDivisor(S,P),k[S]=P)}function v(){const S=a.newAttributes,P=a.enabledAttributes;for(let L=0,D=P.length;L<D;L++)P[L]!==S[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function x(S,P,L,D,k,X,W){W===!0?n.vertexAttribIPointer(S,P,L,k,X):n.vertexAttribPointer(S,P,L,D,k,X)}function M(S,P,L,D){g();const k=D.attributes,X=L.getAttributes(),W=P.defaultAttributeValues;for(const Y in X){const H=X[Y];if(H.location>=0){let te=k[Y];if(te===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),te!==void 0){const ie=te.normalized,le=te.itemSize,ce=e.get(te);if(ce===void 0)continue;const ve=ce.buffer,q=ce.type,Q=ce.bytesPerElement,re=q===n.INT||q===n.UNSIGNED_INT||te.gpuType===Ro;if(te.isInterleavedBufferAttribute){const ae=te.data,be=ae.stride,Pe=te.offset;if(ae.isInstancedInterleavedBuffer){for(let Ge=0;Ge<H.locationSize;Ge++)d(H.location+Ge,ae.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)p(H.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Ge=0;Ge<H.locationSize;Ge++)x(H.location+Ge,le/H.locationSize,q,ie,be*Q,(Pe+le/H.locationSize*Ge)*Q,re)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)d(H.location+ae,te.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<H.locationSize;ae++)p(H.location+ae);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let ae=0;ae<H.locationSize;ae++)x(H.location+ae,le/H.locationSize,q,ie,le*Q,le/H.locationSize*ae*Q,re)}}else if(W!==void 0){const ie=W[Y];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(H.location,ie);break;case 3:n.vertexAttrib3fv(H.location,ie);break;case 4:n.vertexAttrib4fv(H.location,ie);break;default:n.vertexAttrib1fv(H.location,ie)}}}}v()}function T(){C();for(const S in i){const P=i[S];for(const L in P){const D=P[L];for(const k in D)u(D[k].object),delete D[k];delete P[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const L in P){const D=P[L];for(const k in D)u(D[k].object),delete D[k];delete P[L]}delete i[S.id]}function w(S){for(const P in i){const L=i[P];if(L[S.id]===void 0)continue;const D=L[S.id];for(const k in D)u(D[k].object),delete D[k];delete L[S.id]}}function C(){y(),s=!0,a!==r&&(a=r,c(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function dm(n,e,t){let i;function r(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)s(c[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hm(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(w){return!(w!==an&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Rn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!C)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:A}}function fm(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new Zn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||_===null||_.length===0||a&&!p)a?u(null):c();else{const v=a?0:i,x=v*4;let M=d.clippingState||null;l.value=M,M=u(_,f,x,m);for(let T=0;T!==x;++T)M[T]=t[T];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const d=m+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,M=m;x!==g;++x,M+=4)s.copy(h[x]).applyMatrix4(v,o),s.normal.toArray(p,M),p[M+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function pm(n){let e=new WeakMap;function t(s,o){return o===zs?s.mapping=zi:o===Hs&&(s.mapping=Hi),s}function i(s){if(s&&s.isTexture){const o=s.mapping;if(o===zs||o===Hs)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new hh(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const Di=4,Xl=[.125,.215,.35,.446,.526,.582],ei=20,hs=new Eh,ql=new Ne;let fs=null,ps=0,ms=0,gs=!1;const Jn=(1+Math.sqrt(5))/2,wi=1/Jn,Yl=[new I(-Jn,wi,0),new I(Jn,wi,0),new I(-wi,0,Jn),new I(wi,0,Jn),new I(0,Jn,-wi),new I(0,Jn,wi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){fs=this._renderer.getRenderTarget(),ps=this._renderer.getActiveCubeFace(),ms=this._renderer.getActiveMipmapLevel(),gs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fs,ps,ms),this._renderer.xr.enabled=gs,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fs=this._renderer.getRenderTarget(),ps=this._renderer.getActiveCubeFace(),ms=this._renderer.getActiveMipmapLevel(),gs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Mr,format:an,colorSpace:Vi,depthBuffer:!1},r=jl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(a)),this._blurMaterial=gm(a,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,hs)}_sceneToCubeUV(e,t,i,r){const o=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ql),u.toneMapping=Hn,u.autoClear=!1;const m=new Zt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),_=new ct(new Sr,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(ql),g=!0);for(let d=0;d<6;d++){const v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const x=this._cubeSize;ta(r,v*x,d>2?x:0,x,x),u.setRenderTarget(r),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===zi||e.mapping===Hi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;ta(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,hs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Yl[(r-a-1)%Yl.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ct(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ei-1),g=a/_,p=isFinite(a)?1+Math.floor(u*g):ei;p>ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ei}`);const d=[];let v=0;for(let w=0;w<ei;++w){const C=w/g,y=Math.exp(-C*C/2);d.push(y),w===0?v+=y:w<p&&(v+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-i;const M=this._sizeLods[r],T=3*M*(r>x-Di?r-x+Di:0),A=4*(this._cubeSize-M);ta(t,T,A,3*M,2*M),l.setRenderTarget(t),l.render(h,hs)}}function mm(n){const e=[],t=[],i=[];let r=n;const a=n-Di+1+Xl.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let l=1/o;s>n-Di?l=Xl[s-n+Di-1]:s===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,g=3,p=2,d=1,v=new Float32Array(g*_*m),x=new Float32Array(p*_*m),M=new Float32Array(d*_*m);for(let A=0;A<m;A++){const w=A%3*2/3-1,C=A>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(y,g*_*A),x.set(f,p*_*A);const S=[A,A,A,A,A,A];M.set(S,d*_*A)}const T=new xt;T.setAttribute("position",new mt(v,g)),T.setAttribute("uv",new mt(x,p)),T.setAttribute("faceIndex",new mt(M,d)),e.push(T),r>Di&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jl(n,e,t){const i=new ai(n,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ta(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function gm(n,e,t){const i=new Float32Array(ei),r=new I(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Kl(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Zl(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Ho(){return`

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
	`}function _m(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===zs||l===Hs,u=l===zi||l===Hi;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new $l(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new $l(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function xm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ui("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Mm(n,e,t,i){const r={},a=new WeakMap;function s(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",s),delete r[f.id];const m=a.get(f);m&&(e.remove(m),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const v=m.array;g=m.version;for(let x=0,M=v.length;x<M;x+=3){const T=v[x+0],A=v[x+1],w=v[x+2];f.push(T,A,A,w,w,T)}}else if(_!==void 0){const v=_.array;g=_.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const T=x+0,A=x+1,w=x+2;f.push(T,A,A,w,w,T)}}else return;const p=new(Jc(f)?ru:iu)(f,1);p.version=g;const d=a.get(h);d&&e.remove(d),a.set(h,p)}function u(h){const f=a.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function vm(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,m){n.drawElements(i,m,a,f*s),t.update(m,i,1)}function c(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,a,f*s,_),t.update(m,i,_))}function u(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,i,1)}function h(f,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/s,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,f,0,g,0,_);let d=0;for(let v=0;v<_;v++)d+=m[v]*g[v];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ym(n,e,t){const i=new WeakMap,r=new st;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),g===!0&&(M=2),p===!0&&(M=3);let T=o.attributes.position.count*M,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*A*4*h),C=new eu(w,T,A,h);C.type=dn,C.needsUpdate=!0;const y=M*4;for(let P=0;P<h;P++){const L=d[P],D=v[P],k=x[P],X=T*A*4*P;for(let W=0;W<L.count;W++){const Y=W*y;_===!0&&(r.fromBufferAttribute(L,W),w[X+Y+0]=r.x,w[X+Y+1]=r.y,w[X+Y+2]=r.z,w[X+Y+3]=0),g===!0&&(r.fromBufferAttribute(D,W),w[X+Y+4]=r.x,w[X+Y+5]=r.y,w[X+Y+6]=r.z,w[X+Y+7]=0),p===!0&&(r.fromBufferAttribute(k,W),w[X+Y+8]=r.x,w[X+Y+9]=r.y,w[X+Y+10]=r.z,w[X+Y+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new Fe(T,A)},i.set(o,f),o.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function Em(n,e,t,i){let r=new WeakMap;function a(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function s(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}const hu=new Ut,Jl=new cu(1,1),fu=new eu,pu=new Kd,mu=new Fo,Ql=[],ec=[],tc=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function $i(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=Ql[r];if(a===void 0&&(a=new Float32Array(r),Ql[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Na(n,e){let t=ec[e];t===void 0&&(t=new Int32Array(e),ec[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function Rm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,i))return;ic.set(i),n.uniformMatrix2fv(this.addr,!1,ic),Et(t,i)}}function Cm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,i))return;nc.set(i),n.uniformMatrix3fv(this.addr,!1,nc),Et(t,i)}}function Pm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,i))return;tc.set(i),n.uniformMatrix4fv(this.addr,!1,tc),Et(t,i)}}function Um(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function Nm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function Om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function Bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function zm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Jl.compareFunction=Zc,a=Jl):a=hu,t.setTexture2D(e||a,r)}function Hm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pu,r)}function Gm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mu,r)}function km(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fu,r)}function Vm(n){switch(n){case 5126:return bm;case 35664:return Am;case 35665:return Tm;case 35666:return wm;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Um;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Im;case 5125:return Nm;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return km}}function Wm(n,e){n.uniform1fv(this.addr,e)}function Xm(n,e){const t=$i(e,this.size,2);n.uniform2fv(this.addr,t)}function qm(n,e){const t=$i(e,this.size,3);n.uniform3fv(this.addr,t)}function Ym(n,e){const t=$i(e,this.size,4);n.uniform4fv(this.addr,t)}function $m(n,e){const t=$i(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jm(n,e){const t=$i(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Km(n,e){const t=$i(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zm(n,e){n.uniform1iv(this.addr,e)}function Jm(n,e){n.uniform2iv(this.addr,e)}function Qm(n,e){n.uniform3iv(this.addr,e)}function e0(n,e){n.uniform4iv(this.addr,e)}function t0(n,e){n.uniform1uiv(this.addr,e)}function n0(n,e){n.uniform2uiv(this.addr,e)}function i0(n,e){n.uniform3uiv(this.addr,e)}function r0(n,e){n.uniform4uiv(this.addr,e)}function a0(n,e,t){const i=this.cache,r=e.length,a=Na(t,r);yt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||hu,a[s])}function s0(n,e,t){const i=this.cache,r=e.length,a=Na(t,r);yt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||pu,a[s])}function o0(n,e,t){const i=this.cache,r=e.length,a=Na(t,r);yt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||mu,a[s])}function l0(n,e,t){const i=this.cache,r=e.length,a=Na(t,r);yt(i,a)||(n.uniform1iv(this.addr,a),Et(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||fu,a[s])}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return $m;case 35675:return jm;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Qm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}class u0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}}class d0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c0(t.type)}}class h0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const _s=/(\w+)(\])?(\[|\.)?/g;function rc(n,e){n.seq.push(e),n.map[e.id]=e}function f0(n,e,t){const i=n.name,r=i.length;for(_s.lastIndex=0;;){const a=_s.exec(i),s=_s.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){rc(t,c===void 0?new u0(o,n,e):new d0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new h0(o),rc(t,h)),t=h}}}class ga{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);f0(a,s,this)}}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function ac(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const p0=37297;let m0=0;function g0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const sc=new Be;function _0(n){Je._getMatrix(sc,Je.workingColorSpace,n);const e=`mat3( ${sc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function oc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g0(n.getShaderSource(e),s)}else return r}function x0(n,e){const t=_0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M0(n,e){let t;switch(e){case yd:t="Linear";break;case Ed:t="Reinhard";break;case bd:t="Cineon";break;case Ad:t="ACESFilmic";break;case wd:t="AgX";break;case Rd:t="Neutral";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new I;function v0(){Je.getLuminanceCoefficients(na);const n=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function y0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function pr(n){return n!==""}function lc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(n){return n.replace(b0,T0)}const A0=new Map;function T0(n,e){let t=He[e];if(t===void 0){const i=A0.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mo(t)}const w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(n){return n.replace(w0,R0)}function R0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function dc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function C0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===td?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function P0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zi:case Hi:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hi:e="ENVMAP_MODE_REFRACTION";break}return e}function L0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case vd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function D0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function I0(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=C0(t),c=P0(t),u=U0(t),h=L0(t),f=D0(t),m=S0(t),_=y0(a),g=r.createProgram();let p,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),d.length>0&&(d+=`
`)):(p=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),d=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?He.tonemapping_pars_fragment:"",t.toneMapping!==Hn?M0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,x0("linearToOutputTexel",t.outputColorSpace),v0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),s=Mo(s),s=lc(s,t),s=cc(s,t),o=Mo(o),o=lc(o,t),o=cc(o,t),s=uc(s),o=uc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=v+p+s,M=v+d+o,T=ac(r,r.VERTEX_SHADER,x),A=ac(r,r.FRAGMENT_SHADER,M);r.attachShader(g,T),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(P){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g).trim(),D=r.getShaderInfoLog(T).trim(),k=r.getShaderInfoLog(A).trim();let X=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,A);else{const Y=oc(r,T,"vertex"),H=oc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Y+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||k==="")&&(W=!1);W&&(P.diagnostics={runnable:X,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:k,prefix:d}})}r.deleteShader(T),r.deleteShader(A),C=new ga(r,g),y=E0(r,g)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,p0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}let N0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new O0(e),t.set(e,i)),i}}class O0{constructor(e){this.id=N0++,this.code=e,this.usedTimes=0}}function B0(n,e,t,i,r,a,s){const o=new tu,l=new F0,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,L,D){const k=L.fog,X=D.geometry,W=y.isMeshStandardMaterial?L.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),H=Y&&Y.mapping===Ca?Y.image.height:null,te=_[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=ie!==void 0?ie.length:0;let ce=0;X.morphAttributes.position!==void 0&&(ce=1),X.morphAttributes.normal!==void 0&&(ce=2),X.morphAttributes.color!==void 0&&(ce=3);let ve,q,Q,re;if(te){const tt=on[te];ve=tt.vertexShader,q=tt.fragmentShader}else ve=y.vertexShader,q=y.fragmentShader,l.update(y),Q=l.getVertexShaderID(y),re=l.getFragmentShaderID(y);const ae=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Ge=D.isBatchedMesh===!0,dt=!!y.map,Ve=!!y.matcap,ot=!!Y,U=!!y.aoMap,Ot=!!y.lightMap,We=!!y.bumpMap,Xe=!!y.normalMap,Se=!!y.displacementMap,lt=!!y.emissiveMap,ye=!!y.metalnessMap,R=!!y.roughnessMap,E=y.anisotropy>0,z=y.clearcoat>0,K=y.dispersion>0,J=y.iridescence>0,j=y.sheen>0,Ee=y.transmission>0,he=E&&!!y.anisotropyMap,ge=z&&!!y.clearcoatMap,je=z&&!!y.clearcoatNormalMap,ne=z&&!!y.clearcoatRoughnessMap,_e=J&&!!y.iridescenceMap,Ce=J&&!!y.iridescenceThicknessMap,Ue=j&&!!y.sheenColorMap,xe=j&&!!y.sheenRoughnessMap,$e=!!y.specularMap,ze=!!y.specularColorMap,ut=!!y.specularIntensityMap,N=Ee&&!!y.transmissionMap,ue=Ee&&!!y.thicknessMap,$=!!y.gradientMap,Z=!!y.alphaMap,pe=y.alphaTest>0,fe=!!y.alphaHash,Oe=!!y.extensions;let ft=Hn;y.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ft=n.toneMapping);const wt={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:ve,fragmentShader:q,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Vi,alphaToCoverage:!!y.alphaToCoverage,map:dt,matcap:Ve,envMap:ot,envMapMode:ot&&Y.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:Ot,bumpMap:We,normalMap:Xe,displacementMap:f&&Se,emissiveMap:lt,normalMapObjectSpace:Xe&&y.normalMapType===Ld,normalMapTangentSpace:Xe&&y.normalMapType===Kc,metalnessMap:ye,roughnessMap:R,anisotropy:E,anisotropyMap:he,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:je,clearcoatRoughnessMap:ne,dispersion:K,iridescence:J,iridescenceMap:_e,iridescenceThicknessMap:Ce,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:$e,specularColorMap:ze,specularIntensityMap:ut,transmission:Ee,transmissionMap:N,thicknessMap:ue,gradientMap:$,opaque:y.transparent===!1&&y.blending===Ni&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:pe,alphaHash:fe,combine:y.combine,mapUv:dt&&g(y.map.channel),aoMapUv:U&&g(y.aoMap.channel),lightMapUv:Ot&&g(y.lightMap.channel),bumpMapUv:We&&g(y.bumpMap.channel),normalMapUv:Xe&&g(y.normalMap.channel),displacementMapUv:Se&&g(y.displacementMap.channel),emissiveMapUv:lt&&g(y.emissiveMap.channel),metalnessMapUv:ye&&g(y.metalnessMap.channel),roughnessMapUv:R&&g(y.roughnessMap.channel),anisotropyMapUv:he&&g(y.anisotropyMap.channel),clearcoatMapUv:ge&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:je&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(y.sheenRoughnessMap.channel),specularMapUv:$e&&g(y.specularMap.channel),specularColorMapUv:ze&&g(y.specularColorMap.channel),specularIntensityMapUv:ut&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:ue&&g(y.thicknessMap.channel),alphaMapUv:Z&&g(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Xe||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(dt||Z),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:be,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ce,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:dt&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===rt,decodeVideoTextureEmissive:lt&&y.emissiveMap.isVideoTexture===!0&&Je.getTransfer(y.emissiveMap.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zt,flipSided:y.side===Ht,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Oe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&y.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function d(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const S=_[y.type];let P;if(S){const L=on[S];P=lh.clone(L.uniforms)}else P=y.uniforms;return P}function T(y,S){let P;for(let L=0,D=u.length;L<D;L++){const k=u[L];if(k.cacheKey===S){P=k,++P.usedTimes;break}}return P===void 0&&(P=new I0(n,S,y,a),u.push(P)),P}function A(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:C}}function z0(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function H0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fc(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h,f,m,_,g,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=g,d.group=p),e++,d}function o(h,f,m,_,g,p){const d=s(h,f,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(h,f,m,_,g,p){const d=s(h,f,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||H0),i.length>1&&i.sort(f||hc),r.length>1&&r.sort(f||hc)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:c}}function G0(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new fc,n.set(i,[s])):r>=a.length?(s=new fc,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function k0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ne};break;case"SpotLight":t={position:new I,direction:new I,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function V0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let W0=0;function X0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function q0(n){const e=new k0,t=V0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const r=new I,a=new it,s=new it;function o(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,v=0,x=0,M=0,T=0,A=0,w=0;c.sort(X0);for(let y=0,S=c.length;y<S;y++){const P=c[y],L=P.color,D=P.intensity,k=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=L.r*D,h+=L.g*D,f+=L.b*D;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],D);w++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=P.shadow.matrix,v++}i.directional[m]=W,m++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(D),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[g]=W;const Y=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[g]=Y.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=X,M++}g++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(L).multiplyScalar(D),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=W,p++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const Y=P.shadow,H=t.get(P);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=P.shadow.matrix,x++}i.point[_]=W,_++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(D),W.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,C.directionalLength=m,C.pointLength=_,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=w,i.version=W0++)}function l(c,u){let h=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const x=c[d];if(x.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),h++}else if(x.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),s.identity(),a.copy(x.matrixWorld),a.premultiply(p),s.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),_++}else if(x.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function pc(n){const e=new q0(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Y0(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new pc(n),e.set(r,[o])):a>=s.length?(o=new pc(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`;function K0(n,e,t){let i=new Oo;const r=new Fe,a=new Fe,s=new st,o=new Mh({depthPacking:Ud}),l=new vh,c={},u=t.maxTextureSize,h={[wn]:Ht,[Ht]:wn,[zt]:zt},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:$0,fragmentShader:j0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new xt;_.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ct(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let d=this.type;this.render=function(A,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(zn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=d!==bn&&this.type===bn,k=d===bn&&this.type!==bn;for(let X=0,W=A.length;X<W;X++){const Y=A[X],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const te=H.getFrameExtents();if(r.multiply(te),a.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/te.x),r.x=a.x*te.x,H.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/te.y),r.y=a.y*te.y,H.mapSize.y=a.y)),H.map===null||D===!0||k===!0){const le=this.type!==bn?{minFilter:qt,magFilter:qt}:{};H.map!==null&&H.map.dispose(),H.map=new ai(r.x,r.y,le),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ie=H.getViewportCount();for(let le=0;le<ie;le++){const ce=H.getViewport(le);s.set(a.x*ce.x,a.y*ce.y,a.x*ce.z,a.y*ce.w),L.viewport(s),H.updateMatrices(Y,le),i=H.getFrustum(),M(w,C,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===bn&&v(H,C),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,P)};function v(A,w){const C=e.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,C,f,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,C,m,g,null)}function x(A,w,C,y){let S=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=S.uuid,D=w.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let X=k[D];X===void 0&&(X=S.clone(),k[D]=X,w.addEventListener("dispose",T)),S=X}if(S.visible=w.visible,S.wireframe=w.wireframe,y===bn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=C}return S}function M(A,w,C,y,S){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===bn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const D=e.update(A),k=A.material;if(Array.isArray(k)){const X=D.groups;for(let W=0,Y=X.length;W<Y;W++){const H=X[W],te=k[H.materialIndex];if(te&&te.visible){const ie=x(A,te,y,S);A.onBeforeShadow(n,A,w,C,D,ie,H),n.renderBufferDirect(C,null,D,ie,A,H),A.onAfterShadow(n,A,w,C,D,ie,H)}}}else if(k.visible){const X=x(A,k,y,S);A.onBeforeShadow(n,A,w,C,D,X,null),n.renderBufferDirect(C,null,D,X,A,null),A.onAfterShadow(n,A,w,C,D,X,null)}}const L=A.children;for(let D=0,k=L.length;D<k;D++)M(L[D],w,C,y,S)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const y=c[C],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Z0={[Ls]:Ds,[Is]:Os,[Ns]:Bs,[Bi]:Fs,[Ds]:Ls,[Os]:Is,[Bs]:Ns,[Fs]:Bi};function J0(n,e){function t(){let N=!1;const ue=new st;let $=null;const Z=new st(0,0,0,0);return{setMask:function(pe){$!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),$=pe)},setLocked:function(pe){N=pe},setClear:function(pe,fe,Oe,ft,wt){wt===!0&&(pe*=ft,fe*=ft,Oe*=ft),ue.set(pe,fe,Oe,ft),Z.equals(ue)===!1&&(n.clearColor(pe,fe,Oe,ft),Z.copy(ue))},reset:function(){N=!1,$=null,Z.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,$=null,Z=null,pe=null;return{setReversed:function(fe){if(ue!==fe){const Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const ft=pe;pe=null,this.setClear(ft)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?ae(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!N&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(ue&&(fe=Z0[fe]),Z!==fe){switch(fe){case Ls:n.depthFunc(n.NEVER);break;case Ds:n.depthFunc(n.ALWAYS);break;case Is:n.depthFunc(n.LESS);break;case Bi:n.depthFunc(n.LEQUAL);break;case Ns:n.depthFunc(n.EQUAL);break;case Fs:n.depthFunc(n.GEQUAL);break;case Os:n.depthFunc(n.GREATER);break;case Bs:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=fe}},setLocked:function(fe){N=fe},setClear:function(fe){pe!==fe&&(ue&&(fe=1-fe),n.clearDepth(fe),pe=fe)},reset:function(){N=!1,$=null,Z=null,pe=null,ue=!1}}}function r(){let N=!1,ue=null,$=null,Z=null,pe=null,fe=null,Oe=null,ft=null,wt=null;return{setTest:function(tt){N||(tt?ae(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(tt){ue!==tt&&!N&&(n.stencilMask(tt),ue=tt)},setFunc:function(tt,Qt,mn){($!==tt||Z!==Qt||pe!==mn)&&(n.stencilFunc(tt,Qt,mn),$=tt,Z=Qt,pe=mn)},setOp:function(tt,Qt,mn){(fe!==tt||Oe!==Qt||ft!==mn)&&(n.stencilOp(tt,Qt,mn),fe=tt,Oe=Qt,ft=mn)},setLocked:function(tt){N=tt},setClear:function(tt){wt!==tt&&(n.clearStencil(tt),wt=tt)},reset:function(){N=!1,ue=null,$=null,Z=null,pe=null,fe=null,Oe=null,ft=null,wt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,v=null,x=null,M=null,T=null,A=null,w=new Ne(0,0,0),C=0,y=!1,S=null,P=null,L=null,D=null,k=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Y>=2);let te=null,ie={};const le=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),ve=new st().fromArray(le),q=new st().fromArray(ce);function Q(N,ue,$,Z){const pe=new Uint8Array(4),fe=n.createTexture();n.bindTexture(N,fe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<$;Oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ue+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return fe}const re={};re[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),s.setFunc(Bi),We(!1),Xe(ul),ae(n.CULL_FACE),U(zn);function ae(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function be(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Pe(N,ue){return h[N]!==ue?(n.bindFramebuffer(N,ue),h[N]=ue,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ge(N,ue){let $=m,Z=!1;if(N){$=f.get(ue),$===void 0&&($=[],f.set(ue,$));const pe=N.textures;if($.length!==pe.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Oe=pe.length;fe<Oe;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=pe.length,Z=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Z=!0);Z&&n.drawBuffers($)}function dt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}const Ve={[Qn]:n.FUNC_ADD,[id]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};Ve[ad]=n.MIN,Ve[sd]=n.MAX;const ot={[od]:n.ZERO,[ld]:n.ONE,[cd]:n.SRC_COLOR,[Ps]:n.SRC_ALPHA,[md]:n.SRC_ALPHA_SATURATE,[fd]:n.DST_COLOR,[dd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[Us]:n.ONE_MINUS_SRC_ALPHA,[pd]:n.ONE_MINUS_DST_COLOR,[hd]:n.ONE_MINUS_DST_ALPHA,[gd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[xd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function U(N,ue,$,Z,pe,fe,Oe,ft,wt,tt){if(N===zn){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ae(n.BLEND),g=!0),N!==nd){if(N!==p||tt!==y){if((d!==Qn||M!==Qn)&&(n.blendEquation(n.FUNC_ADD),d=Qn,M=Qn),tt)switch(N){case Ni:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ft:n.blendFunc(n.ONE,n.ONE);break;case dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ft:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,x=null,T=null,A=null,w.set(0,0,0),C=0,p=N,y=tt}return}pe=pe||ue,fe=fe||$,Oe=Oe||Z,(ue!==d||pe!==M)&&(n.blendEquationSeparate(Ve[ue],Ve[pe]),d=ue,M=pe),($!==v||Z!==x||fe!==T||Oe!==A)&&(n.blendFuncSeparate(ot[$],ot[Z],ot[fe],ot[Oe]),v=$,x=Z,T=fe,A=Oe),(ft.equals(w)===!1||wt!==C)&&(n.blendColor(ft.r,ft.g,ft.b,wt),w.copy(ft),C=wt),p=N,y=!1}function Ot(N,ue){N.side===zt?be(n.CULL_FACE):ae(n.CULL_FACE);let $=N.side===Ht;ue&&($=!$),We($),N.blending===Ni&&N.transparent===!1?U(zn):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),a.setMask(N.colorWrite);const Z=N.stencilWrite;o.setTest(Z),Z&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function Xe(N){N!==Qu?(ae(n.CULL_FACE),N!==P&&(N===ul?n.cullFace(n.BACK):N===ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),P=N}function Se(N){N!==L&&(W&&n.lineWidth(N),L=N)}function lt(N,ue,$){N?(ae(n.POLYGON_OFFSET_FILL),(D!==ue||k!==$)&&(n.polygonOffset(ue,$),D=ue,k=$)):be(n.POLYGON_OFFSET_FILL)}function ye(N){N?ae(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function R(N){N===void 0&&(N=n.TEXTURE0+X-1),te!==N&&(n.activeTexture(N),te=N)}function E(N,ue,$){$===void 0&&(te===null?$=n.TEXTURE0+X-1:$=te);let Z=ie[$];Z===void 0&&(Z={type:void 0,texture:void 0},ie[$]=Z),(Z.type!==N||Z.texture!==ue)&&(te!==$&&(n.activeTexture($),te=$),n.bindTexture(N,ue||re[N]),Z.type=N,Z.texture=ue)}function z(){const N=ie[te];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){ve.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ve.copy(N))}function xe(N){q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function $e(N,ue){let $=c.get(ue);$===void 0&&($=new WeakMap,c.set(ue,$));let Z=$.get(N);Z===void 0&&(Z=n.getUniformBlockIndex(ue,N.name),$.set(N,Z))}function ze(N,ue){const Z=c.get(ue).get(N);l.get(ue)!==Z&&(n.uniformBlockBinding(ue,Z,N.__bindingPointIndex),l.set(ue,Z))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},te=null,ie={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,v=null,x=null,M=null,T=null,A=null,w=new Ne(0,0,0),C=0,y=!1,S=null,P=null,L=null,D=null,k=null,ve.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ae,disable:be,bindFramebuffer:Pe,drawBuffers:Ge,useProgram:dt,setBlending:U,setMaterial:Ot,setFlipSided:We,setCullFace:Xe,setLineWidth:Se,setPolygonOffset:lt,setScissorTest:ye,activeTexture:R,bindTexture:E,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:_e,texImage3D:Ce,updateUBOMapping:$e,uniformBlockBinding:ze,texStorage2D:je,texStorage3D:ne,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Ue,viewport:xe,reset:ut}}function Q0(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,E){return m?new OffscreenCanvas(R,E):Ea("canvas")}function g(R,E,z){let K=1;const J=ye(R);if((J.width>z||J.height>z)&&(K=z/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(K*J.width),Ee=Math.floor(K*J.height);h===void 0&&(h=_(j,Ee));const he=E?_(j,Ee):h;return he.width=j,he.height=Ee,he.getContext("2d").drawImage(R,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+Ee+")."),he}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,E,z,K,J=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=E;if(E===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),E===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),E===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),E===n.RGBA){const Ee=J?Sa:Je.getTransfer(K);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Ee===rt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(R,E){let z;return R?E===null||E===ri||E===Gi?z=n.DEPTH24_STENCIL8:E===dn?z=n.DEPTH32F_STENCIL8:E===gr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===Gi?z=n.DEPTH_COMPONENT24:E===dn?z=n.DEPTH_COMPONENT32F:E===gr&&(z=n.DEPTH_COMPONENT16),z}function T(R,E){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){const E=R.target;E.removeEventListener("dispose",A),C(E),E.isVideoTexture&&u.delete(E)}function w(R){const E=R.target;E.removeEventListener("dispose",w),S(E)}function C(R){const E=i.get(R);if(E.__webglInit===void 0)return;const z=R.source,K=f.get(z);if(K){const J=K[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(R),Object.keys(K).length===0&&f.delete(z)}i.remove(R)}function y(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const z=R.source,K=f.get(z);delete K[E.__cacheKey],s.memory.textures--}function S(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let J=0;J<E.__webglFramebuffer[K].length;J++)n.deleteFramebuffer(E.__webglFramebuffer[K][J]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const z=R.textures;for(let K=0,J=z.length;K<J;K++){const j=i.get(z[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),s.memory.textures--),i.remove(z[K])}i.remove(R)}let P=0;function L(){P=0}function D(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function k(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function X(R,E){const z=i.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,R,E);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function W(R,E){const z=i.get(R);if(R.version>0&&z.__version!==R.version){q(z,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function Y(R,E){const z=i.get(R);if(R.version>0&&z.__version!==R.version){q(z,R,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function H(R,E){const z=i.get(R);if(R.version>0&&z.__version!==R.version){Q(z,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}const te={[mr]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[Gs]:n.MIRRORED_REPEAT},ie={[qt]:n.NEAREST,[Cd]:n.NEAREST_MIPMAP_NEAREST,[Rr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},le={[Dd]:n.NEVER,[zd]:n.ALWAYS,[Id]:n.LESS,[Zc]:n.LEQUAL,[Nd]:n.EQUAL,[Bd]:n.GEQUAL,[Fd]:n.GREATER,[Od]:n.NOTEQUAL};function ce(R,E){if(E.type===dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===un||E.magFilter===za||E.magFilter===Rr||E.magFilter===ni||E.minFilter===un||E.minFilter===za||E.minFilter===Rr||E.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,te[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,te[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,te[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ie[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ie[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qt||E.minFilter!==Rr&&E.minFilter!==ni||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ve(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",A));const K=E.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const j=k(E);if(j!==R.__cacheKey){J[j]===void 0&&(J[j]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),J[j].usedTimes++;const Ee=J[R.__cacheKey];Ee!==void 0&&(J[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&y(E)),R.__cacheKey=j,R.__webglTexture=J[j].texture}return z}function q(R,E,z){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);const J=ve(R,E),j=E.source;t.bindTexture(K,R.__webglTexture,n.TEXTURE0+z);const Ee=i.get(j);if(j.version!==Ee.__version||J===!0){t.activeTexture(n.TEXTURE0+z);const he=Je.getPrimaries(Je.workingColorSpace),ge=E.colorSpace===Fn?null:Je.getPrimaries(E.colorSpace),je=E.colorSpace===Fn||he===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ne=g(E.image,!1,r.maxTextureSize);ne=lt(E,ne);const _e=a.convert(E.format,E.colorSpace),Ce=a.convert(E.type);let Ue=x(E.internalFormat,_e,Ce,E.colorSpace,E.isVideoTexture);ce(K,E);let xe;const $e=E.mipmaps,ze=E.isVideoTexture!==!0,ut=Ee.__version===void 0||J===!0,N=j.dataReady,ue=T(E,ne);if(E.isDepthTexture)Ue=M(E.format===ki,E.type),ut&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Ue,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ne.width,ne.height,0,_e,Ce,null));else if(E.isDataTexture)if($e.length>0){ze&&ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,$e[0].width,$e[0].height);for(let $=0,Z=$e.length;$<Z;$++)xe=$e[$],ze?N&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(n.TEXTURE_2D,$,Ue,xe.width,xe.height,0,_e,Ce,xe.data);E.generateMipmaps=!1}else ze?(ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,ne.width,ne.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Ce,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,ne.width,ne.height,0,_e,Ce,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ze&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,$e[0].width,$e[0].height,ne.depth);for(let $=0,Z=$e.length;$<Z;$++)if(xe=$e[$],E.format!==an)if(_e!==null)if(ze){if(N)if(E.layerUpdates.size>0){const pe=Wl(xe.width,xe.height,E.format,E.type);for(const fe of E.layerUpdates){const Oe=xe.data.subarray(fe*pe/xe.data.BYTES_PER_ELEMENT,(fe+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,fe,xe.width,xe.height,1,_e,Oe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,ne.depth,_e,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ue,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,ne.depth,_e,Ce,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Ue,xe.width,xe.height,ne.depth,0,_e,Ce,xe.data)}else{ze&&ut&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,$e[0].width,$e[0].height);for(let $=0,Z=$e.length;$<Z;$++)xe=$e[$],E.format!==an?_e!==null?ze?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?N&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(n.TEXTURE_2D,$,Ue,xe.width,xe.height,0,_e,Ce,xe.data)}else if(E.isDataArrayTexture)if(ze){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,ne.width,ne.height,ne.depth),N)if(E.layerUpdates.size>0){const $=Wl(ne.width,ne.height,E.format,E.type);for(const Z of E.layerUpdates){const pe=ne.data.subarray(Z*$/ne.data.BYTES_PER_ELEMENT,(Z+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,_e,Ce,pe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ce,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ne.width,ne.height,ne.depth,0,_e,Ce,ne.data);else if(E.isData3DTexture)ze?(ut&&t.texStorage3D(n.TEXTURE_3D,ue,Ue,ne.width,ne.height,ne.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ce,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ne.width,ne.height,ne.depth,0,_e,Ce,ne.data);else if(E.isFramebufferTexture){if(ut)if(ze)t.texStorage2D(n.TEXTURE_2D,ue,Ue,ne.width,ne.height);else{let $=ne.width,Z=ne.height;for(let pe=0;pe<ue;pe++)t.texImage2D(n.TEXTURE_2D,pe,Ue,$,Z,0,_e,Ce,null),$>>=1,Z>>=1}}else if($e.length>0){if(ze&&ut){const $=ye($e[0]);t.texStorage2D(n.TEXTURE_2D,ue,Ue,$.width,$.height)}for(let $=0,Z=$e.length;$<Z;$++)xe=$e[$],ze?N&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,_e,Ce,xe):t.texImage2D(n.TEXTURE_2D,$,Ue,_e,Ce,xe);E.generateMipmaps=!1}else if(ze){if(ut){const $=ye(ne);t.texStorage2D(n.TEXTURE_2D,ue,Ue,$.width,$.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ce,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ue,_e,Ce,ne);p(E)&&d(K),Ee.__version=j.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Q(R,E,z){if(E.image.length!==6)return;const K=ve(R,E),J=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const j=i.get(J);if(J.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+z);const Ee=Je.getPrimaries(Je.workingColorSpace),he=E.colorSpace===Fn?null:Je.getPrimaries(E.colorSpace),ge=E.colorSpace===Fn||Ee===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const je=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let Z=0;Z<6;Z++)!je&&!ne?_e[Z]=g(E.image[Z],!0,r.maxCubemapSize):_e[Z]=ne?E.image[Z].image:E.image[Z],_e[Z]=lt(E,_e[Z]);const Ce=_e[0],Ue=a.convert(E.format,E.colorSpace),xe=a.convert(E.type),$e=x(E.internalFormat,Ue,xe,E.colorSpace),ze=E.isVideoTexture!==!0,ut=j.__version===void 0||K===!0,N=J.dataReady;let ue=T(E,Ce);ce(n.TEXTURE_CUBE_MAP,E);let $;if(je){ze&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,$e,Ce.width,Ce.height);for(let Z=0;Z<6;Z++){$=_e[Z].mipmaps;for(let pe=0;pe<$.length;pe++){const fe=$[pe];E.format!==an?Ue!==null?ze?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Ue,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,$e,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Ue,xe,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,$e,fe.width,fe.height,0,Ue,xe,fe.data)}}}else{if($=E.mipmaps,ze&&ut){$.length>0&&ue++;const Z=ye(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,$e,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_e[Z].width,_e[Z].height,Ue,xe,_e[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$e,_e[Z].width,_e[Z].height,0,Ue,xe,_e[Z].data);for(let pe=0;pe<$.length;pe++){const Oe=$[pe].image[Z].image;ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Oe.width,Oe.height,Ue,xe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,$e,Oe.width,Oe.height,0,Ue,xe,Oe.data)}}else{ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ue,xe,_e[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$e,Ue,xe,_e[Z]);for(let pe=0;pe<$.length;pe++){const fe=$[pe];ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Ue,xe,fe.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,$e,Ue,xe,fe.image[Z])}}}p(E)&&d(n.TEXTURE_CUBE_MAP),j.__version=J.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function re(R,E,z,K,J,j){const Ee=a.convert(z.format,z.colorSpace),he=a.convert(z.type),ge=x(z.internalFormat,Ee,he,z.colorSpace),je=i.get(E),ne=i.get(z);if(ne.__renderTarget=E,!je.__hasExternalTextures){const _e=Math.max(1,E.width>>j),Ce=Math.max(1,E.height>>j);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,j,ge,_e,Ce,E.depth,0,Ee,he,null):t.texImage2D(J,j,ge,_e,Ce,0,Ee,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,J,ne.__webglTexture,0,We(E)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,J,ne.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(R,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const K=E.depthTexture,J=K&&K.isDepthTexture?K.type:null,j=M(E.stencilBuffer,J),Ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=We(E);Xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,j,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,R)}else{const K=E.textures;for(let J=0;J<K.length;J++){const j=K[J],Ee=a.convert(j.format,j.colorSpace),he=a.convert(j.type),ge=x(j.internalFormat,Ee,he,j.colorSpace),je=We(E);z&&Xe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,ge,E.width,E.height):Xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,ge,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ge,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const J=K.__webglTexture,j=We(E);if(E.depthTexture.format===Fi)Xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(E.depthTexture.format===ki)Xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pe(R){const E=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=K}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");be(E.__webglFramebuffer,R)}else if(z){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),ae(E.__webglDepthbuffer[K],R,!1);else{const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ae(E.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(R,E,z){const K=i.get(R);E!==void 0&&re(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Pe(R)}function dt(R){const E=R.texture,z=i.get(R),K=i.get(E);R.addEventListener("dispose",w);const J=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,s.memory.textures++),j){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let ge=0;ge<E.mipmaps.length;ge++)z.__webglFramebuffer[he][ge]=n.createFramebuffer()}else z.__webglFramebuffer[he]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)z.__webglFramebuffer[he]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let he=0,ge=J.length;he<ge;he++){const je=i.get(J[he]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&Xe(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let he=0;he<J.length;he++){const ge=J[he];z.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[he]);const je=a.convert(ge.format,ge.colorSpace),ne=a.convert(ge.type),_e=x(ge.internalFormat,je,ne,ge.colorSpace,R.isXRRenderTarget===!0),Ce=We(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,_e,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,z.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ce(n.TEXTURE_CUBE_MAP,E);for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)re(z.__webglFramebuffer[he][ge],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else re(z.__webglFramebuffer[he],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(E)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,ge=J.length;he<ge;he++){const je=J[he],ne=i.get(je);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),ce(n.TEXTURE_2D,je),re(z.__webglFramebuffer,R,je,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,0),p(je)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),ce(he,E),E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)re(z.__webglFramebuffer[ge],R,E,n.COLOR_ATTACHMENT0,he,ge);else re(z.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,he,0);p(E)&&d(he),t.unbindTexture()}R.depthBuffer&&Pe(R)}function Ve(R){const E=R.textures;for(let z=0,K=E.length;z<K;z++){const J=E[z];if(p(J)){const j=v(R),Ee=i.get(J).__webglTexture;t.bindTexture(j,Ee),d(j),t.unbindTexture()}}}const ot=[],U=[];function Ot(R){if(R.samples>0){if(Xe(R)===!1){const E=R.textures,z=R.width,K=R.height;let J=n.COLOR_BUFFER_BIT;const j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(R),he=E.length>1;if(he)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const je=i.get(E[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,z,K,0,0,z,K,J,n.NEAREST),l===!0&&(ot.length=0,U.length=0,ot.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(j),U.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const je=i.get(E[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function We(R){return Math.min(r.maxSamples,R.samples)}function Xe(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Se(R){const E=s.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function lt(R,E){const z=R.colorSpace,K=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Vi&&z!==Fn&&(Je.getTransfer(z)===rt?(K!==an||J!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Ge,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Xe}function eg(n,e){function t(i,r=Fn){let a;const s=Je.getTransfer(r);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Co)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.BYTE;if(i===kc)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===an)return n.RGBA;if(i===qc)return n.LUMINANCE;if(i===Yc)return n.LUMINANCE_ALPHA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Uo)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===$c)return n.RG;if(i===Do)return n.RG_INTEGER;if(i===Io)return n.RGBA_INTEGER;if(i===da||i===ha||i===fa||i===pa)if(s===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ks||i===Vs||i===Ws||i===Xs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ks)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ws)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qs||i===Ys||i===$s)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===qs||i===Ys)return s===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===$s)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===js||i===Ks||i===Zs||i===Js||i===Qs||i===eo||i===to||i===no||i===io||i===ro||i===ao||i===so||i===oo||i===lo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===js)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ks)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zs)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Js)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qs)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===no)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ro)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ao)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ma||i===co||i===uo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ma)return s===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===ho||i===fo||i===po)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ma)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===po)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const tg={type:"move"};class xs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Ut,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ag extends qi{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,_=null;const g=new rg,p=t.getContextAttributes();let d=null,v=null;const x=[],M=[],T=new Fe;let A=null;const w=new Xt;w.viewport=new st;const C=new Xt;C.viewport=new st;const y=[w,C],S=new Ah;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=x[q];return Q===void 0&&(Q=new xs,x[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=x[q];return Q===void 0&&(Q=new xs,x[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=x[q];return Q===void 0&&(Q=new xs,x[q]=Q),Q.getHandSpace()};function D(q){const Q=M.indexOf(q.inputSource);if(Q===-1)return;const re=x[Q];re!==void 0&&(re.update(q.inputSource,q.frame,c||s),re.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",X);for(let q=0;q<x.length;q++){const Q=M[q];Q!==null&&(M[q]=null,x[q].disconnect(Q))}P=null,L=null,g.reset(),e.setRenderTarget(d),m=null,f=null,h=null,r=null,v=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",k),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let re=null,ae=null,be=null;p.depth&&(be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?ki:Fi,ae=p.stencil?Gi:ri);const Pe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ai(f.textureWidth,f.textureHeight,{format:an,type:Rn,depthTexture:new cu(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new ai(m.framebufferWidth,m.framebufferHeight,{format:an,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let Q=0;Q<q.removed.length;Q++){const re=q.removed[Q],ae=M.indexOf(re);ae>=0&&(M[ae]=null,x[ae].disconnect(re))}for(let Q=0;Q<q.added.length;Q++){const re=q.added[Q];let ae=M.indexOf(re);if(ae===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=M.length){M.push(re),ae=Pe;break}else if(M[Pe]===null){M[Pe]=re,ae=Pe;break}if(ae===-1)break}const be=x[ae];be&&be.connect(re)}}const W=new I,Y=new I;function H(q,Q,re){W.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(re.matrixWorld);const ae=W.distanceTo(Y),be=Q.projectionMatrix.elements,Pe=re.projectionMatrix.elements,Ge=be[14]/(be[10]-1),dt=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],ot=(be[9]-1)/be[5],U=(be[8]-1)/be[0],Ot=(Pe[8]+1)/Pe[0],We=Ge*U,Xe=Ge*Ot,Se=ae/(-U+Ot),lt=Se*-U;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ye=Ge+Se,R=dt+Se,E=We-lt,z=Xe+(ae-lt),K=Ve*dt/R*ye,J=ot*dt/R*ye;q.projectionMatrix.makePerspective(E,z,K,J,ye,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Q=q.near,re=q.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(re=g.depthFar)),S.near=C.near=w.near=Q,S.far=C.far=w.far=re,(P!==S.near||L!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,L=S.far),w.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,S.layers.mask=w.layers.mask|C.layers.mask;const ae=q.parent,be=S.cameras;te(S,ae);for(let Pe=0;Pe<be.length;Pe++)te(be[Pe],ae);be.length===2?H(S,w,C):S.projectionMatrix.copy(w.projectionMatrix),ie(q,S,ae)};function ie(q,Q,re){re===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(re.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=go*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let le=null;function ce(q,Q){if(u=Q.getViewerPose(c||s),_=Q,u!==null){const re=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ae=!1;re.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let Pe=0;Pe<re.length;Pe++){const Ge=re[Pe];let dt=null;if(m!==null)dt=m.getViewport(Ge);else{const ot=h.getViewSubImage(f,Ge);dt=ot.viewport,Pe===0&&(e.setRenderTargetTextures(v,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(v))}let Ve=y[Pe];Ve===void 0&&(Ve=new Xt,Ve.layers.enable(Pe),Ve.viewport=new st,y[Pe]=Ve),Ve.matrix.fromArray(Ge.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ge.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(dt.x,dt.y,dt.width,dt.height),Pe===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(Ve)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")){const Pe=h.getDepthInformation(re[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(e,Pe,r.renderState)}}for(let re=0;re<x.length;re++){const ae=M[re],be=x[re];ae!==null&&be!==void 0&&be.update(ae,Q,c||s)}le&&le(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),_=null}const ve=new du;ve.setAnimationLoop(ce),this.setAnimationLoop=function(q){le=q},this.dispose=function(){}}}const Kn=new fn,sg=new it;function og(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,au(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,v,x,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),h(p,d)):d.isMeshPhongMaterial?(a(p,d),u(p,d)):d.isMeshStandardMaterial?(a(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(a(p,d),_(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),g(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,v,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ht&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ht&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const v=e.get(d),x=v.envMap,M=v.envMapRotation;x&&(p.envMap.value=x,Kn.copy(M),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),p.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Kn)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=x*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const v=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lg(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function c(v,x){let M=r[v.id];M===void 0&&(_(v),M=u(v),r[v.id]=M,v.addEventListener("dispose",p));const T=x.program;i.updateUBOMapping(v,T);const A=e.render.frame;a[v.id]!==A&&(f(v),a[v.id]=A)}function u(v){const x=h();v.__bindingPointIndex=x;const M=n.createBuffer(),T=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function h(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=r[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,w=M.length;A<w;A++){const C=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,S=C.length;y<S;y++){const P=C[y];if(m(P,A,y,T)===!0){const L=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let X=0;X<D.length;X++){const W=D[X],Y=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+k,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,x,M,T){const A=v.value,w=x+"_"+M;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const C=T[w];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[w]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function _(v){const x=v.uniforms;let M=0;const T=16;for(let w=0,C=x.length;w<C;w++){const y=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,P=y.length;S<P;S++){const L=y[S],D=Array.isArray(L.value)?L.value:[L.value];for(let k=0,X=D.length;k<X;k++){const W=D[k],Y=g(W),H=M%T,te=H%Y.boundary,ie=H+te;M+=te,ie!==0&&T-ie<Y.storage&&(M+=T-ie),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=Y.storage}}}const A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function g(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const M=s.indexOf(x.__bindingPointIndex);s.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete a[x.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}class cg{constructor(e={}){const{canvas:t=Gd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=Hn,this.toneMappingExposure=1;const M=this;let T=!1,A=0,w=0,C=null,y=-1,S=null;const P=new st,L=new st;let D=null;const k=new Ne(0);let X=0,W=t.width,Y=t.height,H=1,te=null,ie=null;const le=new st(0,0,W,Y),ce=new st(0,0,W,Y);let ve=!1;const q=new Oo;let Q=!1,re=!1;this.transmissionResolutionScale=1;const ae=new it,be=new it,Pe=new I,Ge=new st,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function ot(){return C===null?H:1}let U=i;function Ot(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),U===null){const F="webgl2";if(U=Ot(F,b),U===null)throw Ot(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let We,Xe,Se,lt,ye,R,E,z,K,J,j,Ee,he,ge,je,ne,_e,Ce,Ue,xe,$e,ze,ut,N;function ue(){We=new xm(U),We.init(),ze=new eg(U,We),Xe=new hm(U,We,e,ze),Se=new J0(U,We),Xe.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),lt=new Sm(U),ye=new z0,R=new Q0(U,We,Se,ye,Xe,ze,lt),E=new pm(M),z=new _m(M),K=new wh(U),ut=new um(U,K),J=new Mm(U,K,lt,ut),j=new Em(U,J,K,lt),Ue=new ym(U,Xe,R),ne=new fm(ye),Ee=new B0(M,E,z,We,Xe,ut,ne),he=new og(M,ye),ge=new G0,je=new Y0(We),Ce=new cm(M,E,z,Se,j,m,l),_e=new K0(M,j,Xe),N=new lg(U,lt,Xe,Se),xe=new dm(U,We,lt),$e=new vm(U,We,lt),lt.programs=Ee.programs,M.capabilities=Xe,M.extensions=We,M.properties=ye,M.renderLists=ge,M.shadowMap=_e,M.state=Se,M.info=lt}ue();const $=new ag(M,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=We.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=We.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(W,Y,!1))},this.getSize=function(b){return b.set(W,Y)},this.setSize=function(b,F,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,Y=F,t.width=Math.floor(b*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(W*H,Y*H).floor()},this.setDrawingBufferSize=function(b,F,G){W=b,Y=F,H=G,t.width=Math.floor(b*G),t.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(le)},this.setViewport=function(b,F,G,V){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,F,G,V),Se.viewport(P.copy(le).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(ce)},this.setScissor=function(b,F,G,V){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,F,G,V),Se.scissor(L.copy(ce).multiplyScalar(H).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(b){Se.setScissorTest(ve=b)},this.setOpaqueSort=function(b){te=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(b=!0,F=!0,G=!0){let V=0;if(b){let O=!1;if(C!==null){const ee=C.texture.format;O=ee===Io||ee===Do||ee===Lo}if(O){const ee=C.texture.type,de=ee===Rn||ee===ri||ee===gr||ee===Gi||ee===Co||ee===Po,me=Ce.getClearColor(),Me=Ce.getClearAlpha(),Le=me.r,De=me.g,Te=me.b;de?(_[0]=Le,_[1]=De,_[2]=Te,_[3]=Me,U.clearBufferuiv(U.COLOR,0,_)):(g[0]=Le,g[1]=De,g[2]=Te,g[3]=Me,U.clearBufferiv(U.COLOR,0,g))}else V|=U.COLOR_BUFFER_BIT}F&&(V|=U.DEPTH_BUFFER_BIT),G&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ce.dispose(),ge.dispose(),je.dispose(),ye.dispose(),E.dispose(),z.dispose(),j.dispose(),ut.dispose(),N.dispose(),Ee.dispose(),$.dispose(),$.removeEventListener("sessionstart",Go),$.removeEventListener("sessionend",ko),Vn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=lt.autoReset,F=_e.enabled,G=_e.autoUpdate,V=_e.needsUpdate,O=_e.type;ue(),lt.autoReset=b,_e.enabled=F,_e.autoUpdate=G,_e.needsUpdate=V,_e.type=O}function fe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Oe(b){const F=b.target;F.removeEventListener("dispose",Oe),ft(F)}function ft(b){wt(b),ye.remove(b)}function wt(b){const F=ye.get(b).programs;F!==void 0&&(F.forEach(function(G){Ee.releaseProgram(G)}),b.isShaderMaterial&&Ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,V,O,ee){F===null&&(F=dt);const de=O.isMesh&&O.matrixWorld.determinant()<0,me=Eu(b,F,G,V,O);Se.setMaterial(V,de);let Me=G.index,Le=1;if(V.wireframe===!0){if(Me=J.getWireframeAttribute(G),Me===void 0)return;Le=2}const De=G.drawRange,Te=G.attributes.position;let Ke=De.start*Le,Qe=(De.start+De.count)*Le;ee!==null&&(Ke=Math.max(Ke,ee.start*Le),Qe=Math.min(Qe,(ee.start+ee.count)*Le)),Me!==null?(Ke=Math.max(Ke,0),Qe=Math.min(Qe,Me.count)):Te!=null&&(Ke=Math.max(Ke,0),Qe=Math.min(Qe,Te.count));const gt=Qe-Ke;if(gt<0||gt===1/0)return;ut.setup(O,V,me,G,Me);let pt,Ze=xe;if(Me!==null&&(pt=K.get(Me),Ze=$e,Ze.setIndex(pt)),O.isMesh)V.wireframe===!0?(Se.setLineWidth(V.wireframeLinewidth*ot()),Ze.setMode(U.LINES)):Ze.setMode(U.TRIANGLES);else if(O.isLine){let we=V.linewidth;we===void 0&&(we=1),Se.setLineWidth(we*ot()),O.isLineSegments?Ze.setMode(U.LINES):O.isLineLoop?Ze.setMode(U.LINE_LOOP):Ze.setMode(U.LINE_STRIP)}else O.isPoints?Ze.setMode(U.POINTS):O.isSprite&&Ze.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ze.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Ze.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const we=O._multiDrawStarts,At=O._multiDrawCounts,et=O._multiDrawCount,en=Me?K.get(Me).bytesPerElement:1,li=ye.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<et;Gt++)li.setValue(U,"_gl_DrawID",Gt),Ze.render(we[Gt]/en,At[Gt])}else if(O.isInstancedMesh)Ze.renderInstances(Ke,gt,O.count);else if(G.isInstancedBufferGeometry){const we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,At=Math.min(G.instanceCount,we);Ze.renderInstances(Ke,gt,At)}else Ze.render(Ke,gt)};function tt(b,F,G){b.transparent===!0&&b.side===zt&&b.forceSinglePass===!1?(b.side=Ht,b.needsUpdate=!0,br(b,F,G),b.side=wn,b.needsUpdate=!0,br(b,F,G),b.side=zt):br(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),d=je.get(G),d.init(F),x.push(d),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const V=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ee=O.material;if(ee)if(Array.isArray(ee))for(let de=0;de<ee.length;de++){const me=ee[de];tt(me,G,O),V.add(me)}else tt(ee,G,O),V.add(ee)}),x.pop(),d=null,V},this.compileAsync=function(b,F,G=null){const V=this.compile(b,F,G);return new Promise(O=>{function ee(){if(V.forEach(function(de){ye.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){O(b);return}setTimeout(ee,10)}We.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Qt=null;function mn(b){Qt&&Qt(b)}function Go(){Vn.stop()}function ko(){Vn.start()}const Vn=new du;Vn.setAnimationLoop(mn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(b){Qt=b,$.setAnimationLoop(b),b===null?Vn.stop():Vn.start()},$.addEventListener("sessionstart",Go),$.addEventListener("sessionend",ko),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,C),d=je.get(b,x.length),d.init(F),x.push(d),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(be),re=this.localClippingEnabled,Q=ne.init(this.clippingPlanes,re),p=ge.get(b,v.length),p.init(),v.push(p),$.enabled===!0&&$.isPresenting===!0){const ee=M.xr.getDepthSensingMesh();ee!==null&&Fa(ee,F,-1/0,M.sortObjects)}Fa(b,F,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(te,ie),Ve=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ve&&Ce.addToRenderList(p,b),this.info.render.frame++,Q===!0&&ne.beginShadows();const G=d.state.shadowsArray;_e.render(G,b,F),Q===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,O=p.transmissive;if(d.setupLights(),F.isArrayCamera){const ee=F.cameras;if(O.length>0)for(let de=0,me=ee.length;de<me;de++){const Me=ee[de];Wo(V,O,b,Me)}Ve&&Ce.render(b);for(let de=0,me=ee.length;de<me;de++){const Me=ee[de];Vo(p,b,Me,Me.viewport)}}else O.length>0&&Wo(V,O,b,F),Ve&&Ce.render(b),Vo(p,b,F);C!==null&&w===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(M,b,F),ut.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],Q===!0&&ne.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Fa(b,F,G,V){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){V&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(be);const de=j.update(b),me=b.material;me.visible&&p.push(b,de,me,G,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const de=j.update(b),me=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ge.copy(de.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(be)),Array.isArray(me)){const Me=de.groups;for(let Le=0,De=Me.length;Le<De;Le++){const Te=Me[Le],Ke=me[Te.materialIndex];Ke&&Ke.visible&&p.push(b,de,Ke,G,Ge.z,Te)}}else me.visible&&p.push(b,de,me,G,Ge.z,null)}}const ee=b.children;for(let de=0,me=ee.length;de<me;de++)Fa(ee[de],F,G,V)}function Vo(b,F,G,V){const O=b.opaque,ee=b.transmissive,de=b.transparent;d.setupLightsView(G),Q===!0&&ne.setGlobalState(M.clippingPlanes,G),V&&Se.viewport(P.copy(V)),O.length>0&&Er(O,F,G),ee.length>0&&Er(ee,F,G),de.length>0&&Er(de,F,G),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Wo(b,F,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Mr:Rn,minFilter:ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ee=d.state.transmissionRenderTarget[V.id],de=V.viewport||P;ee.setSize(de.z*M.transmissionResolutionScale,de.w*M.transmissionResolutionScale);const me=M.getRenderTarget();M.setRenderTarget(ee),M.getClearColor(k),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Ce.render(G);const Me=M.toneMapping;M.toneMapping=Hn;const Le=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),Q===!0&&ne.setGlobalState(M.clippingPlanes,V),Er(b,G,V),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Te=0,Ke=F.length;Te<Ke;Te++){const Qe=F[Te],gt=Qe.object,pt=Qe.geometry,Ze=Qe.material,we=Qe.group;if(Ze.side===zt&&gt.layers.test(V.layers)){const At=Ze.side;Ze.side=Ht,Ze.needsUpdate=!0,Xo(gt,G,V,pt,Ze,we),Ze.side=At,Ze.needsUpdate=!0,De=!0}}De===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee))}M.setRenderTarget(me),M.setClearColor(k,X),Le!==void 0&&(V.viewport=Le),M.toneMapping=Me}function Er(b,F,G){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ee=b.length;O<ee;O++){const de=b[O],me=de.object,Me=de.geometry,Le=V===null?de.material:V,De=de.group;me.layers.test(G.layers)&&Xo(me,F,G,Me,Le,De)}}function Xo(b,F,G,V,O,ee){b.onBeforeRender(M,F,G,V,O,ee),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(M,F,G,V,b,ee),O.transparent===!0&&O.side===zt&&O.forceSinglePass===!1?(O.side=Ht,O.needsUpdate=!0,M.renderBufferDirect(G,F,V,O,b,ee),O.side=wn,O.needsUpdate=!0,M.renderBufferDirect(G,F,V,O,b,ee),O.side=zt):M.renderBufferDirect(G,F,V,O,b,ee),b.onAfterRender(M,F,G,V,O,ee)}function br(b,F,G){F.isScene!==!0&&(F=dt);const V=ye.get(b),O=d.state.lights,ee=d.state.shadowsArray,de=O.state.version,me=Ee.getParameters(b,O.state,ee,F,G),Me=Ee.getProgramCacheKey(me);let Le=V.programs;V.environment=b.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(b.isMeshStandardMaterial?z:E).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",Oe),Le=new Map,V.programs=Le);let De=Le.get(Me);if(De!==void 0){if(V.currentProgram===De&&V.lightsStateVersion===de)return Yo(b,me),De}else me.uniforms=Ee.getUniforms(b),b.onBeforeCompile(me,M),De=Ee.acquireProgram(me,Me),Le.set(Me,De),V.uniforms=me.uniforms;const Te=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Yo(b,me),V.needsLights=Au(b),V.lightsStateVersion=de,V.needsLights&&(Te.ambientLightColor.value=O.state.ambient,Te.lightProbe.value=O.state.probe,Te.directionalLights.value=O.state.directional,Te.directionalLightShadows.value=O.state.directionalShadow,Te.spotLights.value=O.state.spot,Te.spotLightShadows.value=O.state.spotShadow,Te.rectAreaLights.value=O.state.rectArea,Te.ltc_1.value=O.state.rectAreaLTC1,Te.ltc_2.value=O.state.rectAreaLTC2,Te.pointLights.value=O.state.point,Te.pointLightShadows.value=O.state.pointShadow,Te.hemisphereLights.value=O.state.hemi,Te.directionalShadowMap.value=O.state.directionalShadowMap,Te.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Te.spotShadowMap.value=O.state.spotShadowMap,Te.spotLightMatrix.value=O.state.spotLightMatrix,Te.spotLightMap.value=O.state.spotLightMap,Te.pointShadowMap.value=O.state.pointShadowMap,Te.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=De,V.uniformsList=null,De}function qo(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=ga.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Yo(b,F){const G=ye.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Eu(b,F,G,V,O){F.isScene!==!0&&(F=dt),R.resetTextureUnits();const ee=F.fog,de=V.isMeshStandardMaterial?F.environment:null,me=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vi,Me=(V.isMeshStandardMaterial?z:E).get(V.envMap||de),Le=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,De=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,Qe=!!G.morphAttributes.color;let gt=Hn;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(gt=M.toneMapping);const pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ze=pt!==void 0?pt.length:0,we=ye.get(V),At=d.state.lights;if(Q===!0&&(re===!0||b!==S)){const Lt=b===S&&V.id===y;ne.setState(V,b,Lt)}let et=!1;V.version===we.__version?(we.needsLights&&we.lightsStateVersion!==At.state.version||we.outputColorSpace!==me||O.isBatchedMesh&&we.batching===!1||!O.isBatchedMesh&&we.batching===!0||O.isBatchedMesh&&we.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&we.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&we.instancing===!1||!O.isInstancedMesh&&we.instancing===!0||O.isSkinnedMesh&&we.skinning===!1||!O.isSkinnedMesh&&we.skinning===!0||O.isInstancedMesh&&we.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&we.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&we.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&we.instancingMorph===!1&&O.morphTexture!==null||we.envMap!==Me||V.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==De||we.morphTargets!==Te||we.morphNormals!==Ke||we.morphColors!==Qe||we.toneMapping!==gt||we.morphTargetsCount!==Ze)&&(et=!0):(et=!0,we.__version=V.version);let en=we.currentProgram;et===!0&&(en=br(V,F,O));let li=!1,Gt=!1,ji=!1;const ht=en.getUniforms(),Yt=we.uniforms;if(Se.useProgram(en.program)&&(li=!0,Gt=!0,ji=!0),V.id!==y&&(y=V.id,Gt=!0),li||S!==b){Se.buffers.depth.getReversed()?(ae.copy(b.projectionMatrix),Vd(ae),Wd(ae),ht.setValue(U,"projectionMatrix",ae)):ht.setValue(U,"projectionMatrix",b.projectionMatrix),ht.setValue(U,"viewMatrix",b.matrixWorldInverse);const Bt=ht.map.cameraPosition;Bt!==void 0&&Bt.setValue(U,Pe.setFromMatrixPosition(b.matrixWorld)),Xe.logarithmicDepthBuffer&&ht.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Gt=!0,ji=!0)}if(O.isSkinnedMesh){ht.setOptional(U,O,"bindMatrix"),ht.setOptional(U,O,"bindMatrixInverse");const Lt=O.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(U,"boneTexture",Lt.boneTexture,R))}O.isBatchedMesh&&(ht.setOptional(U,O,"batchingTexture"),ht.setValue(U,"batchingTexture",O._matricesTexture,R),ht.setOptional(U,O,"batchingIdTexture"),ht.setValue(U,"batchingIdTexture",O._indirectTexture,R),ht.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&ht.setValue(U,"batchingColorTexture",O._colorsTexture,R));const $t=G.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Ue.update(O,G,en),(Gt||we.receiveShadow!==O.receiveShadow)&&(we.receiveShadow=O.receiveShadow,ht.setValue(U,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Yt.envMap.value=Me,Yt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Gt&&(ht.setValue(U,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&bu(Yt,ji),ee&&V.fog===!0&&he.refreshFogUniforms(Yt,ee),he.refreshMaterialUniforms(Yt,V,H,Y,d.state.transmissionRenderTarget[b.id]),ga.upload(U,qo(we),Yt,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ga.upload(U,qo(we),Yt,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(U,"center",O.center),ht.setValue(U,"modelViewMatrix",O.modelViewMatrix),ht.setValue(U,"normalMatrix",O.normalMatrix),ht.setValue(U,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Lt=V.uniformsGroups;for(let Bt=0,Oa=Lt.length;Bt<Oa;Bt++){const Wn=Lt[Bt];N.update(Wn,en),N.bind(Wn,en)}}return en}function bu(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Au(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,F,G){ye.get(b.texture).__webglTexture=F,ye.get(b.depthTexture).__webglTexture=G;const V=ye.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const G=ye.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Tu=U.createFramebuffer();this.setRenderTarget=function(b,F=0,G=0){C=b,A=F,w=G;let V=!0,O=null,ee=!1,de=!1;if(b){const Me=ye.get(b);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Me.__hasExternalTextures)R.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Te=b.depthTexture;if(Me.__boundDepthTexture!==Te){if(Te!==null&&ye.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);const De=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[F])?O=De[F][G]:O=De[F],ee=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?O=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?O=De[G]:O=De,P.copy(b.viewport),L.copy(b.scissor),D=b.scissorTest}else P.copy(le).multiplyScalar(H).floor(),L.copy(ce).multiplyScalar(H).floor(),D=ve;if(G!==0&&(O=Tu),Se.bindFramebuffer(U.FRAMEBUFFER,O)&&V&&Se.drawBuffers(b,O),Se.viewport(P),Se.scissor(L),Se.setScissorTest(D),ee){const Me=ye.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,G)}else if(de){const Me=ye.get(b.texture),Le=F;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,G,Le)}else if(b!==null&&G!==0){const Me=ye.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(b,F,G,V,O,ee,de){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){Se.bindFramebuffer(U.FRAMEBUFFER,me);try{const Me=b.texture,Le=Me.format,De=Me.type;if(!Xe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-V&&G>=0&&G<=b.height-O&&U.readPixels(F,G,V,O,ze.convert(Le),ze.convert(De),ee)}finally{const Me=C!==null?ye.get(C).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(b,F,G,V,O,ee,de){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){const Me=b.texture,Le=Me.format,De=Me.type;if(!Xe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-V&&G>=0&&G<=b.height-O){Se.bindFramebuffer(U.FRAMEBUFFER,me);const Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,ee.byteLength,U.STREAM_READ),U.readPixels(F,G,V,O,ze.convert(Le),ze.convert(De),0);const Ke=C!==null?ye.get(C).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,Ke);const Qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await kd(U,Qe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ee),U.deleteBuffer(Te),U.deleteSync(Qe),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,G=0){b.isTexture!==!0&&(Ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-G),O=Math.floor(b.image.width*V),ee=Math.floor(b.image.height*V),de=F!==null?F.x:0,me=F!==null?F.y:0;R.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,de,me,O,ee),Se.unbindTexture()};const wu=U.createFramebuffer(),Ru=U.createFramebuffer();this.copyTextureToTexture=function(b,F,G=null,V=null,O=0,ee=null){b.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],F=arguments[2],ee=arguments[3]||0,G=null),ee===null&&(O!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=O,O=0):ee=0);let de,me,Me,Le,De,Te,Ke,Qe,gt;const pt=b.isCompressedTexture?b.mipmaps[ee]:b.image;if(G!==null)de=G.max.x-G.min.x,me=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Le=G.min.x,De=G.min.y,Te=G.isBox3?G.min.z:0;else{const $t=Math.pow(2,-O);de=Math.floor(pt.width*$t),me=Math.floor(pt.height*$t),b.isDataArrayTexture?Me=pt.depth:b.isData3DTexture?Me=Math.floor(pt.depth*$t):Me=1,Le=0,De=0,Te=0}V!==null?(Ke=V.x,Qe=V.y,gt=V.z):(Ke=0,Qe=0,gt=0);const Ze=ze.convert(F.format),we=ze.convert(F.type);let At;F.isData3DTexture?(R.setTexture3D(F,0),At=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),At=U.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),At=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const et=U.getParameter(U.UNPACK_ROW_LENGTH),en=U.getParameter(U.UNPACK_IMAGE_HEIGHT),li=U.getParameter(U.UNPACK_SKIP_PIXELS),Gt=U.getParameter(U.UNPACK_SKIP_ROWS),ji=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Te);const ht=b.isDataArrayTexture||b.isData3DTexture,Yt=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const $t=ye.get(b),Lt=ye.get(F),Bt=ye.get($t.__renderTarget),Oa=ye.get(Lt.__renderTarget);Se.bindFramebuffer(U.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let Wn=0;Wn<Me;Wn++)ht&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,O,Te+Wn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,ee,gt+Wn)),U.blitFramebuffer(Le,De,de,me,Ke,Qe,de,me,U.DEPTH_BUFFER_BIT,U.NEAREST);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||ye.has(b)){const $t=ye.get(b),Lt=ye.get(F);Se.bindFramebuffer(U.READ_FRAMEBUFFER,wu),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ru);for(let Bt=0;Bt<Me;Bt++)ht?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.__webglTexture,O,Te+Bt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$t.__webglTexture,O),Yt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,ee,gt+Bt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,ee),O!==0?U.blitFramebuffer(Le,De,de,me,Ke,Qe,de,me,U.COLOR_BUFFER_BIT,U.NEAREST):Yt?U.copyTexSubImage3D(At,ee,Ke,Qe,gt+Bt,Le,De,de,me):U.copyTexSubImage2D(At,ee,Ke,Qe,Le,De,de,me);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yt?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(At,ee,Ke,Qe,gt,de,me,Me,Ze,we,pt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(At,ee,Ke,Qe,gt,de,me,Me,Ze,pt.data):U.texSubImage3D(At,ee,Ke,Qe,gt,de,me,Me,Ze,we,pt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ee,Ke,Qe,de,me,Ze,we,pt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ee,Ke,Qe,pt.width,pt.height,Ze,pt.data):U.texSubImage2D(U.TEXTURE_2D,ee,Ke,Qe,de,me,Ze,we,pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,et),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,en),U.pixelStorei(U.UNPACK_SKIP_PIXELS,li),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ji),ee===0&&F.generateMipmaps&&U.generateMipmap(At),Se.unbindTexture()},this.copyTextureToTexture3D=function(b,F,G=null,V=null,O=0){return b.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0),Ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,G,V,O)},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,Se.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Pt(n){let e=n%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}const cn=new St;function ug(n){const e=Pt(888),t=36,i=new yr(.26,0),r=new ii({color:16486972,emissive:12730636,emissiveIntensity:.45,roughness:.8}),a=new lu(i,r,t),s=[];for(let o=0;o<t;o++){const l=.82+e()*.42,c=e()*Math.PI*2,u=l*Ie.AU_TO_UNITS,h=Math.sqrt(oe.SUN_MU_AU3_PER_DAY2/l),f=(e()-.5)*3.5;cn.position.set(Math.cos(c)*u,f,-Math.sin(c)*u),cn.rotation.set(0,0,0),cn.scale.setScalar(1),cn.updateMatrix(),a.setMatrixAt(o,cn.matrix),s.push({xAU:Math.cos(c)*l,zAU:-Math.sin(c)*l,vxAU:-Math.sin(c)*h*(.94+e()*.12),vzAU:-Math.cos(c)*h*(.94+e()*.12),yOffset:f,rotY:e()*Math.PI*2,cooldownDays:0})}return a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a),{mesh:a,bodies:s}}function dg(n,e,t){if(t<=0)return 0;const i=Math.min(t,4),r=e.gravityMultiplier*oe.SUN_MU_AU3_PER_DAY2,a=r*e.sun.massSolar,s=e.earthMass+oe.MOON_MASS_IN_EARTH_MASSES,o=!e.solar.engulfed,l=e.solar.xAU,c=e.solar.zAU,u=Math.max(.25,e.sun.engulfRadiusAU*1.06);let h=0;for(let f=0;f<n.bodies.length;f++){const m=n.bodies[f];m.cooldownDays>0&&(m.cooldownDays-=i);const _=Math.max(.25,Math.hypot(m.xAU,m.zAU)),g=Ma(e,m.xAU,m.zAU);let p=-a*m.xAU/(_*_*_)+g.ax,d=-a*m.zAU/(_*_*_)+g.az;if(o){const x=m.xAU-l,M=m.zAU-c,T=Math.hypot(x,M);if(T<.25){const A=Math.max(.035,T),w=r*(s/oe.SUN_MASS_IN_EARTH_MASSES)*120;p-=w*x/(A*A*A),d-=w*M/(A*A*A),T<.08&&m.cooldownDays<=0&&(h++,m.cooldownDays=45)}}m.vxAU+=p*i,m.vzAU+=d*i,m.xAU+=m.vxAU*i,m.zAU+=m.vzAU*i;const v=Math.hypot(m.xAU,m.zAU);if(v>9.5||v<u){const x=Math.random()*Math.PI*2,M=Math.max(.88,u+.35),T=Math.max(1.16,u+.85),A=M+Math.random()*(T-M),w=Math.sqrt(a/A);m.xAU=Math.cos(x)*A,m.zAU=-Math.sin(x)*A,m.vxAU=-Math.sin(x)*w,m.vzAU=-Math.cos(x)*w}m.rotY+=.02,cn.position.set(m.xAU*Ie.AU_TO_UNITS,m.yOffset,m.zAU*Ie.AU_TO_UNITS),cn.rotation.set(0,m.rotY,0),cn.scale.setScalar(1),cn.updateMatrix(),n.mesh.setMatrixAt(f,cn.matrix)}return n.mesh.instanceMatrix.needsUpdate=!0,h}function hg(n,e){e.cam.distance+=(e.cam.targetDistance-e.cam.distance)*.12;const t=new I(0,0,0);e.cameraMode===ke.Earth&&!e.solar.engulfed&&t.copy(n.earthSystemGroup.position);const i=e.cameraMode===ke.Earth&&e.cam.lockToSun&&!e.solar.engulfed?e.earthHelioAngle+Math.PI/2+e.cam.yaw:e.cam.yaw,r=Math.cos(e.cam.pitch),a=Math.sin(e.cam.pitch),s=Math.cos(i),o=Math.sin(i),l=new I(t.x+e.cam.distance*r*o,t.y+e.cam.distance*a,t.z+e.cam.distance*r*s);if(e.collision.shake>.01){const c=e.collision.shake*.9;l.x+=(Math.random()-.5)*c,l.y+=(Math.random()-.5)*c,l.z+=(Math.random()-.5)*c}n.camera.position.copy(l),n.camera.lookAt(t)}function fg(n,e,t,i){n.addEventListener("mousedown",r=>{i.cam.isDragging=!0,i.cam.lastX=r.clientX,i.cam.lastY=r.clientY}),window.addEventListener("mouseup",()=>{i.cam.isDragging=!1}),window.addEventListener("mousemove",r=>{if(!i.cam.isDragging)return;const a=r.clientX-i.cam.lastX,s=r.clientY-i.cam.lastY;i.cam.lastX=r.clientX,i.cam.lastY=r.clientY,i.cam.yaw-=a*.0065,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.0065))}),n.addEventListener("wheel",r=>{r.preventDefault();const a=r.deltaY>0?1.1:.91;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*a))},{passive:!1}),n.addEventListener("touchstart",r=>{r.touches.length===1?(i.cam.isDragging=!0,i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY):r.touches.length===2&&(i.cam.isDragging=!1,i.cam.pinchDistance=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY))},{passive:!0}),n.addEventListener("touchmove",r=>{if(r.touches.length===1&&i.cam.isDragging){const a=r.touches[0].clientX-i.cam.lastX,s=r.touches[0].clientY-i.cam.lastY;i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY,i.cam.yaw-=a*.007,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.007))}else if(r.touches.length===2){const a=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY);if(i.cam.pinchDistance>0){const s=i.cam.pinchDistance/a;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*s))}i.cam.pinchDistance=a}},{passive:!0}),n.addEventListener("touchend",()=>{i.cam.isDragging=!1,i.cam.pinchDistance=0}),window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)})}function gu(n,e){const t=n.getContext("2d");if(!t)return;const i=n.width,r=n.height,a=8,s=8,o=2,l=r-a-s,c=i-o*2;t.fillStyle="#0a1224",t.fillRect(0,0,i,r),t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=1;for(let x=0;x<=2;x++){const M=a+l*x/2;t.beginPath(),t.moveTo(o,M),t.lineTo(i-o,M),t.stroke()}const u=e.climate.history;if(u.length===0)return;let h=-30,f=50;for(const x of u)x.tempC<h&&(h=x.tempC),x.tempC>f&&(f=x.tempC);h-=5,f+=5;const m=Math.max(1,f-h);if(h<0&&f>0){const x=a+l-(0-h)/m*l;t.save(),t.setLineDash([2,3]),t.strokeStyle="rgba(148, 163, 184, 0.25)",t.beginPath(),t.moveTo(o,x),t.lineTo(i-o,x),t.stroke(),t.restore()}const _=x=>u.length===1?o+c:o+x/(u.length-1)*c,g=x=>a+l-Math.max(0,Math.min(100,x))/100*l,p=x=>a+l-(x-h)/m*l;if(u.length>1){t.beginPath(),t.moveTo(_(0),a+l);for(let x=0;x<u.length;x++)t.lineTo(_(x),g(u[x].lifeProb));t.lineTo(_(u.length-1),a+l),t.closePath(),t.fillStyle="rgba(63, 185, 122, 0.12)",t.fill(),t.beginPath();for(let x=0;x<u.length;x++){const M=_(x),T=g(u[x].lifeProb);x===0?t.moveTo(M,T):t.lineTo(M,T)}t.strokeStyle="#3fb97a",t.lineWidth=1.5,t.stroke(),t.beginPath();for(let x=0;x<u.length;x++){const M=_(x),T=p(u[x].tempC);x===0?t.moveTo(M,T):t.lineTo(M,T)}t.strokeStyle="#67b7ff",t.lineWidth=1.5,t.stroke()}const d=u[u.length-1],v=_(u.length-1);t.fillStyle="#3fb97a",t.beginPath(),t.arc(v,g(d.lifeProb),2.3,0,Math.PI*2),t.fill(),t.fillStyle="#67b7ff",t.beginPath(),t.arc(v,p(d.tempC),2.5,0,Math.PI*2),t.fill(),t.fillStyle="rgba(148, 163, 184, 0.55)",t.font='8px "JetBrains Mono", monospace',t.textAlign="left",t.fillText(`${Math.round(f)}°`,4,10),t.fillText(`${Math.round(h)}°`,4,r-3)}const pg=`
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
`,mg=`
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
`;function gg(n,e,t=2.7){return new pn({uniforms:{uColor:{value:new Ne(n)},uOpacity:{value:e},uPower:{value:t}},vertexShader:pg,fragmentShader:mg,transparent:!0,blending:Ft,depthWrite:!1,side:wn})}function sn(n,e,t){n.uniforms.uColor.value.setHex(e),n.uniforms.uOpacity.value=t}const _g=(()=>{const n=Pt(42),e=[];for(let t=0;t<42;t++)e.push({x:n(),y:.14+n()*.72,rx:.04+n()*.11,ry:.03+n()*.09,rot:n()*Math.PI});return e})();function xg(){const n=document.createElement("canvas");n.width=512,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for Earth texture");const t=new Yi(n);return t.wrapS=mr,t.colorSpace=vt,{canvas:n,context:e,texture:t}}function _u(n,e,t,i){const{canvas:r,context:a,texture:s}=n,o=r.width,l=r.height,c=Math.round(11+t*145),u=Math.round(58+t*38),h=Math.round(135-t*95);a.fillStyle=`rgb(${c},${u},${h})`,a.fillRect(0,0,o,l);const f=Math.round(38+t*140+i*55),m=Math.round(125-t*32-i*40),_=Math.round(62-t*28+i*18);a.fillStyle=`rgb(${f},${m},${_})`;for(const d of _g)a.save(),a.translate(d.x*o,d.y*l),a.rotate(d.rot),a.beginPath(),a.ellipse(0,0,d.rx*o,d.ry*l,0,0,Math.PI*2),a.fill(),a.restore();if(e>.01){const d=Math.min(l*.52,e*l*.54),v=a.createLinearGradient(0,0,0,d);v.addColorStop(0,"rgba(241, 249, 255, 0.98)"),v.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),v.addColorStop(1,"rgba(224, 242, 254, 0)"),a.fillStyle=v,a.fillRect(0,0,o,d);const x=a.createLinearGradient(0,l,0,l-d);x.addColorStop(0,"rgba(241, 249, 255, 0.98)"),x.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),x.addColorStop(1,"rgba(224, 242, 254, 0)"),a.fillStyle=x,a.fillRect(0,l-d,o,d),e>.9&&(a.fillStyle=`rgba(224, 242, 254, ${Math.min(.92,(e-.85)*6)})`,a.fillRect(0,0,o,l))}const g=Pt(101),p=i>.2?`rgba(148, 138, 128, ${(.28+i*.45).toFixed(2)})`:`rgba(255, 255, 255, ${(.22+(1-t)*.14).toFixed(2)})`;a.fillStyle=p;for(let d=0;d<36;d++){const v=g()*o,x=g()*l;a.beginPath(),a.ellipse(v,x,18+g()*42,3+g()*7,0,0,Math.PI*2),a.fill()}s.needsUpdate=!0}function Mg(n,e,t,i,r){const{canvas:a,context:s,texture:o}=n,l=a.width,c=a.height,u=Math.max(0,Math.min(1,e)),h=Math.round(30+u*16),f=Math.round(33-u*5),m=Math.round(40-u*14);s.fillStyle=`rgb(${h},${f},${m})`,s.fillRect(0,0,l,c);const _=Pt(57);for(let g=0;g<65;g++){const p=_()*l,d=_()*c,v=6+_()*24,x=20+Math.floor(_()*28);s.fillStyle=`rgba(${x}, ${x+2}, ${x+6}, 0.45)`,s.beginPath(),s.arc(p,d,v,0,Math.PI*2),s.fill()}if(i>.03){const g=Math.min(.92,i*1.15);s.fillStyle=`rgba(15, 72, 112, ${g.toFixed(3)})`,s.fillRect(0,0,l,c);const p=Math.max(0,Math.min(1,(r-5)/55)),d=Math.round(44-p*4),v=Math.round(46+p*78),x=Math.round(52+p*12),M=`rgb(${d}, ${v}, ${x})`,T=Pt(42);for(let w=0;w<36;w++){s.save(),s.translate(T()*l,(.14+T()*.72)*c),s.rotate(T()*Math.PI);const C=(.04+T()*.09)*l,y=(.03+T()*.07)*c;s.fillStyle=M,s.beginPath(),s.ellipse(0,0,C,y,0,0,Math.PI*2),s.fill(),s.restore()}const A=Pt(101);s.fillStyle=`rgba(226, 236, 245, ${(.12+i*.22).toFixed(3)})`;for(let w=0;w<30;w++)s.beginPath(),s.ellipse(A()*l,A()*c,18+A()*42,3+A()*7,0,0,Math.PI*2),s.fill()}if(u>.005){const g=Pt(49);for(let d=0;d<48;d++){const v=g()*l,x=g()*c,M=12+g()*34,T=s.createRadialGradient(v,x,0,v,x,M),A=u*.65*(.45+g()*.55);T.addColorStop(0,`rgba(255, ${Math.round(105+u*115)}, ${Math.round(25+u*40)}, ${A.toFixed(3)})`),T.addColorStop(.55,`rgba(217, ${Math.round(52+u*40)}, 10, ${(A*.5).toFixed(3)})`),T.addColorStop(1,"rgba(120, 20, 10, 0)"),s.fillStyle=T,s.beginPath(),s.arc(v,x,M,0,Math.PI*2),s.fill()}const p=Pt(73);for(let d=0;d<62;d++){let v=p()*l,x=p()*c,M=p()*Math.PI*2;const T=5+Math.floor(p()*7);s.beginPath(),s.moveTo(v,x);for(let A=0;A<T;A++){M+=(p()-.5)*1.1;const w=10+p()*20;v+=Math.cos(M)*w,x+=Math.sin(M)*w,s.lineTo(v,x)}s.strokeStyle=`rgba(234, 88, 12, ${(u*.85).toFixed(3)})`,s.lineWidth=1.6+u*2.4,s.stroke(),s.strokeStyle=`rgba(254, ${Math.round(150+u*95)}, ${Math.round(50+u*90)}, ${(u*.95).toFixed(3)})`,s.lineWidth=.7+u*1.2,s.stroke()}}if(t>.02){const g=Math.min(c*.52,t*c*.54),p=s.createLinearGradient(0,0,0,g);p.addColorStop(0,"rgba(226, 238, 248, 0.95)"),p.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),p.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=p,s.fillRect(0,0,l,g);const d=s.createLinearGradient(0,c,0,c-g);d.addColorStop(0,"rgba(226, 238, 248, 0.95)"),d.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),d.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=d,s.fillRect(0,c-g,l,g),t>.88&&(s.fillStyle=`rgba(214, 230, 245, ${Math.min(.88,(t-.82)*5)})`,s.fillRect(0,0,l,c))}o.needsUpdate=!0}function ia(n){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");if(!t)throw new Error(`Could not acquire 2D canvas context for ${n} texture`);const i=Pt(n==="moon"?303:555);if(n==="moon"){t.fillStyle="#94a3b8",t.fillRect(0,0,512,256),t.fillStyle="rgba(71, 85, 105, 0.55)";for(let a=0;a<16;a++)t.beginPath(),t.arc(i()*512,i()*256,15+i()*35,0,Math.PI*2),t.fill();for(let a=0;a<95;a++){const s=i()*512,o=i()*256,l=2+i()*10;t.fillStyle="rgba(51, 65, 85, 0.45)",t.beginPath(),t.arc(s,o,l,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(226, 232, 240, 0.35)",t.lineWidth=1,t.stroke()}}else{const a=t.createLinearGradient(0,0,0,256);a.addColorStop(0,"#d8d8de"),a.addColorStop(.28,"#ededf2"),a.addColorStop(.5,"#ffffff"),a.addColorStop(.72,"#ededf2"),a.addColorStop(1,"#cfcfd6"),t.fillStyle=a,t.fillRect(0,0,512,256);for(let s=0;s<6;s++){const o=30+i()*196,l=12+i()*26,c=t.createLinearGradient(0,o-l,0,o+l);c.addColorStop(0,"rgba(255, 255, 255, 0)"),c.addColorStop(.5,"rgba(255, 255, 255, 0.24)"),c.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=c,t.fillRect(0,o-l,512,l*2)}for(let s=0;s<220;s++){const o=i()*512,l=i()*256,c=8+i()*26,u=i()>.42,h=t.createRadialGradient(o,l,0,o,l,c);u?(h.addColorStop(0,`rgba(255, 255, 255, ${(.16+i()*.16).toFixed(3)})`),h.addColorStop(.55,`rgba(235, 235, 240, ${(.08+i()*.08).toFixed(3)})`),h.addColorStop(1,"rgba(235, 235, 240, 0)")):(h.addColorStop(0,`rgba(148, 148, 158, ${(.14+i()*.12).toFixed(3)})`),h.addColorStop(.6,`rgba(120, 120, 130, ${(.07+i()*.06).toFixed(3)})`),h.addColorStop(1,"rgba(120, 120, 130, 0)")),t.fillStyle=h,t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}}const r=new Yi(e);return r.wrapS=mr,r.wrapT=Bn,r.colorSpace=vt,r}function Ii(n,e){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");if(!i)throw new Error("Could not acquire 2D canvas context for glow texture");const r=i.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,n),r.addColorStop(.4,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const a=new Yi(t);return a.colorSpace=vt,a}function vo(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for star dot texture");const t=e.createRadialGradient(32,32,1,32,32,30);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.28,"rgba(255, 255, 255, 0.78)"),t.addColorStop(.62,"rgba(210, 228, 255, 0.18)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new Yi(n);return i.colorSpace=vt,i}function mc(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for solar corona texture");const t=128,i=128,r=e.createRadialGradient(t,i,12,t,i,126);r.addColorStop(0,"rgba(255, 250, 220, 0.92)"),r.addColorStop(.26,"rgba(253, 224, 130, 0.45)"),r.addColorStop(.55,"rgba(249, 138, 42, 0.14)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,256,256);const a=Pt(612);e.save(),e.translate(t,i);for(let o=0;o<28;o++){const l=o/28*Math.PI*2+(a()-.5)*.12,c=72+a()*52,u=4+a()*11,h=.04+a()*.11;e.save(),e.rotate(l);const f=e.createLinearGradient(0,0,c,0);f.addColorStop(0,`rgba(255, 240, 180, ${h.toFixed(3)})`),f.addColorStop(.5,`rgba(251, 166, 72, ${(h*.45).toFixed(3)})`),f.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=f,e.beginPath(),e.moveTo(10,-u*.35),e.lineTo(c,-u*.08),e.lineTo(c,u*.08),e.lineTo(10,u*.35),e.closePath(),e.fill(),e.restore()}e.restore();const s=new Yi(n);return s.colorSpace=vt,s}function vg(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Could not acquire 2D canvas context for debris ring texture");const i=256/2,r=256/2,a=Pt(314);t.clearRect(0,0,256,256);for(let o=0;o<64;o++){const l=46+o/64*80,c=a()<.14?.15:1,u=(.18+a()*.52)*c,h=185+Math.floor(a()*70);t.strokeStyle=`rgba(${h}, ${Math.max(130,h-18)}, ${Math.max(115,h-35)}, ${u.toFixed(3)})`,t.lineWidth=1.6+a()*1.6,t.beginPath(),t.arc(i,r,l,0,Math.PI*2),t.stroke()}const s=new Yi(e);return s.colorSpace=vt,s}function ra(n){return n-Math.floor(n)}function xu(n){return n<0?0:n>1?1:n}function gc(n,e,t){const i=xu((t-n)/(e-n));return i*i*(3-2*i)}function Nn(n,e,t){let i=ra(n*.1031),r=ra(e*.1031),a=ra(t*.1031);const s=i*(r+33.33)+r*(a+33.33)+a*(i+33.33);return i+=s,r+=s,a+=s,ra((i+r)*a)}function Sg(n,e,t){const i=Math.floor(n),r=Math.floor(e),a=Math.floor(t);let s=n-i,o=e-r,l=t-a;s=s*s*(3-2*s),o=o*o*(3-2*o),l=l*l*(3-2*l);const c=Nn(i,r,a),u=Nn(i+1,r,a),h=Nn(i,r+1,a),f=Nn(i+1,r+1,a),m=Nn(i,r,a+1),_=Nn(i+1,r,a+1),g=Nn(i,r+1,a+1),p=Nn(i+1,r+1,a+1),d=c+(u-c)*s,v=h+(f-h)*s,x=m+(_-m)*s,M=g+(p-g)*s,T=d+(v-d)*o,A=x+(M-x)*o;return T+(A-T)*l}function _c(n,e,t){let i=0,r=.5,a=n,s=e,o=t;for(let l=0;l<3;l++)i+=r*Sg(a,s,o),a*=2.04,s*=2.04,o*=2.04,r*=.5;return i}function Mu(){const e=Math.cos(-1.05),t=Math.sin(-1.05),i=Math.cos(-.28),r=Math.sin(-.28),s=[(l,c)=>[1,-c,-l],(l,c)=>[-1,-c,l],(l,c)=>[l,1,c],(l,c)=>[l,-1,-c],(l,c)=>[l,-c,1],(l,c)=>[-l,-c,-1]].map(l=>{const c=document.createElement("canvas");c.width=128,c.height=128;const u=c.getContext("2d");if(!u)throw new Error("Could not acquire 2D canvas context for Milky Way cubemap");const h=u.createImageData(128,128),f=h.data;for(let m=0;m<128;m++){const _=(m+.5)/128*2-1;for(let g=0;g<128;g++){const p=(g+.5)/128*2-1,[d,v,x]=l(p,_),M=1/Math.hypot(d,v,x),T=d*M,A=v*M,w=x*M,C=A*e-w*t,y=A*t+w*e,S=T*i+y*r,P=C,L=-T*r+y*i,D=Math.exp(-P*P*20),k=Math.exp(-P*P*5.5),X=_c(S*4,P*4,L*4),W=gc(.36,.72,_c(S*6.8+3.1,P*6.8+1.7,L*6.8+2.4))*Math.exp(-P*P*68),Y=Math.max(1e-4,Math.hypot(S,L)),H=Math.max(0,S/Y*.75+L/Y*.66),te=Math.pow(H,2.5),ie=D*(.28+.72*gc(.28,.82,X))*(1-W*.7),le=Math.min(.11,ie*.088+k*.012+ie*te*.042),ce=xu(te*.65),ve=(.24+(.56-.24)*ce)*le*255*1.4,q=(.37+(.45-.37)*ce)*le*255*1.4,Q=(.58+(.34-.58)*ce)*le*255*1.4,re=(m*128+g)*4;f[re]=Math.min(255,Math.round(8+ve)),f[re+1]=Math.min(255,Math.round(14+q)),f[re+2]=Math.min(255,Math.round(28+Q)),f[re+3]=255}}return u.putImageData(h,0,0),c}),o=new Fo(s);return o.colorSpace=vt,o.needsUpdate=!0,o}const yg=`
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
`,Eg=`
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
`;function bg(n){const t=new Float32Array(10200),i=new Float32Array(3400*3),r=new Float32Array(3400),a=new Float32Array(3400),s=Pt(12345);for(let c=0;c<3400;c++){const u=6200+s()*2800,h=s()*Math.PI*2,f=Math.acos(2*s()-1);t[c*3]=u*Math.sin(f)*Math.cos(h),t[c*3+1]=u*Math.cos(f),t[c*3+2]=u*Math.sin(f)*Math.sin(h);const m=Math.pow(s(),4.2);r[c]=1.15+m*3.1,a[c]=.3+m*.68;const _=s();_<.14?(i[c*3]=.68,i[c*3+1]=.82,i[c*3+2]=1):_<.34?(i[c*3]=.84,i[c*3+1]=.91,i[c*3+2]=1):_>.88?(i[c*3]=1,i[c*3+1]=.78,i[c*3+2]=.58):_>.74?(i[c*3]=1,i[c*3+1]=.93,i[c*3+2]=.78):(i[c*3]=.96,i[c*3+1]=.97,i[c*3+2]=1)}const o=new xt;o.setAttribute("position",new mt(t,3)),o.setAttribute("aColor",new mt(i,3)),o.setAttribute("aSize",new mt(r,1)),o.setAttribute("aAlpha",new mt(a,1));const l=new pn({vertexShader:yg,fragmentShader:Eg,uniforms:{uPixelRatio:{value:n}},transparent:!0,depthWrite:!1,blending:Ft});return new La(o,l)}function xc(n,e,t,i,r,a,s,o,l,c){const u=new yr(1,0),h=new ii({color:16777215,roughness:o,metalness:.05}),f=new lu(u,h,n),m=Pt(l),_=new St,g=new Ne,p=t-e;for(let d=0;d<n;d++){const v=c?m():(m()+m())*.5,x=(e+v*p)*Ie.AU_TO_UNITS,M=m()*Math.PI*2,T=(m()-.5)*i*(c?.55+v*.45:1);_.position.set(Math.cos(M)*x,T,Math.sin(M)*x),_.rotation.set(m()*Math.PI,m()*Math.PI,m()*Math.PI);const A=r+m()*(a-r);_.scale.set(A*(.72+m()*.52),A*(.58+m()*.46),A*(.72+m()*.52)),_.updateMatrix(),f.setMatrixAt(d,_.matrix);const w=s[Math.floor(m()*s.length)];g.setHex(w),g.multiplyScalar(.82+m()*.3),f.setColorAt(d,g)}return f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f}function Mc(n,e,t,i,r,a,s,o,l){const c=new Float32Array(n*3),u=new Float32Array(n*3),h=Pt(s),f=t-e;for(let g=0;g<n;g++){const p=o?h():(h()+h())*.5,d=(e+p*f)*Ie.AU_TO_UNITS,v=h()*Math.PI*2,x=(h()-.5)*i;c[g*3]=Math.cos(v)*d,c[g*3+1]=x,c[g*3+2]=Math.sin(v)*d;const M=.5+h()*.32;o?(u[g*3]=M*.72,u[g*3+1]=M*.84,u[g*3+2]=M):(u[g*3]=M,u[g*3+1]=M*.88,u[g*3+2]=M*.76)}const m=new xt;m.setAttribute("position",new mt(c,3)),m.setAttribute("color",new mt(u,3));const _=new Ua({size:r,sizeAttenuation:!1,map:l,vertexColors:!0,transparent:!0,opacity:a,depthWrite:!1});return new La(m,_)}function Ag(n){const t=new Float32Array(3300),i=new Float32Array(1100*3),r=Pt(9201);for(let l=0;l<1100;l++){const c=1500+r()*1100,u=r()*Math.PI*2,h=Math.acos(2*r()-1);t[l*3]=c*Math.sin(h)*Math.cos(u),t[l*3+1]=c*Math.cos(h),t[l*3+2]=c*Math.sin(h)*Math.sin(u);const f=.58+r()*.28;i[l*3]=f*.76,i[l*3+1]=f*.88,i[l*3+2]=f}const a=new xt;a.setAttribute("position",new mt(t,3)),a.setAttribute("color",new mt(i,3));const s=new Ua({size:1.4,sizeAttenuation:!1,map:n,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ft}),o=new La(a,s);return o.visible=!1,{points:o,material:s}}function Tg(n,e=1){const t=new hn,i=Mu(),r=bg(e);t.add(r);const a=new hn,s=xc(320,1.95,2.45,7,.22,.52,[7893356,9076338,6578268],.92,5150,!1),o=Mc(750,1.95,2.45,7.5,1.2,.22,5151,!1,n);a.add(s),a.add(o),t.add(a);const l=new hn,c=xc(260,4.85,6.85,30,.38,.85,[8097702,9347509,6583435],.82,7310,!0),u=Mc(900,4.85,6.85,34,1.3,.18,7311,!0,n);l.add(c),l.add(u),l.rotation.x=.03,t.add(l);const h=Ag(n);t.add(h.points);const f=Ii("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)"),m=[],_=new I(2850,520,-2450),g=(p,d,v,x)=>{const M=new fr(new Li({map:f,color:d,blending:Ft,transparent:!0,opacity:x,depthWrite:!1}));return M.position.copy(p),M.scale.set(v,v,1),t.add(M),m.push(M),M};return g(_,16739146,34,.9),g(_,16766663,12,1),g(_.clone().add(new I(-170,95,-80)),16774358,44,.92),g(_.clone().add(new I(-130,70,-60)),16763520,30,.88),{group:t,milkyWayCube:i,mainBeltGroup:a,kuiperBeltGroup:l,oortCloud:h.points,oortMaterial:h.material,dustMaterials:[o.material,u.material],proximaWorldPos:_,oortLabelPos:new I(-1320,420,620),kuiperLabelPos:new I(-4.2*Ie.AU_TO_UNITS,22,3.8*Ie.AU_TO_UNITS),glowTexture:f,starSprites:m}}function wg(n,e,t){n.mainBeltGroup.rotation.y+=18e-5,n.kuiperBeltGroup.rotation.y+=6e-5,n.oortCloud.rotation.y+=15e-6;const i=t&&e>=750;if(n.oortCloud.visible=i,i){const r=Math.max(0,Math.min(1,(e-750)/1450));n.oortMaterial.opacity=.22*r}else n.oortMaterial.opacity=0}function Rg(n,e,t){const i=n.milkyWayCube,r=n.glowTexture;n.milkyWayCube=Mu(),t.background=n.milkyWayCube;for(const a of n.dustMaterials)a.map=e,a.needsUpdate=!0;n.oortMaterial.map=e,n.oortMaterial.needsUpdate=!0,n.glowTexture=Ii("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)");for(const a of n.starSprites)a.material.map=n.glowTexture,a.material.needsUpdate=!0;i.dispose(),r.dispose()}function vc(n,e,t){const i=[];for(let r=0;r<=128;r++){const a=r/128*Math.PI*2;i.push(new I(Math.cos(a)*n,0,-Math.sin(a)*n))}return new Bo(new xt().setFromPoints(i),new Pa({color:e,transparent:!0,opacity:t}))}function or(n,e){return{line:new Bo(new xt,new Pa({color:n,transparent:!0,opacity:e})),points:[]}}function lr(n,e,t,i){(n.points.length===0||n.points[n.points.length-1].distanceTo(e)>t)&&(n.points.push(e.clone()),n.points.length>i&&n.points.shift(),n.line.geometry.setFromPoints(n.points))}function Cg(n,e){const t=new fh;t.background=new Ne(527900);const i=new Xt(48,window.innerWidth/window.innerHeight,.1,14e3),r=new cg({antialias:!0,powerPreference:"high-performance"});r.setSize(window.innerWidth,window.innerHeight),r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setClearColor(527900,1),n.innerHTML="",n.appendChild(r.domElement);const a=new bh(1976635,.65);t.add(a);const s=new xo(16776171,3.2,0,0);s.position.set(0,0,0),t.add(s);let o=vo();const l=Tg(o,r.getPixelRatio());t.background=l.milkyWayCube,t.add(l.group);let c=ia("sun");const u=new ct(new Wt(Ie.SUN_VISUAL_RADIUS,36,36),new Zt({map:c,color:16765565}));t.add(u);let h=Ii("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)");const f=new fr(new Li({map:h,color:16765565,blending:Ft,transparent:!0,depthWrite:!1}));f.scale.set(Ie.SUN_VISUAL_RADIUS*2.9,Ie.SUN_VISUAL_RADIUS*2.9,1),t.add(f);let m=mc();const _=new fr(new Li({map:m,color:16765565,blending:Ft,transparent:!0,depthWrite:!1,opacity:.88}));_.scale.set(Ie.SUN_VISUAL_RADIUS*5.6,Ie.SUN_VISUAL_RADIUS*5.6,1),t.add(_);let g=Ii("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)");const p=new fr(new Li({map:g,color:16757611,blending:Ft,transparent:!0,depthWrite:!1}));p.scale.set(Ie.SUN_VISUAL_RADIUS*9.8,Ie.SUN_VISUAL_RADIUS*9.8,1),t.add(p);const d=new ct(new Wt(1,32,24),new Zt({color:3718648,transparent:!0,opacity:0,depthWrite:!1,blending:Ft,side:zt}));d.visible=!1,t.add(d);const v=new ct(new Wt(1,32,24),new Zt({color:16347926,transparent:!0,opacity:0,depthWrite:!1,blending:Ft,side:zt}));v.visible=!1,t.add(v);const x=new ct(new Wt(5.6,28,28),new Zt({map:c,color:16743234}));x.visible=!1,t.add(x);const M=new fr(new Li({map:h,color:16739125,blending:Ft,transparent:!0,depthWrite:!1,opacity:.9}));M.scale.set(25,25,1),M.visible=!1,t.add(M);const T=new xo(16751723,0,0,0);t.add(T);const A=or(16743234,.6);t.add(A.line);const w=ti.map(ce=>{t.add(vc(ce.au*Ie.AU_TO_UNITS,ce.colorHex,.22));const ve=new ct(new Wt(ce.visualRadius,24,24),new ii({color:ce.colorHex,roughness:.75,metalness:.05}));let q;ce.hasRings&&(q=new ct(new _r(ce.visualRadius*1.35,ce.visualRadius*2.2,48),new Zt({color:14075804,side:zt,transparent:!0,opacity:.55})),q.rotation.x=Math.PI/2.4,ve.add(q)),t.add(ve);const Q=or(ce.colorHex,ce.isInnerNBody?.45:.32);return t.add(Q.line),{config:ce,mesh:ve,trail:Q,saturnRingsMesh:q}});t.add(vc(Ie.AU_TO_UNITS,3718648,.14));const C=or(3718648,.65);t.add(C.line);const y=new hn;t.add(y);const S=xg();_u(S,e,0,0);let P=ia("moon");const L=new ct(new Wt(Ie.EARTH_VISUAL_RADIUS,36,36),new ii({map:S.texture,emissive:726825,emissiveIntensity:.34,roughness:.68,metalness:.08}));y.add(L);const D=new ct(new Wt(Ie.EARTH_VISUAL_RADIUS*1.055,32,32),gg(6797311,.72,2.7));y.add(D);const k=new ct(new Wt(Ie.EARTH_VISUAL_RADIUS*1.03,24,24),new Zt({color:959977,transparent:!0,opacity:.16,wireframe:!1}));y.add(k);const X=new ct(new Wt(Ie.MOON_VISUAL_RADIUS,32,32),new ii({map:P,emissive:1120295,emissiveIntensity:.24,roughness:.78,metalness:.04}));y.add(X);const W=new ct(new zo(.32,0),new Zt({color:16707722,wireframe:!0}));y.add(W);const Y=[];for(let ce=0;ce<=96;ce++){const ve=ce/96*Math.PI*2;Y.push(new I(Math.cos(ve),0,Math.sin(ve)))}const H=new Bo(new xt().setFromPoints(Y),new Pa({color:8490232,transparent:!0,opacity:.35}));y.add(H);const te=or(3462041,.55);y.add(te.line);const ie=or(3718648,.72);y.add(ie.line);const le={scene:t,camera:i,renderer:r,sunLight:s,sunMesh:u,sunInnerHalo:f,sunCoronaSprite:_,sunOuterAura:p,nebulaInnerMesh:d,nebulaOuterMesh:v,intruderMesh:x,intruderHalo:M,intruderLight:T,intruderTrail:A,earthSystemGroup:y,earthMesh:L,earthAtmoMesh:D,earthTideBulge:k,moonMesh:X,barycenterMarker:W,hillRingMesh:H,earthTrail:te,moonTrail:ie,earthHelioTrail:C,planets:w,deepSpace:l,earthSurface:S,moonTexture:P};return r.domElement.addEventListener("webglcontextlost",ce=>{ce.preventDefault()}),r.domElement.addEventListener("webglcontextrestored",()=>{r.setClearColor(527900,1);const ce=[o,c,h,m,g,P];o=vo(),Rg(l,o,t),c=ia("sun"),u.material.map=c,u.material.needsUpdate=!0,x.material.map=c,x.material.needsUpdate=!0,h=Ii("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)"),f.material.map=h,f.material.needsUpdate=!0,M.material.map=h,M.material.needsUpdate=!0,m=mc(),_.material.map=m,_.material.needsUpdate=!0,g=Ii("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)"),p.material.map=g,p.material.needsUpdate=!0,P=ia("moon"),X.material.map=P,X.material.needsUpdate=!0,le.moonTexture=P,S.texture.needsUpdate=!0;for(const ve of ce)ve.dispose()}),le}function Ms(n){n.earthHelioTrail.points=[],n.earthHelioTrail.line.geometry.setFromPoints([])}function vs(n){n.intruderTrail.points=[],n.intruderTrail.line.geometry.setFromPoints([])}function Sc(n){n.earthTrail.points=[],n.moonTrail.points=[],n.earthTrail.line.geometry.setFromPoints([]),n.moonTrail.line.geometry.setFromPoints([])}function yc(n){for(const e of n.planets)e.trail&&(e.trail.points=[],e.trail.line.geometry.setFromPoints([]))}function cr(n,e){n.earthMesh.scale.setScalar(e.earthRadius),n.earthAtmoMesh.scale.setScalar(e.earthRadius)}function vu(n){const e=n.solar.rAU*Ie.AU_TO_UNITS,t=Math.max(1.25,n.sun.visualRadiusAU*Ie.AU_TO_UNITS);return Math.max(Ie.EARTH_VISUAL_RADIUS*n.earthRadius+.55,e-t-.55)}function So(n,e){const t=e.sun,i=Math.max(1.25,t.visualRadiusAU*Ie.AU_TO_UNITS);n.sunMesh.scale.setScalar(i/Ie.SUN_VISUAL_RADIUS),n.sunMesh.material.color.setHex(t.colorHex);const r=t.visualRadiusAU>.35,a=t.phase===Re.WhiteDwarf,s=r?2.15:a?3.2:2.9,o=r?3.2:a?5:5.6,l=r?4.4:a?7.2:9.8;n.sunInnerHalo.scale.set(i*s,i*s,1),n.sunInnerHalo.material.color.setHex(t.colorHex),n.sunCoronaSprite.scale.set(i*o,i*o,1),n.sunCoronaSprite.material.color.setHex(t.colorHex),n.sunOuterAura.scale.set(i*l,i*l,1),n.sunOuterAura.material.color.setHex(t.colorHex),t.phase===Re.RedGiant?n.sunLight.color.setHex(16756872):t.phase===Re.WhiteDwarf?n.sunLight.color.setHex(14412542):n.sunLight.color.setHex(16776171),n.sunLight.intensity=t.lightIntensity;const c=t.nebulaProgress>.005;if(n.nebulaInnerMesh.visible=c,n.nebulaOuterMesh.visible=c,c){const u=Math.max(0,Math.min(1,(t.elapsedYears-330)/170)),h=18+260*u,f=28+410*u;n.nebulaInnerMesh.scale.set(h,h*.86,h),n.nebulaOuterMesh.scale.set(f,f*.92,f),n.nebulaInnerMesh.material.opacity=.18*t.nebulaProgress,n.nebulaOuterMesh.material.opacity=.14*t.nebulaProgress,n.nebulaInnerMesh.rotation.y+=.0014,n.nebulaOuterMesh.rotation.y-=9e-4}for(const u of n.planets)u.saturnRingsMesh&&(u.saturnRingsMesh.material.opacity=.55*t.saturnRingIntegrity)}function Ri(n,e){const t=e.climate,i=e.status===Ae.Collided,{iceCover:r,heatFactor:a,dustFactor:s,magmaFactor:o}=ku(e);if(i){(Math.abs(o-t.lastTextureHeat)>.02||Math.abs(r-t.lastTextureIce)>.02||Math.abs(t.liquidWater-t.lastTextureWater)>.02||Math.abs(t.lifeProb-t.lastTextureLife)>2.5||t.lastTextureWater<0)&&(Mg(n.earthSurface,o,r,t.liquidWater,t.lifeProb),t.lastTextureHeat=o,t.lastTextureIce=r,t.lastTextureWater=t.liquidWater,t.lastTextureLife=t.lifeProb),o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.1):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.28),o>.08?sn(n.earthAtmoMesh.material,16347926,.35+o*.55):r>.5?sn(n.earthAtmoMesh.material,12248829,.72):t.liquidWater>.2?sn(n.earthAtmoMesh.material,6207743,.62):t.atmosphere>.35?sn(n.earthAtmoMesh.material,9741240,.48):sn(n.earthAtmoMesh.material,6583435,.18);return}o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.15):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34),(Math.abs(r-t.lastTextureIce)>.025||Math.abs(a-t.lastTextureHeat)>.025||s>.05)&&(_u(n.earthSurface,r,a,s),t.lastTextureIce=r,t.lastTextureHeat=a),o>.05?sn(n.earthAtmoMesh.material,16347926,Math.min(.9,.32+o*.52)):a>.35?sn(n.earthAtmoMesh.material,16347926,Math.min(.92,.52+a*.36)):r>.65?sn(n.earthAtmoMesh.material,12248829,.78):s>.25?sn(n.earthAtmoMesh.material,9741240,.7):sn(n.earthAtmoMesh.material,6797311,Math.max(.24,Math.min(.88,.72*t.atmosphere)))}function Pg(n,e){So(n,e),wg(n.deepSpace,e.cam.distance,e.cameraMode===ke.Solar),n.sunMesh.rotation.y+=.002,n.sunCoronaSprite.material.rotation+=8e-4;const t=e.intruder;if(n.intruderMesh.visible=t.active,n.intruderHalo.visible=t.active,n.intruderLight.intensity=t.active?1.8:0,t.active){const w=t.xAU*Ie.AU_TO_UNITS,C=t.zAU*Ie.AU_TO_UNITS;n.intruderMesh.position.set(w,0,C),n.intruderHalo.position.set(w,0,C),n.intruderLight.position.set(w,0,C),n.intruderMesh.rotation.y+=.006,lr(n.intruderTrail,n.intruderMesh.position,2.4,240)}const i=e.solar.xAU*Ie.AU_TO_UNITS,r=e.solar.zAU*Ie.AU_TO_UNITS;n.earthSystemGroup.visible=!e.solar.engulfed,n.earthSystemGroup.position.set(i,0,r),e.solar.engulfed||lr(n.earthHelioTrail,n.earthSystemGroup.position,1.8,260);for(let w=0;w<n.planets.length;w++){const C=n.planets[w],y=e.solarPlanets[w];C.mesh.visible=!y.engulfed,C.trail&&(C.trail.line.visible=!y.engulfed),!y.engulfed&&(C.mesh.position.set(y.xAU*Ie.AU_TO_UNITS,0,y.zAU*Ie.AU_TO_UNITS),C.mesh.rotation.y+=.008,C.trail&&lr(C.trail,C.mesh.position,2.2,220))}const a=e.earthHelioAngle,s=Math.cos(a),o=-Math.sin(a),l=-Math.sin(a),c=-Math.cos(a),u=vu(e),h=Math.min(1,u/7),f=Ie.LUNAR_DISTANCE_TO_UNITS/oe.LUNAR_DISTANCE_KM*h,m=Math.max(1.25,e.sun.visualRadiusAU*Ie.AU_TO_UNITS),_=e.earthMass,g=oe.MOON_MASS_IN_EARTH_MASSES,p=_+g,d=(e.rel.x*s+e.rel.y*l)*f,v=e.rel.z*f,x=(e.rel.x*o+e.rel.y*c)*f,M=-g/p,T=_/p;if(e.status!==Ae.Collided){n.earthMesh.position.set(d*M,v*M,x*M),n.earthAtmoMesh.position.copy(n.earthMesh.position),n.earthTideBulge.position.copy(n.earthMesh.position),n.moonMesh.position.set(d*T,v*T,x*T);const w=n.moonMesh.getWorldPosition(new I);n.moonMesh.visible=!e.solar.engulfed&&w.length()>m+Ie.MOON_VISUAL_RADIUS*.9;const C=Math.max(.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)/oe.LUNAR_DISTANCE_KM),y=va(e,C),S=1+Math.min(.45,Math.log10(1+y)*.14);n.earthTideBulge.scale.set(e.earthRadius,e.earthRadius,e.earthRadius*S),n.earthTideBulge.lookAt(w),n.earthMesh.rotation.y+=.012,n.moonMesh.rotation.y+=.01,lr(n.earthTrail,n.earthMesh.position,.25,180),lr(n.moonTrail,n.moonMesh.position,.25,220)}else n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0),n.earthMesh.rotation.y+=.018;const A=Ao(e)*f;n.hillRingMesh.scale.setScalar(Math.min(180,A)),n.hillRingMesh.visible=e.cameraMode===ke.Earth&&!e.solar.escaped,n.barycenterMarker.rotation.y+=.025,n.barycenterMarker.visible=e.cameraMode===ke.Earth}const Ug=new Ne(16347926),Lg=new Ne(9741240),Ss=Math.PI/2-.14;function Dg(){return{debrisGroup:null,debrisRing:null,protoMoonMesh:null,protoMoonBaseOrbitRadius:5.1,fragments:[],particles:null,particleAngles:new Float32Array(0),particleRadii:new Float32Array(0),particleSpeeds:new Float32Array(0),particleHeights:new Float32Array(0),particleEscaping:new Uint8Array(0),particleEscapeVels:[],lastParticleHeat:-1,shockwaveSphere:null,shockwaveRing:null,flashLight:null}}function Ec(n,e,t){e.debrisGroup&&n.earthSystemGroup.remove(e.debrisGroup),e.debrisGroup=null,e.debrisRing=null,e.protoMoonMesh=null,e.fragments=[],e.particles=null,e.particleAngles=new Float32Array(0),e.particleRadii=new Float32Array(0),e.particleSpeeds=new Float32Array(0),e.particleHeights=new Float32Array(0),e.particleEscaping=new Uint8Array(0),e.particleEscapeVels=[],e.lastParticleHeat=-1,e.shockwaveSphere=null,e.shockwaveRing=null,e.flashLight=null,t.collision.timer=0,t.collision.shake=0,t.collision.postCollisionYears=0,t.collision.protoMoonProgress=0,t.collision.protoMoonAngleRad=-1.15,t.collision.ringRemaining=1,t.collision.bioRecovery=0,n.earthMesh.visible=!0,n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!0,n.moonMesh.visible=!0}function Ig(n,e,t){n.earthMesh.visible=!0,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!1,n.moonMesh.visible=!1,n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0);const i=new hn;i.position.set(0,0,0),n.earthSystemGroup.add(i);const r=Ie.EARTH_VISUAL_RADIUS*t,a=new xo(16772565,11,55,0);i.add(a);const s=new ct(new Wt(r*.95,24,24),new Zt({color:16707722,transparent:!0,opacity:.9,blending:Ft,depthWrite:!1}));i.add(s);const o=new ct(new _r(r*.9,r*1.55,48),new Zt({color:16347926,side:zt,transparent:!0,opacity:.85,blending:Ft,depthWrite:!1}));o.rotation.x=Ss,i.add(o);const l=new ct(new _r(r*1.48,r*3.15,72),new Zt({map:vg(),color:16347926,side:zt,transparent:!0,opacity:0,depthWrite:!1}));l.rotation.x=Ss,i.add(l);const c=new hn;c.rotation.x=Ss-Math.PI/2,i.add(c);const u=r*3.25,h=new ct(new Wt(Ie.MOON_VISUAL_RADIUS*.58,28,28),new ii({map:n.moonTexture,emissive:1120295,emissiveIntensity:.24,roughness:.84,metalness:.04}));h.visible=!1,h.scale.setScalar(.01),c.add(h);const f=new yr(.16,0),m=[];for(let S=0;S<64;S++){const P=Math.random()>.35,L=new Ne(P?15357964:12730636),D=new Ne(P?9741240:6583435),k=new ii({color:L.clone(),emissive:new Ne(16347926),emissiveIntensity:P?1.2:.4,roughness:.88}),X=new ct(f,k),W=.4+Math.random()*1.1,Y=new I(W,W*(.55+Math.random()*.5),W*(.55+Math.random()*.5));X.scale.copy(Y);const H=Math.random()*Math.PI*2,te=r*(1.45+Math.random()*1.7),ie=.72/Math.sqrt(Math.max(1,te)),le=(Math.random()-.5)*r*.32,ce=S>=54,ve=2.6+Math.random()*3.8,q=new I(Math.cos(H)*ve,(Math.random()-.5)*ve*.4,Math.sin(H)*ve);X.position.set(Math.cos(H)*r*1.05,le*.4,Math.sin(H)*r*1.05);const Q=new I((Math.random()-.5)*3.5,(Math.random()-.5)*3.5,(Math.random()-.5)*3.5);c.add(X),m.push({mesh:X,baseScale:Y,hotColor:L,coolColor:D,orbitRadius:te,orbitAngle:H,orbitSpeed:ie,heightOffset:le,escaping:ce,escapeVelocity:q,angularVelocity:Q})}const _=960,g=new Float32Array(_*3),p=new Float32Array(_*3),d=new Float32Array(_),v=new Float32Array(_),x=new Float32Array(_),M=new Float32Array(_),T=new Uint8Array(_),A=[];for(let S=0;S<_;S++){const P=Math.random()*Math.PI*2,L=r*(1.42+Math.random()*1.75),D=(Math.random()-.5)*r*.28,k=.78/Math.sqrt(Math.max(1,L)),X=Math.random()<.14?1:0;d[S]=P,v[S]=L,x[S]=k,M[S]=D,T[S]=X;const W=2+Math.random()*5.2;A.push(new I(Math.cos(P)*W,(Math.random()-.5)*W*.45,Math.sin(P)*W)),g[S*3]=Math.cos(P)*r*1.02,g[S*3+1]=D,g[S*3+2]=Math.sin(P)*r*1.02,p[S*3]=1,p[S*3+1]=.55,p[S*3+2]=.22}const w=new xt;w.setAttribute("position",new mt(g,3)),w.setAttribute("color",new mt(p,3));const C=new Ua({size:.36,map:vo(),vertexColors:!0,transparent:!0,opacity:.88,blending:Ft,depthWrite:!1}),y=new La(w,C);c.add(y),e.debrisGroup=i,e.debrisRing=l,e.protoMoonMesh=h,e.protoMoonBaseOrbitRadius=u,e.fragments=m,e.particles=y,e.particleAngles=d,e.particleRadii=v,e.particleSpeeds=x,e.particleHeights=M,e.particleEscaping=T,e.particleEscapeVels=A,e.lastParticleHeat=1,e.shockwaveSphere=s,e.shockwaveRing=o,e.flashLight=a}function Ng(n,e,t){if(e.status!==Ae.Collided||!n.debrisGroup)return;e.collision.timer+=t;const i=e.collision.timer,r=e.collision.postCollisionYears,a=Math.exp(-r/9),s=1-a,o=e.collision.ringRemaining,l=e.collision.protoMoonProgress,c=Uc(e),u=Ie.EARTH_VISUAL_RADIUS*e.earthRadius,h=vu(e),f=u*3.15,m=Math.min(1,h/Math.max(.1,f));if(n.debrisGroup.scale.setScalar(m),e.collision.shake=Math.max(0,e.collision.shake-t*1.1),n.flashLight&&(n.flashLight.intensity=Math.max(0,11*Math.exp(-i*1.9))),n.shockwaveSphere){const d=1+i*6.5;n.shockwaveSphere.scale.set(d,d,d),n.shockwaveSphere.material.opacity=Math.max(0,.9*Math.exp(-i*1.6))}if(n.shockwaveRing){const d=1+i*7.8;n.shockwaveRing.scale.set(d,d,1),n.shockwaveRing.material.opacity=Math.max(0,.85*Math.exp(-i*.8))}if(n.debrisRing){const d=Math.min(1,Math.max(0,(i-.3)*.45));n.debrisRing.material.opacity=d*.62*o,n.debrisRing.material.color.copy(Ug).lerp(Lg,s),n.debrisRing.rotation.z+=t*.14}if(n.protoMoonMesh)if(l>.02&&xr(e)){n.protoMoonMesh.visible=!0;const d=.18+l*.82;n.protoMoonMesh.scale.setScalar(d);const v=n.protoMoonBaseOrbitRadius+c*1.65,x=Math.min(v,h/Math.max(.1,m)),M=e.collision.protoMoonAngleRad;n.protoMoonMesh.position.set(Math.cos(M)*x,0,Math.sin(M)*x),n.protoMoonMesh.rotation.y+=t*.25}else n.protoMoonMesh.visible=!1;const _=1-Math.exp(-t*2.2),g=a>.01?a*1.15:0,p=Math.max(.18,Math.sqrt(o))*(1-l*.28);for(let d=0;d<n.fragments.length;d++){const v=n.fragments[d];if(v.escaping)v.mesh.position.addScaledVector(v.escapeVelocity,t),v.escapeVelocity.multiplyScalar(Math.exp(-t*.18)),v.mesh.visible=o>.25;else{v.mesh.visible=d/54<=o*1.15,v.orbitAngle+=v.orbitSpeed*t;const x=Math.cos(v.orbitAngle)*v.orbitRadius,M=Math.sin(v.orbitAngle)*v.orbitRadius,T=v.heightOffset*(1-Math.min(1,r/80)*.82);v.mesh.position.x+=(x-v.mesh.position.x)*_,v.mesh.position.y+=(T-v.mesh.position.y)*_,v.mesh.position.z+=(M-v.mesh.position.z)*_,v.mesh.scale.copy(v.baseScale).multiplyScalar(p)}v.mesh.material.color.copy(v.hotColor).lerp(v.coolColor,s),v.mesh.material.emissiveIntensity=g,v.mesh.rotation.x+=v.angularVelocity.x*t,v.mesh.rotation.y+=v.angularVelocity.y*t,v.mesh.rotation.z+=v.angularVelocity.z*t}if(n.particles){const d=n.particles.geometry.attributes.position,v=d.array,x=Math.exp(-t*.22);for(let T=0;T<n.particleAngles.length;T++)if(n.particleEscaping[T]===1){const A=n.particleEscapeVels[T];v[T*3]+=A.x*t,v[T*3+1]+=A.y*t,v[T*3+2]+=A.z*t,A.multiplyScalar(x)}else{n.particleAngles[T]+=n.particleSpeeds[T]*t;const A=n.particleRadii[T],w=n.particleAngles[T],C=Math.cos(w)*A,y=Math.sin(w)*A,S=n.particleHeights[T]*(1-Math.min(1,r/80)*.78);v[T*3]+=(C-v[T*3])*_,v[T*3+1]+=(S-v[T*3+1])*_,v[T*3+2]+=(y-v[T*3+2])*_}if(d.needsUpdate=!0,Math.abs(a-n.lastParticleHeat)>.025){const T=n.particles.geometry.attributes.color,A=T.array,w=.68+a*.32,C=.74-a*.19,y=.82-a*.6;for(let S=0;S<n.particleAngles.length;S++)A[S*3]=w,A[S*3+1]=C,A[S*3+2]=y;T.needsUpdate=!0,n.lastParticleHeat=a}const M=n.particles.material;M.opacity=.88*Math.max(.04,o)}}const Sn=new I,Kt=new I;function yn(n,e,t){const i=document.createElement("div");i.className="absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap",i.style.willChange="transform",i.style.display="none";const r=document.createElement("span");r.className=e;const a=document.createElement("span");return a.className=t,a.textContent=n,i.appendChild(r),i.appendChild(a),{root:i,textSpan:a}}function Fg(n){n.innerHTML="";const e=yn("Sol","w-1.5 h-1.5 rounded-full bg-amber-300/90","text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase");n.appendChild(e.root);const t=yn("Tierra","w-2 h-2 rounded-full border border-[#5eb8ff] bg-[#5eb8ff]/15","text-[10px] font-mono-tech font-medium text-[#f1f5f9] tracking-wider uppercase");n.appendChild(t.root);const i=yn("Luna","w-1.5 h-1.5 rounded-full border border-slate-300/80","text-[10px] font-mono-tech text-slate-200 tracking-wider uppercase");n.appendChild(i.root);const r=yn("Proto-Luna","w-1.5 h-1.5 rounded-full border border-[#f4b860]/80","text-[10px] font-mono-tech text-[#f4b860]/90 tracking-wider uppercase");n.appendChild(r.root);const a=yn("Cinturón de Kuiper","w-1 h-1 rounded-full bg-sky-300/60","text-[9px] font-mono-tech text-sky-200/70 tracking-widest uppercase");n.appendChild(a.root);const s=yn("Nube de Oort","w-1.5 h-1.5 rounded-full border border-sky-200/50","text-[9px] font-mono-tech text-sky-100/75 tracking-widest uppercase");n.appendChild(s.root);const o=yn("Próxima Centauri · 4.24 al","w-1.5 h-1.5 rounded-full bg-orange-400","text-[10px] font-mono-tech text-orange-200/90 tracking-wider uppercase");n.appendChild(o.root);const l=yn("Estrella Intrusa · 0.75 M☉","w-2 h-2 rounded-full bg-orange-400","text-[10px] font-mono-tech font-medium text-orange-200 tracking-wider uppercase");n.appendChild(l.root);const c=new Map;for(const u of ti){const h=yn(u.name,"w-1 h-1 rounded-full bg-slate-300/70","text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase");n.appendChild(h.root),c.set(u.name,h.root)}return{container:n,sun:e.root,sunText:e.textSpan,earth:t.root,earthText:t.textSpan,moon:i.root,protoMoon:r.root,kuiper:a.root,oort:s.root,proxima:o.root,intruder:l.root,planets:c}}function En(n,e,t,i,r,a){if(Sn.copy(e),Sn.y+=a,Sn.project(t),Sn.z<-1||Sn.z>1||Math.abs(Sn.x)>1.05||Math.abs(Sn.y)>1.05){n.style.display="none";return}const s=(Sn.x*.5+.5)*i,o=(-Sn.y*.5+.5)*r;n.style.display="flex",n.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -135%)`}function Og(n,e,t,i){if(!i.showLabels){n.container.style.display="none";return}n.container.style.display="block";const r=window.innerWidth,a=window.innerHeight,s=i.cameraMode!==ke.Earth;if(s||i.cam.lockToSun){i.sun.phase===Re.Subgiant?n.sunText.textContent="Sol · Subgigante":i.sun.phase===Re.RedGiant?n.sunText.textContent="Gigante Roja":i.sun.phase===Re.PlanetaryNebula?n.sunText.textContent="Nebulosa":i.sun.phase===Re.WhiteDwarf?n.sunText.textContent="Enana Blanca":n.sunText.textContent="Sol",Kt.set(0,0,0);const c=i.sun.visualRadiusAU*Ie.AU_TO_UNITS+3.5;En(n.sun,Kt,e.camera,r,a,c)}else n.sun.style.display="none";if(i.solar.engulfed)n.earth.style.display="none",n.moon.style.display="none",n.protoMoon.style.display="none";else{i.status===Ae.Collided?i.climate.tempC>525?n.earthText.textContent="Tierra · Magma":i.climate.lifeProb>=15?n.earthText.textContent="Tierra · Renacida":i.climate.iceCover>.35?n.earthText.textContent="Tierra · Helada":i.climate.liquidWater>.2?n.earthText.textContent="Tierra · Primordial":n.earthText.textContent="Tierra · Basalto":i.climate.tempC>525?n.earthText.textContent="Tierra · Incandescente":i.sun.phase===Re.WhiteDwarf&&i.climate.tempC<-100?n.earthText.textContent="Tierra · Congelada":n.earthText.textContent="Tierra",e.earthMesh.getWorldPosition(Kt);const c=i.cameraMode===ke.Earth?i.earthRadius*2.2:3.2;En(n.earth,Kt,e.camera,r,a,c),i.cameraMode===ke.Earth&&i.status!==Ae.Collided?(e.moonMesh.getWorldPosition(Kt),En(n.moon,Kt,e.camera,r,a,1.5)):n.moon.style.display="none",i.cameraMode===ke.Earth&&i.status===Ae.Collided&&i.collision.protoMoonProgress>=.2&&t.protoMoonMesh&&t.protoMoonMesh.visible?(t.protoMoonMesh.getWorldPosition(Kt),En(n.protoMoon,Kt,e.camera,r,a,1.15)):n.protoMoon.style.display="none"}for(let c=0;c<e.planets.length;c++){const u=e.planets[c],h=i.solarPlanets[c],f=n.planets.get(u.config.name);if(f){if(!s||h.engulfed){f.style.display="none";continue}u.mesh.getWorldPosition(Kt),En(f,Kt,e.camera,r,a,u.config.visualRadius+2.4)}}const o=i.cameraMode===ke.Solar,l=i.cam.distance;o&&l>=480&&l<1900?En(n.kuiper,e.deepSpace.kuiperLabelPos,e.camera,r,a,0):n.kuiper.style.display="none",o&&l>=1100?En(n.oort,e.deepSpace.oortLabelPos,e.camera,r,a,0):n.oort.style.display="none",o&&l>=900?En(n.proxima,e.deepSpace.proximaWorldPos,e.camera,r,a,65):n.proxima.style.display="none",i.intruder.active?(e.intruderMesh.getWorldPosition(Kt),En(n.intruder,Kt,e.camera,r,a,9.5)):n.intruder.style.display="none"}function ys(n,e,t,i,r,a,s,o){if(n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(148, 163, 184, 0.24)",n.lineWidth=.8,n.stroke(),!(r<=.005)){if(n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip(),n.fillStyle=s,n.beginPath(),r>=.995)n.arc(e,t,i,0,Math.PI*2);else{const l=i*Math.abs(2*r-1);a?(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!1),r>.5?n.ellipse(e,t,l,i,0,Math.PI/2,Math.PI*1.5,!1):n.ellipse(e,t,l,i,0,Math.PI/2,-Math.PI/2,!0)):(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!0),r>.5?n.ellipse(e,t,l,i,0,Math.PI/2,-Math.PI/2,!0):n.ellipse(e,t,l,i,0,Math.PI/2,Math.PI*1.5,!1))}n.closePath(),n.fill(),n.restore()}}function Su(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,a=n.height,s=t.phase;if(e.solar.engulfed){const C=i.createRadialGradient(r*.5,a*.5,10,r*.5,a*.5,r*.72);C.addColorStop(0,"#fef08a"),C.addColorStop(.42,"#ef4423"),C.addColorStop(1,"#7c1a08"),i.fillStyle=C,i.fillRect(0,0,r,a),i.fillStyle="#fff7ed",i.font="bold 12px Inter, sans-serif",i.textAlign="center",i.fillText("Planeta absorbido por el Sol",r*.5,a*.52);return}const o=e.status===Ae.Collided?.35:.04+s.illum*.22,l=i.createLinearGradient(0,0,0,a);e.sun.phase===Re.RedGiant?(l.addColorStop(0,"#2a0f14"),l.addColorStop(.68,"#5c1f16"),l.addColorStop(1,"#8c3119")):e.sun.phase===Re.WhiteDwarf?(l.addColorStop(0,"#04070f"),l.addColorStop(.7,"#09101f"),l.addColorStop(1,"#111c33")):(l.addColorStop(0,"#0a1224"),l.addColorStop(.7,`rgba(17, 26, 46, ${(.95-o*.3).toFixed(2)})`),l.addColorStop(1,"#1e2f4f")),i.fillStyle=l,i.fillRect(0,0,r,a);const c=Pt(777),u=Math.max(.28,.85-s.illum*.45);i.fillStyle=`rgba(255,255,255,${u.toFixed(2)})`;for(let C=0;C<48;C++)i.fillRect(c()*r,c()*(a-26),1.2,1.2);i.fillStyle="#080e1c",i.beginPath(),i.moveTo(0,a),i.lineTo(0,a-22),i.quadraticCurveTo(r*.25,a-34,r*.5,a-20),i.quadraticCurveTo(r*.78,a-10,r,a-26),i.lineTo(r,a),i.closePath(),i.fill();const h=14,f=r*.23,m=a*.46,_=i.createRadialGradient(f-4,m-4,2,f,m,h);_.addColorStop(0,"#e2e8f0"),_.addColorStop(1,"#94a3b8"),ys(i,f,m,h,s.illum,s.isWaxing,_,"#0f172a"),i.fillStyle="#94a3b8",i.font="10px Inter, sans-serif",i.textAlign="center",i.fillText("Luna ref. (0.52°)",f,m+h+16);const g=r*.7,p=a*.45;if(e.status===Ae.Collided){const C=Math.exp(-e.collision.postCollisionYears/9),y=e.collision.ringRemaining,S=Math.max(.08,.72*y),P=Math.round(168+C*86),L=Math.round(182-C*46),D=Math.round(202-C*150);if(i.save(),i.translate(r*.52,a*.88),i.rotate(-.18),i.strokeStyle=`rgba(${P}, ${L}, ${D}, ${S.toFixed(3)})`,i.lineWidth=Math.max(2,11*y+C*5),i.beginPath(),i.ellipse(0,0,r*.78,a*.58,0,Math.PI*1.06,Math.PI*1.94),i.stroke(),i.strokeStyle=`rgba(${P}, ${L}, ${D}, ${(S*.45).toFixed(3)})`,i.lineWidth=Math.max(1,5*y),i.beginPath(),i.ellipse(0,0,r*.72,a*.53,0,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.restore(),t.hasActiveSatellite){const k=Math.max(4,Math.min(52,h*t.angularSizeMultiplier));if(s.isSolarEclipse){const Y=i.createRadialGradient(g,p,k*.9,g,p,k*1.85);Y.addColorStop(0,"rgba(254, 240, 138, 0.85)"),Y.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),Y.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=Y,i.beginPath(),i.arc(g,p,k*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const Y=i.createRadialGradient(g,p,k*.6,g,p,k*2);Y.addColorStop(0,`rgba(203, 213, 225, ${(.28*s.illum).toFixed(2)})`),Y.addColorStop(1,"rgba(148, 163, 184, 0)"),i.fillStyle=Y,i.beginPath(),i.arc(g,p,k*2,0,Math.PI*2),i.fill()}const X=s.isWaxing?k*.3:-k*.3,W=i.createRadialGradient(g+X,p-k*.25,k*.1,g,p,k);W.addColorStop(0,"#f1f5f9"),W.addColorStop(.7,"#94a3b8"),W.addColorStop(1,"#475569"),ys(i,g,p,k,s.illum,s.isWaxing,W,"#0b1120"),i.fillStyle="#e2e8f0",i.fillText(s.isSolarEclipse?"Eclipse Solar":"Proto-Luna",g,Math.min(a-30,p+k+16))}else i.fillStyle=C>.25?"#fdba74":"#cbd5e1",i.fillText(C>.25?"Anillo incandescente":"Anillo rocoso",g,a-32);return}const v=Math.max(12e3,t.currentDistanceKm)/oe.LUNAR_DISTANCE_KM,x=1/Math.max(.25,v),M=Math.max(3,Math.min(52,h*x));if(s.isSolarEclipse){const C=i.createRadialGradient(g,p,M*.9,g,p,M*1.85);C.addColorStop(0,"rgba(254, 240, 138, 0.85)"),C.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),C.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=C,i.beginPath(),i.arc(g,p,M*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const C=.28*s.illum,y=i.createRadialGradient(g,p,M*.6,g,p,M*2.1);y.addColorStop(0,`rgba(203, 213, 225, ${C.toFixed(2)})`),y.addColorStop(1,"rgba(56, 189, 248, 0)"),i.fillStyle=y,i.beginPath(),i.arc(g,p,M*2.1,0,Math.PI*2),i.fill()}const T=s.isWaxing?M*.3:-M*.3,A=i.createRadialGradient(g+T,p-M*.25,M*.1,g,p,M);A.addColorStop(0,"#f8fafc"),A.addColorStop(.7,"#cbd5e1"),A.addColorStop(1,"#64748b"),ys(i,g,p,M,s.illum,s.isWaxing,A,"#0b1120"),i.fillStyle="#e2e8f0";const w=e.status===Ae.Ruptured?"Escapando al espacio":s.isSolarEclipse?"Eclipse Solar":"Luna simulada";i.fillText(w,g,Math.min(a-30,p+M+16))}function Bg(){return{event:On.Normal,eventAgeYears:0,tempC:14.8,targetTempC:14.8,seasonalWaveC:0,iceCover:.12,liquidWater:.88,atmosphere:1,solarAtmoRetention:1,axialStability:.96,lifeProb:96,factors:{temp:100,grav:100,tides:100,axial:96},lastTextureIce:-1,lastTextureHeat:-1,lastTextureWater:-1,lastTextureLife:-1,history:[{years:0,tempC:14.8,lifeProb:96}]}}function yu(){return{initialDistanceDL:1,earthMass:1,earthRadius:1,gravityMultiplier:1,sunInitialDistanceAU:1,sun:Wu(),intruder:Iu(),solar:{xAU:1,zAU:0,vxAU:0,vzAU:-Math.sqrt(oe.SUN_MU_AU3_PER_DAY2),rAU:1,escaped:!1,engulfed:!1},earthHelioAngle:0,rel:{x:0,y:0,z:0,vx:0,vy:0,vz:0},minDistanceKm:0,maxDistanceKm:0,status:Ae.Stable,collision:{impactVelocityKmS:0,energyJoules:0,chicxulubEquivalent:0,timer:0,shake:0,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0},paused:!1,timeScale:Mt.Days,speedMultiplier:1,daysElapsed:0,asteroidsDeflected:0,climate:Bg(),cameraMode:ke.Earth,cam:{yaw:.65,pitch:.42,distance:30,targetDistance:30,lockToSun:!1,isDragging:!1,lastX:0,lastY:0,pinchDistance:0},showLabels:!0,activeExperimentId:null,solarPlanets:Ju()}}function bc(n){const e=n.cameraMode,t=n.cam,i=n.showLabels,r=yu();Object.assign(n,r),n.cameraMode=e,n.cam=t,n.showLabels=i}function B(n){const e=document.getElementById(n);if(!e)throw new Error(`Required DOM element not found: #${n}`);return e}const zg='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',Hg='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';function aa(n){B("mass-slider").value=n.earthMass.toFixed(2),B("mass-val").textContent=`${n.earthMass.toFixed(2)} M⊕`,B("radius-slider").value=n.earthRadius.toFixed(2),B("radius-val").textContent=`${n.earthRadius.toFixed(2)} R⊕`,B("gravity-slider").value=n.gravityMultiplier.toFixed(2),B("gravity-val").textContent=`${n.gravityMultiplier.toFixed(2)}× G`}function ur(n){B("time-scale-select").value=n.timeScale,B("speed-slider").value=n.speedMultiplier.toFixed(1),B("speed-val").textContent=`${n.speedMultiplier.toFixed(1)}×`}function sa(n){B("dist-slider").value=n.toFixed(2),B("dist-val").textContent=`${n.toFixed(2)}× DL`,B("dist-km-val").textContent=`${Math.round(n*oe.LUNAR_DISTANCE_KM).toLocaleString("es")} km`}function Es(n){B("sun-dist-slider").value=n.toFixed(2),B("sun-dist-val").textContent=`${n.toFixed(2)} UA`}function oa(n){const e=B("sun-dist-slider");e.min=n?"0.05":"0.35",e.step=n?"0.01":"0.05",B("btn-wd-hz").classList.toggle("hidden",!n)}function Gg(n){document.querySelectorAll(".cam-btn").forEach(e=>{const t=e.dataset.cam===n;e.className=t?"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex items-center gap-1.5":"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5";const i=e.querySelector("svg");i&&i.classList.toggle("text-[#5eb8ff]",t)})}function bs(n){B("climate-event-badge").textContent=Xi[n].label,document.querySelectorAll(".event-btn").forEach(e=>{e.className=e.dataset.event===n?"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-[#5eb8ff]/15 text-slate-100 border border-[#5eb8ff]/45 transition":"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-300 border border-blue-200/15 transition"})}function Ci(n){B("btn-play-pause").innerHTML=n?zg:Hg}function dr(n){const e=B("btn-lock-sun");e.className=n?"px-2 py-1 rounded-lg text-[11px] font-medium text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5"}function Ac(n){const e=B("btn-toggle-perf");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function Tc(n){const e=B("btn-toggle-labels");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function As(n){const e=B("btn-dying-sun"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-[#f4b860]/50 bg-[#f4b860]/15 text-[#f4b860] transition flex items-center justify-center gap-1.5",t&&(t.textContent="Evolución solar activa")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-red-400/35 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Iniciar Muerte del Sol (500 a)"))}function Pi(n){const e=B("btn-intruder-star"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Estrella intrusa en tránsito")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Lanzar Estrella Intrusa (0.75 M☉)"))}function Ts(n){document.querySelectorAll(".experiment-card").forEach(e=>{const t=n!==null&&e.dataset.experiment===n;e.className=t?"experiment-card w-full text-left p-2.5 rounded-lg bg-[#f4b860]/12 border border-[#f4b860]/50 transition space-y-1":"experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1"})}function kg(n){const e=B("experiments-list");e.innerHTML="";for(const t of Rc){const i=document.createElement("button");i.type="button",i.dataset.experiment=t.id,i.className="experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1";const r=document.createElement("div");r.className="flex items-center justify-between gap-2";const a=document.createElement("span");a.className="text-[9px] font-mono-tech uppercase tracking-wider text-[#f4b860]",a.textContent=t.tag;const s=document.createElement("span");s.className="text-[9px] font-mono-tech text-slate-400",s.textContent="Probar →",r.appendChild(a),r.appendChild(s);const o=document.createElement("div");o.className="text-[12px] font-semibold text-slate-100 leading-snug",o.textContent=t.title;const l=document.createElement("p");l.className="text-[10px] text-slate-300/85 leading-snug",l.textContent=t.description,i.appendChild(r),i.appendChild(o),i.appendChild(l),i.addEventListener("click",()=>{n.onRunExperiment(t.id)}),e.appendChild(i)}}function la(n,e,t){n.classList.toggle("lg:flex",t),n.classList.toggle("lg:hidden",!t),e.className=t?"px-2 py-1 rounded-lg text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition":"px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-blue-300/10 transition"}function ws(n){const e=n==="explore";B("left-tab-explore").classList.toggle("hidden",!e),B("left-tab-lab").classList.toggle("hidden",e),B("btn-left-explore").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#f4b860] transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition",B("btn-left-lab").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#5eb8ff] transition"}function Vg(){const n=document.querySelectorAll(".lab-accordion-trigger");n.forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.accordion;if(!t)return;const i=document.querySelector(`[data-accordion-body="${t}"]`),r=i!==null&&!i.classList.contains("hidden");n.forEach(a=>{const s=a.dataset.accordion;if(!s)return;const o=document.querySelector(`[data-accordion-body="${s}"]`),l=a.querySelector(".accordion-chevron"),c=s===t&&!r;o&&o.classList.toggle("hidden",!c),l&&l.classList.toggle("rotate-180",c)})})})}function Wg(n){kg(n),Vg(),B("btn-left-explore").addEventListener("click",()=>ws("explore")),B("btn-left-lab").addEventListener("click",()=>ws("lab")),B("btn-open-lab-from-explore").addEventListener("click",()=>ws("lab"));let e=!0,t=!0;const i=B("left-panel"),r=B("right-panel"),a=B("btn-toggle-left"),s=B("btn-toggle-right"),o=B("btn-toggle-hud"),l=()=>{const u=e||t;o.classList.toggle("text-slate-200",u),o.classList.toggle("text-[#5eb8ff]",!u)};a.addEventListener("click",()=>{e=!e,la(i,a,e),l()}),s.addEventListener("click",()=>{t=!t,la(r,s,t),l()});const c=()=>{const u=!(e||t);e=u,t=u,la(i,a,u),la(r,s,u),l()};o.addEventListener("click",c),B("btn-toggle-perf").addEventListener("click",()=>{n.onTogglePerf()}),B("btn-toggle-labels").addEventListener("click",()=>{n.onToggleLabels()}),window.addEventListener("keydown",u=>{const h=u.target;if(h&&(h.tagName==="INPUT"||h.tagName==="SELECT"||h.tagName==="TEXTAREA")||u.metaKey||u.ctrlKey||u.altKey)return;const f=u.key.toLowerCase();u.code==="Space"?(u.preventDefault(),n.onTogglePlayPause()):f==="1"?n.onSelectCameraMode(ke.Earth):f==="2"?n.onSelectCameraMode(ke.Inner):f==="3"?n.onSelectCameraMode(ke.Solar):f==="f"?n.onToggleSunLock():f==="l"?n.onToggleLabels():f==="p"?n.onTogglePerf():f==="h"?c():f==="r"&&n.onResetSimulation()}),B("dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeMoonDistance(h)}),document.querySelectorAll(".dist-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.dist??"1.0");n.onChangeMoonDistance(h)})}),B("btn-collision-course").addEventListener("click",()=>n.onLaunchCollisionCourse()),B("mass-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyMass(h)}),B("radius-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyRadius(h)}),B("gravity-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeGravity(h)}),document.querySelectorAll(".body-preset").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.bodyPreset;h&&n.onApplyBodyPreset(h)})}),B("btn-reset-phys").addEventListener("click",()=>n.onResetPhysics()),B("sun-dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeSunDistance(h)}),document.querySelectorAll(".au-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.au??"1.0");n.onChangeSunDistance(h)})}),B("btn-eject-solar").addEventListener("click",()=>n.onEjectSolarOrbit()),B("btn-wd-hz").addEventListener("click",()=>n.onChangeSunDistance(.06)),B("btn-dying-sun").addEventListener("click",()=>n.onStartSolarDeath()),B("btn-intruder-star").addEventListener("click",()=>n.onLaunchIntruderStar()),document.querySelectorAll(".event-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.event;h&&n.onSelectClimateScenario(h)})}),document.querySelectorAll(".cam-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.cam;h&&n.onSelectCameraMode(h)})}),B("btn-lock-sun").addEventListener("click",()=>n.onToggleSunLock()),B("btn-play-pause").addEventListener("click",()=>n.onTogglePlayPause()),B("time-scale-select").addEventListener("change",u=>{const h=u.currentTarget.value;n.onChangeTimeScale(h)}),B("speed-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);B("speed-val").textContent=`${h.toFixed(1)}×`,n.onChangeSpeed(h)}),B("btn-jump-decade").addEventListener("click",()=>n.onJumpDecade()),B("btn-reset").addEventListener("click",()=>n.onResetSimulation()),document.querySelectorAll(".tab-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.tab;h&&(Object.values(xa).forEach(f=>{B(`tab-${f}`).classList.toggle("hidden",f!==h)}),document.querySelectorAll(".tab-btn").forEach(f=>{f.className=f.dataset.tab===h?"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 border-b-2 border-[#5eb8ff] transition":"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition"}),n.onSelectTelemetryTab(h))})}),B("mobile-toggle-left").addEventListener("click",()=>{i.classList.toggle("hidden"),i.classList.toggle("flex"),r.classList.add("hidden"),r.classList.remove("flex")}),B("mobile-toggle-right").addEventListener("click",()=>{r.classList.toggle("hidden"),r.classList.toggle("flex"),i.classList.add("hidden"),i.classList.remove("flex")}),B("close-left-mobile").addEventListener("click",()=>{i.classList.add("hidden"),i.classList.remove("flex")}),B("close-right-mobile").addEventListener("click",()=>{r.classList.add("hidden"),r.classList.remove("flex")})}function Xg(n){const e=B("perf-hud"),t=B("perf-fps"),i=B("perf-ram"),r=B("perf-cpu"),a=B("perf-gpu"),s=n.getContext(),o=s instanceof WebGL2RenderingContext,l=o?s.getExtension("EXT_disjoint_timer_query_webgl2"):null;let c=!0,u=performance.now(),h=0,f=0,m=0,_=null,g=!1,p=null;const d=()=>{if(!o||!l||!_||s.isContextLost())return;const v=s.getQueryParameter(_,s.QUERY_RESULT_AVAILABLE),x=s.getParameter(l.GPU_DISJOINT_EXT);if(v){if(!x){const M=s.getQueryParameter(_,s.QUERY_RESULT);Number.isFinite(M)&&M>=0&&(p=M/1e6)}s.deleteQuery(_),_=null}};return{beginFrame(v){f=performance.now(),h===0&&v>0&&(u=v),d()},beginGpuPass(){if(g=!1,!o||!l||_||s.isContextLost())return;const v=s.createQuery();v&&(s.beginQuery(l.TIME_ELAPSED_EXT,v),_=v,g=!0)},endGpuPass(){!o||!l||!g||s.isContextLost()||(s.endQuery(l.TIME_ELAPSED_EXT),g=!1)},endFrame(){var M;const v=performance.now();m+=Math.max(0,v-f),h++;const x=v-u;if(!(x<400)){if(c){const T=Math.round(h*1e3/Math.max(1,x));t.textContent=`${T}`,t.className=T>=50?"text-emerald-300 font-semibold":T>=30?"text-[#f4b860] font-semibold":"text-red-300 font-semibold";const A=performance.memory;A&&A.usedJSHeapSize>0?i.textContent=`${Math.round(A.usedJSHeapSize/1048576)} MB`:i.textContent="N/D";const w=m/Math.max(1,h),C=Math.min(100,Math.round(w/16.67*100));r.textContent=`${C}% (${w.toFixed(1)}ms)`,r.className=C>=80?"text-red-300 font-semibold":C>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold";const y=n.info.render.calls,S=n.info.render.triangles;if(p!==null){const P=Math.min(100,Math.round(p/16.67*100));a.textContent=`${P}% · ${y}c`,a.className=P>=80?"text-red-300 font-semibold":P>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold",(M=a.parentElement)==null||M.setAttribute("title",`GPU: ${p.toFixed(1)} ms (${P}% de 16.7 ms) · ${y} draw calls · ${(S/1e3).toFixed(1)}k tri`)}else a.textContent=`${y}c · ${(S/1e3).toFixed(1)}k tri`,a.className="text-slate-100"}u=v,h=0,m=0}},setVisible(v){c=v,e.classList.toggle("hidden",!c),e.classList.toggle("md:flex",c),c||e.classList.remove("flex")}}}function wc(n){return`${n>=0?"+":""}${n.toFixed(1)} °C`}function hr(n){return`${n>=0?"+":""}${Math.round(n)} °C`}function yo(n){const e=B("hdr-status-dot"),t=B("hdr-sim-state");n.solar.engulfed?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="ENGULLIDA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===Re.RedGiant?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="GIGANTE ROJA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===Re.PlanetaryNebula?(e.className="w-2 h-2 rounded-full bg-cyan-300 shrink-0",t.textContent="NEBULOSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none"):n.sun.phase===Re.WhiteDwarf?(e.className="w-2 h-2 rounded-full bg-[#5eb8ff] shrink-0",t.textContent="ENANA BLANCA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#5eb8ff] leading-none"):n.sun.phase===Re.Subgiant?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="SUBGIGANTE",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.intruder.active&&!n.intruder.departed?(e.className="w-2 h-2 rounded-full bg-orange-400 shrink-0",t.textContent="INTRUSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-orange-300 leading-none"):n.status===Ae.Collided?n.climate.tempC>525?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="COLISIÓN",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.climate.lifeProb>=5?(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="RENACIMIENTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none"):(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="POST-IMPACTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.paused?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="PAUSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="EN VIVO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none")}function qg(n,e){const t=B("live-story-banner"),i=B("live-story-title"),r=B("live-story-text");let a="Planeta en equilibrio",s="Clima templado, océanos líquidos y órbita lunar estable.",o="border-l-emerald-400";if(n.solar.engulfed)a="Tierra y Luna engullidas",s="El radio de la Gigante Roja absorbió la órbita terrestre; observa el destino de Marte, Júpiter y Saturno.",o="border-l-red-400";else if(n.sun.phase===Re.PlanetaryNebula)a="Nebulosa Planetaria",s="El Sol expulsa sus capas exteriores; todos los planetas sobrevivientes migran hacia afuera al caer la masa solar.",o="border-l-cyan-300";else if(n.sun.phase===Re.WhiteDwarf)n.climate.lifeProb>=20?(a="Refugio junto a la Enana Blanca",s="La Tierra rescatada descongela sus océanos en la estrecha zona habitable (0.06 UA), aunque la marea solar arranca a la Luna.",o="border-l-emerald-400"):n.climate.liquidWater>=.15||n.climate.tempC>=5?(a="Océanos junto a la Enana Blanca",s=n.status===Ae.Collided?"La Tierra rescatada mantiene agua líquida en 0.06 UA; tras el impacto, la biosfera tarda siglos en recuperarse.":"La Tierra rescatada descongela sus océanos gracias al calor compacto de la Enana Blanca en 0.06 UA.",o="border-l-[#5eb8ff]"):n.climate.atmosphere>=.5?(a="Tierra rescatada congelada",s="Al alejarla durante la Gigante Roja conservó su atmósfera y hielo. Acércala a 0.06 UA para probar la zona habitable.",o="border-l-[#5eb8ff]"):(a="Enana Blanca fría",s="Queda un núcleo compacto de 0.55 M☉; el sistema solar sobreviviente queda congelado y en penumbra eterna.",o="border-l-[#5eb8ff]");else if(n.sun.phase===Re.RedGiant)a="El Sol es una Gigante Roja",s=`Luminosidad ${Math.round(n.sun.luminositySolar)}× L☉ y masa ${n.sun.massSolar.toFixed(2)} M☉: las órbitas se expanden mientras los planetas interiores arden o son engullidos.`,o="border-l-red-400";else if(n.sun.phase===Re.Subgiant)a="El Sol entra en Subgigante",s="El brillo solar sube con fuerza; los océanos terrestres empiezan a hervir y el viento estelar erosiona la atmósfera.",o="border-l-[#f4b860]";else if(n.intruder.active&&!n.intruder.departed){const f=Math.hypot(n.intruder.xAU,n.intruder.zAU),m=Math.hypot(n.intruder.xAU-n.solar.xAU,n.intruder.zAU-n.solar.zAU);a=n.intruder.perihelionPassed?"Estrella intrusa alejándose":"Estrella intrusa en el sistema",s=`Enana naranja (0.75 M☉) a ${f.toFixed(2)} UA del Sol y ${m.toFixed(2)} UA de la Tierra; su gravedad deforma todas las órbitas.`,o="border-l-orange-400"}else if(n.status===Ae.Collided){const f=n.climate.tempC,m=n.collision.protoMoonProgress;f>525?(a="Océano de magma global",s=`La Luna formó un anillo incandescente; la Tierra brilla sobre 525 °C en ${n.solar.rAU.toFixed(2)} UA.`,o="border-l-red-400"):n.climate.lifeProb>=15?(a="Tierra renacida con Proto-Luna",s="La biosfera resurge sobre los océanos mientras el anillo se disipa y la Proto-Luna migra hacia afuera.",o="border-l-emerald-400"):n.climate.iceCover>=.25?(a=m>=.25?"Planeta helado con Proto-Luna":"Planeta helado con anillo",s="La corteza ya no emite luz roja; el vapor re-condensado se congela bajo un anillo rocoso fino.",o="border-l-[#5eb8ff]"):n.climate.liquidWater>=.15?(a=m>=.25?"Océanos primordiales y Proto-Luna":"Océanos primordiales estériles",s="El vapor retenido volvió a llover formando mares sobre basalto oscuro; una nueva luna orbita afuera.",o="border-l-[#5eb8ff]"):(a="Corteza basáltica oscura",s="Por debajo de 525 °C la incandescencia se apagó; el anillo se enfría a roca gris y polvo fino.",o="border-l-[#f4b860]")}else n.solar.escaped?(a="Tierra errante sin Sol",s="La radiación solar cae hacia cero y los océanos se congelan en el espacio.",o="border-l-[#5eb8ff]"):n.status===Ae.Ruptured?(a="La Luna escapó",s="Sin su satélite, el eje terrestre oscila y las estaciones se vuelven extremas.",o="border-l-[#f4b860]"):n.climate.tempC>65?(a="Invernadero desbocado",s="El calor extremo evapora los océanos y reduce la probabilidad de vida.",o="border-l-red-400"):n.climate.iceCover>.75?(a="Glaciación profunda",s="El hielo refleja la luz solar y atrapa a la Tierra en un frío severo.",o="border-l-[#5eb8ff]"):n.climate.event!==On.Normal?(a=`Escenario: ${Xi[n.climate.event].label}`,s="Observa la gráfica de historial o pulsa +10a para ver la evolución climática.",o="border-l-[#f4b860]"):n.earthMass>=3?(a="Mundo tipo Supertierra",s="La alta gravedad retiene una atmósfera densa y acelera la órbita lunar.",o="border-l-[#5eb8ff]"):e.earthSurfaceGravityRel<.45?(a="Gravedad insuficiente",s="La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.",o="border-l-[#f4b860]"):n.status===Ae.Perturbed&&(a="Órbita lunar perturbada",s="La gravedad del Sol deforma la trayectoria de la Luna y amenaza con romperla.",o="border-l-[#f4b860]");t.className=`px-3.5 py-2.5 bg-blue-300/[0.05] border-b border-blue-200/15 border-l-2 ${o} space-y-0.5`,i.textContent=a,r.textContent=s;const l=B("lab-moon-hint");if(n.solar.engulfed)l.textContent="La Tierra y la Luna fueron absorbidas por la envoltura solar.";else if(n.status===Ae.Collided){const f=n.collision.protoMoonProgress;n.collision.postCollisionYears<25?l.textContent="Anillo lunar caliente enfriándose rápido hacia roca gris.":f>=.25?l.textContent=`Más allá del límite de Roche se agrupa una Proto-Luna (${Math.round(f*100)}%).`:l.textContent="Restos lunares enfriados formando un anillo rocoso cada vez más fino."}else n.status===Ae.Ruptured?l.textContent="La Luna superó la Esfera de Hill y se aleja de la Tierra.":n.sun.active&&n.sun.massSolar<.95?l.textContent="Al bajar la masa solar, la Esfera de Hill crece y retiene mejor a la Luna.":e.currentDistanceDL<.65?l.textContent="Muy cerca: mareas gigantes y riesgo alto de colisión.":e.hillOccupancyPct>55?l.textContent="Cerca del límite de Hill: el Sol puede arrancar la Luna de su órbita.":l.textContent="Órbita estable con mareas oceánicas regulares.";const c=B("lab-earth-hint"),u=e.earthSurfaceGravityRel;u<.45?c.textContent=`Gravedad ${u.toFixed(2)} g: demasiado baja, la atmósfera escapa al espacio.`:u>1.75?c.textContent=`Gravedad ${u.toFixed(2)} g: atmósfera muy densa y fuerte peso superficial.`:c.textContent=`Gravedad ${u.toFixed(2)} g: retiene bien una atmósfera habitable.`;const h=B("lab-sun-hint");if(n.solar.engulfed)h.textContent="La Tierra fue absorbida por la Gigante Roja. Pulsa Restaurar para reiniciar.";else if(n.sun.active){const f=Math.min(500,Math.round(n.sun.elapsedYears));h.textContent=`${Nc(n.sun.phase)} (${f}/500 a) · Masa ${n.sun.massSolar.toFixed(2)} M☉.`}else n.solar.escaped?h.textContent="Fuera de órbita solar: sin calor del Sol la superficie se congela.":n.solar.rAU<.85?h.textContent="Demasiado cerca del Sol: calor extremo y evaporación oceánica.":n.solar.rAU>1.38?h.textContent="Zona fría: la luz solar es débil y el agua tiende a congelarse.":h.textContent="Zona habitable: permite océanos líquidos estables."}function Yg(n,e){const t=B("hdr-time");if(n.sun.epochYearOffset>0){const i=n.sun.epochYearOffset+n.sun.elapsedYears,r=Math.floor(i),a=Math.floor((i-r)*oe.SIDEREAL_YEAR_DAYS);t.textContent=`Año +${r.toLocaleString("es")} · Día ${a}`}else t.textContent=`Día ${Math.floor(n.daysElapsed).toLocaleString("es")} · Año ${e.yearsElapsed.toFixed(1)}`;yo(n)}function $g(n){const e=B("solar-status-pill");n.solar.engulfed?(e.textContent="Engullida",e.className="text-[9px] font-mono-tech text-red-300"):n.solar.escaped?(e.textContent="Escape",e.className="text-[9px] font-mono-tech text-red-300"):(e.textContent=`${n.solar.rAU.toFixed(2)} UA`,e.className="text-[9px] font-mono-tech text-emerald-300")}function jg(n,e){const t=n.climate,i=Math.round(t.lifeProb);B("clim-temp-val").textContent=n.solar.engulfed?"> 3,000 °C":wc(t.tempC),B("clim-eq-temp").textContent=n.solar.engulfed?"Interior solar":`Eq. ${wc(t.targetTempC)}`;const r=Math.max(0,Math.min(100,(t.tempC+120)/270*100));B("clim-temp-marker").style.left=`${r.toFixed(1)}%`,B("clim-flux").textContent=n.solar.engulfed?"Flujo solar: plasma":`Flujo solar: ${e.solarFlux>=10?Math.round(e.solarFlux):e.solarFlux.toFixed(2)}×`;let a="Templado Habitable",s="font-medium text-emerald-300";n.solar.engulfed?(a="Planeta Engullido",s="font-medium text-red-300"):n.status===Ae.Collided?t.tempC>525?(a="Océano de Magma",s="font-medium text-red-300"):t.lifeProb>=15?(a="Renacimiento Biológico",s="font-medium text-emerald-300"):t.iceCover>=.25?(a="Mundo Helado Estéril",s="font-medium text-[#5eb8ff]"):t.liquidWater>=.15?(a="Océano Primordial",s="font-medium text-[#5eb8ff]"):(a="Basalto Oscuro",s="font-medium text-slate-300"):t.tempC>525?(a="Roca Incandescente",s="font-medium text-red-300"):n.sun.phase===Re.WhiteDwarf&&t.tempC<-100?(a=t.atmosphere>=.5?"Bola de Nieve Rescatada":"Roca Congelada Sin Aire",s="font-medium text-[#5eb8ff]"):t.tempC<-30?(a="Tierra Bola de Nieve",s="font-medium text-[#5eb8ff]"):t.tempC<2?(a="Glaciación Severa",s="font-medium text-[#5eb8ff]"):t.tempC>85?(a="Invernadero Desbocado",s="font-medium text-red-300"):t.tempC>38&&(a="Tierra Hipercálida",s="font-medium text-[#f4b860]");const o=B("clim-state-label");o.textContent=a,o.className=s;const l=i>=65?"text-emerald-300":i>=30?"text-[#f4b860]":"text-red-300",c=i>=65?"bg-emerald-400":i>=30?"bg-[#f4b860]":"bg-red-400",u=B("clim-life-val");u.textContent=`${i}%`,u.className=`text-lg font-semibold font-mono-tech ${l} leading-none`;const h=B("clim-life-bar");h.style.width=`${i}%`,h.className=`h-full rounded-full ${c} transition-all duration-300`,B("fac-temp").textContent=`${t.factors.temp}%`,B("fac-temp-bar").style.width=`${t.factors.temp}%`,B("fac-grav").textContent=`${t.factors.grav}%`,B("fac-grav-bar").style.width=`${t.factors.grav}%`,B("fac-tides").textContent=`${t.factors.tides}%`,B("fac-tides-bar").style.width=`${t.factors.tides}%`,B("fac-axial").textContent=`${t.factors.axial}%`,B("fac-axial-bar").style.width=`${t.factors.axial}%`,B("clim-ice-val").textContent=`${Math.round(t.iceCover*100)}%`,B("clim-water-val").textContent=`${Math.round(t.liquidWater*100)}%`,B("clim-atmo-val").textContent=`${t.atmosphere.toFixed(2)} atm`,B("clim-axial-val").textContent=`${Math.round(t.axialStability*100)}%`;let f="Ecosistemas estables con océanos líquidos y clima moderado.";if(n.solar.engulfed?f="Al estar demasiado cerca del Sol, la Tierra cayó dentro de la fotosfera de la Gigante Roja y se vaporizó junto con la Luna.":n.sun.phase===Re.WhiteDwarf?t.lifeProb>=20?f="En 0.06 UA alrededor de la Enana Blanca, la Tierra rescatada mantiene agua líquida gracias al calor compacto, aunque pierde estabilidad lunar por la Esfera de Hill.":t.liquidWater>=.15||t.tempC>=5?f=n.status===Ae.Collided?"Los océanos volvieron a ser líquidos bajo la Enana Blanca, pero la biosfera aún se está recuperando tras el impacto lunar.":"En la zona habitable de la Enana Blanca el agua líquida persiste gracias a la atmósfera que salvaste durante la Gigante Roja.":t.atmosphere>=.5?f="Al evitar la radiación extrema de la Gigante Roja, la Tierra conservó su atmósfera y océanos congelados. Prueba acercarla a 0.06 UA.":f="Tras perder su atmósfera y océanos durante la Gigante Roja, la Tierra orbita como un mundo helado y oscuro.":n.sun.phase===Re.PlanetaryNebula?f="El superviento solar expulsa la atmósfera residual mientras la luz cae abruptamente y la corteza se enfría.":n.sun.phase===Re.RedGiant&&t.tempC>525?f="La radiación extrema de la Gigante Roja funde parte de la corteza y arrasa la atmósfera pese a que la órbita se expande.":n.status===Ae.Collided?t.tempC>525?f="Por encima de 525 °C (punto de Draper) la lava emite luz roja visible. La gravedad retiene una atmósfera densa de vapor y CO2.":t.lifeProb>=15?f="La vida microbiana y vegetal vuelve a colonizar continentes y océanos bajo la Proto-Luna mientras el anillo residual se desvanece.":t.iceCover>=.25?f="Bajo 525 °C desaparece la incandescencia; el vapor retenido se congela sobre el basalto oscuro mientras el anillo se adelgaza.":t.liquidWater>=.15?f=t.factors.temp>=50&&t.factors.grav>=50?"La habitabilidad física ya se recuperó, pero el planeta sigue estéril: el renacimiento biológico inicia tras ~1,500 años.":"El vapor de agua volvió a condensarse en océanos oscuros estériles.":f="La corteza ya se enfrió bajo 525 °C y se ve negra/gris sin brillo rojo, envuelta por vapor residual y un anillo de roca gris.":n.solar.escaped?f="Al perder al Sol, la Tierra se congela hacia el cero absoluto; solo sobreviviría vida microbiana en fosas geotérmicas profundas.":t.iceCover>.75?f="Retroalimentación hielo-albedo: los glaciares reflejan la luz solar atrapando al planeta en una Era de Hielo profunda.":t.tempC>65?f="La evaporación acelerada dispara el efecto invernadero, hirviendo los océanos y reduciendo drásticamente la habitabilidad.":n.status===Ae.Ruptured?f="Sin su satélite estabilizador, el eje terrestre oscila de forma caótica a lo largo de décadas, generando estaciones extremas.":t.atmosphere<.35&&(f="La baja gravedad superficial permite el escape atmosférico al espacio, desprotegiendo el agua líquida."),B("clim-summary").textContent=f,!B("tab-climate").classList.contains("hidden")){const m=B("climate-chart");gu(m,n);const _=t.history,g=B("clim-chart-span");if(_.length>=2){const p=_[0].years,d=_[_.length-1].years;g.textContent=`${p.toFixed(1)}–${d.toFixed(1)}a`}else _.length===1?g.textContent=`${_[0].years.toFixed(1)}a`:g.textContent="0.0a"}}function Kg(n,e){const t=B("orb-status-badge"),i=B("collision-card"),r=B("coll-desc"),a=n.status===Ae.Collided,s=e.hasActiveSatellite&&!n.solar.engulfed;if(n.solar.engulfed)i.classList.add("hidden"),t.textContent="Engullida por el Sol",t.className="text-[11px] font-medium text-red-300";else if(a){const u=n.collision.protoMoonProgress,h=n.climate.tempC>525;t.textContent=n.climate.lifeProb>=15?"Renacida + Proto-Luna":s?"Tierra + Proto-Luna":"Tierra + Anillo",t.className=n.climate.lifeProb>=15?"text-[11px] font-medium text-emerald-300":"text-[11px] font-medium text-[#f4b860]",i.classList.remove("hidden"),i.className=h?"px-3.5 py-3 bg-red-500/10 border-l-2 border-red-400 space-y-1":"px-3.5 py-3 bg-blue-300/[0.06] border-l-2 border-[#f4b860] space-y-1",B("coll-vel").textContent=`Velocidad: ${n.collision.impactVelocityKmS.toFixed(1)} km/s`,B("coll-energy").textContent=`Energía: ${n.collision.energyJoules.toExponential(2)} J (${n.collision.chicxulubEquivalent.toExponential(1)}× Chicxulub)`,B("coll-age").textContent=u>=.02?`Tras impacto: ${Math.round(n.collision.postCollisionYears).toLocaleString("es")} a · Proto-Luna ${Math.round(u*100)}%`:`Tras el impacto: ${n.collision.postCollisionYears.toFixed(1)} años`,r.textContent=h?"La Tierra sigue en su órbita solar como océano de magma bajo un anillo caliente recién formado.":n.climate.lifeProb>=15?"El anillo residual se disipa lentamente mientras la Proto-Luna se aleja por fricción de marea y estabiliza el eje.":s?"La Proto-Luna ya orbita fuera del límite de Roche generando mareas reales y alejándose gradualmente.":"La corteza ya se enfrió bajo 525 °C; los restos lunares orbitan como anillo rocoso cada vez más plano."}else i.classList.add("hidden"),n.status===Ae.Ruptured?(t.textContent="Órbita rota",t.className="text-[11px] font-medium text-red-300"):n.status===Ae.Perturbed?(t.textContent="Perturbada",t.className="text-[11px] font-medium text-[#f4b860]"):n.sun.active&&n.sun.massSolar<.98?(t.textContent=`Expandiendo (${n.solar.rAU.toFixed(2)} UA)`,t.className="text-[11px] font-medium text-[#f4b860]"):(t.textContent="Estable",t.className="text-[11px] font-medium text-emerald-300");B("orb-dist-now").textContent=n.solar.engulfed?"--":s?`${e.currentDistanceDL.toFixed(2)}× DL`:"Anillo",B("orb-dist-km").textContent=n.solar.engulfed?"Vaporizada":s?`${Math.round(e.currentDistanceKm).toLocaleString("es")} km`:`Anillo ${Math.round(n.collision.ringRemaining*100)}%`,B("orb-hill-pct").textContent=s?`${e.hillOccupancyPct.toFixed(1)}%`:"--",B("orb-hill-km").textContent=n.solar.engulfed?"Sin esfera activa":`R_Hill: ${(e.hillRadiusKm/1e6).toFixed(2)}M km`;const o=n.solar.engulfed?0:e.tidalMultiplier;B("orb-tide").textContent=`${o>=100?Math.round(o):o.toFixed(1)}× Luna`,B("orb-tide-desc").textContent=o>40?"Fricción geológica extrema":o>6?"Megamareas continentales":o<.2?"Sin mareas lunares":"Mareas moderadas",B("orb-period").textContent=n.status===Ae.Ruptured||!s?"Sin órbita":e.orbitalPeriodDays<2?`${(e.orbitalPeriodDays*24).toFixed(1)} h`:`${e.orbitalPeriodDays.toFixed(1)} días`,B("orb-bary").textContent=s?`Baricentro: ${e.barycenterOffsetKm<1e3?`${Math.round(e.barycenterOffsetKm)} km`:`${(e.barycenterOffsetKm/1e3).toFixed(1)}k km`}`:"Sin satélite";const l=e.earthSurfaceGravityRel,c=e.moonSurfaceGravityRel;B("phys-earth-g").textContent=`${(l*oe.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${l.toFixed(2)} g)`,B("phys-earth-dens").textContent=`${e.earthDensityGcm3.toFixed(2)} g/cm³`,B("phys-moon-label").textContent=e.satelliteLabel,B("phys-moon-g").textContent=s?`${(c*oe.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${c.toFixed(2)} g)`:"--",B("phys-moon-dens").textContent=s?`${e.moonDensityGcm3.toFixed(2)} g/cm³`:"--"}function Rs(n){if(n.engulfed)return{text:"Engullido",className:"font-mono-tech text-red-300"};if(n.ejected)return{text:"Expulsado",className:"font-mono-tech text-red-300"};const e=Math.hypot(n.xAU,n.zAU);return n.closeEncounters>0||n.eccentricity>.04?{text:`Desviado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:n.eccentricity>.015?{text:`Perturbado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:{text:`${e.toFixed(2)} UA · e=${n.eccentricity.toFixed(3)}`,className:"font-mono-tech text-[#5eb8ff]"}}function Zg(n,e){const t=n.sun,i=B("sys-sun-phase");i.textContent=Nc(t.phase),i.className=t.phase===Re.RedGiant?"text-[11px] font-medium text-red-300":t.phase===Re.PlanetaryNebula?"text-[11px] font-medium text-cyan-200":t.phase===Re.WhiteDwarf?"text-[11px] font-medium text-[#5eb8ff]":"text-[11px] font-medium text-[#f4b860]";const r=t.luminositySolar>=10?`${Math.round(t.luminositySolar)}×`:t.luminositySolar<.05?`${t.luminositySolar.toFixed(3)}×`:`${t.luminositySolar.toFixed(1)}×`,a=t.active?` · ${Math.min(500,Math.round(t.elapsedYears))}/500 a`:"";B("sys-sun-metrics").textContent=`${t.massSolar.toFixed(2)} M☉ · ${r} L☉ · R ${t.visualRadiusAU.toFixed(2)} UA${a}`;let s="Estrella estable fusionando hidrógeno en su núcleo.";if(t.phase===Re.Subgiant?s="El hidrógeno central se agota y la fotosfera empieza a expandirse.":t.phase===Re.RedGiant?s="Envoltura roja gigante perdiendo masa: expande las órbitas y engulle planetas interiores.":t.phase===Re.PlanetaryNebula?s="Las capas exteriores se desprenden como gas luminoso dejando el núcleo expuesto.":t.phase===Re.WhiteDwarf&&(s="Remanente estelar denso y tenue enfriándose lentamente en el centro del sistema."),n.intruder.active||n.intruder.minSunDistanceAU<90){const g=n.intruder.departed?"salió del sistema":"en tránsito";s+=` Intrusa (0.75 M☉) ${g} · perihelio ${n.intruder.minSunDistanceAU.toFixed(2)} UA · mín. Tierra ${n.intruder.minEarthDistanceAU.toFixed(2)} UA.`}B("sys-sun-desc").textContent=s;const o=e.planetaryPullFactor;B("sys-total-mass").textContent=`${e.totalMass.toFixed(2)} M⊕`,B("sys-jupiter-ratio").textContent=`${e.jupiterMassPct.toFixed(2)}% de Júpiter · ${e.sunMassPct.toFixed(4)}% del Sol`;const l=n.solarPlanets.find(g=>g.name==="Mercurio");if(l){const g=Rs(l),p=B("imp-mercury-pull");p.textContent=g.text,p.className=g.className,B("imp-mercury-desc").textContent=l.engulfed?"Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.":l.ejected?"Un encuentro cercano expulsó a Mercurio del Sistema Solar.":`Temp. aprox.: ${hr(l.estimatedTempC)}. Órbita N-cuerpos activa.`}const c=n.solarPlanets.find(g=>g.name==="Venus");if(c){const g=Rs(c),p=B("imp-venus-pull");p.textContent=g.text,p.className=g.className,B("imp-venus-desc").textContent=c.engulfed?"Pese a expandirse levemente, Venus fue engullido por la Gigante Roja.":c.ejected?"Un encuentro cercano lanzó a Venus fuera de su órbita solar.":c.closeEncounters>0?`${c.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${hr(c.estimatedTempC)}. Física N-cuerpos activa.`}const u=n.solarPlanets.find(g=>g.name==="Marte");if(u){const g=Rs(u),p=B("imp-mars-pull");p.textContent=g.text,p.className=g.className;const d=u.estimatedTempC,v=t.active&&d>=-5&&d<=55?" · Zona templada temporal: sus casquetes se descongelan.":t.phase===Re.WhiteDwarf?" · Congelado bajo la Enana Blanca.":"";B("imp-mars-desc").textContent=u.engulfed?"Absorbido por el Sol en expansión.":u.ejected?"Un encuentro cercano lanzó a Marte hacia el espacio exterior.":u.closeEncounters>0?`${u.closeEncounters} encuentro(s) cercano(s) modificaron su excentricidad (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${hr(d)}${v}`}const h=n.solarPlanets.find(g=>g.name==="Júpiter"),f=n.solarPlanets.find(g=>g.name==="Saturno"),m=B("imp-jup-status"),_=B("imp-jup-desc");if(h&&f){const g=Math.hypot(h.xAU,h.zAU),p=Math.hypot(f.xAU,f.zAU),d=Math.round(t.saturnRingIntegrity*100);if(t.active&&t.massSolar<.98){m.textContent="Expandiendo órbitas",m.className="font-mono-tech text-[#f4b860]";const v=t.phase===Re.RedGiant&&t.luminositySolar>40?" Europa y Encélado se descongelan temporalmente.":t.phase===Re.WhiteDwarf?" Sus lunas heladas vuelven a congelarse.":"";_.textContent=`Júpiter en ${g.toFixed(2)} UA (${hr(h.estimatedTempC)}) · Saturno en ${p.toFixed(2)} UA (${hr(f.estimatedTempC)}). Hielo en anillos de Saturno: ${d}%.${v}`}else m.textContent="Estables",m.className="font-mono-tech text-emerald-300",_.textContent=`Júpiter (${g.toFixed(2)} UA, 318 M⊕) y Saturno (${p.toFixed(2)} UA) integran sus órbitas vía RK4. Anillos de Saturno: ${d}%.`}B("imp-asteroids").textContent=`${n.asteroidsDeflected} desvíos`}function Jg(n,e){const t=e.phase,i=B("sky-phase-badge");if(n.solar.engulfed)i.textContent="Sin cielo · Engullida",B("sky-ang-size").textContent="--",B("sky-deg").textContent="En el interior solar",B("sky-brightness").textContent="Plasma",B("sky-bright-max").textContent="Tierra vaporizada",B("sky-desc").textContent="La Tierra y la Luna dejaron de existir al quedar dentro de la Gigante Roja.";else if(i.textContent=e.hasActiveSatellite?`${t.name} · ${t.illumPct}%`:t.name,n.status===Ae.Collided&&!e.hasActiveSatellite)B("sky-ang-size").textContent="Anillo",B("sky-deg").textContent="Arco en el horizonte",B("sky-brightness").textContent=n.collision.postCollisionYears<25?"Resplandor ígneo":"Brillo rocoso",B("sky-bright-max").textContent=`Densidad ${Math.round(n.collision.ringRemaining*100)}%`,B("sky-desc").textContent="En lugar de la Luna, un enorme anillo de escombros cruza el cielo, enfriándose de naranja incandescente a polvo gris.";else{const r=e.liveBrightnessMultiplier,a=e.fullBrightnessMultiplier;B("sky-ang-size").textContent=`${e.angularSizeMultiplier.toFixed(2)}× Luna`,B("sky-deg").textContent=`${e.angularSizeDegrees.toFixed(2)}° en el cielo`,B("sky-brightness").textContent=r<.05?"Noche oscura":`${r>=100?Math.round(r):r.toFixed(1)}× Luna`,B("sky-bright-max").textContent=`Máx. llena: ${a>=100?Math.round(a):a.toFixed(1)}×`;const s=n.sun.phase===Re.RedGiant?"La Gigante Roja tiñe el cielo de carmesí y multiplica el brillo reflejado sobre la Luna.":n.sun.phase===Re.WhiteDwarf?"Bajo la tenue Enana Blanca, incluso la Luna llena se vuelve casi invisible en una noche perpetua.":n.status===Ae.Collided?`Anillo residual (${Math.round(n.collision.ringRemaining*100)}%) y Proto-Luna en fase ${t.name.toLowerCase()} (${t.illumPct}%), ocupando ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`:n.status===Ae.Ruptured?"Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.":t.isSolarEclipse?"Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.":`Fase ${t.name.toLowerCase()} (${t.illumPct}%): la Luna a ${e.currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`;B("sky-desc").textContent=s}if(!B("tab-sky").classList.contains("hidden")){const r=B("sky-canvas");Su(r,n,e)}}function Qg(n,e){Yg(n,e),qg(n,e),$g(n),jg(n,e),Kg(n,e),Zg(n,e),Jg(n,e)}const e_=Object.freeze({[qe.Info]:"border-l-[#5eb8ff]",[qe.Warn]:"border-l-[#f4b860]",[qe.Danger]:"border-l-red-400"});function nt(n,e=qe.Info){const t=document.getElementById("toast-container");if(!t)return;const i=document.createElement("div");i.className=`toast-enter px-3.5 py-2 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${e_[e]} text-slate-100 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`,i.textContent=n,t.appendChild(i),window.setTimeout(()=>{i.style.transition="opacity 0.3s ease",i.style.opacity="0",window.setTimeout(()=>i.remove(),320)},3200)}function t_(){const n=B("canvas-container"),e=yu(),t=Cg(n,e.climate.iceCover),i=Fg(B("labels-overlay")),r=ug(t.scene),a=Dg(),s=Xg(t.renderer);let o=performance.now(),l=0,c=0,u=!1,h=!0;const f=()=>{Qg(e,Zo(e))},m=()=>{e.activeExperimentId!==null&&(e.activeExperimentId=null,Ts(null))},_=L=>{L===Re.Subgiant?nt("El Sol entra en fase Subgigante: su brillo empieza a aumentar.",qe.Warn):L===Re.RedGiant?nt("Gigante Roja: el Sol se expande, pierde masa y altera las órbitas.",qe.Danger):L===Re.PlanetaryNebula?nt("Nebulosa Planetaria: el Sol expulsa sus capas exteriores.",qe.Info):L===Re.WhiteDwarf&&(oa(!0),nt("Enana Blanca: ahora puedes acercar la Tierra hasta 0.05 UA para probar su zona habitable.",qe.Info))},g=L=>{for(const D of L)D.type==="engulfed"?nt(`El Sol en fase de Gigante Roja engulló a ${D.planetName}.`,qe.Danger):D.type==="ejected"?nt(`La gravedad alteró tanto la órbita que ${D.planetName} salió expulsado del Sistema Solar.`,qe.Danger):nt(`Encuentro cercano: la Tierra perturbó la órbita de ${D.planetName}.`,qe.Warn)},p=()=>{e.cameraMode===ke.Earth&&A(ke.Inner),f(),nt("La Gigante Roja engulló a la Tierra y a la Luna.",qe.Danger)},d=()=>{if(m(),e.sun.active){nt("La evolución solar ya está en marcha.",qe.Info);return}e.sun.active=!0,e.sun.epochYearOffset=il,e.paused=!1,(e.timeScale===Mt.Days||e.timeScale===Mt.Months)&&(e.timeScale=Mt.Decades),e.speedMultiplier<1.5&&(e.speedMultiplier=1.5),e.cameraMode===ke.Earth&&A(ke.Inner),Ci(!1),ur(e),As(!0),f(),nt("Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).",qe.Warn)},v=()=>{m(),vs(t),$o(e),e.paused=!1,e.timeScale===Mt.Days&&(e.timeScale=Mt.Months),e.speedMultiplier<1.2&&(e.speedMultiplier=1.5),e.cameraMode===ke.Earth&&A(ke.Solar),Ci(!1),ur(e),Pi(!0),f(),nt("Estrella intrusa (0.75 M☉) detectada entrando al Sistema Solar en trayectoria hiperbólica.",qe.Warn)},x=L=>{e.status!==Ae.Collided&&(e.status=Ae.Collided,e.collision=Vu(e,L),Gu(e),Ig(t,a,e.earthRadius),Ri(t,e),f(),nt("Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.",qe.Danger))},M=()=>{Ec(t,a,e),Sc(t);const L=Bu(e);L.collided&&x(L.impactVelocityKmPerDay)},T=L=>{Xu(e,L),Ms(t)},A=L=>{e.cameraMode=L,L!==ke.Earth&&e.cam.lockToSun&&(e.cam.lockToSun=!1,dr(!1)),e.cam.targetDistance=Pu[L].computeTargetDistance(e.initialDistanceDL,Ie.LUNAR_DISTANCE_TO_UNITS),Gg(L)},w=()=>{if(e.solar.engulfed){nt("La Tierra fue engullida por el Sol.",qe.Info);return}!e.cam.lockToSun||e.cameraMode!==ke.Earth?(e.cam.lockToSun=!0,e.cam.yaw=.28,e.cam.pitch=.14,e.cameraMode!==ke.Earth&&A(ke.Earth),dr(!0),nt("Cámara fijada hacia el Sol desde la Tierra. Arrastra para ajustar el ángulo.",qe.Info)):(e.cam.yaw=e.earthHelioAngle+Math.PI/2+e.cam.yaw,e.cam.lockToSun=!1,dr(!1),nt("Cámara libre restaurada.",qe.Info))},C=()=>{const D=10*oe.SIDEREAL_YEAR_DAYS,k=120,X=D/k;e.daysElapsed+=D;const W=new Map;let Y=null,H=!1,te=!1,ie=!1;for(let le=0;le<k;le++){const ce=rl(e,X);ce.phaseChangedTo&&(Y=ce.phaseChangedTo);const ve=jo(e,X);ve.perihelionNow&&(te=!0),ve.departedNow&&(ie=!0),al(e,X).engulfedNow&&(H=!0);const Q=cl(e,X);for(const re of Q)(re.type==="engulfed"||re.type==="ejected"||!W.has(re.planetName))&&W.set(re.planetName,re.type);nl(e,X,!0)}if(Y&&_(Y),te&&nt(`La estrella intrusa alcanzó su perihelio a ${e.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,qe.Danger),ie&&(Pi(!1),nt("La estrella intrusa abandonó el Sistema Solar.",qe.Info)),H&&p(),g(Array.from(W,([le,ce])=>({planetName:le,type:ce}))),!e.solar.engulfed&&e.status!==Ae.Collided){const le=Ra(e),ce=Math.max(oe.LUNAR_DISTANCE_KM*.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)),ve=2*Math.PI*Math.sqrt(Math.pow(ce,3)/Math.max(1e6,le)),q=e.status===Ae.Ruptured?24:Math.min(30,D%Math.max(5,ve)),Q=Qo(e,q);Q.collided?x(Q.impactVelocityKmPerDay):Q.rupturedNow&&nt("La Luna escapó de la Esfera de Hill.",qe.Danger)}Ms(t),Ri(t,e),f(),nt(`Salto +10 años · Temp: ${e.climate.tempC.toFixed(1)} °C · Vida: ${Math.round(e.climate.lifeProb)}%`,qe.Info)},y=()=>{bc(e),yc(t),vs(t),Ci(e.paused),ur(e),bs(e.climate.event),Es(e.sunInitialDistanceAU),sa(e.initialDistanceDL),aa(e),Ts(null),As(!1),Pi(!1),oa(!1),e.cam.lockToSun=!1,dr(!1),cr(t,e),T(1),M(),A(ke.Earth),So(t,e),Ri(t,e),t.earthSystemGroup.visible=!0,f(),nt("Todo restaurado a condiciones iniciales.",qe.Info)},S=L=>{const D=Rc.find(k=>k.id===L);D&&(bc(e),yc(t),Ec(t,a,e),Ms(t),Sc(t),vs(t),e.activeExperimentId=D.id,e.timeScale=D.timeScale,e.speedMultiplier=D.speedMultiplier,e.paused=!1,D.moonDistanceDL!==void 0&&(e.initialDistanceDL=D.moonDistanceDL),D.earthMass!==void 0&&(e.earthMass=D.earthMass),D.earthRadius!==void 0&&(e.earthRadius=D.earthRadius),D.sunDistanceAU!==void 0&&(e.sunInitialDistanceAU=D.sunDistanceAU),D.climateScenario!==void 0&&(e.climate.event=D.climateScenario,e.climate.eventAgeYears=0),T(e.sunInitialDistanceAU),M(),D.launchCollision&&el(e),D.ejectSolar&&sl(e),D.startSolarDeath&&(e.sun.active=!0,e.sun.epochYearOffset=il),D.launchIntruderStar&&$o(e),ur(e),Ci(!1),bs(e.climate.event),Es(e.sunInitialDistanceAU),sa(e.initialDistanceDL),aa(e),Ts(D.id),As(!!D.startSolarDeath),Pi(!!D.launchIntruderStar),oa(!1),cr(t,e),A(D.cameraMode),So(t,e),Ri(t,e),f(),nt(`Experimento activo: ${D.title}`,D.launchCollision||D.ejectSolar?qe.Warn:qe.Info))};fg(t.renderer.domElement,t.camera,t.renderer,e),Wg({onRunExperiment:S,onChangeMoonDistance:L=>{m(),e.initialDistanceDL=L,sa(L),M(),f()},onLaunchCollisionCourse:()=>{m(),e.status===Ae.Collided&&M(),el(e),e.paused=!1,Ci(!1),yo(e),nt("Rumbo de colisión activado: la Tierra y la Luna en trayectoria de impacto.",qe.Danger)},onChangeBodyMass:L=>{m(),e.earthMass=L,B("mass-val").textContent=`${L.toFixed(2)} M⊕`,f()},onChangeBodyRadius:L=>{m(),e.earthRadius=L,B("radius-val").textContent=`${L.toFixed(2)} R⊕`,cr(t,e);const D=Math.hypot(e.rel.x,e.rel.y,e.rel.z);e.status!==Ae.Collided&&D<=To(e)&&x(Math.hypot(e.rel.vx,e.rel.vy,e.rel.vz)),f()},onChangeGravity:L=>{m(),e.gravityMultiplier=L,B("gravity-val").textContent=`${L.toFixed(2)}× G`,f()},onApplyBodyPreset:L=>{m();const D=Cu[L];e.earthMass=D.mass,e.earthRadius=D.radius,aa(e),cr(t,e),f()},onResetPhysics:y,onChangeSunDistance:L=>{m(),e.sunInitialDistanceAU=L,Es(L),T(L),f()},onEjectSolarOrbit:()=>{m(),sl(e),A(ke.Inner),nt("Impulso hiperbólico aplicado: la Tierra abandona la órbita solar.",qe.Danger)},onStartSolarDeath:d,onLaunchIntruderStar:v,onSelectClimateScenario:L=>{m(),e.climate.event=L,e.climate.eventAgeYears=0,bs(L),nt(`Escenario climático: ${Xi[L].label}. Usa +10a o acelera el tiempo para ver su evolución.`,qe.Info)},onSelectCameraMode:A,onToggleSunLock:w,onTogglePlayPause:()=>{e.paused=!e.paused,Ci(e.paused),yo(e)},onChangeTimeScale:L=>{e.timeScale=L},onChangeSpeed:L=>{e.speedMultiplier=L},onJumpDecade:C,onResetSimulation:y,onSelectTelemetryTab:L=>{if(L===xa.Sky){const D=B("sky-canvas");Su(D,e,Zo(e))}else if(L===xa.Climate){const D=B("climate-chart");gu(D,e)}},onToggleLabels:()=>{e.showLabels=!e.showLabels,Tc(e.showLabels)},onTogglePerf:()=>{h=!h,s.setVisible(h),Ac(h)}});const P=L=>{if(u)return;c=requestAnimationFrame(P),s.beginFrame(L);const D=Math.min(.05,Math.max(.001,(L-o)/1e3));if(o=L,!e.paused){const k=Uu[e.timeScale],X=k.baseDaysPerSecond*e.speedMultiplier*D;e.daysElapsed+=X;const W=rl(e,X);W.phaseChangedTo&&_(W.phaseChangedTo);const Y=jo(e,X);Y.perihelionNow&&nt(`La estrella intrusa alcanzó su perihelio a ${e.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,qe.Danger),Y.departedNow&&(Pi(!1),nt("La estrella intrusa abandonó el Sistema Solar.",qe.Info));const H=al(e,X);if(H.engulfedNow?p():H.escapedNow&&nt("La Tierra salió de la órbita solar y se aleja al espacio interestelar.",qe.Danger),nl(e,X,k.isFastForward),g(cl(e,X)),!e.solar.engulfed&&e.status!==Ae.Collided){const te=k.isFastForward?Math.min(X,8):X,ie=Qo(e,te);ie.collided?x(ie.impactVelocityKmPerDay):ie.rupturedNow&&nt("La Luna escapó de la Esfera de Hill.",qe.Danger)}e.asteroidsDeflected+=dg(r,e,X),Ri(t,e)}Ng(a,e,D),Pg(t,e),hg(t,e),s.beginGpuPass(),t.renderer.render(t.scene,t.camera),s.endGpuPass(),Og(i,t,a,e),l++,l%5===0&&f(),s.endFrame()};return T(1),ur(e),sa(e.initialDistanceDL),aa(e),cr(t,e),M(),A(ke.Earth),e.cam.lockToSun=!1,dr(!1),oa(!1),Pi(!1),Tc(e.showLabels),Ac(h),s.setVisible(h),Ri(t,e),f(),o=performance.now(),c=requestAnimationFrame(P),()=>{u||(u=!0,cancelAnimationFrame(c),t.renderer.dispose(),n.innerHTML="")}}let _a;try{_a=t_()}catch(n){console.error("Error al iniciar la simulación:",n),nt("Ocurrió un error al inicializar la escena 3D.",qe.Danger)}window.addEventListener("pagehide",()=>{_a==null||_a()});
