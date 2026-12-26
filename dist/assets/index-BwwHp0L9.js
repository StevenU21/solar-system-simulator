(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="172",sd=0,cl=1,od=2,nu=1,ld=2,Rn=3,Ln=0,Yt=1,yt=2,Yn=0,Gi=1,dt=2,ul=3,dl=4,cd=5,oi=100,ud=101,dd=102,hd=103,fd=104,pd=200,md=201,gd=202,_d=203,Ys=204,qs=205,xd=206,Md=207,vd=208,Sd=209,yd=210,bd=211,Ed=212,Ad=213,Td=214,$s=0,js=1,Ks=2,Xi=3,Zs=4,Js=5,Qs=6,eo=7,iu=0,wd=1,Rd=2,qn=0,Cd=1,Pd=2,Ud=3,Id=4,Ld=5,Dd=6,Nd=7,ru=300,Yi=301,qi=302,to=303,no=304,Ya=306,wr=1e3,Xn=1001,io=1002,Zt=1003,Fd=1004,Br=1005,mn=1006,es=1007,ci=1008,Dn=1009,au=1010,su=1011,Rr=1012,Bo=1013,di=1014,gn=1015,Pr=1016,Ho=1017,ko=1018,$i=1020,ou=35902,lu=1021,cu=1022,dn=1023,uu=1024,du=1025,Vi=1026,ji=1027,Go=1028,Vo=1029,hu=1030,Wo=1031,Xo=1033,Ta=33776,wa=33777,Ra=33778,Ca=33779,ro=35840,ao=35841,so=35842,oo=35843,lo=36196,co=37492,uo=37496,ho=37808,fo=37809,po=37810,mo=37811,go=37812,_o=37813,xo=37814,Mo=37815,vo=37816,So=37817,yo=37818,bo=37819,Eo=37820,Ao=37821,Pa=36492,To=36494,wo=36495,fu=36283,Ro=36284,Co=36285,Po=36286,Od=3200,zd=3201,pu=0,Bd=1,Vn="",St="srgb",Ki="srgb-linear",Fa="linear",ct="srgb",_i=7680,hl=519,Hd=512,kd=513,Gd=514,mu=515,Vd=516,Wd=517,Xd=518,Yd=519,Uo=35044,fl="300 es",Pn=2e3,Oa=2001;class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ts=Math.PI/180,Io=180/Math.PI;function $n(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function qd(n,e){return(n%e+e)%e}function ns(n,e,t){return(1-t)*n+t*e}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,i,r,a,s,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],_=r[0],p=r[3],d=r[6],S=r[1],x=r[4],v=r[7],A=r[2],w=r[5],T=r[8];return a[0]=s*_+o*S+l*A,a[3]=s*p+o*x+l*w,a[6]=s*d+o*v+l*T,a[1]=c*_+u*S+h*A,a[4]=c*p+u*x+h*w,a[7]=c*d+u*v+h*T,a[2]=f*_+m*S+g*A,a[5]=f*p+m*x+g*w,a[8]=f*d+m*v+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,m=c*a-s*l,g=t*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*s)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*a-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(s*t-i*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(is.makeScale(e,t)),this}rotate(e){return this.premultiply(is.makeRotation(-e)),this}translate(e,t){return this.premultiply(is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const is=new We;function gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){const n=za("canvas");return n.style.display="block",n}const pl={};function Hi(n){n in pl||(pl[n]=!0,console.warn(n))}function jd(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Kd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ml=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const n={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ct&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vn?Fa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ki]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),n}const tt=Jd();function Un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xi;class Qd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=za("canvas")),xi.width=e.width,xi.height=e.height;const i=xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Un(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Un(t[i]/255)*255):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eh=0;class _u{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(rs(r[s].image)):a.push(rs(r[s]))}else a=rs(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function rs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let th=0;class zt extends Ji{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=Xn,r=Xn,a=mn,s=ci,o=dn,l=Dn,c=zt.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=$n(),this.name="",this.source=new _u(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=ru;zt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,i=0,r=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(m+1)/2,A=(d+1)/2,w=(u+f)/4,T=(h+_)/4,C=(g+p)/4;return x>v&&x>A?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=T/i):v>A?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=w/r,a=C/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=T/a,r=C/a),this.set(i,r,a,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nh extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new _u(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends nh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xu extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ih extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=a[s+0],m=a[s+1],g=a[s+2],_=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==m||u!==g){let p=1-o;const d=l*f+c*m+u*g+h*_,S=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,d*S);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}const v=o*S;if(l=l*p+f*v,c=c*p+m*v,u=u*p+g*v,h=h*p+_*v,p===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],f=a[s+1],m=a[s+2],g=a[s+3];return e[t]=o*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-o*m,e[t+2]=c*g+u*m+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),f=l(i/2),m=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=a*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return as.copy(this).projectOnVector(e),this.sub(as)}reflect(e){return this.sub(as.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const as=new I,_l=new Ur;class pi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,an):an.fromBufferAttribute(a,s),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),kr.subVectors(this.max,rr),Mi.subVectors(e.a,rr),vi.subVectors(e.b,rr),Si.subVectors(e.c,rr),Nn.subVectors(vi,Mi),Fn.subVectors(Si,vi),Qn.subVectors(Mi,Si);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-Qn.z,Qn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,Qn.z,0,-Qn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-Qn.y,Qn.x,0];return!ss(t,Mi,vi,Si,kr)||(t=[1,0,0,0,1,0,0,0,1],!ss(t,Mi,vi,Si,kr))?!1:(Gr.crossVectors(Nn,Fn),t=[Gr.x,Gr.y,Gr.z],ss(t,Mi,vi,Si,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,Hr=new pi,Mi=new I,vi=new I,Si=new I,Nn=new I,Fn=new I,Qn=new I,rr=new I,kr=new I,Gr=new I,ei=new I;function ss(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ei.fromArray(n,a);const o=r.x*Math.abs(ei.x)+r.y*Math.abs(ei.y)+r.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),u=i.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const rh=new pi,ar=new I,os=new I;class mi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):rh.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ar,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(os)),this.expandByPoint(ar.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new I,ls=new I,Vr=new I,On=new I,cs=new I,Wr=new I,us=new I;class Yo{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ls.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(ls);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Vr),o=On.dot(this.direction),l=-On.dot(Vr),c=On.lengthSq(),u=Math.abs(1-s*s);let h,f,m,g;if(u>0)if(h=s*l-o,f=s*o-l,g=a*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,m=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ls).addScaledVector(Vr,f),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),r=Sn.dot(Sn)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,r,a){cs.subVectors(t,e),Wr.subVectors(i,e),us.crossVectors(cs,Wr);let s=this.direction.dot(us),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;On.subVectors(this.origin,e);const l=o*this.direction.dot(Wr.crossVectors(On,Wr));if(l<0)return null;const c=o*this.direction.dot(cs.cross(On));if(c<0||l+c>s)return null;const u=-o*On.dot(us);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,r,a,s,o,l,c,u,h,f,m,g,_,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,f,m,g,_,p)}set(e,t,i,r,a,s,o,l,c,u,h,f,m,g,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),a=1/yi.setFromMatrixColumn(e,1).length(),s=1/yi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const f=s*u,m=s*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,g=c*u,_=c*h;t[0]=f+_*o,t[4]=g*o-m,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,g=c*u,_=c*h;t[0]=f-_*o,t[4]=-s*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=s*u,t[9]=_-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,m=s*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,m=s*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+m,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=s*l,m=s*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=s*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,sh)}lookAt(e,t,i){const r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),zn.crossVectors(i,$t),zn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),zn.crossVectors(i,$t)),zn.normalize(),Xr.crossVectors($t,zn),r[0]=zn.x,r[4]=Xr.x,r[8]=$t.x,r[1]=zn.y,r[5]=Xr.y,r[9]=$t.y,r[2]=zn.z,r[6]=Xr.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],S=i[3],x=i[7],v=i[11],A=i[15],w=r[0],T=r[4],C=r[8],M=r[12],y=r[1],R=r[5],L=r[9],N=r[13],G=r[2],z=r[6],W=r[10],Z=r[14],H=r[3],ne=r[7],le=r[11],X=r[15];return a[0]=s*w+o*y+l*G+c*H,a[4]=s*T+o*R+l*z+c*ne,a[8]=s*C+o*L+l*W+c*le,a[12]=s*M+o*N+l*Z+c*X,a[1]=u*w+h*y+f*G+m*H,a[5]=u*T+h*R+f*z+m*ne,a[9]=u*C+h*L+f*W+m*le,a[13]=u*M+h*N+f*Z+m*X,a[2]=g*w+_*y+p*G+d*H,a[6]=g*T+_*R+p*z+d*ne,a[10]=g*C+_*L+p*W+d*le,a[14]=g*M+_*N+p*Z+d*X,a[3]=S*w+x*y+v*G+A*H,a[7]=S*T+x*R+v*z+A*ne,a[11]=S*C+x*L+v*W+A*le,a[15]=S*M+x*N+v*Z+A*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+a*l*h-r*c*h-a*o*f+i*c*f+r*o*m-i*l*m)+_*(+t*l*m-t*c*f+a*s*f-r*s*m+r*c*u-a*l*u)+p*(+t*c*h-t*o*m-a*s*h+i*s*m+a*o*u-i*c*u)+d*(-r*o*u-t*l*h+t*o*f+r*s*h-i*s*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],S=h*p*c-_*f*c+_*l*m-o*p*m-h*l*d+o*f*d,x=g*f*c-u*p*c-g*l*m+s*p*m+u*l*d-s*f*d,v=u*_*c-g*h*c+g*o*m-s*_*m-u*o*d+s*h*d,A=g*h*l-u*_*l-g*o*f+s*_*f+u*o*p-s*h*p,w=t*S+i*x+r*v+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=S*T,e[1]=(_*f*a-h*p*a-_*r*m+i*p*m+h*r*d-i*f*d)*T,e[2]=(o*p*a-_*l*a+_*r*c-i*p*c-o*r*d+i*l*d)*T,e[3]=(h*l*a-o*f*a-h*r*c+i*f*c+o*r*m-i*l*m)*T,e[4]=x*T,e[5]=(u*p*a-g*f*a+g*r*m-t*p*m-u*r*d+t*f*d)*T,e[6]=(g*l*a-s*p*a-g*r*c+t*p*c+s*r*d-t*l*d)*T,e[7]=(s*f*a-u*l*a+u*r*c-t*f*c-s*r*m+t*l*m)*T,e[8]=v*T,e[9]=(g*h*a-u*_*a-g*i*m+t*_*m+u*i*d-t*h*d)*T,e[10]=(s*_*a-g*o*a+g*i*c-t*_*c-s*i*d+t*o*d)*T,e[11]=(u*o*a-s*h*a-u*i*c+t*h*c+s*i*m-t*o*m)*T,e[12]=A*T,e[13]=(u*_*r-g*h*r+g*i*f-t*_*f-u*i*p+t*h*p)*T,e[14]=(g*o*r-s*_*r-g*i*l+t*_*l+s*i*p-t*o*p)*T,e[15]=(s*h*r-u*o*r+u*i*l-t*h*l-s*i*f+t*o*f)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,m=a*u,g=a*h,_=s*u,p=s*h,d=o*h,S=l*c,x=l*u,v=l*h,A=i.x,w=i.y,T=i.z;return r[0]=(1-(_+d))*A,r[1]=(m+v)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(m-v)*w,r[5]=(1-(f+d))*w,r[6]=(p+S)*w,r[7]=0,r[8]=(g+x)*T,r[9]=(p-S)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let a=yi.set(r[0],r[1],r[2]).length();const s=yi.set(r[4],r[5],r[6]).length(),o=yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],sn.copy(this);const c=1/a,u=1/s,h=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,t.setFromRotationMatrix(sn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=Pn){const l=this.elements,c=2*a/(t-e),u=2*a/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,g;if(o===Pn)m=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===Oa)m=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Pn){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(s-a),f=(t+e)*c,m=(i+r)*u;let g,_;if(o===Pn)g=(s+a)*h,_=-2*h;else if(o===Oa)g=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const yi=new I,sn=new ot,ah=new I(0,0,0),sh=new I(1,1,1),zn=new I,Xr=new I,$t=new I,xl=new ot,Ml=new Ur;class xn{constructor(e=0,t=0,i=0,r=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Mu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oh=0;const vl=new I,bi=new Ur,yn=new ot,Yr=new I,sr=new I,lh=new I,ch=new Ur,Sl=new I(1,0,0),yl=new I(0,1,0),bl=new I(0,0,1),El={type:"added"},uh={type:"removed"},Ei={type:"childadded",child:null},ds={type:"childremoved",child:null};class Tt extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new I,t=new xn,i=new Ur,r=new I(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new We}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(sr,Yr,this.up):yn.lookAt(Yr,sr,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(yn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uh),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),m=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new I,bn=new I,hs=new I,En=new I,Ai=new I,Ti=new I,Al=new I,fs=new I,ps=new I,ms=new I,gs=new ht,_s=new ht,xs=new ht;class tn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),on.subVectors(e,t),r.cross(on);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){on.subVectors(r,t),bn.subVectors(i,t),hs.subVectors(e,t);const s=on.dot(on),o=on.dot(bn),l=on.dot(hs),c=bn.dot(bn),u=bn.dot(hs),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const f=1/h,m=(c*l-o*u)*f,g=(s*u-o*l)*f;return a.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,En.x),l.addScaledVector(s,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return gs.setScalar(0),_s.setScalar(0),xs.setScalar(0),gs.fromBufferAttribute(e,t),_s.fromBufferAttribute(e,i),xs.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(gs,a.x),s.addScaledVector(_s,a.y),s.addScaledVector(xs,a.z),s}static isFrontFacing(e,t,i,r){return on.subVectors(i,t),bn.subVectors(e,t),on.cross(bn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),on.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;Ai.subVectors(r,i),Ti.subVectors(a,i),fs.subVectors(e,i);const l=Ai.dot(fs),c=Ti.dot(fs);if(l<=0&&c<=0)return t.copy(i);ps.subVectors(e,r);const u=Ai.dot(ps),h=Ti.dot(ps);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Ai,s);ms.subVectors(e,a);const m=Ai.dot(ms),g=Ti.dot(ms);if(g>=0&&m<=g)return t.copy(a);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ti,o);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Al.subVectors(a,r),o=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(Al,o);const d=1/(p+_+f);return s=_*d,o=f*d,t.copy(i).addScaledVector(Ai,s).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Ms(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=qd(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ms(s,a,e+1/3),this.g=Ms(s,a,e),this.b=Ms(s,a,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=St){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const i=vu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return tt.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Ke(Ft.r*255,0,255))*65536+Math.round(Ke(Ft.g*255,0,255))*256+Math.round(Ke(Ft.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ft.copy(this),t);const i=Ft.r,r=Ft.g,a=Ft.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=St){tt.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,i=Ft.g,r=Ft.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(qr);const i=ns(Bn.h,qr.h,t),r=ns(Bn.s,qr.s,t),a=ns(Bn.l,qr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new ke;ke.NAMES=vu;let dh=0;class jn extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Gi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ys,this.blendDst=qs,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ys&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class It extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new I,$r=new He;class xt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uo&&(e.usage=this.usage),e}}class Su extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yu extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let hh=0;const en=new ot,vs=new Tt,wi=new I,jt=new pi,or=new pi,Ct=new I;class gt extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?yu:Su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new We().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,i){return en.makeTranslation(e,t,i),this.applyMatrix4(en),this}scale(e,t,i){return en.makeScale(e,t,i),this.applyMatrix4(en),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];jt.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(jt.min,or.min),jt.expandByPoint(Ct),Ct.addVectors(jt.max,or.max),jt.expandByPoint(Ct)):(jt.expandByPoint(or.min),jt.expandByPoint(or.max))}jt.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Ct.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ct.fromBufferAttribute(o,c),l&&(wi.fromBufferAttribute(e,c),Ct.add(wi)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;const c=new I,u=new I,h=new I,f=new He,m=new He,g=new He,_=new I,p=new I;function d(C,M,y){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),f.fromBufferAttribute(a,C),m.fromBufferAttribute(a,M),g.fromBufferAttribute(a,y),u.sub(c),h.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[C].add(_),o[M].add(_),o[y].add(_),l[C].add(p),l[M].add(p),l[y].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,M=S.length;C<M;++C){const y=S[C],R=y.start,L=y.count;for(let N=R,G=R+L;N<G;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new I,v=new I,A=new I,w=new I;function T(C){A.fromBufferAttribute(r,C),w.copy(A);const M=o[C];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(w,M);const R=v.dot(l[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,M=S.length;C<M;++C){const y=S[C],R=y.start,L=y.count;for(let N=R,G=R+L;N<G;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,p),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new ot,ti=new Yo,jr=new mi,wl=new I,Kr=new I,Zr=new I,Jr=new I,Ss=new I,Qr=new I,Rl=new I,ea=new I;class je extends Tt{constructor(e=new gt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Qr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(Ss.fromBufferAttribute(h,e),s?Qr.addScaledVector(Ss,u):Qr.addScaledVector(Ss.sub(t),u))}t.add(Qr)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(a),ti.copy(e.ray).recast(e.near),!(jr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(jr,wl)===null||ti.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Tl.copy(a).invert(),ti.copy(e.ray).applyMatrix4(Tl),!(i.boundingBox!==null&&ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=s[p.materialIndex],S=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=S,A=x;v<A;v+=3){const w=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);r=ta(this,d,e,i,c,u,h,w,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const S=o.getX(p),x=o.getX(p+1),v=o.getX(p+2);r=ta(this,s,e,i,c,u,h,S,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=s[p.materialIndex],S=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=S,A=x;v<A;v+=3){const w=v,T=v+1,C=v+2;r=ta(this,d,e,i,c,u,h,w,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const S=p,x=p+1,v=p+2;r=ta(this,s,e,i,c,u,h,S,x,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function fh(n,e,t,i,r,a,s,o){let l;if(e.side===Yt?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===Ln,o),l===null)return null;ea.copy(o),ea.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:n}}function ta(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Kr),n.getVertexPosition(l,Zr),n.getVertexPosition(c,Jr);const u=fh(n,e,t,i,Kr,Zr,Jr,Rl);if(u){const h=new I;tn.getBarycoord(Rl,Kr,Zr,Jr,h),r&&(u.uv=tn.getInterpolatedAttribute(r,o,l,c,h,new He)),a&&(u.uv1=tn.getInterpolatedAttribute(a,o,l,c,h,new He)),s&&(u.normal=tn.getInterpolatedAttribute(s,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};tn.getNormal(Kr,Zr,Jr,f.normal),u.face=f,u.barycoord=h}return u}class Ir extends gt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,a,4),g("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function g(_,p,d,S,x,v,A,w,T,C,M){const y=v/T,R=A/C,L=v/2,N=A/2,G=w/2,z=T+1,W=C+1;let Z=0,H=0;const ne=new I;for(let le=0;le<W;le++){const X=le*R-N;for(let K=0;K<z;K++){const me=K*y-L;ne[_]=me*S,ne[p]=X*x,ne[d]=G,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[p]=0,ne[d]=w>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(K/T),h.push(1-le/C),Z+=1}}for(let le=0;le<C;le++)for(let X=0;X<T;X++){const K=f+X+z*le,me=f+X+z*(le+1),V=f+(X+1)+z*(le+1),$=f+(X+1)+z*le;l.push(K,me,$),l.push(me,V,$),H+=6}o.addGroup(m,H,M),m+=H,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=Zi(n[t]);for(const r in i)e[r]=i[r]}return e}function ph(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const mh={clone:Zi,merge:kt};var gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Eu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new I,Cl=new He,Pl=new He;class Kt extends Eu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ts*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ri=-90,Ci=1;class xh extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kt(Ri,Ci,e,t);r.layers=this.layers,this.add(r);const a=new Kt(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const s=new Kt(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const o=new Kt(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const l=new Kt(Ri,Ci,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Ri,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qo extends zt{constructor(e,t,i,r,a,s,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mh extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new qo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ir(5,5,5),a=new Wt({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Yn});a.uniforms.tEquirect.value=t;const s=new je(r,a),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=mn),new xh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}class vh extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new I;class Ba{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cn extends jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Pi;const lr=new I,Ui=new I,Ii=new I,Li=new He,cr=new He,Au=new ot,na=new I,ur=new I,ia=new I,Ul=new He,ys=new He,Il=new He;class Wn extends Tt{constructor(e=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sh(t,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Ba(i,3,0,!1)),Pi.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=Pi,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),Au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ii.z);const i=this.material.rotation;let r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));const s=this.center;ra(na.set(-.5,-.5,0),Ii,s,Ui,r,a),ra(ur.set(.5,-.5,0),Ii,s,Ui,r,a),ra(ia.set(.5,.5,0),Ii,s,Ui,r,a),Ul.set(0,0),ys.set(1,0),Il.set(1,1);let o=e.ray.intersectTriangle(na,ur,ia,!1,lr);if(o===null&&(ra(ur.set(-.5,.5,0),Ii,s,Ui,r,a),ys.set(0,1),o=e.ray.intersectTriangle(na,ia,ur,!1,lr),o===null))return;const l=e.ray.origin.distanceTo(lr);l<e.near||l>e.far||t.push({distance:l,point:lr.clone(),uv:tn.getInterpolation(lr,na,ur,ia,Ul,ys,Il,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ra(n,e,t,i,r,a){Li.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(cr.x=a*Li.x-r*Li.y,cr.y=r*Li.x+a*Li.y):cr.copy(Li),n.copy(e),n.x+=cr.x,n.y+=cr.y,n.applyMatrix4(Au)}class yh extends zt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=Zt,u=Zt,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll extends xt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Di=new ot,Dl=new ot,aa=[],Nl=new pi,bh=new ot,dr=new je,hr=new mi;class Tu extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Di),Nl.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(Nl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Di),hr.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),e.ray.intersectsSphere(hr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Di),Dl.multiplyMatrices(i,Di),dr.matrixWorld=Dl,dr.raycast(e,aa);for(let s=0,o=aa.length;s<o;s++){const l=aa[s];l.instanceId=a,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(r*this.count),r,this.count,Go,gn));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<i.length;c++)s+=i[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const bs=new I,Eh=new I,Ah=new We;class ai{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=bs.subVectors(i,t).cross(Eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(bs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ah.getNormalMatrix(e),r=this.coplanarPoint(bs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new mi,sa=new I;class $o{constructor(e=new ai,t=new ai,i=new ai,r=new ai,a=new ai,s=new ai){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn){const i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],m=r[8],g=r[9],_=r[10],p=r[11],d=r[12],S=r[13],x=r[14],v=r[15];if(i[0].setComponents(l-a,f-c,p-m,v-d).normalize(),i[1].setComponents(l+a,f+c,p+m,v+d).normalize(),i[2].setComponents(l+s,f+u,p+g,v+S).normalize(),i[3].setComponents(l-s,f-u,p-g,v-S).normalize(),i[4].setComponents(l-o,f-h,p-_,v-x).normalize(),t===Pn)i[5].setComponents(l+o,f+h,p+_,v+x).normalize();else if(t===Oa)i[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qi extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ha=new I,ka=new I,Fl=new ot,fr=new Yo,oa=new mi,Es=new I,Ol=new I;class Lr extends Tt{constructor(e=new gt,t=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Ha.fromBufferAttribute(t,r-1),ka.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ha.distanceTo(ka);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),oa.radius+=a,e.ray.intersectsSphere(oa)===!1)return;Fl.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Fl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let _=m,p=g-1;_<p;_+=c){const d=u.getX(_),S=u.getX(_+1),x=la(this,e,fr,l,d,S);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),d=la(this,e,fr,l,_,p);d&&t.push(d)}}else{const m=Math.max(0,s.start),g=Math.min(f.count,s.start+s.count);for(let _=m,p=g-1;_<p;_+=c){const d=la(this,e,fr,l,_,_+1);d&&t.push(d)}if(this.isLineLoop){const _=la(this,e,fr,l,g-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function la(n,e,t,i,r,a){const s=n.geometry.attributes.position;if(Ha.fromBufferAttribute(s,r),ka.fromBufferAttribute(s,a),t.distanceSqToSegment(Ha,ka,Es,Ol)>i)return;Es.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Es);if(!(l<e.near||l>e.far))return{distance:l,point:Ol.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const zl=new I,Bl=new I;class Th extends Lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)zl.fromBufferAttribute(t,r),Bl.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+zl.distanceTo(Bl);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dr extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hl=new ot,Lo=new Yo,ca=new mi,ua=new I;class Nr extends Tt{constructor(e=new gt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),ca.radius+=a,e.ray.intersectsSphere(ca)===!1)return;Hl.copy(r).invert(),Lo.copy(e.ray).applyMatrix4(Hl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let g=f,_=m;g<_;g++){const p=c.getX(g);ua.fromBufferAttribute(h,p),kl(ua,p,l,r,e,t,this)}}else{const f=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let g=f,_=m;g<_;g++)ua.fromBufferAttribute(h,g),kl(ua,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function kl(n,e,t,i,r,a,s){const o=Lo.distanceSqToPoint(n);if(o<t){const l=new I;Lo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Xt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Kn extends zt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends zt{constructor(e,t,i,r,a,s,o,l,c,u=Vi){if(u!==Vi&&u!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vi&&(i=di),i===void 0&&u===ji&&(i=$i),super(null,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zt,this.minFilter=l!==void 0?l:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class jo extends gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],l=[],c=new I,u=new He;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const m=i+h/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ga extends gt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),a=Math.floor(a);const u=[],h=[],f=[],m=[];let g=0;const _=[],p=i/2;let d=0;S(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(m,2));function S(){const v=new I,A=new I;let w=0;const T=(t-e)/i;for(let C=0;C<=a;C++){const M=[],y=C/a,R=y*(t-e)+e;for(let L=0;L<=r;L++){const N=L/r,G=N*l+o,z=Math.sin(G),W=Math.cos(G);A.x=R*z,A.y=-y*i+p,A.z=R*W,h.push(A.x,A.y,A.z),v.set(z,T,W).normalize(),f.push(v.x,v.y,v.z),m.push(N,1-y),M.push(g++)}_.push(M)}for(let C=0;C<r;C++)for(let M=0;M<a;M++){const y=_[M][C],R=_[M+1][C],L=_[M+1][C+1],N=_[M][C+1];(e>0||M!==0)&&(u.push(y,R,N),w+=3),(t>0||M!==a-1)&&(u.push(R,L,N),w+=3)}c.addGroup(d,w,0),d+=w}function x(v){const A=g,w=new He,T=new I;let C=0;const M=v===!0?e:t,y=v===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),g++;const R=g;for(let L=0;L<=r;L++){const G=L/r*l+o,z=Math.cos(G),W=Math.sin(G);T.x=M*W,T.y=p*y,T.z=M*z,h.push(T.x,T.y,T.z),f.push(0,y,0),w.x=z*.5+.5,w.y=W*.5*y+.5,m.push(w.x,w.y),g++}for(let L=0;L<r;L++){const N=A+L,G=R+L;v===!0?u.push(G,G+1,N):u.push(G+1,G,N),C+=3}c.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(a.slice(),3)),this.setAttribute("uv",new mt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new I,v=new I,A=new I;for(let w=0;w<t.length;w+=3)m(t[w+0],x),m(t[w+1],v),m(t[w+2],A),l(x,v,A,S)}function l(S,x,v,A){const w=A+1,T=[];for(let C=0;C<=w;C++){T[C]=[];const M=S.clone().lerp(v,C/w),y=x.clone().lerp(v,C/w),R=w-C;for(let L=0;L<=R;L++)L===0&&C===w?T[C][L]=M:T[C][L]=M.clone().lerp(y,L/R)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const y=Math.floor(M/2);M%2===0?(f(T[C][y+1]),f(T[C+1][y]),f(T[C][y])):(f(T[C][y+1]),f(T[C+1][y+1]),f(T[C+1][y]))}}function c(S){const x=new I;for(let v=0;v<a.length;v+=3)x.x=a[v+0],x.y=a[v+1],x.z=a[v+2],x.normalize().multiplyScalar(S),a[v+0]=x.x,a[v+1]=x.y,a[v+2]=x.z}function u(){const S=new I;for(let x=0;x<a.length;x+=3){S.x=a[x+0],S.y=a[x+1],S.z=a[x+2];const v=p(S)/2/Math.PI+.5,A=d(S)/Math.PI+.5;s.push(v,1-A)}g(),h()}function h(){for(let S=0;S<s.length;S+=6){const x=s[S+0],v=s[S+2],A=s[S+4],w=Math.max(x,v,A),T=Math.min(x,v,A);w>.9&&T<.1&&(x<.2&&(s[S+0]+=1),v<.2&&(s[S+2]+=1),A<.2&&(s[S+4]+=1))}}function f(S){a.push(S.x,S.y,S.z)}function m(S,x){const v=S*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const S=new I,x=new I,v=new I,A=new I,w=new He,T=new He,C=new He;for(let M=0,y=0;M<a.length;M+=9,y+=6){S.set(a[M+0],a[M+1],a[M+2]),x.set(a[M+3],a[M+4],a[M+5]),v.set(a[M+6],a[M+7],a[M+8]),w.set(s[y+0],s[y+1]),T.set(s[y+2],s[y+3]),C.set(s[y+4],s[y+5]),A.copy(S).add(x).add(v).divideScalar(3);const R=p(A);_(w,y+0,S,R),_(T,y+2,x,R),_(C,y+4,v,R)}}function _(S,x,v,A){A<0&&S.x===1&&(s[x]=S.x-1),v.x===0&&v.z===0&&(s[x]=A/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.vertices,e.indices,e.radius,e.details)}}class er extends qa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new er(e.radius,e.detail)}}class Ko extends qa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ko(e.radius,e.detail)}}class $a extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let d=0;d<u;d++){const S=d*f-s;for(let x=0;x<c;x++){const v=x*h-a;g.push(v,-S,0),_.push(0,0,1),p.push(x/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){const x=S+c*d,v=S+c*(d+1),A=S+1+c*(d+1),w=S+1+c*d;m.push(x,v,w),m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.widthSegments,e.heightSegments)}}class fi extends gt{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const f=(t-e)/r,m=new I,g=new He;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){const d=a+p/i*s;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<r;_++){const p=_*(i+1);for(let d=0;d<i;d++){const S=d+p,x=S,v=S+i+1,A=S+i+2,w=S+1;o.push(x,v,w),o.push(v,A,w)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pt extends gt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(s+o,Math.PI);let c=0;const u=[],h=new I,f=new I,m=[],g=[],_=[],p=[];for(let d=0;d<=i;d++){const S=[],x=d/i;let v=0;d===0&&s===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const w=A/t;h.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),h.y=e*Math.cos(s+x*o),h.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(w+v,1-x),S.push(c++)}u.push(S)}for(let d=0;d<i;d++)for(let S=0;S<t;S++){const x=u[d][S+1],v=u[d][S],A=u[d+1][S],w=u[d+1][S+1];(d!==0||s>0)&&m.push(x,v,w),(d!==i-1||l<Math.PI)&&m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wh extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rh extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ru extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const As=new ot,Gl=new I,Vl=new I;class Ch{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gl),Vl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vl),t.updateMatrixWorld(),As.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(As),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(As)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wl=new ot,pr=new I,Ts=new I;class Ph extends Ch{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),i.position.copy(pr),Ts.copy(i.position),Ts.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ts),i.updateMatrixWorld(),r.makeTranslation(-pr.x,-pr.y,-pr.z),Wl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl)}}class Va extends Ru{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uh extends Eu{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ih extends Ru{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Lh extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function Xl(n,e,t,i){const r=Dh(i);switch(t){case lu:return n*e;case uu:return n*e;case du:return n*e*2;case Go:return n*e/r.components*r.byteLength;case Vo:return n*e/r.components*r.byteLength;case hu:return n*e*2/r.components*r.byteLength;case Wo:return n*e*2/r.components*r.byteLength;case cu:return n*e*3/r.components*r.byteLength;case dn:return n*e*4/r.components*r.byteLength;case Xo:return n*e*4/r.components*r.byteLength;case Ta:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:case oo:return Math.max(n,16)*Math.max(e,8)/4;case ro:case so:return Math.max(n,8)*Math.max(e,8)/2;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pa:case To:case wo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fu:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dh(n){switch(n){case Dn:case au:return{byteLength:1,components:1};case Rr:case su:case Pr:return{byteLength:2,components:1};case Ho:case ko:return{byteLength:2,components:4};case di:case Bo:case gn:return{byteLength:4,components:1};case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cu(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Nh(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oh=`#ifdef USE_ALPHAHASH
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
#endif`,zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gh=`#ifdef USE_AOMAP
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
#endif`,Vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wh=`#ifdef USE_BATCHING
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
#endif`,Xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$h=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jh=`#ifdef USE_IRIDESCENCE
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
#endif`,Kh=`#ifdef USE_BUMPMAP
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,um=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Fh,alphahash_pars_fragment:Oh,alphamap_fragment:zh,alphamap_pars_fragment:Bh,alphatest_fragment:Hh,alphatest_pars_fragment:kh,aomap_fragment:Gh,aomap_pars_fragment:Vh,batching_pars_vertex:Wh,batching_vertex:Xh,begin_vertex:Yh,beginnormal_vertex:qh,bsdfs:$h,iridescence_fragment:jh,bumpmap_pars_fragment:Kh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:Jh,clipping_planes_pars_vertex:Qh,clipping_planes_vertex:ef,color_fragment:tf,color_pars_fragment:nf,color_pars_vertex:rf,color_vertex:af,common:sf,cube_uv_reflection_fragment:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:hf,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:_f,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Cf,envmap_vertex:Mf,fog_vertex:vf,fog_pars_vertex:Sf,fog_fragment:yf,fog_pars_fragment:bf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Af,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:wf,lights_pars_begin:Rf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Uf,lights_phong_fragment:If,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Ff,lights_fragment_maps:Of,lights_fragment_end:zf,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Gf,map_fragment:Vf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:Yf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:$f,morphinstance_vertex:jf,morphcolor_vertex:Kf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Qf,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:hp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:Mp,shadowmap_vertex:vp,shadowmask_pars_fragment:Sp,skinbase_vertex:yp,skinning_pars_vertex:bp,skinning_vertex:Ep,skinnormal_vertex:Ap,specularmap_fragment:Tp,specularmap_pars_fragment:wp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Cp,transmission_fragment:Pp,transmission_pars_fragment:Up,uv_pars_fragment:Ip,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Fp,background_frag:Op,backgroundCube_vert:zp,backgroundCube_frag:Bp,cube_vert:Hp,cube_frag:kp,depth_vert:Gp,depth_frag:Vp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:jp,meshbasic_vert:Kp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:um,points_frag:dm,shadow_vert:hm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hn={basic:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:kt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:kt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:kt([ue.points,ue.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:kt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:kt([ue.common,ue.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:kt([ue.sprite,ue.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:kt([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:kt([ue.lights,ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const da={r:0,b:0,g:0},ii=new xn,gm=new ot;function _m(n,e,t,i,r,a,s){const o=new ke(0);let l=a===!0?0:1,c,u,h=null,f=0,m=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const A=g(x);A===null?d(o,l):A&&A.isColor&&(d(A,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Ya)?(u===void 0&&(u=new je(new Ir(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Zi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ii.copy(v.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(ii)),u.material.toneMapped=tt.getTransfer(A.colorSpace)!==ct,(h!==A||f!==A.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new je(new $a(2,2),new Wt({name:"BackgroundMaterial",uniforms:Zi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==ct,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,v){x.getRGB(da,bu(n)),i.buffers.color.setClear(da.r,da.g,da.b,v,s)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:_,addToRenderList:p,dispose:S}}function xm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,s=!1;function o(y,R,L,N,G){let z=!1;const W=h(N,L,R);a!==W&&(a=W,c(a.object)),z=m(y,N,L,G),z&&g(y,N,L,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(z||s)&&(s=!1,v(y,R,L,N),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,R,L){const N=L.wireframe===!0;let G=i[y.id];G===void 0&&(G={},i[y.id]=G);let z=G[R.id];z===void 0&&(z={},G[R.id]=z);let W=z[N];return W===void 0&&(W=f(l()),z[N]=W),W}function f(y){const R=[],L=[],N=[];for(let G=0;G<t;G++)R[G]=0,L[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,R,L,N){const G=a.attributes,z=R.attributes;let W=0;const Z=L.getAttributes();for(const H in Z)if(Z[H].location>=0){const le=G[H];let X=z[H];if(X===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),le===void 0||le.attribute!==X||X&&le.data!==X.data)return!0;W++}return a.attributesNum!==W||a.index!==N}function g(y,R,L,N){const G={},z=R.attributes;let W=0;const Z=L.getAttributes();for(const H in Z)if(Z[H].location>=0){let le=z[H];le===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));const X={};X.attribute=le,le&&le.data&&(X.data=le.data),G[H]=X,W++}a.attributes=G,a.attributesNum=W,a.index=N}function _(){const y=a.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function p(y){d(y,0)}function d(y,R){const L=a.newAttributes,N=a.enabledAttributes,G=a.attributeDivisors;L[y]=1,N[y]===0&&(n.enableVertexAttribArray(y),N[y]=1),G[y]!==R&&(n.vertexAttribDivisor(y,R),G[y]=R)}function S(){const y=a.newAttributes,R=a.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==y[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function x(y,R,L,N,G,z,W){W===!0?n.vertexAttribIPointer(y,R,L,G,z):n.vertexAttribPointer(y,R,L,N,G,z)}function v(y,R,L,N){_();const G=N.attributes,z=L.getAttributes(),W=R.defaultAttributeValues;for(const Z in z){const H=z[Z];if(H.location>=0){let ne=G[Z];if(ne===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const le=ne.normalized,X=ne.itemSize,K=e.get(ne);if(K===void 0)continue;const me=K.buffer,V=K.type,$=K.bytesPerElement,re=V===n.INT||V===n.UNSIGNED_INT||ne.gpuType===Bo;if(ne.isInterleavedBufferAttribute){const ie=ne.data,se=ie.stride,xe=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<H.locationSize;Ce++)d(H.location+Ce,ie.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)p(H.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Ce=0;Ce<H.locationSize;Ce++)x(H.location+Ce,X/H.locationSize,V,le,se*$,(xe+X/H.locationSize*Ce)*$,re)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)d(H.location+ie,ne.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<H.locationSize;ie++)p(H.location+ie);n.bindBuffer(n.ARRAY_BUFFER,me);for(let ie=0;ie<H.locationSize;ie++)x(H.location+ie,X/H.locationSize,V,le,X*$,X/H.locationSize*ie*$,re)}}else if(W!==void 0){const le=W[Z];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(H.location,le);break;case 3:n.vertexAttrib3fv(H.location,le);break;case 4:n.vertexAttrib4fv(H.location,le);break;default:n.vertexAttrib1fv(H.location,le)}}}}S()}function A(){C();for(const y in i){const R=i[y];for(const L in R){const N=R[L];for(const G in N)u(N[G].object),delete N[G];delete R[L]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const L in R){const N=R[L];for(const G in N)u(N[G].object),delete N[G];delete R[L]}delete i[y.id]}function T(y){for(const R in i){const L=i[R];if(L[y.id]===void 0)continue;const N=L[y.id];for(const G in N)u(N[G].object),delete N[G];delete L[y.id]}}function C(){M(),s=!0,a!==r&&(a=r,c(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Mm(n,e,t){let i;function r(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)s(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vm(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==dn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Dn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function Sm(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new ai,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||a&&!p)a?u(null):c();else{const S=a?0:i,x=S*4;let v=d.clippingState||null;l.value=v,v=u(g,f,x,m);for(let A=0;A!==x;++A)v[A]=t[A];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const d=m+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,v=m;x!==_;++x,v+=4)s.copy(h[x]).applyMatrix4(S,o),s.normal.toArray(p,v),p[v+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function ym(n){let e=new WeakMap;function t(s,o){return o===to?s.mapping=Yi:o===no&&(s.mapping=qi),s}function i(s){if(s&&s.isTexture){const o=s.mapping;if(o===to||o===no)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new Mh(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const ki=4,Yl=[.125,.215,.35,.446,.526,.582],li=20,ws=new Uh,ql=new ke;let Rs=null,Cs=0,Ps=0,Us=!1;const si=(1+Math.sqrt(5))/2,Ni=1/si,$l=[new I(-si,Ni,0),new I(si,Ni,0),new I(-Ni,0,si),new I(Ni,0,si),new I(0,si,-Ni),new I(0,si,Ni),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class jl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rs,Cs,Ps),this._renderer.xr.enabled=Us,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Pr,format:dn,colorSpace:Ki,depthBuffer:!1},r=Kl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(a)),this._blurMaterial=Em(a,e,t)}return r}_compileMaterial(e){const t=new je(this._lodPlanes[0],e);this._renderer.compile(t,ws)}_sceneToCubeUV(e,t,i,r){const o=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ql),u.toneMapping=qn,u.autoClear=!1;const m=new It({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new je(new Ir,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(ql),_=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const x=this._cubeSize;ha(r,S*x,d>2?x:0,x,x),u.setRenderTarget(r),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Yi||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;ha(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,ws)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$l[(r-a-1)%$l.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new je(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*li-1),_=a/g,p=isFinite(a)?1+Math.floor(u*_):li;p>li&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${li}`);const d=[];let S=0;for(let T=0;T<li;++T){const C=T/_,M=Math.exp(-C*C/2);d.push(M),T===0?S+=M:T<p&&(S+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const v=this._sizeLods[r],A=3*v*(r>x-ki?r-x+ki:0),w=4*(this._cubeSize-v);ha(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(h,ws)}}function bm(n){const e=[],t=[],i=[];let r=n;const a=n-ki+1+Yl.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let l=1/o;s>n-ki?l=Yl[s-n+ki-1]:s===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,p=2,d=1,S=new Float32Array(_*g*m),x=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,C=w>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];S.set(M,_*g*w),x.set(f,p*g*w);const y=[w,w,w,w,w,w];v.set(y,d*g*w)}const A=new gt;A.setAttribute("position",new xt(S,_)),A.setAttribute("uv",new xt(x,p)),A.setAttribute("faceIndex",new xt(v,d)),e.push(A),r>ki&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kl(n,e,t){const i=new hi(n,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Em(n,e,t){const i=new Float32Array(li),r=new I(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Zl(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Jl(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function Am(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===to||l===no,u=l===Yi||l===qi;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new jl(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new jl(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Tm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Hi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wm(n,e,t,i){const r={},a=new WeakMap;function s(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];const m=a.get(f);m&&(e.remove(m),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(h){const f=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let x=0,v=S.length;x<v;x+=3){const A=S[x+0],w=S[x+1],T=S[x+2];f.push(A,w,w,T,T,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const A=x+0,w=x+1,T=x+2;f.push(A,w,w,T,T,A)}}else return;const p=new(gu(f)?yu:Su)(f,1);p.version=_;const d=a.get(h);d&&e.remove(d),a.set(h,p)}function u(h){const f=a.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Rm(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,m){n.drawElements(i,m,a,f*s),t.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,a,f*s,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function h(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/s,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,f,0,_,0,g);let d=0;for(let S=0;S<g;S++)d+=m[S]*_[S];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pm(n,e,t){const i=new WeakMap,r=new ht;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let A=o.attributes.position.count*v,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*w*4*h),C=new xu(T,A,w,h);C.type=gn,C.needsUpdate=!0;const M=v*4;for(let R=0;R<h;R++){const L=d[R],N=S[R],G=x[R],z=A*w*4*R;for(let W=0;W<L.count;W++){const Z=W*M;g===!0&&(r.fromBufferAttribute(L,W),T[z+Z+0]=r.x,T[z+Z+1]=r.y,T[z+Z+2]=r.z,T[z+Z+3]=0),_===!0&&(r.fromBufferAttribute(N,W),T[z+Z+4]=r.x,T[z+Z+5]=r.y,T[z+Z+6]=r.z,T[z+Z+7]=0),p===!0&&(r.fromBufferAttribute(G,W),T[z+Z+8]=r.x,T[z+Z+9]=r.y,T[z+Z+10]=r.z,T[z+Z+11]=G.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new He(A,w)},i.set(o,f),o.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function Um(n,e,t,i){let r=new WeakMap;function a(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function s(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}const Pu=new zt,Ql=new wu(1,1),Uu=new xu,Iu=new ih,Lu=new qo,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),rc=new Float32Array(4);function tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=ec[r];if(a===void 0&&(a=new Float32Array(r),ec[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ja(n,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Im(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function Nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;rc.set(i),n.uniformMatrix2fv(this.addr,!1,rc),Rt(t,i)}}function Om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;ic.set(i),n.uniformMatrix3fv(this.addr,!1,ic),Rt(t,i)}}function zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,i))return;nc.set(i),n.uniformMatrix4fv(this.addr,!1,nc),Rt(t,i)}}function Bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function qm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Ql.compareFunction=mu,a=Ql):a=Pu,t.setTexture2D(e||a,r)}function $m(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Iu,r)}function jm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Lu,r)}function Km(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Uu,r)}function Zm(n){switch(n){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return zm;case 5124:case 35670:return Bm;case 35667:case 35671:return Hm;case 35668:case 35672:return km;case 35669:case 35673:return Gm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Km}}function Jm(n,e){n.uniform1fv(this.addr,e)}function Qm(n,e){const t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function e0(n,e){const t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function t0(n,e){const t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function n0(n,e){const t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i0(n,e){const t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r0(n,e){const t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a0(n,e){n.uniform1iv(this.addr,e)}function s0(n,e){n.uniform2iv(this.addr,e)}function o0(n,e){n.uniform3iv(this.addr,e)}function l0(n,e){n.uniform4iv(this.addr,e)}function c0(n,e){n.uniform1uiv(this.addr,e)}function u0(n,e){n.uniform2uiv(this.addr,e)}function d0(n,e){n.uniform3uiv(this.addr,e)}function h0(n,e){n.uniform4uiv(this.addr,e)}function f0(n,e,t){const i=this.cache,r=e.length,a=ja(t,r);wt(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Pu,a[s])}function p0(n,e,t){const i=this.cache,r=e.length,a=ja(t,r);wt(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Iu,a[s])}function m0(n,e,t){const i=this.cache,r=e.length,a=ja(t,r);wt(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Lu,a[s])}function g0(n,e,t){const i=this.cache,r=e.length,a=ja(t,r);wt(i,a)||(n.uniform1iv(this.addr,a),Rt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Uu,a[s])}function _0(n){switch(n){case 5126:return Jm;case 35664:return Qm;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return u0;case 36295:return d0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class x0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}}class M0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}}class v0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const Is=/(\w+)(\])?(\[|\.)?/g;function ac(n,e){n.seq.push(e),n.map[e.id]=e}function S0(n,e,t){const i=n.name,r=i.length;for(Is.lastIndex=0;;){const a=Is.exec(i),s=Is.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){ac(t,c===void 0?new x0(o,n,e):new M0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new v0(o),ac(t,h)),t=h}}}class Ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);S0(a,s,this)}}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function sc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const y0=37297;let b0=0;function E0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const oc=new We;function A0(n){tt._getMatrix(oc,tt.workingColorSpace,n);const e=`mat3( ${oc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E0(n.getShaderSource(e),s)}else return r}function T0(n,e){const t=A0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w0(n,e){let t;switch(e){case Cd:t="Linear";break;case Pd:t="Reinhard";break;case Ud:t="Cineon";break;case Id:t="ACESFilmic";break;case Dd:t="AgX";break;case Nd:t="Neutral";break;case Ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new I;function R0(){tt.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function P0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Ar(n){return n!==""}function cc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(n){return n.replace(I0,D0)}const L0=new Map;function D0(n,e){let t=qe[e];if(t===void 0){const i=L0.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Do(t)}const N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(n){return n.replace(N0,F0)}function F0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function hc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function O0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function z0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yi:case qi:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function H0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case iu:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Rd:e="ENVMAP_BLENDING_ADD";break}return e}function k0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function G0(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=O0(t),c=z0(t),u=B0(t),h=H0(t),f=k0(t),m=C0(t),g=P0(a),_=r.createProgram();let p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ar).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ar).join(`
`),d.length>0&&(d+=`
`)):(p=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),d=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?qe.tonemapping_pars_fragment:"",t.toneMapping!==qn?w0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,T0("linearToOutputTexel",t.outputColorSpace),R0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),s=Do(s),s=cc(s,t),s=uc(s,t),o=Do(o),o=cc(o,t),o=uc(o,t),s=dc(s),o=dc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=S+p+s,v=S+d+o,A=sc(r,r.VERTEX_SHADER,x),w=sc(r,r.FRAGMENT_SHADER,v);r.attachShader(_,A),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(R){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_).trim(),N=r.getShaderInfoLog(A).trim(),G=r.getShaderInfoLog(w).trim();let z=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,A,w);else{const Z=lc(r,A,"vertex"),H=lc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Z+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:G,prefix:d}})}r.deleteShader(A),r.deleteShader(w),C=new Ua(r,_),M=U0(r,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,y0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let V0=0;class W0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X0(e),t.set(e,i)),i}}class X0{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}}function Y0(n,e,t,i,r,a,s){const o=new Mu,l=new W0,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,R,L,N){const G=L.fog,z=N.geometry,W=M.isMeshStandardMaterial?L.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),H=Z&&Z.mapping===Ya?Z.image.height:null,ne=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,X=le!==void 0?le.length:0;let K=0;z.morphAttributes.position!==void 0&&(K=1),z.morphAttributes.normal!==void 0&&(K=2),z.morphAttributes.color!==void 0&&(K=3);let me,V,$,re;if(ne){const st=hn[ne];me=st.vertexShader,V=st.fragmentShader}else me=M.vertexShader,V=M.fragmentShader,l.update(M),$=l.getVertexShaderID(M),re=l.getFragmentShaderID(M);const ie=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),xe=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Ge=!!M.map,Le=!!M.matcap,at=!!Z,U=!!M.aoMap,lt=!!M.lightMap,ze=!!M.bumpMap,$e=!!M.normalMap,we=!!M.displacementMap,ft=!!M.emissiveMap,Ae=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,k=M.clearcoat>0,Q=M.dispersion>0,te=M.iridescence>0,J=M.sheen>0,Te=M.transmission>0,pe=b&&!!M.anisotropyMap,ve=k&&!!M.clearcoatMap,Je=k&&!!M.clearcoatNormalMap,oe=k&&!!M.clearcoatRoughnessMap,ye=te&&!!M.iridescenceMap,Ie=te&&!!M.iridescenceThicknessMap,Fe=J&&!!M.sheenColorMap,be=J&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Xe=!!M.specularColorMap,pt=!!M.specularIntensityMap,D=Te&&!!M.transmissionMap,he=Te&&!!M.thicknessMap,j=!!M.gradientMap,ee=!!M.alphaMap,_e=M.alphaTest>0,ge=!!M.alphaHash,Ve=!!M.extensions;let Mt=qn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Mt=n.toneMapping);const Dt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:V,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:xe,instancingColor:xe&&N.instanceColor!==null,instancingMorph:xe&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ki,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:Le,envMap:at,envMapMode:at&&Z.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:lt,bumpMap:ze,normalMap:$e,displacementMap:f&&we,emissiveMap:ft,normalMapObjectSpace:$e&&M.normalMapType===Bd,normalMapTangentSpace:$e&&M.normalMapType===pu,metalnessMap:Ae,roughnessMap:P,anisotropy:b,anisotropyMap:pe,clearcoat:k,clearcoatMap:ve,clearcoatNormalMap:Je,clearcoatRoughnessMap:oe,dispersion:Q,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:Ie,sheen:J,sheenColorMap:Fe,sheenRoughnessMap:be,specularMap:Ze,specularColorMap:Xe,specularIntensityMap:pt,transmission:Te,transmissionMap:D,thicknessMap:he,gradientMap:j,opaque:M.transparent===!1&&M.blending===Gi&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:_e,alphaHash:ge,combine:M.combine,mapUv:Ge&&_(M.map.channel),aoMapUv:U&&_(M.aoMap.channel),lightMapUv:lt&&_(M.lightMap.channel),bumpMapUv:ze&&_(M.bumpMap.channel),normalMapUv:$e&&_(M.normalMap.channel),displacementMapUv:we&&_(M.displacementMap.channel),emissiveMapUv:ft&&_(M.emissiveMap.channel),metalnessMapUv:Ae&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:pe&&_(M.anisotropyMap.channel),clearcoatMapUv:ve&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(M.sheenRoughnessMap.channel),specularMapUv:Ze&&_(M.specularMap.channel),specularColorMapUv:Xe&&_(M.specularColorMap.channel),specularIntensityMapUv:pt&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:he&&_(M.thicknessMap.channel),alphaMapUv:ee&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($e||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ge||ee),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:se,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yt,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function d(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const y=g[M.type];let R;if(y){const L=hn[y];R=mh.clone(L.uniforms)}else R=M.uniforms;return R}function A(M,y){let R;for(let L=0,N=u.length;L<N;L++){const G=u[L];if(G.cacheKey===y){R=G,++R.usedTimes;break}}return R===void 0&&(R=new G0(n,y,M,a),u.push(R)),R}function w(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:C}}function q0(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function $0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pc(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h,f,m,g,_,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=p),e++,d}function o(h,f,m,g,_,p){const d=s(h,f,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(h,f,m,g,_,p){const d=s(h,f,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||$0),i.length>1&&i.sort(f||fc),r.length>1&&r.sort(f||fc)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:c}}function j0(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new pc,n.set(i,[s])):r>=a.length?(s=new pc,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function K0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Z0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let J0=0;function Q0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eg(n){const e=new K0,t=Z0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const r=new I,a=new ot,s=new ot;function o(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,S=0,x=0,v=0,A=0,w=0,T=0;c.sort(Q0);for(let M=0,y=c.length;M<y;M++){const R=c[M],L=R.color,N=R.intensity,G=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*N,h+=L.g*N,f+=L.b*N;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],N);T++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,H=t.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=R.shadow.matrix,S++}i.directional[m]=W,m++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(N),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[_]=W;const Z=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,Z.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[_]=Z.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=z,v++}_++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(L).multiplyScalar(N),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=W,p++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Z=R.shadow,H=t.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=W,g++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(N),W.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==S||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=S,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=T,i.version=J0++)}function l(c,u){let h=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const x=c[d];if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),h++}else if(x.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),s.identity(),a.copy(x.matrixWorld),a.premultiply(p),s.extractRotation(a),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(x.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function mc(n){const e=new eg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function tg(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new mc(n),e.set(r,[o])):a>=s.length?(o=new mc(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function rg(n,e,t){let i=new $o;const r=new He,a=new He,s=new ht,o=new wh({depthPacking:zd}),l=new Rh,c={},u=t.maxTextureSize,h={[Ln]:Yt,[Yt]:Ln,[yt]:yt},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new gt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let d=this.type;this.render=function(w,T,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Yn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=d!==Rn&&this.type===Rn,G=d===Rn&&this.type!==Rn;for(let z=0,W=w.length;z<W;z++){const Z=w[z],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ne=H.getFrameExtents();if(r.multiply(ne),a.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ne.x),r.x=a.x*ne.x,H.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ne.y),r.y=a.y*ne.y,H.mapSize.y=a.y)),H.map===null||N===!0||G===!0){const X=this.type!==Rn?{minFilter:Zt,magFilter:Zt}:{};H.map!==null&&H.map.dispose(),H.map=new hi(r.x,r.y,X),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const le=H.getViewportCount();for(let X=0;X<le;X++){const K=H.getViewport(X);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),L.viewport(s),H.updateMatrices(Z,X),i=H.getFrustum(),v(T,C,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Rn&&S(H,C),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(M,y,R)};function S(w,T){const C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,C,m,_,null)}function x(w,T,C,M){let y=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=y.uuid,N=T.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let z=G[N];z===void 0&&(z=y.clone(),G[N]=z,T.addEventListener("dispose",A)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,M===Rn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=n.properties.get(y);L.light=C}return y}function v(w,T,C,M,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Rn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const N=e.update(w),G=w.material;if(Array.isArray(G)){const z=N.groups;for(let W=0,Z=z.length;W<Z;W++){const H=z[W],ne=G[H.materialIndex];if(ne&&ne.visible){const le=x(w,ne,M,y);w.onBeforeShadow(n,w,T,C,N,le,H),n.renderBufferDirect(C,null,N,le,w,H),w.onAfterShadow(n,w,T,C,N,le,H)}}}else if(G.visible){const z=x(w,G,M,y);w.onBeforeShadow(n,w,T,C,N,z,null),n.renderBufferDirect(C,null,N,z,w,null),w.onAfterShadow(n,w,T,C,N,z,null)}}const L=w.children;for(let N=0,G=L.length;N<G;N++)v(L[N],T,C,M,y)}function A(w){w.target.removeEventListener("dispose",A);for(const C in c){const M=c[C],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const ag={[$s]:js,[Ks]:Qs,[Zs]:eo,[Xi]:Js,[js]:$s,[Qs]:Ks,[eo]:Zs,[Js]:Xi};function sg(n,e){function t(){let D=!1;const he=new ht;let j=null;const ee=new ht(0,0,0,0);return{setMask:function(_e){j!==_e&&!D&&(n.colorMask(_e,_e,_e,_e),j=_e)},setLocked:function(_e){D=_e},setClear:function(_e,ge,Ve,Mt,Dt){Dt===!0&&(_e*=Mt,ge*=Mt,Ve*=Mt),he.set(_e,ge,Ve,Mt),ee.equals(he)===!1&&(n.clearColor(_e,ge,Ve,Mt),ee.copy(he))},reset:function(){D=!1,j=null,ee.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,j=null,ee=null,_e=null;return{setReversed:function(ge){if(he!==ge){const Ve=e.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const Mt=_e;_e=null,this.setClear(Mt)}he=ge},getReversed:function(){return he},setTest:function(ge){ge?ie(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(ge){j!==ge&&!D&&(n.depthMask(ge),j=ge)},setFunc:function(ge){if(he&&(ge=ag[ge]),ee!==ge){switch(ge){case $s:n.depthFunc(n.NEVER);break;case js:n.depthFunc(n.ALWAYS);break;case Ks:n.depthFunc(n.LESS);break;case Xi:n.depthFunc(n.LEQUAL);break;case Zs:n.depthFunc(n.EQUAL);break;case Js:n.depthFunc(n.GEQUAL);break;case Qs:n.depthFunc(n.GREATER);break;case eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=ge}},setLocked:function(ge){D=ge},setClear:function(ge){_e!==ge&&(he&&(ge=1-ge),n.clearDepth(ge),_e=ge)},reset:function(){D=!1,j=null,ee=null,_e=null,he=!1}}}function r(){let D=!1,he=null,j=null,ee=null,_e=null,ge=null,Ve=null,Mt=null,Dt=null;return{setTest:function(st){D||(st?ie(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(st){he!==st&&!D&&(n.stencilMask(st),he=st)},setFunc:function(st,nn,Mn){(j!==st||ee!==nn||_e!==Mn)&&(n.stencilFunc(st,nn,Mn),j=st,ee=nn,_e=Mn)},setOp:function(st,nn,Mn){(ge!==st||Ve!==nn||Mt!==Mn)&&(n.stencilOp(st,nn,Mn),ge=st,Ve=nn,Mt=Mn)},setLocked:function(st){D=st},setClear:function(st){Dt!==st&&(n.clearStencil(st),Dt=st)},reset:function(){D=!1,he=null,j=null,ee=null,_e=null,ge=null,Ve=null,Mt=null,Dt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,S=null,x=null,v=null,A=null,w=null,T=new ke(0,0,0),C=0,M=!1,y=null,R=null,L=null,N=null,G=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Z>=2);let ne=null,le={};const X=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),me=new ht().fromArray(X),V=new ht().fromArray(K);function $(D,he,j,ee){const _e=new Uint8Array(4),ge=n.createTexture();n.bindTexture(D,ge),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<j;Ve++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(he+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ge}const re={};re[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),s.setFunc(Xi),ze(!1),$e(cl),ie(n.CULL_FACE),U(Yn);function ie(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function se(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function xe(D,he){return h[D]!==he?(n.bindFramebuffer(D,he),h[D]=he,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(D,he){let j=m,ee=!1;if(D){j=f.get(he),j===void 0&&(j=[],f.set(he,j));const _e=D.textures;if(j.length!==_e.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ve=_e.length;ge<Ve;ge++)j[ge]=n.COLOR_ATTACHMENT0+ge;j.length=_e.length,ee=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ee=!0);ee&&n.drawBuffers(j)}function Ge(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Le={[oi]:n.FUNC_ADD,[ud]:n.FUNC_SUBTRACT,[dd]:n.FUNC_REVERSE_SUBTRACT};Le[hd]=n.MIN,Le[fd]=n.MAX;const at={[pd]:n.ZERO,[md]:n.ONE,[gd]:n.SRC_COLOR,[Ys]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[xd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[qs]:n.ONE_MINUS_SRC_ALPHA,[Sd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,he,j,ee,_e,ge,Ve,Mt,Dt,st){if(D===Yn){_===!0&&(se(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),D!==cd){if(D!==p||st!==M){if((d!==oi||v!==oi)&&(n.blendEquation(n.FUNC_ADD),d=oi,v=oi),st)switch(D){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dt:n.blendFunc(n.ONE,n.ONE);break;case ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,x=null,A=null,w=null,T.set(0,0,0),C=0,p=D,M=st}return}_e=_e||he,ge=ge||j,Ve=Ve||ee,(he!==d||_e!==v)&&(n.blendEquationSeparate(Le[he],Le[_e]),d=he,v=_e),(j!==S||ee!==x||ge!==A||Ve!==w)&&(n.blendFuncSeparate(at[j],at[ee],at[ge],at[Ve]),S=j,x=ee,A=ge,w=Ve),(Mt.equals(T)===!1||Dt!==C)&&(n.blendColor(Mt.r,Mt.g,Mt.b,Dt),T.copy(Mt),C=Dt),p=D,M=!1}function lt(D,he){D.side===yt?se(n.CULL_FACE):ie(n.CULL_FACE);let j=D.side===Yt;he&&(j=!j),ze(j),D.blending===Gi&&D.transparent===!1?U(Yn):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);const ee=D.stencilWrite;o.setTest(ee),ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function $e(D){D!==sd?(ie(n.CULL_FACE),D!==R&&(D===cl?n.cullFace(n.BACK):D===od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),R=D}function we(D){D!==L&&(W&&n.lineWidth(D),L=D)}function ft(D,he,j){D?(ie(n.POLYGON_OFFSET_FILL),(N!==he||G!==j)&&(n.polygonOffset(he,j),N=he,G=j)):se(n.POLYGON_OFFSET_FILL)}function Ae(D){D?ie(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function P(D){D===void 0&&(D=n.TEXTURE0+z-1),ne!==D&&(n.activeTexture(D),ne=D)}function b(D,he,j){j===void 0&&(ne===null?j=n.TEXTURE0+z-1:j=ne);let ee=le[j];ee===void 0&&(ee={type:void 0,texture:void 0},le[j]=ee),(ee.type!==D||ee.texture!==he)&&(ne!==j&&(n.activeTexture(j),ne=j),n.bindTexture(D,he||re[D]),ee.type=D,ee.texture=he)}function k(){const D=le[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(D){me.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),me.copy(D))}function be(D){V.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function Ze(D,he){let j=c.get(he);j===void 0&&(j=new WeakMap,c.set(he,j));let ee=j.get(D);ee===void 0&&(ee=n.getUniformBlockIndex(he,D.name),j.set(D,ee))}function Xe(D,he){const ee=c.get(he).get(D);l.get(he)!==ee&&(n.uniformBlockBinding(he,ee,D.__bindingPointIndex),l.set(he,ee))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,le={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,S=null,x=null,v=null,A=null,w=null,T=new ke(0,0,0),C=0,M=!1,y=null,R=null,L=null,N=null,G=null,me.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ie,disable:se,bindFramebuffer:xe,drawBuffers:Ce,useProgram:Ge,setBlending:U,setMaterial:lt,setFlipSided:ze,setCullFace:$e,setLineWidth:we,setPolygonOffset:ft,setScissorTest:Ae,activeTexture:P,bindTexture:b,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ye,texImage3D:Ie,updateUBOMapping:Ze,uniformBlockBinding:Xe,texStorage2D:Je,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:ve,scissor:Fe,viewport:be,reset:pt}}function og(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return m?new OffscreenCanvas(P,b):za("canvas")}function _(P,b,k){let Q=1;const te=Ae(P);if((te.width>k||te.height>k)&&(Q=k/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(Q*te.width),Te=Math.floor(Q*te.height);h===void 0&&(h=g(J,Te));const pe=b?g(J,Te):h;return pe.width=J,pe.height=Te,pe.getContext("2d").drawImage(P,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Te+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,b,k,Q,te=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=b;if(b===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),b===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),b===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),b===n.RGBA){const Te=te?Fa:tt.getTransfer(Q);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Te===ct?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,b){let k;return P?b===null||b===di||b===$i?k=n.DEPTH24_STENCIL8:b===gn?k=n.DEPTH32F_STENCIL8:b===Rr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===$i?k=n.DEPTH_COMPONENT24:b===gn?k=n.DEPTH_COMPONENT32F:b===Rr&&(k=n.DEPTH_COMPONENT16),k}function A(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){const b=P.target;b.removeEventListener("dispose",w),C(b),b.isVideoTexture&&u.delete(b)}function T(P){const b=P.target;b.removeEventListener("dispose",T),y(b)}function C(P){const b=i.get(P);if(b.__webglInit===void 0)return;const k=P.source,Q=f.get(k);if(Q){const te=Q[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(P),Object.keys(Q).length===0&&f.delete(k)}i.remove(P)}function M(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const k=P.source,Q=f.get(k);delete Q[b.__cacheKey],s.memory.textures--}function y(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let te=0;te<b.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(b.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=P.textures;for(let Q=0,te=k.length;Q<te;Q++){const J=i.get(k[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),s.memory.textures--),i.remove(k[Q])}i.remove(P)}let R=0;function L(){R=0}function N(){const P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function G(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function z(P,b){const k=i.get(P);if(P.isVideoTexture&&we(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,P,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function W(P,b){const k=i.get(P);if(P.version>0&&k.__version!==P.version){V(k,P,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function Z(P,b){const k=i.get(P);if(P.version>0&&k.__version!==P.version){V(k,P,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function H(P,b){const k=i.get(P);if(P.version>0&&k.__version!==P.version){$(k,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const ne={[wr]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},le={[Zt]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[es]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},X={[Hd]:n.NEVER,[Yd]:n.ALWAYS,[kd]:n.LESS,[mu]:n.LEQUAL,[Gd]:n.EQUAL,[Xd]:n.GEQUAL,[Vd]:n.GREATER,[Wd]:n.NOTEQUAL};function K(P,b){if(b.type===gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===es||b.magFilter===Br||b.magFilter===ci||b.minFilter===mn||b.minFilter===es||b.minFilter===Br||b.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ne[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ne[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ne[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Br&&b.minFilter!==ci||b.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function me(P,b){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));const Q=b.source;let te=f.get(Q);te===void 0&&(te={},f.set(Q,te));const J=G(b);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),te[J].usedTimes++;const Te=te[P.__cacheKey];Te!==void 0&&(te[P.__cacheKey].usedTimes--,Te.usedTimes===0&&M(b)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return k}function V(P,b,k){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);const te=me(P,b),J=b.source;t.bindTexture(Q,P.__webglTexture,n.TEXTURE0+k);const Te=i.get(J);if(J.version!==Te.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const pe=tt.getPrimaries(tt.workingColorSpace),ve=b.colorSpace===Vn?null:tt.getPrimaries(b.colorSpace),Je=b.colorSpace===Vn||pe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let oe=_(b.image,!1,r.maxTextureSize);oe=ft(b,oe);const ye=a.convert(b.format,b.colorSpace),Ie=a.convert(b.type);let Fe=x(b.internalFormat,ye,Ie,b.colorSpace,b.isVideoTexture);K(Q,b);let be;const Ze=b.mipmaps,Xe=b.isVideoTexture!==!0,pt=Te.__version===void 0||te===!0,D=J.dataReady,he=A(b,oe);if(b.isDepthTexture)Fe=v(b.format===ji,b.type),pt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Fe,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Fe,oe.width,oe.height,0,ye,Ie,null));else if(b.isDataTexture)if(Ze.length>0){Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,he,Fe,Ze[0].width,Ze[0].height);for(let j=0,ee=Ze.length;j<ee;j++)be=Ze[j],Xe?D&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,be.width,be.height,ye,Ie,be.data):t.texImage2D(n.TEXTURE_2D,j,Fe,be.width,be.height,0,ye,Ie,be.data);b.generateMipmaps=!1}else Xe?(pt&&t.texStorage2D(n.TEXTURE_2D,he,Fe,oe.width,oe.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,ye,Ie,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,oe.width,oe.height,0,ye,Ie,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Fe,Ze[0].width,Ze[0].height,oe.depth);for(let j=0,ee=Ze.length;j<ee;j++)if(be=Ze[j],b.format!==dn)if(ye!==null)if(Xe){if(D)if(b.layerUpdates.size>0){const _e=Xl(be.width,be.height,b.format,b.type);for(const ge of b.layerUpdates){const Ve=be.data.subarray(ge*_e/be.data.BYTES_PER_ELEMENT,(ge+1)*_e/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,ge,be.width,be.height,1,ye,Ve)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,oe.depth,ye,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Fe,be.width,be.height,oe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,oe.depth,ye,Ie,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Fe,be.width,be.height,oe.depth,0,ye,Ie,be.data)}else{Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,he,Fe,Ze[0].width,Ze[0].height);for(let j=0,ee=Ze.length;j<ee;j++)be=Ze[j],b.format!==dn?ye!==null?Xe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?D&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,be.width,be.height,ye,Ie,be.data):t.texImage2D(n.TEXTURE_2D,j,Fe,be.width,be.height,0,ye,Ie,be.data)}else if(b.isDataArrayTexture)if(Xe){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Fe,oe.width,oe.height,oe.depth),D)if(b.layerUpdates.size>0){const j=Xl(oe.width,oe.height,b.format,b.type);for(const ee of b.layerUpdates){const _e=oe.data.subarray(ee*j/oe.data.BYTES_PER_ELEMENT,(ee+1)*j/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,ye,Ie,_e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Ie,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,oe.width,oe.height,oe.depth,0,ye,Ie,oe.data);else if(b.isData3DTexture)Xe?(pt&&t.texStorage3D(n.TEXTURE_3D,he,Fe,oe.width,oe.height,oe.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Ie,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,oe.width,oe.height,oe.depth,0,ye,Ie,oe.data);else if(b.isFramebufferTexture){if(pt)if(Xe)t.texStorage2D(n.TEXTURE_2D,he,Fe,oe.width,oe.height);else{let j=oe.width,ee=oe.height;for(let _e=0;_e<he;_e++)t.texImage2D(n.TEXTURE_2D,_e,Fe,j,ee,0,ye,Ie,null),j>>=1,ee>>=1}}else if(Ze.length>0){if(Xe&&pt){const j=Ae(Ze[0]);t.texStorage2D(n.TEXTURE_2D,he,Fe,j.width,j.height)}for(let j=0,ee=Ze.length;j<ee;j++)be=Ze[j],Xe?D&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ye,Ie,be):t.texImage2D(n.TEXTURE_2D,j,Fe,ye,Ie,be);b.generateMipmaps=!1}else if(Xe){if(pt){const j=Ae(oe);t.texStorage2D(n.TEXTURE_2D,he,Fe,j.width,j.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ie,oe)}else t.texImage2D(n.TEXTURE_2D,0,Fe,ye,Ie,oe);p(b)&&d(Q),Te.__version=J.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function $(P,b,k){if(b.image.length!==6)return;const Q=me(P,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);const J=i.get(te);if(te.version!==J.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const Te=tt.getPrimaries(tt.workingColorSpace),pe=b.colorSpace===Vn?null:tt.getPrimaries(b.colorSpace),ve=b.colorSpace===Vn||Te===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Je=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Je&&!oe?ye[ee]=_(b.image[ee],!0,r.maxCubemapSize):ye[ee]=oe?b.image[ee].image:b.image[ee],ye[ee]=ft(b,ye[ee]);const Ie=ye[0],Fe=a.convert(b.format,b.colorSpace),be=a.convert(b.type),Ze=x(b.internalFormat,Fe,be,b.colorSpace),Xe=b.isVideoTexture!==!0,pt=J.__version===void 0||Q===!0,D=te.dataReady;let he=A(b,Ie);K(n.TEXTURE_CUBE_MAP,b);let j;if(Je){Xe&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ze,Ie.width,Ie.height);for(let ee=0;ee<6;ee++){j=ye[ee].mipmaps;for(let _e=0;_e<j.length;_e++){const ge=j[_e];b.format!==dn?Fe!==null?Xe?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,ge.width,ge.height,Fe,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,Ze,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,ge.width,ge.height,Fe,be,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,Ze,ge.width,ge.height,0,Fe,be,ge.data)}}}else{if(j=b.mipmaps,Xe&&pt){j.length>0&&he++;const ee=Ae(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ze,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,Fe,be,ye[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,ye[ee].width,ye[ee].height,0,Fe,be,ye[ee].data);for(let _e=0;_e<j.length;_e++){const Ve=j[_e].image[ee].image;Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,Ve.width,Ve.height,Fe,be,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,Ze,Ve.width,Ve.height,0,Fe,be,Ve.data)}}else{Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Fe,be,ye[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,Fe,be,ye[ee]);for(let _e=0;_e<j.length;_e++){const ge=j[_e];Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,Fe,be,ge.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,Ze,Fe,be,ge.image[ee])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),J.__version=te.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function re(P,b,k,Q,te,J){const Te=a.convert(k.format,k.colorSpace),pe=a.convert(k.type),ve=x(k.internalFormat,Te,pe,k.colorSpace),Je=i.get(b),oe=i.get(k);if(oe.__renderTarget=b,!Je.__hasExternalTextures){const ye=Math.max(1,b.width>>J),Ie=Math.max(1,b.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,ve,ye,Ie,b.depth,0,Te,pe,null):t.texImage2D(te,J,ve,ye,Ie,0,Te,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),$e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,oe.__webglTexture,0,ze(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(P,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,J=v(b.stencilBuffer,te),Te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ze(b);$e(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,J,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,P)}else{const Q=b.textures;for(let te=0;te<Q.length;te++){const J=Q[te],Te=a.convert(J.format,J.colorSpace),pe=a.convert(J.type),ve=x(J.internalFormat,Te,pe,J.colorSpace),Je=ze(b);k&&$e(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,ve,b.width,b.height):$e(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,ve,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ve,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const te=Q.__webglTexture,J=ze(b);if(b.depthTexture.format===Vi)$e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(b.depthTexture.format===ji)$e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function xe(P){const b=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");se(b.__webglFramebuffer,P)}else if(k){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),ie(b.__webglDepthbuffer[Q],P,!1);else{const te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ie(b.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(P,b,k){const Q=i.get(P);b!==void 0&&re(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&xe(P)}function Ge(P){const b=P.texture,k=i.get(P),Q=i.get(b);P.addEventListener("dispose",T);const te=P.textures,J=P.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,s.memory.textures++),J){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let ve=0;ve<b.mipmaps.length;ve++)k.__webglFramebuffer[pe][ve]=n.createFramebuffer()}else k.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)k.__webglFramebuffer[pe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Te)for(let pe=0,ve=te.length;pe<ve;pe++){const Je=i.get(te[pe]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),s.memory.textures++)}if(P.samples>0&&$e(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){const ve=te[pe];k.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);const Je=a.convert(ve.format,ve.colorSpace),oe=a.convert(ve.type),ye=x(ve.internalFormat,Je,oe,ve.colorSpace,P.isXRRenderTarget===!0),Ie=ze(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,ye,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),K(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)re(k.__webglFramebuffer[pe][ve],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else re(k.__webglFramebuffer[pe],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,ve=te.length;pe<ve;pe++){const Je=te[pe],oe=i.get(Je);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),K(n.TEXTURE_2D,Je),re(k.__webglFramebuffer,P,Je,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),p(Je)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),K(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)re(k.__webglFramebuffer[ve],P,b,n.COLOR_ATTACHMENT0,pe,ve);else re(k.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,pe,0);p(b)&&d(pe),t.unbindTexture()}P.depthBuffer&&xe(P)}function Le(P){const b=P.textures;for(let k=0,Q=b.length;k<Q;k++){const te=b[k];if(p(te)){const J=S(P),Te=i.get(te).__webglTexture;t.bindTexture(J,Te),d(J),t.unbindTexture()}}}const at=[],U=[];function lt(P){if(P.samples>0){if($e(P)===!1){const b=P.textures,k=P.width,Q=P.height;let te=n.COLOR_BUFFER_BIT;const J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(P),pe=b.length>1;if(pe)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Je=i.get(b[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,k,Q,0,0,k,Q,te,n.NEAREST),l===!0&&(at.length=0,U.length=0,at.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(at.push(J),U.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Je=i.get(b[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ze(P){return Math.min(r.maxSamples,P.samples)}function $e(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(P){const b=s.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function ft(P,b){const k=P.colorSpace,Q=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ki&&k!==Vn&&(tt.getTransfer(k)===ct?(Q!==dn||te!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=$e}function lg(n,e){function t(i,r=Vn){let a;const s=tt.getTransfer(r);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.BYTE;if(i===su)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Bo)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===gn)return n.FLOAT;if(i===Pr)return n.HALF_FLOAT;if(i===lu)return n.ALPHA;if(i===cu)return n.RGB;if(i===dn)return n.RGBA;if(i===uu)return n.LUMINANCE;if(i===du)return n.LUMINANCE_ALPHA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Go)return n.RED;if(i===Vo)return n.RED_INTEGER;if(i===hu)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===Ta||i===wa||i===Ra||i===Ca)if(s===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===so||i===oo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===so)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lo||i===co||i===uo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===lo||i===co)return s===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===uo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ho||i===fo||i===po||i===mo||i===go||i===_o||i===xo||i===Mo||i===vo||i===So||i===yo||i===bo||i===Eo||i===Ao)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ho)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===po)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===go)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===So)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pa||i===To||i===wo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Pa)return s===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===Ro||i===Co||i===Po)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Pa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$i?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const cg={type:"move"};class Ls{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new zt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wt({vertexShader:ug,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new $a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Ji{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null;const _=new hg,p=t.getContextAttributes();let d=null,S=null;const x=[],v=[],A=new He;let w=null;const T=new Kt;T.viewport=new ht;const C=new Kt;C.viewport=new ht;const M=[T,C],y=new Lh;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=x[V];return $===void 0&&($=new Ls,x[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=x[V];return $===void 0&&($=new Ls,x[V]=$),$.getGripSpace()},this.getHand=function(V){let $=x[V];return $===void 0&&($=new Ls,x[V]=$),$.getHandSpace()};function N(V){const $=v.indexOf(V.inputSource);if($===-1)return;const re=x[$];re!==void 0&&(re.update(V.inputSource,V.frame,c||s),re.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",z);for(let V=0;V<x.length;V++){const $=v[V];$!==null&&(v[V]=null,x[V].disconnect($))}R=null,L=null,_.reset(),e.setRenderTarget(d),m=null,f=null,h=null,r=null,S=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",G),r.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let re=null,ie=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?ji:Vi,ie=p.stencil?$i:di);const xe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new hi(f.textureWidth,f.textureHeight,{format:dn,type:Dn,depthTexture:new wu(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new hi(m.framebufferWidth,m.framebufferHeight,{format:dn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(V){for(let $=0;$<V.removed.length;$++){const re=V.removed[$],ie=v.indexOf(re);ie>=0&&(v[ie]=null,x[ie].disconnect(re))}for(let $=0;$<V.added.length;$++){const re=V.added[$];let ie=v.indexOf(re);if(ie===-1){for(let xe=0;xe<x.length;xe++)if(xe>=v.length){v.push(re),ie=xe;break}else if(v[xe]===null){v[xe]=re,ie=xe;break}if(ie===-1)break}const se=x[ie];se&&se.connect(re)}}const W=new I,Z=new I;function H(V,$,re){W.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(re.matrixWorld);const ie=W.distanceTo(Z),se=$.projectionMatrix.elements,xe=re.projectionMatrix.elements,Ce=se[14]/(se[10]-1),Ge=se[14]/(se[10]+1),Le=(se[9]+1)/se[5],at=(se[9]-1)/se[5],U=(se[8]-1)/se[0],lt=(xe[8]+1)/xe[0],ze=Ce*U,$e=Ce*lt,we=ie/(-U+lt),ft=we*-U;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ft),V.translateZ(we),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),se[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Ae=Ce+we,P=Ge+we,b=ze-ft,k=$e+(ie-ft),Q=Le*Ge/P*Ae,te=at*Ge/P*Ae;V.projectionMatrix.makePerspective(b,k,Q,te,Ae,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ne(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,re=V.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(re=_.depthFar)),y.near=C.near=T.near=$,y.far=C.far=T.far=re,(R!==y.near||L!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,L=y.far),T.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const ie=V.parent,se=y.cameras;ne(y,ie);for(let xe=0;xe<se.length;xe++)ne(se[xe],ie);se.length===2?H(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),le(V,y,ie)};function le(V,$,re){re===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(re.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Io*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let X=null;function K(V,$){if(u=$.getViewerPose(c||s),g=$,u!==null){const re=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ie=!1;re.length!==y.cameras.length&&(y.cameras.length=0,ie=!0);for(let xe=0;xe<re.length;xe++){const Ce=re[xe];let Ge=null;if(m!==null)Ge=m.getViewport(Ce);else{const at=h.getViewSubImage(f,Ce);Ge=at.viewport,xe===0&&(e.setRenderTargetTextures(S,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(S))}let Le=M[xe];Le===void 0&&(Le=new Kt,Le.layers.enable(xe),Le.viewport=new ht,M[xe]=Le),Le.matrix.fromArray(Ce.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ce.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),xe===0&&(y.matrix.copy(Le.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ie===!0&&y.cameras.push(Le)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")){const xe=h.getDepthInformation(re[0]);xe&&xe.isValid&&xe.texture&&_.init(e,xe,r.renderState)}}for(let re=0;re<x.length;re++){const ie=v[re],se=x[re];ie!==null&&se!==void 0&&se.update(ie,$,c||s)}X&&X(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const me=new Cu;me.setAnimationLoop(K),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}}const ri=new xn,pg=new ot;function mg(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,bu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,S,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),h(p,d)):d.isMeshPhongMaterial?(a(p,d),u(p,d)):d.isMeshStandardMaterial?(a(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(a(p,d),g(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),_(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,S,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Yt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Yt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const S=e.get(d),x=S.envMap,v=S.envMapRotation;x&&(p.envMap.value=x,ri.copy(v),ri.x*=-1,ri.y*=-1,ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),p.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(ri)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,S,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=x*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gg(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;i.uniformBlockBinding(S,v)}function c(S,x){let v=r[S.id];v===void 0&&(g(S),v=u(S),r[S.id]=v,S.addEventListener("dispose",p));const A=x.program;i.updateUBOMapping(S,A);const w=e.render.frame;a[S.id]!==w&&(f(S),a[S.id]=w)}function u(S){const x=h();S.__bindingPointIndex=x;const v=n.createBuffer(),A=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function h(){for(let S=0;S<o;S++)if(s.indexOf(S)===-1)return s.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const x=r[S.id],v=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=v.length;w<T;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=C.length;M<y;M++){const R=C[M];if(m(R,w,M,A)===!0){const L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let z=0;z<N.length;z++){const W=N[z],Z=_(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,x,v,A){const w=S.value,T=x+"_"+v;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const C=A[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){const x=S.uniforms;let v=0;const A=16;for(let T=0,C=x.length;T<C;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,R=M.length;y<R;y++){const L=M[y],N=Array.isArray(L.value)?L.value:[L.value];for(let G=0,z=N.length;G<z;G++){const W=N[G],Z=_(W),H=v%A,ne=H%Z.boundary,le=H+ne;v+=ne,le!==0&&A-le<Z.storage&&(v+=A-le),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Z.storage}}}const w=v%A;return w>0&&(v+=A-w),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function p(S){const x=S.target;x.removeEventListener("dispose",p);const v=s.indexOf(x.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete a[x.id]}function d(){for(const S in r)n.deleteBuffer(r[S]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}class _g{constructor(e={}){const{canvas:t=$d(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=qn,this.toneMappingExposure=1;const v=this;let A=!1,w=0,T=0,C=null,M=-1,y=null;const R=new ht,L=new ht;let N=null;const G=new ke(0);let z=0,W=t.width,Z=t.height,H=1,ne=null,le=null;const X=new ht(0,0,W,Z),K=new ht(0,0,W,Z);let me=!1;const V=new $o;let $=!1,re=!1;this.transmissionResolutionScale=1;const ie=new ot,se=new ot,xe=new I,Ce=new ht,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function at(){return C===null?H:1}let U=i;function lt(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zo}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const F="webgl2";if(U=lt(F,E),U===null)throw lt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,$e,we,ft,Ae,P,b,k,Q,te,J,Te,pe,ve,Je,oe,ye,Ie,Fe,be,Ze,Xe,pt,D;function he(){ze=new Tm(U),ze.init(),Xe=new lg(U,ze),$e=new vm(U,ze,e,Xe),we=new sg(U,ze),$e.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ft=new Cm(U),Ae=new q0,P=new og(U,ze,we,Ae,$e,Xe,ft),b=new ym(v),k=new Am(v),Q=new Nh(U),pt=new xm(U,Q),te=new wm(U,Q,ft,pt),J=new Um(U,te,Q,ft),Fe=new Pm(U,$e,P),oe=new Sm(Ae),Te=new Y0(v,b,k,ze,$e,pt,oe),pe=new mg(v,Ae),ve=new j0,Je=new tg(ze),Ie=new _m(v,b,k,we,J,m,l),ye=new rg(v,J,$e),D=new gg(U,ft,$e,we),be=new Mm(U,ze,ft),Ze=new Rm(U,ze,ft),ft.programs=Te.programs,v.capabilities=$e,v.extensions=ze,v.properties=Ae,v.renderLists=ve,v.shadowMap=ye,v.state=we,v.info=ft}he();const j=new fg(v,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(W,Z,!1))},this.getSize=function(E){return E.set(W,Z)},this.setSize=function(E,F,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Z=F,t.width=Math.floor(E*H),t.height=Math.floor(F*H),Y===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(W*H,Z*H).floor()},this.setDrawingBufferSize=function(E,F,Y){W=E,Z=F,H=Y,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(X)},this.setViewport=function(E,F,Y,q){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,F,Y,q),we.viewport(R.copy(X).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,F,Y,q){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,F,Y,q),we.scissor(L.copy(K).multiplyScalar(H).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(E){we.setScissorTest(me=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(E=!0,F=!0,Y=!0){let q=0;if(E){let O=!1;if(C!==null){const ae=C.texture.format;O=ae===Xo||ae===Wo||ae===Vo}if(O){const ae=C.texture.type,fe=ae===Dn||ae===di||ae===Rr||ae===$i||ae===Ho||ae===ko,Me=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Oe=Me.r,Be=Me.g,Pe=Me.b;fe?(g[0]=Oe,g[1]=Be,g[2]=Pe,g[3]=Ee,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Oe,_[1]=Be,_[2]=Pe,_[3]=Ee,U.clearBufferiv(U.COLOR,0,_))}else q|=U.COLOR_BUFFER_BIT}F&&(q|=U.DEPTH_BUFFER_BIT),Y&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ie.dispose(),ve.dispose(),Je.dispose(),Ae.dispose(),b.dispose(),k.dispose(),J.dispose(),pt.dispose(),D.dispose(),Te.dispose(),j.dispose(),j.removeEventListener("sessionstart",nl),j.removeEventListener("sessionend",il),Zn.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=ft.autoReset,F=ye.enabled,Y=ye.autoUpdate,q=ye.needsUpdate,O=ye.type;he(),ft.autoReset=E,ye.enabled=F,ye.autoUpdate=Y,ye.needsUpdate=q,ye.type=O}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ve(E){const F=E.target;F.removeEventListener("dispose",Ve),Mt(F)}function Mt(E){Dt(E),Ae.remove(E)}function Dt(E){const F=Ae.get(E).programs;F!==void 0&&(F.forEach(function(Y){Te.releaseProgram(Y)}),E.isShaderMaterial&&Te.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,q,O,ae){F===null&&(F=Ge);const fe=O.isMesh&&O.matrixWorld.determinant()<0,Me=ed(E,F,Y,q,O);we.setMaterial(q,fe);let Ee=Y.index,Oe=1;if(q.wireframe===!0){if(Ee=te.getWireframeAttribute(Y),Ee===void 0)return;Oe=2}const Be=Y.drawRange,Pe=Y.attributes.position;let Qe=Be.start*Oe,nt=(Be.start+Be.count)*Oe;ae!==null&&(Qe=Math.max(Qe,ae.start*Oe),nt=Math.min(nt,(ae.start+ae.count)*Oe)),Ee!==null?(Qe=Math.max(Qe,0),nt=Math.min(nt,Ee.count)):Pe!=null&&(Qe=Math.max(Qe,0),nt=Math.min(nt,Pe.count));const bt=nt-Qe;if(bt<0||bt===1/0)return;pt.setup(O,q,Me,Y,Ee);let vt,et=be;if(Ee!==null&&(vt=Q.get(Ee),et=Ze,et.setIndex(vt)),O.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*at()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(O.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),we.setLineWidth(Ue*at()),O.isLineSegments?et.setMode(U.LINES):O.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else O.isPoints?et.setMode(U.POINTS):O.isSprite&&et.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ue=O._multiDrawStarts,Ut=O._multiDrawCounts,it=O._multiDrawCount,rn=Ee?Q.get(Ee).bytesPerElement:1,gi=Ae.get(q).currentProgram.getUniforms();for(let qt=0;qt<it;qt++)gi.setValue(U,"_gl_DrawID",qt),et.render(Ue[qt]/rn,Ut[qt])}else if(O.isInstancedMesh)et.renderInstances(Qe,bt,O.count);else if(Y.isInstancedBufferGeometry){const Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Ue);et.renderInstances(Qe,bt,Ut)}else et.render(Qe,bt)};function st(E,F,Y){E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,zr(E,F,Y),E.side=Ln,E.needsUpdate=!0,zr(E,F,Y),E.side=yt):zr(E,F,Y)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),d=Je.get(Y),d.init(F),x.push(d),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),E!==Y&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ae=O.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const Me=ae[fe];st(Me,Y,O),q.add(Me)}else st(ae,Y,O),q.add(ae)}),x.pop(),d=null,q},this.compileAsync=function(E,F,Y=null){const q=this.compile(E,F,Y);return new Promise(O=>{function ae(){if(q.forEach(function(fe){Ae.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){O(E);return}setTimeout(ae,10)}ze.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let nn=null;function Mn(E){nn&&nn(E)}function nl(){Zn.stop()}function il(){Zn.start()}const Zn=new Cu;Zn.setAnimationLoop(Mn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(E){nn=E,j.setAnimationLoop(E),E===null?Zn.stop():Zn.start()},j.addEventListener("sessionstart",nl),j.addEventListener("sessionend",il),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,C),d=Je.get(E,x.length),d.init(F),x.push(d),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(se),re=this.localClippingEnabled,$=oe.init(this.clippingPlanes,re),p=ve.get(E,S.length),p.init(),S.push(p),j.enabled===!0&&j.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&Ja(ae,F,-1/0,v.sortObjects)}Ja(E,F,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ne,le),Le=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Le&&Ie.addToRenderList(p,E),this.info.render.frame++,$===!0&&oe.beginShadows();const Y=d.state.shadowsArray;ye.render(Y,E,F),$===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,O=p.transmissive;if(d.setupLights(),F.isArrayCamera){const ae=F.cameras;if(O.length>0)for(let fe=0,Me=ae.length;fe<Me;fe++){const Ee=ae[fe];al(q,O,E,Ee)}Le&&Ie.render(E);for(let fe=0,Me=ae.length;fe<Me;fe++){const Ee=ae[fe];rl(p,E,Ee,Ee.viewport)}}else O.length>0&&al(q,O,E,F),Le&&Ie.render(E),rl(p,E,F);C!==null&&T===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,F),pt.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(d=x[x.length-1],$===!0&&oe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Ja(E,F,Y,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){q&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);const fe=J.update(E),Me=E.material;Me.visible&&p.push(E,fe,Me,Y,Ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const fe=J.update(E),Me=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ce.copy(fe.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(Me)){const Ee=fe.groups;for(let Oe=0,Be=Ee.length;Oe<Be;Oe++){const Pe=Ee[Oe],Qe=Me[Pe.materialIndex];Qe&&Qe.visible&&p.push(E,fe,Qe,Y,Ce.z,Pe)}}else Me.visible&&p.push(E,fe,Me,Y,Ce.z,null)}}const ae=E.children;for(let fe=0,Me=ae.length;fe<Me;fe++)Ja(ae[fe],F,Y,q)}function rl(E,F,Y,q){const O=E.opaque,ae=E.transmissive,fe=E.transparent;d.setupLightsView(Y),$===!0&&oe.setGlobalState(v.clippingPlanes,Y),q&&we.viewport(R.copy(q)),O.length>0&&Or(O,F,Y),ae.length>0&&Or(ae,F,Y),fe.length>0&&Or(fe,F,Y),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function al(E,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new hi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Pr:Dn,minFilter:ci,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ae=d.state.transmissionRenderTarget[q.id],fe=q.viewport||R;ae.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);const Me=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(G),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Ie.render(Y);const Ee=v.toneMapping;v.toneMapping=qn;const Oe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),$===!0&&oe.setGlobalState(v.clippingPlanes,q),Or(E,Y,q),P.updateMultisampleRenderTarget(ae),P.updateRenderTargetMipmap(ae),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Pe=0,Qe=F.length;Pe<Qe;Pe++){const nt=F[Pe],bt=nt.object,vt=nt.geometry,et=nt.material,Ue=nt.group;if(et.side===yt&&bt.layers.test(q.layers)){const Ut=et.side;et.side=Yt,et.needsUpdate=!0,sl(bt,Y,q,vt,et,Ue),et.side=Ut,et.needsUpdate=!0,Be=!0}}Be===!0&&(P.updateMultisampleRenderTarget(ae),P.updateRenderTargetMipmap(ae))}v.setRenderTarget(Me),v.setClearColor(G,z),Oe!==void 0&&(q.viewport=Oe),v.toneMapping=Ee}function Or(E,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ae=E.length;O<ae;O++){const fe=E[O],Me=fe.object,Ee=fe.geometry,Oe=q===null?fe.material:q,Be=fe.group;Me.layers.test(Y.layers)&&sl(Me,F,Y,Ee,Oe,Be)}}function sl(E,F,Y,q,O,ae){E.onBeforeRender(v,F,Y,q,O,ae),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,F,Y,q,E,ae),O.transparent===!0&&O.side===yt&&O.forceSinglePass===!1?(O.side=Yt,O.needsUpdate=!0,v.renderBufferDirect(Y,F,q,O,E,ae),O.side=Ln,O.needsUpdate=!0,v.renderBufferDirect(Y,F,q,O,E,ae),O.side=yt):v.renderBufferDirect(Y,F,q,O,E,ae),E.onAfterRender(v,F,Y,q,O,ae)}function zr(E,F,Y){F.isScene!==!0&&(F=Ge);const q=Ae.get(E),O=d.state.lights,ae=d.state.shadowsArray,fe=O.state.version,Me=Te.getParameters(E,O.state,ae,F,Y),Ee=Te.getProgramCacheKey(Me);let Oe=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?k:b).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Ve),Oe=new Map,q.programs=Oe);let Be=Oe.get(Ee);if(Be!==void 0){if(q.currentProgram===Be&&q.lightsStateVersion===fe)return ll(E,Me),Be}else Me.uniforms=Te.getUniforms(E),E.onBeforeCompile(Me,v),Be=Te.acquireProgram(Me,Ee),Oe.set(Ee,Be),q.uniforms=Me.uniforms;const Pe=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),ll(E,Me),q.needsLights=nd(E),q.lightsStateVersion=fe,q.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Be,q.uniformsList=null,Be}function ol(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Ua.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ll(E,F){const Y=Ae.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function ed(E,F,Y,q,O){F.isScene!==!0&&(F=Ge),P.resetTextureUnits();const ae=F.fog,fe=q.isMeshStandardMaterial?F.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ki,Ee=(q.isMeshStandardMaterial?k:b).get(q.envMap||fe),Oe=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Be=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,nt=!!Y.morphAttributes.color;let bt=qn;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=v.toneMapping);const vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,et=vt!==void 0?vt.length:0,Ue=Ae.get(q),Ut=d.state.lights;if($===!0&&(re===!0||E!==y)){const Bt=E===y&&q.id===M;oe.setState(q,E,Bt)}let it=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ut.state.version||Ue.outputColorSpace!==Me||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==Ee||q.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==Be||Ue.morphTargets!==Pe||Ue.morphNormals!==Qe||Ue.morphColors!==nt||Ue.toneMapping!==bt||Ue.morphTargetsCount!==et)&&(it=!0):(it=!0,Ue.__version=q.version);let rn=Ue.currentProgram;it===!0&&(rn=zr(q,F,O));let gi=!1,qt=!1,ir=!1;const _t=rn.getUniforms(),Jt=Ue.uniforms;if(we.useProgram(rn.program)&&(gi=!0,qt=!0,ir=!0),q.id!==M&&(M=q.id,qt=!0),gi||y!==E){we.buffers.depth.getReversed()?(ie.copy(E.projectionMatrix),Kd(ie),Zd(ie),_t.setValue(U,"projectionMatrix",ie)):_t.setValue(U,"projectionMatrix",E.projectionMatrix),_t.setValue(U,"viewMatrix",E.matrixWorldInverse);const Vt=_t.map.cameraPosition;Vt!==void 0&&Vt.setValue(U,xe.setFromMatrixPosition(E.matrixWorld)),$e.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,qt=!0,ir=!0)}if(O.isSkinnedMesh){_t.setOptional(U,O,"bindMatrix"),_t.setOptional(U,O,"bindMatrixInverse");const Bt=O.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(U,"boneTexture",Bt.boneTexture,P))}O.isBatchedMesh&&(_t.setOptional(U,O,"batchingTexture"),_t.setValue(U,"batchingTexture",O._matricesTexture,P),_t.setOptional(U,O,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",O._indirectTexture,P),_t.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",O._colorsTexture,P));const Qt=Y.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&Fe.update(O,Y,rn),(qt||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,_t.setValue(U,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Jt.envMap.value=Ee,Jt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),qt&&(_t.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&td(Jt,ir),ae&&q.fog===!0&&pe.refreshFogUniforms(Jt,ae),pe.refreshMaterialUniforms(Jt,q,H,Z,d.state.transmissionRenderTarget[E.id]),Ua.upload(U,ol(Ue),Jt,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ua.upload(U,ol(Ue),Jt,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(U,"center",O.center),_t.setValue(U,"modelViewMatrix",O.modelViewMatrix),_t.setValue(U,"normalMatrix",O.normalMatrix),_t.setValue(U,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Bt=q.uniformsGroups;for(let Vt=0,Qa=Bt.length;Vt<Qa;Vt++){const Jn=Bt[Vt];D.update(Jn,rn),D.bind(Jn,rn)}}return rn}function td(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function nd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,F,Y){Ae.get(E.texture).__webglTexture=F,Ae.get(E.depthTexture).__webglTexture=Y;const q=Ae.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const Y=Ae.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const id=U.createFramebuffer();this.setRenderTarget=function(E,F=0,Y=0){C=E,w=F,T=Y;let q=!0,O=null,ae=!1,fe=!1;if(E){const Ee=Ae.get(E);if(Ee.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Ee.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Ee.__hasExternalTextures)P.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(Ee.__boundDepthTexture!==Pe){if(Pe!==null&&Ae.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(fe=!0);const Be=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?O=Be[F][Y]:O=Be[F],ae=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?O=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[Y]:O=Be,R.copy(E.viewport),L.copy(E.scissor),N=E.scissorTest}else R.copy(X).multiplyScalar(H).floor(),L.copy(K).multiplyScalar(H).floor(),N=me;if(Y!==0&&(O=id),we.bindFramebuffer(U.FRAMEBUFFER,O)&&q&&we.drawBuffers(E,O),we.viewport(R),we.scissor(L),we.setScissorTest(N),ae){const Ee=Ae.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,Y)}else if(fe){const Ee=Ae.get(E.texture),Oe=F;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,Y,Oe)}else if(E!==null&&Y!==0){const Ee=Ae.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(E,F,Y,q,O,ae,fe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){we.bindFramebuffer(U.FRAMEBUFFER,Me);try{const Ee=E.texture,Oe=Ee.format,Be=Ee.type;if(!$e.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O&&U.readPixels(F,Y,q,O,Xe.convert(Oe),Xe.convert(Be),ae)}finally{const Ee=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,q,O,ae,fe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){const Ee=E.texture,Oe=Ee.format,Be=Ee.type;if(!$e.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O){we.bindFramebuffer(U.FRAMEBUFFER,Me);const Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,ae.byteLength,U.STREAM_READ),U.readPixels(F,Y,q,O,Xe.convert(Oe),Xe.convert(Be),0);const Qe=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Qe);const nt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jd(U,nt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ae),U.deleteBuffer(Pe),U.deleteSync(nt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,Y=0){E.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-Y),O=Math.floor(E.image.width*q),ae=Math.floor(E.image.height*q),fe=F!==null?F.x:0,Me=F!==null?F.y:0;P.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,fe,Me,O,ae),we.unbindTexture()};const rd=U.createFramebuffer(),ad=U.createFramebuffer();this.copyTextureToTexture=function(E,F,Y=null,q=null,O=0,ae=null){E.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],F=arguments[2],ae=arguments[3]||0,Y=null),ae===null&&(O!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=O,O=0):ae=0);let fe,Me,Ee,Oe,Be,Pe,Qe,nt,bt;const vt=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(Y!==null)fe=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,Be=Y.min.y,Pe=Y.isBox3?Y.min.z:0;else{const Qt=Math.pow(2,-O);fe=Math.floor(vt.width*Qt),Me=Math.floor(vt.height*Qt),E.isDataArrayTexture?Ee=vt.depth:E.isData3DTexture?Ee=Math.floor(vt.depth*Qt):Ee=1,Oe=0,Be=0,Pe=0}q!==null?(Qe=q.x,nt=q.y,bt=q.z):(Qe=0,nt=0,bt=0);const et=Xe.convert(F.format),Ue=Xe.convert(F.type);let Ut;F.isData3DTexture?(P.setTexture3D(F,0),Ut=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ut=U.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ut=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const it=U.getParameter(U.UNPACK_ROW_LENGTH),rn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gi=U.getParameter(U.UNPACK_SKIP_PIXELS),qt=U.getParameter(U.UNPACK_SKIP_ROWS),ir=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pe);const _t=E.isDataArrayTexture||E.isData3DTexture,Jt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Qt=Ae.get(E),Bt=Ae.get(F),Vt=Ae.get(Qt.__renderTarget),Qa=Ae.get(Bt.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,Vt.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Jn=0;Jn<Ee;Jn++)_t&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,O,Pe+Jn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(F).__webglTexture,ae,bt+Jn)),U.blitFramebuffer(Oe,Be,fe,Me,Qe,nt,fe,Me,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Ae.has(E)){const Qt=Ae.get(E),Bt=Ae.get(F);we.bindFramebuffer(U.READ_FRAMEBUFFER,rd),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,ad);for(let Vt=0;Vt<Ee;Vt++)_t?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,O,Pe+Vt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,O),Jt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,ae,bt+Vt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,ae),O!==0?U.blitFramebuffer(Oe,Be,fe,Me,Qe,nt,fe,Me,U.COLOR_BUFFER_BIT,U.NEAREST):Jt?U.copyTexSubImage3D(Ut,ae,Qe,nt,bt+Vt,Oe,Be,fe,Me):U.copyTexSubImage2D(Ut,ae,Qe,nt,Oe,Be,fe,Me);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ut,ae,Qe,nt,bt,fe,Me,Ee,et,Ue,vt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,ae,Qe,nt,bt,fe,Me,Ee,et,vt.data):U.texSubImage3D(Ut,ae,Qe,nt,bt,fe,Me,Ee,et,Ue,vt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ae,Qe,nt,fe,Me,et,Ue,vt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ae,Qe,nt,vt.width,vt.height,et,vt.data):U.texSubImage2D(U.TEXTURE_2D,ae,Qe,nt,fe,Me,et,Ue,vt);U.pixelStorei(U.UNPACK_ROW_LENGTH,it),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gi),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ir),ae===0&&F.generateMipmaps&&U.generateMipmap(Ut),we.unbindTexture()},this.copyTextureToTexture3D=function(E,F,Y=null,q=null,O=0){return E.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,Y,q,O)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,we.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}var Re=(n=>(n.Stable="stable",n.Perturbed="perturbed",n.Ruptured="ruptured",n.Collided="collided",n))(Re||{}),Ne=(n=>(n.Earth="earth",n.Inner="inner",n.Solar="solar",n))(Ne||{}),rt=(n=>(n.Days="days",n.Months="months",n.Years="years",n.Decades="decades",n))(rt||{}),Lt=(n=>(n.Normal="normal",n.IceAge="ice_age",n.HotEarth="hot_earth",n.Winter="winter",n))(Lt||{}),De=(n=>(n.Info="info",n.Warn="warn",n.Danger="danger",n))(De||{}),Tr=(n=>(n.Climate="climate",n.Orbit="orbit",n.Planets="planets",n.Sky="sky",n))(Tr||{}),Ia=(n=>(n.Mars="mars",n.Earth="earth",n.Super="super",n))(Ia||{}),de=(n=>(n.MainSequence="main_sequence",n.Subgiant="subgiant",n.RedGiant="red_giant",n.PlanetaryNebula="planetary_nebula",n.WhiteDwarf="white_dwarf",n.BlackHole="black_hole",n))(de||{});const ui=Object.freeze([Object.freeze({name:"Mercurio",au:.39,periodDays:87.97,visualRadius:.72,colorHex:11051678,initialAngle:.9,massEarthUnits:.055,isInnerNBody:!0}),Object.freeze({name:"Venus",au:.72,periodDays:224.7,visualRadius:1.25,colorHex:16569165,initialAngle:2.4,massEarthUnits:.815,isInnerNBody:!0}),Object.freeze({name:"Marte",au:1.52,periodDays:686.98,visualRadius:.92,colorHex:16347926,initialAngle:-.7,massEarthUnits:.107,isInnerNBody:!0}),Object.freeze({name:"Júpiter",au:2.85,periodDays:4332.59,visualRadius:3.85,colorHex:14251782,initialAngle:1.1,massEarthUnits:317.8,isInnerNBody:!1}),Object.freeze({name:"Saturno",au:4.15,periodDays:10759.22,visualRadius:3.15,colorHex:15381256,initialAngle:-2.1,massEarthUnits:95.16,isInnerNBody:!1,hasRings:!0})]),nr=Object.freeze({[Lt.Normal]:Object.freeze({label:"Equilibrio",thermalForcingK:0,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[Lt.IceAge]:Object.freeze({label:"Era de Hielo",thermalForcingK:-19.5,atmosphereMultiplier:1,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[Lt.HotEarth]:Object.freeze({label:"Tierra Caliente",thermalForcingK:42,atmosphereMultiplier:1.35,decayYears:null,dustAlbedoBoost:0,visualDustIntensity:0}),[Lt.Winter]:Object.freeze({label:"Invierno Global",thermalForcingK:-34,atmosphereMultiplier:1,decayYears:5,dustAlbedoBoost:.28,visualDustIntensity:1})}),xg=Object.freeze({[Ia.Mars]:Object.freeze({mass:.11,radius:.53}),[Ia.Earth]:Object.freeze({mass:1,radius:1}),[Ia.Super]:Object.freeze({mass:4.5,radius:1.55})}),Mg=Object.freeze({[Ne.Earth]:Object.freeze({computeTargetDistance:(n,e)=>Math.max(20,n*e*2.5)}),[Ne.Inner]:Object.freeze({computeTargetDistance:()=>235}),[Ne.Solar]:Object.freeze({computeTargetDistance:()=>540})}),vg=Object.freeze({[rt.Days]:Object.freeze({baseDaysPerSecond:5,isFastForward:!1}),[rt.Months]:Object.freeze({baseDaysPerSecond:30,isFastForward:!1}),[rt.Years]:Object.freeze({baseDaysPerSecond:365.25,isFastForward:!0}),[rt.Decades]:Object.freeze({baseDaysPerSecond:1826.25,isFastForward:!0})}),Du=Object.freeze([Object.freeze({id:"moon_impact",tag:"Impacto",title:"¿Y si la Luna cae a la Tierra?",description:"Lanza la Luna contra la Tierra y observa nacer un planeta de magma con anillo.",cameraMode:Ne.Earth,timeScale:rt.Days,speedMultiplier:1,launchCollision:!0}),Object.freeze({id:"dying_sun",tag:"Estrella",title:"¿Y si el Sol muere?",description:"Observa 500 años de Gigante Roja, Nebulosa Planetaria y Enana Blanca en todo el sistema.",cameraMode:Ne.Inner,timeScale:rt.Decades,speedMultiplier:2,startSolarDeath:!0}),Object.freeze({id:"intruder_star",tag:"Caos N-Cuerpos",title:"¿Y si pasa una estrella intrusa?",description:"Una estrella de 0.75 M☉ cruza el sistema y desordena las órbitas de todos los planetas.",cameraMode:Ne.Solar,timeScale:rt.Months,speedMultiplier:1.5,launchIntruderStar:!0}),Object.freeze({id:"black_hole_sun",tag:"Gravedad",title:"¿Y si el Sol fuera un Agujero Negro?",description:"Colapsa el Sol a 1 M☉: ninguna órbita cambia, pero la luz se apaga y todo se congela.",cameraMode:Ne.Inner,timeScale:rt.Years,speedMultiplier:1.5,collapseToBlackHole:!0}),Object.freeze({id:"dino_asteroid",tag:"Extinción",title:"¿Y si cae el asteroide de los dinosaurios?",description:"Un asteroide de 10 km (Chicxulub) golpea la Tierra: invierno de hollín, extinción parcial y recuperación en décadas.",cameraMode:Ne.Earth,timeScale:rt.Days,speedMultiplier:1,launchDinoAsteroid:!0}),Object.freeze({id:"solar_storm",tag:"Magnetosfera",title:"¿Y si llega una Tormenta Solar?",description:"Una eyección solar viaja hasta la Tierra: observa el escudo magnético desviarla y encender auroras boreales.",cameraMode:Ne.Earth,timeScale:rt.Days,speedMultiplier:.6,launchSolarStorm:!0}),Object.freeze({id:"lose_moon",tag:"Órbita",title:"¿Y si perdemos la Luna?",description:"Aleja la Luna al límite de Hill hasta que el Sol la arranque de su órbita.",cameraMode:Ne.Earth,timeScale:rt.Months,speedMultiplier:1.4,moonDistanceDL:3.25}),Object.freeze({id:"venus_orbit",tag:"Calor",title:"¿Y si orbitáramos como Venus?",description:"Acerca la Tierra a 0.72 UA: hierven los océanos y puede perturbar a Venus.",cameraMode:Ne.Earth,timeScale:rt.Years,speedMultiplier:1.2,sunDistanceAU:.72}),Object.freeze({id:"rogue_earth",tag:"Escape",title:"¿Y si salimos del Sistema Solar?",description:"Expulsa la Tierra al espacio interestelar y mira cómo se congela sin Sol.",cameraMode:Ne.Inner,timeScale:rt.Years,speedMultiplier:1,ejectSolar:!0}),Object.freeze({id:"ice_age",tag:"Clima",title:"¿Y si vuelve la Era de Hielo?",description:"Activa el enfriamiento global y observa cómo el hielo avanza hacia el ecuador.",cameraMode:Ne.Earth,timeScale:rt.Years,speedMultiplier:1.4,climateScenario:Lt.IceAge}),Object.freeze({id:"super_earth",tag:"Gravedad",title:"¿Y si la Tierra fuera una Supertierra?",description:"Multiplica la masa a 4.5 M⊕ para ver una atmósfera densa y órbitas rápidas.",cameraMode:Ne.Earth,timeScale:rt.Days,speedMultiplier:1,earthMass:4.5,earthRadius:1.55})]),ce=Object.freeze({LUNAR_DISTANCE_KM:384400,ASTRONOMICAL_UNIT_KM:149597870,EARTH_RADIUS_KM:6371,MOON_RADIUS_KM:1737.4,MOON_MASS_IN_EARTH_MASSES:1/81.30059,EARTH_MASS_KG:59722e20,SUN_MASS_IN_EARTH_MASSES:332946,JUPITER_MASS_IN_EARTH_MASSES:317.8,GRAVITATIONAL_CONSTANT_SI:66743e-15,EARTH_MU_KM3_PER_DAY2:398600.4418*86400*86400,SUN_MU_AU3_PER_DAY2:4*Math.PI*Math.PI/(365.25636*365.25636),SIDEREAL_YEAR_DAYS:365.25636,CHICXULUB_IMPACT_JOULES:42e22,EARTH_SURFACE_GRAVITY_MS2:9.81,EARTH_MEAN_DENSITY_GCM3:5.51,BASELINE_SOLAR_ABSORBED_FRACTION:.7078,BASELINE_BARE_TEMP_K:255}),Se=Object.freeze({AU_TO_UNITS:95,LUNAR_DISTANCE_TO_UNITS:6.2,EARTH_VISUAL_RADIUS:1.55,MOON_VISUAL_RADIUS:.56,SUN_VISUAL_RADIUS:9.5}),Sg=2.2;function yg(){return{active:!1,impacted:!1,progress:0,yearsSinceImpact:0,flashTimer:0,impactNormalX:0,impactNormalY:.35,impactNormalZ:.94,craterU:.25,craterV:.38,impactEarthRotY:0,lastVisualAge:-1,minTempC:14.8,minLifeProb:96}}function gc(n){const e=Math.max(.01,Math.hypot(n.solar.xAU,n.solar.zAU)),t=-n.solar.xAU/e,i=-n.solar.zAU/e,r=i,a=-t,s=t*.45+r*.82,o=.36,l=i*.45+a*.82,c=Math.max(1e-6,Math.hypot(s,o,l));n.asteroidImpact={active:!0,impacted:!1,progress:0,yearsSinceImpact:0,flashTimer:0,impactNormalX:s/c,impactNormalY:o/c,impactNormalZ:l/c,craterU:.25,craterV:.38,impactEarthRotY:0,lastVisualAge:-1,minTempC:n.climate.tempC,minLifeProb:n.climate.lifeProb}}function Nu(n){n.asteroidImpact.impacted=!0,n.asteroidImpact.progress=1,n.asteroidImpact.flashTimer=0,n.asteroidImpact.yearsSinceImpact=0,n.asteroidImpact.minTempC=n.climate.tempC,n.asteroidImpact.minLifeProb=n.climate.lifeProb,n.climate.event=Lt.Winter,n.climate.eventAgeYears=0,n.collision.shake=Math.max(n.collision.shake,.65)}function _c(n,e,t){const i=n.asteroidImpact;return!i.active||n.solar.engulfed?{impactedNow:!1}:i.impacted?(i.flashTimer+=Math.max(0,e),i.yearsSinceImpact+=Math.max(0,t/ce.SIDEREAL_YEAR_DAYS),i.minTempC=Math.min(i.minTempC,n.climate.tempC),i.minLifeProb=Math.min(i.minLifeProb,n.climate.lifeProb),{impactedNow:!1}):(i.progress+=Math.max(0,e)/Sg,i.progress>=1?(Nu(n),{impactedNow:!0}):{impactedNow:!1})}const No=.75,Fu=.3,bg=.06*.06,Eg=.18*.18;function Ag(){return{active:!1,massSolar:No,luminositySolar:Fu,xAU:7.5,zAU:0,vxAU:0,vzAU:0,minSunDistanceAU:99,minEarthDistanceAU:99,elapsedYears:0,perihelionPassed:!1,departed:!1}}function xc(n,e){const i=1.42+Math.random()*.36,r=n.gravityMultiplier*ce.SUN_MU_AU3_PER_DAY2,a=r*(n.sun.massSolar+No),s=.72*Math.sqrt(r),o=Math.sqrt(s*s+2*a/i),l=i*o,c=Math.sqrt(s*s+2*a/7.5),u=l/7.5,h=-Math.sqrt(Math.max(0,c*c-u*u)),f=-2.35+(Math.random()-.5)*1.6,m=Math.cos(f),g=-Math.sin(f),_=-Math.sin(f),p=-Math.cos(f),d=7.5*m,S=7.5*g;n.intruder={active:!0,massSolar:No,luminositySolar:Fu,xAU:d,zAU:S,vxAU:h*m+u*_,vzAU:h*g+u*p,minSunDistanceAU:7.5,minEarthDistanceAU:Math.hypot(d-n.solar.xAU,S-n.solar.zAU),elapsedYears:0,perihelionPassed:!1,departed:!1}}function Wa(n,e,t){const i=n.intruder;if(!i.active)return{ax:0,az:0};const r=n.gravityMultiplier*i.massSolar*ce.SUN_MU_AU3_PER_DAY2,a=i.xAU,s=i.zAU,o=e-a,l=t-s,c=o*o+l*l+bg,u=-r/(c*Math.sqrt(c)),h=a*a+s*s+Eg,f=-r/(h*Math.sqrt(h));return{ax:o*u+a*f,az:l*u+s*f}}function Jo(n,e,t){const i=n.intruder;if(!i.active)return 0;const r=e-i.xAU,a=t-i.zAU;return i.luminositySolar/Math.max(.04,r*r+a*a)}function Mc(n,e){const t=n.intruder;if(!t.active||e<=0)return{perihelionNow:!1,departedNow:!1};const i=n.gravityMultiplier*(n.sun.massSolar+t.massSolar)*ce.SUN_MU_AU3_PER_DAY2,r=(_,p)=>{const d=Math.max(.18,Math.hypot(_,p)),S=-i/(d*d*d);return{ax:_*S,az:p*S}};let a=e,{xAU:s,zAU:o,vxAU:l,vzAU:c}=t,u=0;for(;a>1e-6&&u<3e3;){u++;const _=Math.max(.18,Math.hypot(s,o)),p=Math.min(a,Math.max(.08,Math.min(3.5,_*.45))),d=r(s,o),S=r(s+.5*p*l,o+.5*p*c),x=r(s+.5*p*(l+.5*p*d.ax),o+.5*p*(c+.5*p*d.az)),v=r(s+p*(l+.5*p*S.ax),o+p*(c+.5*p*S.az));s+=p/6*(l+2*(l+.5*p*d.ax)+2*(l+.5*p*S.ax)+(l+p*x.ax)),o+=p/6*(c+2*(c+.5*p*d.az)+2*(c+.5*p*S.az)+(c+p*x.az)),l+=p/6*(d.ax+2*S.ax+2*x.ax+v.ax),c+=p/6*(d.az+2*S.az+2*x.az+v.az),a-=p}t.xAU=s,t.zAU=o,t.vxAU=l,t.vzAU=c,t.elapsedYears+=e/ce.SIDEREAL_YEAR_DAYS;const h=Math.hypot(s,o);if(h<t.minSunDistanceAU&&(t.minSunDistanceAU=h),!n.solar.engulfed){const _=Math.hypot(s-n.solar.xAU,o-n.solar.zAU);_<t.minEarthDistanceAU&&(t.minEarthDistanceAU=_)}let f=!1,m=!1;const g=s*l+o*c;return!t.perihelionPassed&&g>0&&h<4.5&&(t.perihelionPassed=!0,f=!0),t.perihelionPassed&&h>16&&!t.departed&&(t.departed=!0,m=!0),t.perihelionPassed&&h>24&&(t.active=!1),{perihelionNow:f,departedNow:m}}const Tg=.15;function Ou(n){const e=Math.max(.045,n.solar.rAU),t=ce.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar;return e*ce.ASTRONOMICAL_UNIT_KM*Math.cbrt(n.earthMass/(3*t))}function Fr(n){return n.status===Re.Collided&&n.collision.protoMoonProgress>=Tg&&Ou(n)>=42e3}function zu(n){return Math.max(0,Math.min(1,(n.collision.postCollisionYears-550)/9450))}function Qo(n){const e=zu(n),t=(6e4+115e3*Math.pow(e,.65))*n.earthRadius,i=Ou(n)*.78;return Math.max(36e3*n.earthRadius,Math.min(t,i))}function Ka(n){return ce.MOON_MASS_IN_EARTH_MASSES*.18*Math.pow(n.collision.protoMoonProgress,1.5)}function wg(n){return ce.MOON_RADIUS_KM*.58*(.35+.65*n.collision.protoMoonProgress)}function Za(n){const e=n.earthMass+ce.MOON_MASS_IN_EARTH_MASSES;return n.gravityMultiplier*e*ce.EARTH_MU_KM3_PER_DAY2}function Bu(n){const e=Math.max(.045,n.solar.rAU),t=n.gravityMultiplier*n.sun.massSolar*ce.SUN_MU_AU3_PER_DAY2;return Math.sqrt(t/(e*e*e))}function el(n){const e=Math.max(.045,n.solar.rAU),t=Fr(n)?Ka(n):ce.MOON_MASS_IN_EARTH_MASSES,i=n.earthMass+t,r=ce.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar,a=e*ce.ASTRONOMICAL_UNIT_KM*Math.cbrt(i/(3*r));if(!n.intruder.active)return a;const s=Math.max(.06,Math.hypot(n.solar.xAU-n.intruder.xAU,n.solar.zAU-n.intruder.zAU)),o=ce.SUN_MASS_IN_EARTH_MASSES*n.intruder.massSolar,l=s*ce.ASTRONOMICAL_UNIT_KM*Math.cbrt(i/(3*o));return Math.min(a,l)}function tl(n){const e=n.earthRadius*ce.EARTH_RADIUS_KM,t=ce.MOON_RADIUS_KM,i=(Se.EARTH_VISUAL_RADIUS*n.earthRadius+Se.MOON_VISUAL_RADIUS)*(ce.LUNAR_DISTANCE_KM/Se.LUNAR_DISTANCE_TO_UNITS);return Math.max((e+t)*1.45,i*.92)}function Xa(n,e){if(n.status===Re.Ruptured)return 0;if(n.status===Re.Collided){if(!Fr(n))return 0;const t=Ka(n)/ce.MOON_MASS_IN_EARTH_MASSES,i=Qo(n)/ce.LUNAR_DISTANCE_KM;return n.gravityMultiplier*t*n.earthRadius/Math.pow(Math.max(.08,i),3)}return n.gravityMultiplier*n.earthRadius/Math.pow(Math.max(.2,e),3)}function vc(n,e,t,i,r){const s=.5*(1+Math.max(-1,Math.min(1,n))),o=Math.round(s*100);let l=t;return s<.04?l=i:s>.96?l=t:e?s<.42?l="Creciente":s<=.58?l="Cuarto Creciente":l="Gibosa Creciente":s>.58?l="Gibosa Menguante":s>=.42?l="Cuarto Menguante":l="Menguante",{illum:s,illumPct:o,isWaxing:e,name:l,isSolarEclipse:r&&s<.015}}function Rg(n){const e=n.sun.phase===de.BlackHole||n.solar.escaped&&n.solar.rAU>10;if(n.status===Re.Collided){if(!Fr(n))return{illum:0,illumPct:0,isWaxing:!0,name:n.collision.postCollisionYears<25?"Anillo incandescente":e?"Anillo en oscuridad":"Anillo rocoso",isSolarEclipse:!1};if(e)return{illum:0,illumPct:0,isWaxing:!1,name:"Sin luz solar",isSolarEclipse:!1};const i=n.collision.protoMoonAngleRad;return vc(Math.cos(i),Math.sin(i)<0,"Proto-Luna Llena","Proto-Luna Nueva",!0)}if(e)return{illum:0,illumPct:0,isWaxing:!1,name:"Sin luz solar",isSolarEclipse:!1};const t=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z));return vc(n.rel.x/t,n.rel.y<0,"Luna Llena","Luna Nueva",n.status!==Re.Ruptured)}function Ds(n){const e=n.earthMass,t=Fr(n),i=n.status===Re.Collided&&!t,r=t?Ka(n):i?0:ce.MOON_MASS_IN_EARTH_MASSES,a=e+r,s=el(n),o=t?Qo(n):i?0:Math.max(1e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),l=o/ce.LUNAR_DISTANCE_KM,c=o/Math.max(1,s)*100,u=n.gravityMultiplier*a*ce.EARTH_MU_KM3_PER_DAY2,h=i?0:2*Math.PI*Math.sqrt(Math.pow(o,3)/Math.max(1e6,u)),f=Xa(n,l),m=i?0:o*(r/Math.max(1e-6,a)),g=n.gravityMultiplier*(e/(n.earthRadius*n.earthRadius)),_=ce.EARTH_MEAN_DENSITY_GCM3*(e/Math.pow(n.earthRadius,3)),p=t?wg(n):ce.MOON_RADIUS_KM,d=p/ce.EARTH_RADIUS_KM,S=i?0:n.gravityMultiplier*(r/(d*d)),x=i?0:ce.EARTH_MEAN_DENSITY_GCM3*(r/Math.pow(d,3)),v=a/ce.JUPITER_MASS_IN_EARTH_MASSES*100,A=a/(ce.SUN_MASS_IN_EARTH_MASSES*n.sun.massSolar)*100,w=a*n.gravityMultiplier,T=n.solar.engulfed?0:n.sun.luminositySolar/Math.max(.002,n.solar.rAU*n.solar.rAU)+Jo(n,n.solar.xAU,n.solar.zAU),C=Rg(n),M=i?0:p/ce.MOON_RADIUS_KM/Math.max(.08,l),y=M*.52,R=n.sun.phase===de.BlackHole?0:Math.min(80,Math.max(.004,n.sun.luminositySolar)),L=i?0:M*M*R/Math.max(.002,n.solar.rAU*n.solar.rAU),N=L*Math.pow(C.illum,1.35),G=t?"Proto-Luna":i?"Sin satélite":"La Luna";return{yearsElapsed:n.daysElapsed/ce.SIDEREAL_YEAR_DAYS,primaryMass:e,moonMass:r,totalMass:a,currentDistanceKm:o,currentDistanceDL:l,hillRadiusKm:s,hillOccupancyPct:c,orbitalPeriodDays:h,tidalMultiplier:f,barycenterOffsetKm:m,earthSurfaceGravityRel:g,earthDensityGcm3:_,moonSurfaceGravityRel:S,moonDensityGcm3:x,jupiterMassPct:v,sunMassPct:A,planetaryPullFactor:w,solarFlux:T,angularSizeMultiplier:M,angularSizeDegrees:y,fullBrightnessMultiplier:L,liveBrightnessMultiplier:N,phase:C,satelliteLabel:G,hasActiveSatellite:!i}}const Sc=-1.15;function pa(n,e,t,i,r,a,s){const o=n*n+e*e+t*t,l=Math.max(2500,Math.sqrt(o)),c=-a/(l*l*l),u=s*s;return{ax:n*c+2*s*r+3*u*n,ay:e*c-2*s*i,az:t*c-u*t}}function Cg(n){const e=n.initialDistanceDL*ce.LUNAR_DISTANCE_KM,t=Za(n),i=n.solar.escaped?0:Bu(n),r=Math.sqrt(t/e),a=Math.max(0,r-i*e),s=Math.cos(Sc),o=Math.sin(Sc);return n.rel={x:e*s,y:e*o,z:0,vx:-a*o,vy:a*s,vz:0},n.minDistanceKm=e,n.maxDistanceKm=e,n.status=Re.Stable,e<=tl(n)?{collided:!0,impactVelocityKmPerDay:r,rupturedNow:!1}:{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1}}function yc(n,e){if(n.status===Re.Collided||e<=0)return{collided:!1,impactVelocityKmPerDay:0,rupturedNow:!1};const t=Za(n),i=n.solar.escaped?0:Bu(n),r=tl(n),a=el(n);let s=e,{x:o,y:l,z:c,vx:u,vy:h,vz:f}=n.rel,m=0;for(;s>1e-6&&m<1200;){m++;const p=Math.max(8e3,Math.hypot(o,l,c)),d=2*Math.PI*Math.sqrt(p*p*p/Math.max(1e6,t)),S=Math.max(.02,Math.min(.45,d/75)),x=Math.min(s,S),v=pa(o,l,c,u,h,t,i),A=o+.5*x*u,w=l+.5*x*h,T=c+.5*x*f,C=u+.5*x*v.ax,M=h+.5*x*v.ay,y=f+.5*x*v.az,R=pa(A,w,T,C,M,t,i),L=o+.5*x*C,N=l+.5*x*M,G=c+.5*x*y,z=u+.5*x*R.ax,W=h+.5*x*R.ay,Z=f+.5*x*R.az,H=pa(L,N,G,z,W,t,i),ne=o+x*z,le=l+x*W,X=c+x*Z,K=u+x*H.ax,me=h+x*H.ay,V=f+x*H.az,$=pa(ne,le,X,K,me,t,i);o+=x/6*(u+2*C+2*z+K),l+=x/6*(h+2*M+2*W+me),c+=x/6*(f+2*y+2*Z+V),u+=x/6*(v.ax+2*R.ax+2*H.ax+$.ax),h+=x/6*(v.ay+2*R.ay+2*H.ay+$.ay),f+=x/6*(v.az+2*R.az+2*H.az+$.az),s-=x;const re=Math.hypot(o,l,c);if(re<=r)return n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f},{collided:!0,impactVelocityKmPerDay:Math.hypot(u,h,f),rupturedNow:!1};const ie=a*3.8;if(re>ie){const se=ie/re;o*=se,l*=se,c*=se,u*=.85,h*=.85,f*=.85;break}}n.rel={x:o,y:l,z:c,vx:u,vy:h,vz:f};const g=Math.hypot(o,l,c);g<n.minDistanceKm&&(n.minDistanceKm=g),g>n.maxDistanceKm&&(n.maxDistanceKm=g);const _=n.status;return g>a*1.02?n.status=Re.Ruptured:g>a*.56||n.maxDistanceKm/Math.max(1,n.minDistanceKm)>1.48?n.status=Re.Perturbed:n.status=Re.Stable,{collided:!1,impactVelocityKmPerDay:0,rupturedNow:n.status===Re.Ruptured&&_!==Re.Ruptured}}function bc(n){const e=Math.max(1,Math.hypot(n.rel.x,n.rel.y,n.rel.z)),t=Za(n),i=Math.sqrt(2*t/e)*.65;n.rel.vx=-(n.rel.x/e)*i,n.rel.vy=-(n.rel.y/e)*i,n.rel.vz=-(n.rel.z/e)*i}const Pg=140,Ug=.08,ma=525;function Hu(n){const e=n.gravityMultiplier*(n.earthMass/(n.earthRadius*n.earthRadius)),t=Math.max(.045,n.solar.rAU),i=n.sun.luminositySolar/(t*t)+Jo(n,n.solar.xAU,n.solar.zAU),r=e<.45?Math.max(.03,Math.pow(e/.45,1.8)):Math.min(1.45,1+Math.max(0,e-1.25)*.3),a=i>3.5&&n.sun.phase!==de.WhiteDwarf?Math.max(.25,Math.sqrt(3.5/i)):1;return r*a}function ku(n){const e=nr[n.event];return e.decayYears===null?1:Math.exp(-n.eventAgeYears/e.decayYears)}function Ec(n,e,t,i,r,a){let s=1;n>=4&&n<=26?s=1:n<4?n>-25?s=.38+.62*((n+25)/29):n>-85?s=.1+.28*((n+85)/60):s=Math.max(.03,.1*Math.exp((n+85)/65)):n<58?s=.32+.68*((58-n)/32):n<105?s=.04+.28*((105-n)/47):s=0,e<.05&&n>75&&(s*=.15);let o=1;t<.55?o=Math.max(.08,t/.55):t>1.75&&(o=Math.max(.15,1-(t-1.75)*.28));const l=i<.45?Math.max(.1,i/.45):i>1.85?.72:1,c=Math.max(.02,Math.min(1,o*l));let u=1;r>3&&(u=Math.max(.12,1/(1+Math.pow((r-3)/55,.85))));const h=.48+.52*a;return{factors:{temp:Math.round(s*100),grav:Math.round(c*100),tides:Math.round(u*100),axial:Math.round(h*100)},potentialLife:Math.max(0,Math.min(100,s*c*u*h*100))}}function La(n,e=!1){const t=n.climate.history,i=n.daysElapsed/ce.SIDEREAL_YEAR_DAYS,r=t[t.length-1];n.status===Re.Collided&&r&&Math.abs(r.tempC-n.climate.tempC)<12&&Math.abs(r.lifeProb-n.climate.lifeProb)<1.5&&i-r.years<2||!e&&r&&i-r.years<Ug||(t.push({years:i,tempC:n.climate.tempC,lifeProb:n.climate.lifeProb}),t.length>Pg&&t.shift())}function Ig(n){const e=n.climate,t=Hu(n);e.tempC=2250,e.targetTempC=2250,e.seasonalWaveC=0,e.iceCover=0,e.liquidWater=0,e.atmosphere=Math.min(2.2,1.85*t),e.axialStability=.18,e.lifeProb=0,e.factors={temp:0,grav:100,tides:100,axial:57},e.lastTextureIce=-1,e.lastTextureHeat=-1,e.lastTextureWater=-1,e.lastTextureLife=-1,n.collision.postCollisionYears=0,n.collision.protoMoonProgress=0,n.collision.protoMoonAngleRad=-1.15,n.collision.ringRemaining=1,n.collision.bioRecovery=0,La(n,!0)}function Ac(n,e,t){const i=n.climate,r=Math.max(0,e/ce.SIDEREAL_YEAR_DAYS);if(i.eventAgeYears+=r,n.solar.engulfed){i.tempC=3200,i.targetTempC=3200,i.seasonalWaveC=0,i.iceCover=0,i.liquidWater=0,i.atmosphere=0,i.lifeProb=0,i.factors={temp:0,grav:0,tides:0,axial:0},La(n,!1);return}const a=n.earthMass,s=n.earthRadius,o=n.gravityMultiplier*(a/(s*s)),l=Math.max(.045,n.solar.rAU),c=n.sun.luminositySolar/(l*l)+Jo(n,n.solar.xAU,n.solar.zAU);if(c>45){const $=Math.min(1,(c-45)/110);i.solarAtmoRetention+=(.04-i.solarAtmoRetention)*(1-Math.exp(-r*$/28))}if(n.status===Re.Collided){n.collision.postCollisionYears+=r;const $=n.collision.postCollisionYears;if(n.collision.protoMoonProgress=Math.max(0,Math.min(1,($-120)/420)),n.collision.ringRemaining=$<=1e3?1:Math.max(.03,Math.exp(-($-1e3)/3400)),n.collision.protoMoonProgress>.02){const k=Qo(n),Q=Ka(n),te=n.gravityMultiplier*(a+Q)*ce.EARTH_MU_KM3_PER_DAY2,J=Math.max(1.2,2*Math.PI*Math.sqrt(Math.pow(k,3)/Math.max(1e6,te))),Te=t?Math.min(e,.35*J):e;n.collision.protoMoonAngleRad=(n.collision.protoMoonAngleRad+2*Math.PI*Te/J)%(Math.PI*2)}const re=Hu(n),ie=Math.min(2.2,(.92+.93*Math.exp(-$/240))*re)*i.solarAtmoRetention;i.atmosphere+=(ie-i.atmosphere)*(1-Math.exp(-r/18));const se=Xa(n,1),xe=se>25?Math.min(180,Math.pow((se-25)/35,.85)*3.8):0,Ce=Math.min(.84,Math.max(.14,.16+.58*i.iceCover+.12*Math.exp(-$/80))),Ge=ce.BASELINE_BARE_TEMP_K*Math.pow(c*(1-Ce)/ce.BASELINE_SOLAR_ABSORBED_FRACTION,.25),Le=33*Math.pow(Math.max(.01,i.atmosphere),.68)+45*Math.exp(-$/220)*Math.min(1,i.atmosphere),at=1520*Math.exp(-$/26)+650*Math.exp(-$/190);i.targetTempC=Math.max(-245,Math.min(2400,Ge+Le+at+xe-273.15)),i.tempC+=(i.targetTempC-i.tempC)*(1-Math.exp(-r/3)),i.seasonalWaveC=0;const U=Math.max(0,Math.min(1,(i.atmosphere-.08)/.35));let lt=0;i.tempC<=-28?lt=1:i.tempC>=12?lt=0:lt=1/(1+Math.exp((i.tempC-1)/6.5)),lt*=U,i.iceCover+=(lt-i.iceCover)*(1-Math.exp(-r/24));const ze=75+Math.min(45,i.atmosphere*24),$e=ze+42,we=i.tempC>ze?Math.max(0,1-(i.tempC-ze)/($e-ze)):1,ft=Math.max(0,Math.min(.78,(1-i.iceCover*.96)*we*U*.78));i.liquidWater+=(ft-i.liquidWater)*(1-Math.exp(-r/28)),i.axialStability=.18+.56*n.collision.protoMoonProgress;const Ae=Ec(i.tempC,i.liquidWater,o,i.atmosphere,se,i.axialStability);i.factors=Ae.factors,$>=1500&&Ae.potentialLife>=25&&i.liquidWater>=.12&&i.tempC<85?n.collision.bioRecovery+=(1-n.collision.bioRecovery)*(1-Math.exp(-r/1600)):(i.tempC>105||i.liquidWater<.04)&&(n.collision.bioRecovery*=Math.exp(-r/120));const P=Ae.potentialLife*n.collision.bioRecovery,b=t?18:24;i.lifeProb+=(P-i.lifeProb)*(1-Math.exp(-Math.max(r,t?r:.04)/b)),La(n,!1);return}const u=nr[i.event],h=ku(i),m=Math.max(12e3,Math.hypot(n.rel.x,n.rel.y,n.rel.z))/ce.LUNAR_DISTANCE_KM,g=Xa(n,m);let _=1;o<.45?_=Math.max(.03,Math.pow(o/.45,1.8)):o>1.25&&(_=Math.min(2.2,1+(o-1.25)*.42)),c>3.5&&n.sun.phase!==de.WhiteDwarf&&(_*=Math.max(.25,Math.sqrt(3.5/c))),_=Math.min(2.2,_*u.atmosphereMultiplier)*i.solarAtmoRetention,i.atmosphere+=(_-i.atmosphere)*(1-Math.exp(-r/16));let p=.96;n.status===Re.Ruptured?p=.22:n.status===Re.Perturbed&&(p=.62),i.axialStability+=(p-i.axialStability)*(1-Math.exp(-r/22));const d=u.dustAlbedoBoost*h,S=Math.min(.84,Math.max(.14,.225+.56*i.iceCover+d)),x=ce.BASELINE_BARE_TEMP_K*Math.pow(c*(1-S)/ce.BASELINE_SOLAR_ABSORBED_FRACTION,.25);let v=33*Math.pow(Math.max(.01,i.atmosphere),.68);i.tempC>30&&i.liquidWater>.05&&(v+=Math.min(95,(i.tempC-30)*.55)),c>1.45&&i.atmosphere>.25&&(v+=Math.min(180,(c-1.45)*65));const A=g>25?Math.min(180,Math.pow((g-25)/35,.85)*3.8):0,w=u.thermalForcingK*h,T=i.event===Lt.Winter?22*(1-h)*(1-h)*Math.exp(-i.eventAgeYears/22):0,C=(1-i.axialStability)*18;i.seasonalWaveC=t?0:Math.sin(n.earthHelioAngle*2)*C;const M=Math.max(-245,Math.min(1650,x+v+A+w+T-273.15));i.targetTempC=M;const y=i.liquidWater>.2?4.2:1.4;i.tempC+=(M-i.tempC)*(1-Math.exp(-r/y));const R=i.tempC+i.seasonalWaveC*.35,L=i.solarAtmoRetention<.45?Math.min(1,i.atmosphere/.35):1;let N=.12;R<=-28?N=1:R>=32?N=0:N=1/(1+Math.exp((R-1.5)/6.8));const G=N*L,z=i.event===Lt.Winter&&G>i.iceCover?22:7.5;i.iceCover+=(G-i.iceCover)*(1-Math.exp(-r/z));const W=68+Math.min(35,i.atmosphere*22),Z=W+42;let H=1;R>W&&(H=Math.max(0,1-(R-W)/(Z-W)));const ne=R<=-20?0:Math.max(0,1-N*.96),le=Math.max(0,Math.min(1,ne*H))*L;i.liquidWater+=(le-i.liquidWater)*(1-Math.exp(-r/5.5));const X=Ec(R,i.liquidWater,o,i.atmosphere,g,i.axialStability);i.factors=X.factors;let K=X.potentialLife;i.event===Lt.Winter&&(K*=Math.max(.18,1-.85*Math.pow(h,.45))),(n.solar.escaped||n.sun.phase===de.BlackHole)&&R<-80&&a>=.4&&(K=Math.max(K,3.5));const me=i.event===Lt.Winter&&K>i.lifeProb?14:t?1.5:2.2,V=Math.max(r,t?r:.04);i.lifeProb+=(K-i.lifeProb)*(1-Math.exp(-V/me)),La(n,!1)}function Gu(n){const e=n.climate;if(n.status===Re.Collided){const a=e.tempC<=ma?0:Math.min(1,(e.tempC-ma)/1600);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-40)/120)),dustFactor:.45*Math.exp(-n.collision.postCollisionYears/120),magmaFactor:a}}const t=nr[e.event],i=ku(e),r=e.tempC<=ma?0:Math.min(1,(e.tempC-ma)/1100);return{iceCover:e.iceCover,heatFactor:Math.max(0,Math.min(1,(e.tempC-35)/75)),dustFactor:t.visualDustIntensity*i,magmaFactor:r}}function Lg(n,e){const t=n.earthMass*ce.EARTH_MASS_KG,i=ce.MOON_MASS_IN_EARTH_MASSES*ce.EARTH_MASS_KG,r=t*i/(t+i),a=(n.earthRadius*ce.EARTH_RADIUS_KM+ce.MOON_RADIUS_KM)*1e3,s=Math.sqrt(2*ce.GRAVITATIONAL_CONSTANT_SI*n.gravityMultiplier*(t+i)/Math.max(1e6,a)),o=e*1e3/86400,l=Math.max(s,o),c=.5*r*l*l;return{impactVelocityKmS:l/1e3,energyJoules:c,chicxulubEquivalent:c/ce.CHICXULUB_IMPACT_JOULES,timer:0,shake:1.4,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0}}const Tc=54e8;function Gt(n,e,t){return n+(e-n)*t}function ga(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}function Ns(n,e,t){const i=Math.max(0,Math.min(1,t)),r=n>>16&255,a=n>>8&255,s=n&255,o=e>>16&255,l=e>>8&255,c=e&255,u=Math.round(Gt(r,o,i)),h=Math.round(Gt(a,l,i)),f=Math.round(Gt(s,c,i));return u<<16|h<<8|f}function Dg(){return{active:!1,elapsedYears:0,epochYearOffset:0,phase:de.MainSequence,massSolar:1,luminositySolar:1,visualRadiusAU:.1,engulfRadiusAU:0,nebulaProgress:0,colorHex:16765565,lightIntensity:3.2,saturnRingIntegrity:1}}function Vu(n){switch(n){case de.Subgiant:return"Subgigante";case de.RedGiant:return"Gigante Roja";case de.PlanetaryNebula:return"Nebulosa Planetaria";case de.WhiteDwarf:return"Enana Blanca";case de.BlackHole:return"Agujero Negro";default:return"Secuencia Principal"}}function wc(n){n.sun={active:!1,elapsedYears:0,epochYearOffset:0,phase:de.BlackHole,massSolar:1,luminositySolar:0,visualRadiusAU:.028,engulfRadiusAU:.028,nebulaProgress:0,colorHex:0,lightIntensity:.28,saturnRingIntegrity:n.sun.saturnRingIntegrity}}function Wu(n,e,t,i,r=1){const a=Math.max(.18,n*r),s=Math.max(0,e)/(a*a),o=ce.BASELINE_BARE_TEMP_K*Math.pow(s*(1-t)/ce.BASELINE_SOLAR_ABSORBED_FRACTION,.25),l=i*Math.min(1,s*20);return Math.max(-255,Math.min(2600,o+l-273.15))}function Rc(n,e){const t=n.sun;if(!t.active||e<=0)return{phaseChangedTo:null};const i=e/ce.SIDEREAL_YEAR_DAYS;t.elapsedYears+=i;const r=t.elapsedYears,a=t.phase;if(r<120){const u=ga(r/120);t.phase=de.Subgiant,t.massSolar=Gt(1,.98,u),t.luminositySolar=Math.pow(8,u),t.visualRadiusAU=Gt(.1,.25,u),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Ns(16767114,16754253,u),t.lightIntensity=Gt(3.2,4.1,u)}else if(r<330){const u=(r-120)/210,h=ga(u);t.phase=de.RedGiant,t.massSolar=Gt(.98,.75,Math.pow(u,1.25)),t.luminositySolar=8*Math.pow(350/8,h),t.visualRadiusAU=Gt(.25,.98,h),t.engulfRadiusAU=t.visualRadiusAU,t.nebulaProgress=0,t.colorHex=Ns(16754253,15680547,h),t.lightIntensity=Gt(4.1,5.2,h)}else if(r<430){const u=(r-330)/100,h=ga(u);t.phase=de.PlanetaryNebula,t.massSolar=Gt(.75,.55,h),t.luminositySolar=350*Math.pow(.08/350,h),t.visualRadiusAU=Gt(.98,.016,Math.pow(u,.65)),t.engulfRadiusAU=0,t.nebulaProgress=u,t.colorHex=Ns(15680547,12575999,h),t.lightIntensity=Gt(5.2,1.35,h)}else{const u=Math.min(1,(r-430)/70),h=ga(u);t.phase=de.WhiteDwarf,t.massSolar=.55,t.luminositySolar=Gt(.08,.004,h),t.visualRadiusAU=Gt(.016,.014,h),t.engulfRadiusAU=0,t.nebulaProgress=Math.max(0,1-u),t.colorHex=14412542,t.lightIntensity=Gt(1.35,.62,h)}const s=n.solarPlanets.find(u=>u.name==="Saturno"),l=(s?Math.hypot(s.xAU,s.zAU):4.15)*(9.5/4.15);return t.luminositySolar/Math.max(1,l*l)>.35&&(t.saturnRingIntegrity+=(.12-t.saturnRingIntegrity)*(1-Math.exp(-i/38))),{phaseChangedTo:t.phase!==a?t.phase:null}}const Cc=3.6,Xu=22;function Ng(){return{active:!1,elapsedSec:0,durationSec:Xu,frontAU:0,targetAU:1,dirX:1,dirZ:0,impactIntensity:0,auroraIntensity:0,hitEarth:!1}}function Pc(n){const e=Math.max(.01,Math.hypot(n.solar.xAU,n.solar.zAU));n.solarStorm={active:!0,elapsedSec:0,durationSec:Xu,frontAU:Math.max(.1,n.sun.visualRadiusAU),targetAU:Math.max(.35,n.solar.rAU),dirX:n.solar.xAU/e,dirZ:n.solar.zAU/e,impactIntensity:0,auroraIntensity:0,hitEarth:!1}}function Fg(n,e){const t=n.solarStorm;if(!t.active||e<=0)return{hitEarthNow:!1,finishedNow:!1};if(t.elapsedSec+=e,!t.hitEarth&&!n.solar.engulfed){const s=Math.max(.01,Math.hypot(n.solar.xAU,n.solar.zAU)),o=Math.min(1,e*3),l=n.solar.xAU/s,c=n.solar.zAU/s,u=t.dirX+(l-t.dirX)*o,h=t.dirZ+(c-t.dirZ)*o,f=Math.max(1e-6,Math.hypot(u,h));t.dirX=u/f,t.dirZ=h/f,t.targetAU=Math.max(.35,n.solar.rAU)}const i=Math.max(.24,t.targetAU/Cc);t.frontAU+=i*e;let r=!1;!t.hitEarth&&!n.solar.engulfed&&!n.solar.escaped&&t.frontAU>=n.solar.rAU-.04&&(t.hitEarth=!0,r=!0);const a=Math.max(0,t.durationSec-t.elapsedSec);if(t.hitEarth&&!n.solar.engulfed){const s=Math.max(0,t.elapsedSec-Cc),o=Math.min(1,(s+.35)/.75),l=Math.min(1,a/4.5);t.impactIntensity=o*l*(.88+.12*Math.sin(t.elapsedSec*3.4));const c=Math.min(1,(s+.2)/1.1),u=Math.min(1,a/3.2);t.auroraIntensity=c*u*(.9+.1*Math.sin(t.elapsedSec*2.1))}else if(!n.solar.engulfed&&!n.solar.escaped){const s=Math.max(0,n.solar.rAU-t.frontAU);t.impactIntensity=Math.max(0,1-s/.14)*.28,t.auroraIntensity=0}else t.impactIntensity=0,t.auroraIntensity=0;return t.elapsedSec>=t.durationSec?(t.active=!1,t.impactIntensity=0,t.auroraIntensity=0,{hitEarthNow:!1,finishedNow:!0}):{hitEarthNow:r,finishedNow:!1}}function Og(n,e){const t=n.sun.phase===de.WhiteDwarf?.05:.35,i=Math.max(t,Math.min(3.2,e)),r=n.gravityMultiplier*n.sun.massSolar*ce.SUN_MU_AU3_PER_DAY2,a=Math.sqrt(r/i),s=n.earthHelioAngle||0,o=Math.cos(s),l=Math.sin(s);n.solar.xAU=i*o,n.solar.zAU=-i*l,n.solar.vxAU=-a*l,n.solar.vzAU=-a*o,n.solar.rAU=i,n.solar.escaped=!1,n.solar.engulfed=!1}function Uc(n,e){if(e<=0||n.solar.engulfed)return{escapedNow:!1,engulfedNow:!1};const t=n.gravityMultiplier*n.sun.massSolar*ce.SUN_MU_AU3_PER_DAY2;let i=e,{xAU:r,zAU:a,vxAU:s,vzAU:o}=n.solar;const l=(g,_)=>{const p=g*g+_*_,d=Math.max(.04,Math.sqrt(p)),S=-t/(d*d*d),x=Wa(n,g,_);return{ax:g*S+x.ax,az:_*S+x.az}};let c=0;for(;i>1e-6&&c<4e3;){c++;const g=Math.max(.04,Math.hypot(r,a)),_=2*Math.PI*Math.sqrt(g*g*g/Math.max(1e-9,t)),p=Math.max(.02,Math.min(2.5,_/90)),d=Math.min(i,p),S=l(r,a),x=l(r+.5*d*s,a+.5*d*o),v=l(r+.5*d*(s+.5*d*S.ax),a+.5*d*(o+.5*d*S.az)),A=l(r+d*(s+.5*d*x.ax),a+d*(o+.5*d*x.az));r+=d/6*(s+2*(s+.5*d*S.ax)+2*(s+.5*d*x.ax)+(s+d*v.ax)),a+=d/6*(o+2*(o+.5*d*S.az)+2*(o+.5*d*x.az)+(o+d*v.az)),s+=d/6*(S.ax+2*x.ax+2*v.ax+A.ax),o+=d/6*(S.az+2*x.az+2*v.az+A.az),i-=d}let u=Math.hypot(r,a);const f=.5*(s*s+o*o)-t/Math.max(.04,u);if(!n.solar.engulfed&&n.sun.engulfRadiusAU>0&&u<=n.sun.engulfRadiusAU*.98)return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.solar.escaped=!1,n.solar.engulfed=!0,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:!1,engulfedNow:!0};const m=n.solar.escaped;if(n.solar.escaped=f>=0||u>14,u>28){const g=28/u;r*=g,a*=g,s*=.96,o*=.96,u=Math.hypot(r,a)}return n.solar.xAU=r,n.solar.zAU=a,n.solar.vxAU=s,n.solar.vzAU=o,n.solar.rAU=u,n.earthHelioAngle=Math.atan2(-a,r),{escapedNow:n.solar.escaped&&!m,engulfedNow:!1}}function Ic(n){const e=n.gravityMultiplier*n.sun.massSolar*ce.SUN_MU_AU3_PER_DAY2,t=Math.max(.25,n.solar.rAU),i=Math.sqrt(2*e/t)*1.18,r=Math.hypot(n.solar.vxAU,n.solar.vzAU);r>1e-6?(n.solar.vxAU=n.solar.vxAU/r*i,n.solar.vzAU=n.solar.vzAU/r*i):n.solar.vxAU=i,n.solar.escaped=!0}const zg=.012*.012,Bg=.05*.05,Hg=.085,kg=120,Gg=Object.freeze({Mercurio:Object.freeze({albedo:.12,greenhouseK:0,auScaleRatio:1}),Venus:Object.freeze({albedo:.75,greenhouseK:480,auScaleRatio:1}),Marte:Object.freeze({albedo:.25,greenhouseK:6,auScaleRatio:1}),Júpiter:Object.freeze({albedo:.5,greenhouseK:15,auScaleRatio:5.2/2.85}),Saturno:Object.freeze({albedo:.47,greenhouseK:10,auScaleRatio:9.5/4.15})}),Vg=Object.freeze({albedo:.3,greenhouseK:0,auScaleRatio:1});function Yu(n){return Gg[n]??Vg}function Wg(){return ui.map(n=>{const e=Math.sqrt(ce.SUN_MU_AU3_PER_DAY2/n.au),t=Math.cos(n.initialAngle),i=Math.sin(n.initialAngle),r=Yu(n.name);return{name:n.name,xAU:n.au*t,zAU:-n.au*i,vxAU:-e*i,vzAU:-e*t,angle:n.initialAngle,initialAU:n.au,minAU:n.au,maxAU:n.au,eccentricity:0,closeEncounters:0,encounterCooldownDays:0,ejected:!1,engulfed:!1,estimatedTempC:Wu(n.au,1,r.albedo,r.greenhouseK,r.auScaleRatio)}})}function Lc(n,e,t,i){let{xAU:r,zAU:a,vxAU:s,vzAU:o}=n,l=e,c=0;for(;l>1e-6&&c<2500;){c++;const u=Math.min(l,t),h=i(r,a),f=i(r+.5*u*s,a+.5*u*o),m=i(r+.5*u*(s+.5*u*h.ax),a+.5*u*(o+.5*u*h.az)),g=i(r+u*(s+.5*u*f.ax),a+u*(o+.5*u*f.az));r+=u/6*(s+2*(s+.5*u*h.ax)+2*(s+.5*u*f.ax)+(s+u*m.ax)),a+=u/6*(o+2*(o+.5*u*h.az)+2*(o+.5*u*f.az)+(o+u*m.az)),s+=u/6*(h.ax+2*f.ax+2*m.ax+g.ax),o+=u/6*(h.az+2*f.az+2*m.az+g.az),l-=u}return{x:r,z:a,vx:s,vz:o}}function Dc(n,e,t,i,r,a){let{x:s,z:o,vx:l,vz:c}=t,u=Math.hypot(s,o);if(!n.engulfed&&r.sun.engulfRadiusAU>0&&u<=r.sun.engulfRadiusAU*.98){n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.engulfed=!0,a.push({planetName:e,type:"engulfed"});return}const f=.5*(l*l+c*c)-i/Math.max(.16,u),m=n.ejected;if((f>=0||u>16)&&(n.ejected=!0,m||a.push({planetName:e,type:"ejected"})),u>24){const d=24/u;s*=d,o*=d,l*=.94,c*=.94,u=Math.hypot(s,o)}n.xAU=s,n.zAU=o,n.vxAU=l,n.vzAU=c,n.angle=Math.atan2(-o,s),u<n.minAU&&(n.minAU=u),u>n.maxAU&&(n.maxAU=u);const g=s*c-o*l,_=1+2*f*g*g/Math.max(1e-12,i*i);n.eccentricity=Math.sqrt(Math.max(0,_));const p=Yu(e);n.estimatedTempC=Wu(u,r.sun.luminositySolar,p.albedo,p.greenhouseK,p.auScaleRatio)}function Nc(n,e){if(e<=0)return[];const t=[],i=n.gravityMultiplier*ce.SUN_MU_AU3_PER_DAY2,r=i*n.sun.massSolar,a=n.earthMass+ce.MOON_MASS_IN_EARTH_MASSES,s=i*(a/ce.SUN_MASS_IN_EARTH_MASSES),o=i*(ce.JUPITER_MASS_IN_EARTH_MASSES/ce.SUN_MASS_IN_EARTH_MASSES),l=(d,S)=>{const x=Math.max(.16,Math.hypot(d,S)),v=-r/(x*x*x),A=Wa(n,d,S);return{ax:d*v+A.ax,az:S*v+A.az}};for(let d=0;d<ui.length;d++){const S=ui[d];if(S.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;const v=Math.max(.5,Math.hypot(x.xAU,x.zAU)),A=2*Math.PI*Math.sqrt(v*v*v/Math.max(1e-9,r)),w=Math.max(.5,Math.min(18,A/90)),T=Lc(x,e,w,l);Dc(x,S.name,T,r,n,t)}const c=n.solarPlanets.find(d=>d.name==="Júpiter"),u=c?c.xAU:2.85,h=c?c.zAU:0,f=c?!c.engulfed:!0,m=!n.solar.engulfed,g=n.solar.xAU,_=n.solar.zAU,p=(d,S)=>{const x=Math.max(.16,Math.hypot(d,S)),v=-r/(x*x*x);let A=d*v,w=S*v;if(m){const C=d-g,M=S-_,y=C*C+M*M+zg,R=-s/(y*Math.sqrt(y));A+=C*R,w+=M*R}if(f){const C=d-u,M=S-h,y=C*C+M*M+Bg,R=-o/(y*Math.sqrt(y));A+=C*R,w+=M*R}const T=Wa(n,d,S);return A+=T.ax,w+=T.az,{ax:A,az:w}};for(let d=0;d<ui.length;d++){const S=ui[d];if(!S.isInnerNBody)continue;const x=n.solarPlanets[d];if(x.engulfed)continue;x.encounterCooldownDays>0&&(x.encounterCooldownDays=Math.max(0,x.encounterCooldownDays-e));const v=Math.max(.08,Math.min(2,S.periodDays/85)),A=Lc(x,e,v,p);Dc(x,S.name,A,r,n,t),m&&!x.engulfed&&Math.hypot(x.xAU-g,x.zAU-_)<Hg&&x.encounterCooldownDays<=0&&(x.closeEncounters++,x.encounterCooldownDays=kg,t.push({planetName:S.name,type:"encounter"}))}return t}function At(n){let e=n%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}const Fs=(()=>{const n=At(42),e=[];for(let t=0;t<42;t++)e.push({x:n(),y:.14+n()*.72,rx:.04+n()*.11,ry:.03+n()*.09,rot:n()*Math.PI});return e})();function Xg(){const n=document.createElement("canvas");n.width=512,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for Earth texture");const t=new Kn(n);return t.wrapS=wr,t.colorSpace=St,{canvas:n,context:e,texture:t}}function qu(n,e,t,i,r){const{canvas:a,context:s,texture:o}=n,l=a.width,c=a.height,u=Math.max(i,r?r.sootIntensity:0),h=Math.round((11+t*145)*(1-u*.28)+u*28),f=Math.round((58+t*38)*(1-u*.34)+u*22),m=Math.round((135-t*95)*(1-u*.38)+u*16);s.fillStyle=`rgb(${h},${f},${m})`,s.fillRect(0,0,l,c);const g=Math.round(38+t*140+u*52),_=Math.round(125-t*32-u*52),p=Math.round(62-t*28-u*14);s.fillStyle=`rgb(${g},${Math.max(24,_)},${Math.max(18,p)})`;for(const x of Fs)s.save(),s.translate(x.x*l,x.y*c),s.rotate(x.rot),s.beginPath(),s.ellipse(0,0,x.rx*l,x.ry*c,0,0,Math.PI*2),s.fill(),s.restore();if(r){const x=r.u*l,v=r.v*c,A=Math.exp(-r.years/3.5),w=Math.max(.28,Math.exp(-r.years/42)),T=x<60?[0,l]:x>l-60?[0,-l]:[0];for(const C of T){const M=x+C,y=s.createRadialGradient(M,v,4,M,v,46);y.addColorStop(0,`rgba(28, 22, 18, ${(.88*w).toFixed(3)})`),y.addColorStop(.45,`rgba(48, 36, 26, ${(.56*w).toFixed(3)})`),y.addColorStop(1,"rgba(28, 22, 18, 0)"),s.fillStyle=y,s.beginPath(),s.arc(M,v,46,0,Math.PI*2),s.fill();const R=At(6600);for(let L=0;L<10;L++){const N=L/10*Math.PI*2+(R()-.5)*.35,G=18+R()*30,z=s.createLinearGradient(M,v,M+Math.cos(N)*G,v+Math.sin(N)*G);z.addColorStop(0,`rgba(115, 96, 78, ${(.72*w).toFixed(3)})`),z.addColorStop(1,"rgba(60, 48, 38, 0)"),s.strokeStyle=z,s.lineWidth=1.6+R()*2.4,s.beginPath(),s.moveTo(M+Math.cos(N)*9,v+Math.sin(N)*9),s.lineTo(M+Math.cos(N)*G,v+Math.sin(N)*G),s.stroke()}if(s.fillStyle="rgba(22, 20, 22, 0.92)",s.beginPath(),s.arc(M,v,14,0,Math.PI*2),s.fill(),s.strokeStyle=`rgba(148, 138, 126, ${(.65*w).toFixed(3)})`,s.lineWidth=2.4,s.beginPath(),s.arc(M,v,16,0,Math.PI*2),s.stroke(),A>.02){const L=s.createRadialGradient(M,v,0,M,v,15);L.addColorStop(0,`rgba(255, 220, 120, ${A.toFixed(3)})`),L.addColorStop(.5,`rgba(234, 88, 12, ${(.8*A).toFixed(3)})`),L.addColorStop(1,"rgba(180, 45, 10, 0)"),s.fillStyle=L,s.beginPath(),s.arc(M,v,15,0,Math.PI*2),s.fill()}}if(r.years<4.5){const C=Math.exp(-r.years/2.2),M=At(6619);for(let y=0;y<18;y++){const R=Fs[Math.floor(M()*Fs.length)],L=(R.x+(M()-.5)*.08)*l,N=(R.y+(M()-.5)*.06)*c,G=1.6+M()*2.2;s.fillStyle=`rgba(255, 130, 35, ${(C*(.55+M()*.45)).toFixed(3)})`,s.beginPath(),s.arc(L,N,G,0,Math.PI*2),s.fill()}}}if(e>.01){const x=Math.min(c*.52,e*c*.54),v=s.createLinearGradient(0,0,0,x);v.addColorStop(0,"rgba(241, 249, 255, 0.98)"),v.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),v.addColorStop(1,"rgba(224, 242, 254, 0)"),s.fillStyle=v,s.fillRect(0,0,l,x);const A=s.createLinearGradient(0,c,0,c-x);A.addColorStop(0,"rgba(241, 249, 255, 0.98)"),A.addColorStop(.75,"rgba(224, 242, 254, 0.92)"),A.addColorStop(1,"rgba(224, 242, 254, 0)"),s.fillStyle=A,s.fillRect(0,c-x,l,x),e>.9&&(s.fillStyle=`rgba(224, 242, 254, ${Math.min(.92,(e-.85)*6)})`,s.fillRect(0,0,l,c))}const d=At(101),S=u>.12?`rgba(58, 52, 48, ${(.32+u*.48).toFixed(2)})`:`rgba(255, 255, 255, ${(.22+(1-t)*.14).toFixed(2)})`;s.fillStyle=S;for(let x=0;x<36;x++){const v=d()*l,A=d()*c;s.beginPath(),s.ellipse(v,A,18+d()*42,3+d()*7,0,0,Math.PI*2),s.fill()}o.needsUpdate=!0}function Yg(n,e,t,i,r){const{canvas:a,context:s,texture:o}=n,l=a.width,c=a.height,u=Math.max(0,Math.min(1,e)),h=Math.round(30+u*16),f=Math.round(33-u*5),m=Math.round(40-u*14);s.fillStyle=`rgb(${h},${f},${m})`,s.fillRect(0,0,l,c);const g=At(57);for(let _=0;_<65;_++){const p=g()*l,d=g()*c,S=6+g()*24,x=20+Math.floor(g()*28);s.fillStyle=`rgba(${x}, ${x+2}, ${x+6}, 0.45)`,s.beginPath(),s.arc(p,d,S,0,Math.PI*2),s.fill()}if(i>.03){const _=Math.min(.92,i*1.15);s.fillStyle=`rgba(15, 72, 112, ${_.toFixed(3)})`,s.fillRect(0,0,l,c);const p=Math.max(0,Math.min(1,(r-5)/55)),d=Math.round(44-p*4),S=Math.round(46+p*78),x=Math.round(52+p*12),v=`rgb(${d}, ${S}, ${x})`,A=At(42);for(let T=0;T<36;T++){s.save(),s.translate(A()*l,(.14+A()*.72)*c),s.rotate(A()*Math.PI);const C=(.04+A()*.09)*l,M=(.03+A()*.07)*c;s.fillStyle=v,s.beginPath(),s.ellipse(0,0,C,M,0,0,Math.PI*2),s.fill(),s.restore()}const w=At(101);s.fillStyle=`rgba(226, 236, 245, ${(.12+i*.22).toFixed(3)})`;for(let T=0;T<30;T++)s.beginPath(),s.ellipse(w()*l,w()*c,18+w()*42,3+w()*7,0,0,Math.PI*2),s.fill()}if(u>.005){const _=At(49);for(let d=0;d<48;d++){const S=_()*l,x=_()*c,v=12+_()*34,A=s.createRadialGradient(S,x,0,S,x,v),w=u*.65*(.45+_()*.55);A.addColorStop(0,`rgba(255, ${Math.round(105+u*115)}, ${Math.round(25+u*40)}, ${w.toFixed(3)})`),A.addColorStop(.55,`rgba(217, ${Math.round(52+u*40)}, 10, ${(w*.5).toFixed(3)})`),A.addColorStop(1,"rgba(120, 20, 10, 0)"),s.fillStyle=A,s.beginPath(),s.arc(S,x,v,0,Math.PI*2),s.fill()}const p=At(73);for(let d=0;d<62;d++){let S=p()*l,x=p()*c,v=p()*Math.PI*2;const A=5+Math.floor(p()*7);s.beginPath(),s.moveTo(S,x);for(let w=0;w<A;w++){v+=(p()-.5)*1.1;const T=10+p()*20;S+=Math.cos(v)*T,x+=Math.sin(v)*T,s.lineTo(S,x)}s.strokeStyle=`rgba(234, 88, 12, ${(u*.85).toFixed(3)})`,s.lineWidth=1.6+u*2.4,s.stroke(),s.strokeStyle=`rgba(254, ${Math.round(150+u*95)}, ${Math.round(50+u*90)}, ${(u*.95).toFixed(3)})`,s.lineWidth=.7+u*1.2,s.stroke()}}if(t>.02){const _=Math.min(c*.52,t*c*.54),p=s.createLinearGradient(0,0,0,_);p.addColorStop(0,"rgba(226, 238, 248, 0.95)"),p.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),p.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=p,s.fillRect(0,0,l,_);const d=s.createLinearGradient(0,c,0,c-_);d.addColorStop(0,"rgba(226, 238, 248, 0.95)"),d.addColorStop(.75,"rgba(203, 224, 242, 0.86)"),d.addColorStop(1,"rgba(203, 224, 242, 0)"),s.fillStyle=d,s.fillRect(0,c-_,l,_),t>.88&&(s.fillStyle=`rgba(214, 230, 245, ${Math.min(.88,(t-.82)*5)})`,s.fillRect(0,0,l,c))}o.needsUpdate=!0}function _a(n){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");if(!t)throw new Error(`Could not acquire 2D canvas context for ${n} texture`);const i=At(n==="moon"?303:555);if(n==="moon"){t.fillStyle="#94a3b8",t.fillRect(0,0,512,256),t.fillStyle="rgba(71, 85, 105, 0.55)";for(let a=0;a<16;a++)t.beginPath(),t.arc(i()*512,i()*256,15+i()*35,0,Math.PI*2),t.fill();for(let a=0;a<95;a++){const s=i()*512,o=i()*256,l=2+i()*10;t.fillStyle="rgba(51, 65, 85, 0.45)",t.beginPath(),t.arc(s,o,l,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(226, 232, 240, 0.35)",t.lineWidth=1,t.stroke()}}else{const a=t.createLinearGradient(0,0,0,256);a.addColorStop(0,"#d8d8de"),a.addColorStop(.28,"#ededf2"),a.addColorStop(.5,"#ffffff"),a.addColorStop(.72,"#ededf2"),a.addColorStop(1,"#cfcfd6"),t.fillStyle=a,t.fillRect(0,0,512,256);for(let s=0;s<6;s++){const o=30+i()*196,l=12+i()*26,c=t.createLinearGradient(0,o-l,0,o+l);c.addColorStop(0,"rgba(255, 255, 255, 0)"),c.addColorStop(.5,"rgba(255, 255, 255, 0.24)"),c.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=c,t.fillRect(0,o-l,512,l*2)}for(let s=0;s<220;s++){const o=i()*512,l=i()*256,c=8+i()*26,u=i()>.42,h=t.createRadialGradient(o,l,0,o,l,c);u?(h.addColorStop(0,`rgba(255, 255, 255, ${(.16+i()*.16).toFixed(3)})`),h.addColorStop(.55,`rgba(235, 235, 240, ${(.08+i()*.08).toFixed(3)})`),h.addColorStop(1,"rgba(235, 235, 240, 0)")):(h.addColorStop(0,`rgba(148, 148, 158, ${(.14+i()*.12).toFixed(3)})`),h.addColorStop(.6,`rgba(120, 120, 130, ${(.07+i()*.06).toFixed(3)})`),h.addColorStop(1,"rgba(120, 120, 130, 0)")),t.fillStyle=h,t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}}const r=new Kn(e);return r.wrapS=wr,r.wrapT=Xn,r.colorSpace=St,r}function _n(n,e){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");if(!i)throw new Error("Could not acquire 2D canvas context for glow texture");const r=i.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,n),r.addColorStop(.4,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const a=new Kn(t);return a.colorSpace=St,a}function Cr(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for star dot texture");const t=e.createRadialGradient(32,32,1,32,32,30);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.28,"rgba(255, 255, 255, 0.78)"),t.addColorStop(.62,"rgba(210, 228, 255, 0.18)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new Kn(n);return i.colorSpace=St,i}function Fc(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");if(!e)throw new Error("Could not acquire 2D canvas context for solar corona texture");const t=128,i=128,r=e.createRadialGradient(t,i,12,t,i,126);r.addColorStop(0,"rgba(255, 250, 220, 0.92)"),r.addColorStop(.26,"rgba(253, 224, 130, 0.45)"),r.addColorStop(.55,"rgba(249, 138, 42, 0.14)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,256,256);const a=At(612);e.save(),e.translate(t,i);for(let o=0;o<28;o++){const l=o/28*Math.PI*2+(a()-.5)*.12,c=72+a()*52,u=4+a()*11,h=.04+a()*.11;e.save(),e.rotate(l);const f=e.createLinearGradient(0,0,c,0);f.addColorStop(0,`rgba(255, 240, 180, ${h.toFixed(3)})`),f.addColorStop(.5,`rgba(251, 166, 72, ${(h*.45).toFixed(3)})`),f.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=f,e.beginPath(),e.moveTo(10,-u*.35),e.lineTo(c,-u*.08),e.lineTo(c,u*.08),e.lineTo(10,u*.35),e.closePath(),e.fill(),e.restore()}e.restore();const s=new Kn(n);return s.colorSpace=St,s}function qg(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Could not acquire 2D canvas context for debris ring texture");const i=256/2,r=256/2,a=At(314);t.clearRect(0,0,256,256);for(let o=0;o<64;o++){const l=46+o/64*80,c=a()<.14?.15:1,u=(.18+a()*.52)*c,h=185+Math.floor(a()*70);t.strokeStyle=`rgba(${h}, ${Math.max(130,h-18)}, ${Math.max(115,h-35)}, ${u.toFixed(3)})`,t.lineWidth=1.6+a()*1.6,t.beginPath(),t.arc(i,r,l,0,Math.PI*2),t.stroke()}const s=new Kn(e);return s.colorSpace=St,s}function Oc(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Could not acquire 2D canvas context for photon ring texture");const i=256/2;t.clearRect(0,0,256,256);const r=t.createRadialGradient(i,i,i*.3,i,i,i);r.addColorStop(0,"rgba(0, 0, 0, 0)"),r.addColorStop(.18,"rgba(0, 0, 0, 0)"),r.addColorStop(.28,"rgba(255, 244, 204, 0.92)"),r.addColorStop(.34,"rgba(255, 210, 125, 0.95)"),r.addColorStop(.45,"rgba(249, 115, 22, 0.42)"),r.addColorStop(.7,"rgba(194, 65, 12, 0.12)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=r,t.fillRect(0,0,256,256);const a=new Kn(e);return a.colorSpace=St,a}function zc(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(!t)throw new Error("Could not acquire 2D canvas context for accretion disk texture");const i=256/2,r=At(907);t.clearRect(0,0,256,256);const a=t.createRadialGradient(i,i,i*.34,i,i,i*.99);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(.08,"rgba(255, 237, 194, 0.92)"),a.addColorStop(.24,"rgba(251, 146, 60, 0.72)"),a.addColorStop(.55,"rgba(217, 70, 15, 0.38)"),a.addColorStop(.84,"rgba(124, 45, 18, 0.14)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i,i,i*.99,0,Math.PI*2),t.fill();for(let l=0;l<46;l++){const c=l/46,u=i*(.37+c*.56),h=r()*Math.PI*2,f=Math.PI*(.45+r()*1.15),m=Math.round(215-c*115+(r()-.5)*30),g=Math.round(145-c*120),_=(.14+r()*.28)*(1-c*.65);t.strokeStyle=`rgba(255, ${Math.max(55,m)}, ${Math.max(15,g)}, ${_.toFixed(3)})`,t.lineWidth=1.4+r()*2.8,t.beginPath(),t.arc(i,i,u,h,h+f),t.stroke()}t.globalCompositeOperation="destination-out";const s=t.createRadialGradient(i,i,i*.31,i,i,i*.37);s.addColorStop(0,"rgba(0, 0, 0, 1)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.beginPath(),t.arc(i,i,i*.38,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-over";const o=new Kn(e);return o.colorSpace=St,o}const Bc=new I(0,0,1),Os=new I(0,1,0),Fi=new I,zs=new I,mr=new I,Hc=new I,gr=new I;function $g(n){const e=new Xt;n.earthSystemGroup.add(e);const t=new je(new er(.28,1),new In({color:5722958,emissive:15357964,emissiveIntensity:.7,roughness:.9}));t.visible=!1,e.add(t);let i=_n("rgba(255, 240, 190, 0.95)","rgba(249, 115, 22, 0.45)");const r=new Wn(new Cn({map:i,blending:dt,transparent:!0,depthWrite:!1,opacity:.85}));r.scale.set(1.8,1.8,1),r.visible=!1,e.add(r);const a=new Lr(new gt,new Qi({color:16486972,transparent:!0,opacity:.85}));a.visible=!1,e.add(a);const s=new Va(16772565,0,24,0);e.add(s);const o=new je(new Pt(.32,20,20),new It({color:16707722,transparent:!0,opacity:0,blending:dt,depthWrite:!1}));o.visible=!1,e.add(o);const l=new je(new fi(.18,.34,40),new It({color:16347926,side:yt,transparent:!0,opacity:0,blending:dt,depthWrite:!1}));l.visible=!1,e.add(l);const c=new je(new jo(.24,24),new It({color:16486972,side:yt,transparent:!0,opacity:0,blending:dt,depthWrite:!1}));c.visible=!1,e.add(c);const u=new je(new Pt(Se.EARTH_VISUAL_RADIUS*1.07,28,28),new In({color:6050634,emissive:2893088,emissiveIntensity:.25,transparent:!0,opacity:0,roughness:.95,depthWrite:!1}));return u.visible=!1,e.add(u),n.renderer.domElement.addEventListener("webglcontextrestored",()=>{const h=i;i=_n("rgba(255, 240, 190, 0.95)","rgba(249, 115, 22, 0.45)"),r.material.map=i,r.material.needsUpdate=!0,h.dispose()}),{rootGroup:e,asteroidMesh:t,entryGlowSprite:r,entryTrailLine:a,entryTrailPoints:[],impactLight:s,fireballMesh:o,shockwaveRing:l,craterGlowMesh:c,dustShellMesh:u}}function xa(n){n.asteroidMesh.visible=!1,n.entryGlowSprite.visible=!1,n.entryTrailLine.visible=!1,n.entryTrailPoints=[],n.entryTrailLine.geometry.setFromPoints([]),n.impactLight.intensity=0,n.fireballMesh.visible=!1,n.shockwaveRing.visible=!1,n.craterGlowMesh.visible=!1,n.dustShellMesh.visible=!1,n.dustShellMesh.material.opacity=0}function jg(n,e,t){n.rootGroup.position.copy(e.earthMesh.position);const i=Gu(t).dustFactor,r=Math.max(i,t.asteroidImpact.impacted?Math.exp(-t.asteroidImpact.yearsSinceImpact/11):0),a=!t.solar.engulfed&&t.status!==Re.Collided&&r>.02;n.dustShellMesh.visible=a,a&&(n.dustShellMesh.scale.setScalar(t.earthRadius),n.dustShellMesh.material.opacity=Math.min(.46,r*.46),n.dustShellMesh.rotation.y+=.004);const s=t.asteroidImpact;if(!s.active||t.solar.engulfed){n.asteroidMesh.visible=!1,n.entryGlowSprite.visible=!1,n.entryTrailLine.visible=!1,n.impactLight.intensity=0,n.fireballMesh.visible=!1,n.shockwaveRing.visible=!1,n.craterGlowMesh.visible=!1;return}const o=Se.EARTH_VISUAL_RADIUS*t.earthRadius;if(Fi.set(s.impactNormalX,s.impactNormalY,s.impactNormalZ).normalize(),gr.copy(Fi).multiplyScalar(o),!s.impacted){mr.crossVectors(Os,Fi),mr.lengthSq()<1e-4?mr.set(1,0,0):mr.normalize(),Hc.copy(Fi).addScaledVector(mr,.45).addScaledVector(Os,.35).normalize();const c=(1-Math.max(0,Math.min(1,s.progress)))*10.5;n.asteroidMesh.visible=!0,n.entryGlowSprite.visible=!0,n.entryTrailLine.visible=!0,n.impactLight.intensity=0,n.fireballMesh.visible=!1,n.shockwaveRing.visible=!1,n.craterGlowMesh.visible=!1,n.asteroidMesh.position.copy(gr).addScaledVector(Hc,c),n.asteroidMesh.rotation.x+=.08,n.asteroidMesh.rotation.y+=.11,n.entryGlowSprite.position.copy(n.asteroidMesh.position);const u=1.15+s.progress*1.45;n.entryGlowSprite.scale.set(u,u,1),n.entryGlowSprite.material.opacity=.45+s.progress*.55;const h=n.entryTrailPoints[n.entryTrailPoints.length-1];(!h||h.distanceTo(n.asteroidMesh.position)>.25)&&(n.entryTrailPoints.push(n.asteroidMesh.position.clone()),n.entryTrailPoints.length>28&&n.entryTrailPoints.shift(),n.entryTrailLine.geometry.setFromPoints(n.entryTrailPoints));return}n.asteroidMesh.visible=!1,n.entryGlowSprite.visible=!1,n.entryTrailLine.visible=!1;const l=s.flashTimer;if(l<6){n.impactLight.position.copy(gr).multiplyScalar(1.06),n.impactLight.intensity=9*Math.exp(-l*2.1),n.fireballMesh.visible=!0,n.fireballMesh.position.copy(gr).multiplyScalar(1.015);const c=1+l*4.2;n.fireballMesh.scale.setScalar(c),n.fireballMesh.material.opacity=Math.max(0,.95*Math.exp(-l*2.4)),n.shockwaveRing.visible=!0,n.shockwaveRing.position.copy(gr).multiplyScalar(1.02),n.shockwaveRing.quaternion.setFromUnitVectors(Bc,Fi);const u=1+l*6.5;n.shockwaveRing.scale.set(u,u,1),n.shockwaveRing.material.opacity=Math.max(0,.85*Math.exp(-l*1.35))}else n.impactLight.intensity=0,n.fireballMesh.visible=!1,n.shockwaveRing.visible=!1;if(s.yearsSinceImpact<6){const c=e.earthMesh.rotation.y-s.impactEarthRotY;zs.copy(Fi).applyAxisAngle(Os,c).normalize(),n.craterGlowMesh.visible=!0,n.craterGlowMesh.position.copy(zs).multiplyScalar(o*1.012),n.craterGlowMesh.quaternion.setFromUnitVectors(Bc,zs),n.craterGlowMesh.material.opacity=Math.max(0,.88*Math.exp(-s.yearsSinceImpact/2.2))}else n.craterGlowMesh.visible=!1}const pn=new Tt;function kc(n,e,t,i,r){const a=Math.max(.88,e+.35),s=Math.max(1.18,e+.85);let o=Math.random()*Math.PI*2,l=a+Math.random()*(s-a),c=Math.cos(o)*l,u=-Math.sin(o)*l;for(let f=0;f<16&&!(Math.hypot(c-i,u-r)>=.45);f++)o=Math.random()*Math.PI*2,l=a+Math.random()*(s-a),c=Math.cos(o)*l,u=-Math.sin(o)*l;const h=Math.sqrt(t/Math.max(.25,l));n.xAU=c,n.zAU=u,n.vxAU=-Math.sin(o)*h,n.vzAU=-Math.cos(o)*h,n.cooldownDays=30}function Kg(n){const e=At(888),t=36,i=new er(.26,0),r=new In({color:16486972,emissive:12730636,emissiveIntensity:.45,roughness:.8}),a=new Tu(i,r,t),s=[];for(let o=0;o<t;o++){let l=.82+e()*.42,c=e()*Math.PI*2;for(let m=0;m<16;m++){const g=Math.cos(c)*l,_=-Math.sin(c)*l;if(Math.hypot(g-1,_)>=.18)break;l=.82+e()*.42,c=e()*Math.PI*2}const u=l*Se.AU_TO_UNITS,h=Math.sqrt(ce.SUN_MU_AU3_PER_DAY2/l),f=(e()-.5)*3.5;pn.position.set(Math.cos(c)*u,f,-Math.sin(c)*u),pn.rotation.set(0,0,0),pn.scale.setScalar(1),pn.updateMatrix(),a.setMatrixAt(o,pn.matrix),s.push({xAU:Math.cos(c)*l,zAU:-Math.sin(c)*l,vxAU:-Math.sin(c)*h*(.94+e()*.12),vzAU:-Math.cos(c)*h*(.94+e()*.12),yOffset:f,rotY:e()*Math.PI*2,cooldownDays:0})}return a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a),{mesh:a,bodies:s}}function Zg(n,e,t,i,r){if(t<=0)return 0;const a=Math.min(t,4),s=e.gravityMultiplier*ce.SUN_MU_AU3_PER_DAY2,o=s*e.sun.massSolar,l=e.earthMass+ce.MOON_MASS_IN_EARTH_MASSES,c=!e.solar.engulfed,u=i?i.x/Se.AU_TO_UNITS:e.solar.xAU,h=i?i.y/Se.AU_TO_UNITS:0,f=i?i.z/Se.AU_TO_UNITS:e.solar.zAU,m=e.solar.vxAU,g=e.solar.vzAU,_=c&&!!r&&e.status!==Re.Collided,p=r?r.x/Se.AU_TO_UNITS:0,d=r?r.y/Se.AU_TO_UNITS:0,S=r?r.z/Se.AU_TO_UNITS:0,x=(Se.EARTH_VISUAL_RADIUS*e.earthRadius+.36)/Se.AU_TO_UNITS,v=(Se.MOON_VISUAL_RADIUS+.3)/Se.AU_TO_UNITS,A=s*(l/ce.SUN_MASS_IN_EARTH_MASSES)*420,w=Math.max(.25,e.sun.engulfRadiusAU*1.06);let T=0;for(let C=0;C<n.bodies.length;C++){const M=n.bodies[C];M.cooldownDays>0&&(M.cooldownDays-=a);const R=Math.hypot(M.xAU-u,M.zAU-f)<.22?4:1,L=a/R;for(let G=0;G<R;G++){const z=Math.max(.25,Math.hypot(M.xAU,M.zAU)),W=Wa(e,M.xAU,M.zAU);let Z=-o*M.xAU/(z*z*z)+W.ax,H=-o*M.zAU/(z*z*z)+W.az;if(c){const ne=M.xAU-u,le=M.yOffset/Se.AU_TO_UNITS-h,X=M.zAU-f,K=Math.hypot(ne,le,X);if(K<.28){const me=Math.max(x*1.35,K);Z-=A*ne/(me*me*me),H-=A*X/(me*me*me),K<x*2.4&&M.cooldownDays<=0&&(T++,M.cooldownDays=45)}}if(M.vxAU+=Z*L,M.vzAU+=H*L,M.xAU+=M.vxAU*L,M.zAU+=M.vzAU*L,c){const ne=M.xAU-u,le=M.yOffset/Se.AU_TO_UNITS-h,X=M.zAU-f,K=Math.hypot(ne,le,X);if(K<=x*1.12){const me=Math.hypot(ne,X),V=me>1e-6?ne/me:1,$=me>1e-6?X/me:0,re=M.vxAU-m,ie=M.vzAU-g,se=Math.hypot(re,ie);if(Math.abs(ne*ie-X*re)/Math.max(1e-8,me*Math.max(1e-8,se))<.25&&K<x*.92){M.cooldownDays<=0&&T++,kc(M,w,o,u,f);break}const Ce=x*1.16;M.xAU=u+V*Ce,M.zAU=f+$*Ce;const Ge=re*V+ie*$;if(Ge<0){const Le=re-2*Ge*V,at=ie-2*Ge*$,U=-$,lt=V,ze=Le*U+at*lt,$e=Le-ze*U+ze*1.18*U,we=at-ze*lt+ze*1.18*lt;M.vxAU=m+$e,M.vzAU=g+we}M.cooldownDays<=0&&(T++,M.cooldownDays=45)}}if(_){const ne=M.xAU-p,le=M.yOffset/Se.AU_TO_UNITS-d,X=M.zAU-S;if(Math.hypot(ne,le,X)<=v*1.1){const me=Math.hypot(ne,X),V=me>1e-6?ne/me:1,$=me>1e-6?X/me:0,re=v*1.15;M.xAU=p+V*re,M.zAU=S+$*re;const ie=M.vxAU-m,se=M.vzAU-g,xe=ie*V+se*$;xe<0&&(M.vxAU=m+(ie-2*xe*V),M.vzAU=g+(se-2*xe*$))}}}const N=Math.hypot(M.xAU,M.zAU);(N>9.5||N<w)&&kc(M,w,o,u,f),M.rotY+=.02,pn.position.set(M.xAU*Se.AU_TO_UNITS,M.yOffset,M.zAU*Se.AU_TO_UNITS),pn.rotation.set(0,M.rotY,0),pn.scale.setScalar(1),pn.updateMatrix(),n.mesh.setMatrixAt(C,pn.matrix)}return n.mesh.instanceMatrix.needsUpdate=!0,T}function Jg(n,e,t=0){e.cam.distance+=(e.cam.targetDistance-e.cam.distance)*.12;const i=new I(0,0,0);e.cameraMode===Ne.Earth&&!e.solar.engulfed&&i.copy(n.earthSystemGroup.position);const r=e.cameraMode===Ne.Earth&&e.cam.lockToSun&&!e.solar.engulfed?e.earthHelioAngle+Math.PI/2+e.cam.yaw:e.cam.yaw,a=Math.cos(e.cam.pitch),s=Math.sin(e.cam.pitch),o=Math.cos(r),l=Math.sin(r),c=new I(i.x+e.cam.distance*a*l,i.y+e.cam.distance*s,i.z+e.cam.distance*a*o);if(e.collision.shake>.01){const u=e.collision.shake*.9;c.x+=(Math.random()-.5)*u,c.y+=(Math.random()-.5)*u,c.z+=(Math.random()-.5)*u}n.camera.position.copy(c),n.camera.lookAt(i),e.collision.shake>0&&(e.collision.shake=Math.max(0,e.collision.shake-t*1.1))}function Qg(n,e,t,i){n.addEventListener("mousedown",r=>{i.cam.isDragging=!0,i.cam.lastX=r.clientX,i.cam.lastY=r.clientY}),window.addEventListener("mouseup",()=>{i.cam.isDragging=!1}),window.addEventListener("mousemove",r=>{if(!i.cam.isDragging)return;const a=r.clientX-i.cam.lastX,s=r.clientY-i.cam.lastY;i.cam.lastX=r.clientX,i.cam.lastY=r.clientY,i.cam.yaw-=a*.0065,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.0065))}),n.addEventListener("wheel",r=>{r.preventDefault();const a=r.deltaY>0?1.1:.91;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*a))},{passive:!1}),n.addEventListener("touchstart",r=>{r.touches.length===1?(i.cam.isDragging=!0,i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY):r.touches.length===2&&(i.cam.isDragging=!1,i.cam.pinchDistance=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY))},{passive:!0}),n.addEventListener("touchmove",r=>{if(r.touches.length===1&&i.cam.isDragging){const a=r.touches[0].clientX-i.cam.lastX,s=r.touches[0].clientY-i.cam.lastY;i.cam.lastX=r.touches[0].clientX,i.cam.lastY=r.touches[0].clientY,i.cam.yaw-=a*.007,i.cam.pitch=Math.max(-1.42,Math.min(1.42,i.cam.pitch+s*.007))}else if(r.touches.length===2){const a=Math.hypot(r.touches[0].clientX-r.touches[1].clientX,r.touches[0].clientY-r.touches[1].clientY);if(i.cam.pinchDistance>0){const s=i.cam.pinchDistance/a;i.cam.targetDistance=Math.max(8,Math.min(2800,i.cam.targetDistance*s))}i.cam.pinchDistance=a}},{passive:!0}),n.addEventListener("touchend",()=>{i.cam.isDragging=!1,i.cam.pinchDistance=0}),window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)})}function $u(n,e){const t=n.getContext("2d");if(!t)return;const i=n.width,r=n.height,a=8,s=8,o=2,l=r-a-s,c=i-o*2;t.fillStyle="#0a1224",t.fillRect(0,0,i,r),t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=1;for(let x=0;x<=2;x++){const v=a+l*x/2;t.beginPath(),t.moveTo(o,v),t.lineTo(i-o,v),t.stroke()}const u=e.climate.history;if(u.length===0)return;let h=-30,f=50;for(const x of u)x.tempC<h&&(h=x.tempC),x.tempC>f&&(f=x.tempC);h-=5,f+=5;const m=Math.max(1,f-h);if(h<0&&f>0){const x=a+l-(0-h)/m*l;t.save(),t.setLineDash([2,3]),t.strokeStyle="rgba(148, 163, 184, 0.25)",t.beginPath(),t.moveTo(o,x),t.lineTo(i-o,x),t.stroke(),t.restore()}const g=x=>u.length===1?o+c:o+x/(u.length-1)*c,_=x=>a+l-Math.max(0,Math.min(100,x))/100*l,p=x=>a+l-(x-h)/m*l;if(u.length>1){t.beginPath(),t.moveTo(g(0),a+l);for(let x=0;x<u.length;x++)t.lineTo(g(x),_(u[x].lifeProb));t.lineTo(g(u.length-1),a+l),t.closePath(),t.fillStyle="rgba(63, 185, 122, 0.12)",t.fill(),t.beginPath();for(let x=0;x<u.length;x++){const v=g(x),A=_(u[x].lifeProb);x===0?t.moveTo(v,A):t.lineTo(v,A)}t.strokeStyle="#3fb97a",t.lineWidth=1.5,t.stroke(),t.beginPath();for(let x=0;x<u.length;x++){const v=g(x),A=p(u[x].tempC);x===0?t.moveTo(v,A):t.lineTo(v,A)}t.strokeStyle="#67b7ff",t.lineWidth=1.5,t.stroke()}const d=u[u.length-1],S=g(u.length-1);t.fillStyle="#3fb97a",t.beginPath(),t.arc(S,_(d.lifeProb),2.3,0,Math.PI*2),t.fill(),t.fillStyle="#67b7ff",t.beginPath(),t.arc(S,p(d.tempC),2.5,0,Math.PI*2),t.fill(),t.fillStyle="rgba(148, 163, 184, 0.55)",t.font='8px "JetBrains Mono", monospace',t.textAlign="left",t.fillText(`${Math.round(f)}°`,4,10),t.fillText(`${Math.round(h)}°`,4,r-3)}const e_=`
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
`,t_=`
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
`;function n_(n,e,t=2.7){return new Wt({uniforms:{uColor:{value:new ke(n)},uOpacity:{value:e},uPower:{value:t}},vertexShader:e_,fragmentShader:t_,transparent:!0,blending:dt,depthWrite:!1,side:Ln})}function ln(n,e,t){n.uniforms.uColor.value.setHex(e),n.uniforms.uOpacity.value=t}function Ma(n){return n-Math.floor(n)}function ju(n){return n<0?0:n>1?1:n}function Gc(n,e,t){const i=ju((t-n)/(e-n));return i*i*(3-2*i)}function kn(n,e,t){let i=Ma(n*.1031),r=Ma(e*.1031),a=Ma(t*.1031);const s=i*(r+33.33)+r*(a+33.33)+a*(i+33.33);return i+=s,r+=s,a+=s,Ma((i+r)*a)}function i_(n,e,t){const i=Math.floor(n),r=Math.floor(e),a=Math.floor(t);let s=n-i,o=e-r,l=t-a;s=s*s*(3-2*s),o=o*o*(3-2*o),l=l*l*(3-2*l);const c=kn(i,r,a),u=kn(i+1,r,a),h=kn(i,r+1,a),f=kn(i+1,r+1,a),m=kn(i,r,a+1),g=kn(i+1,r,a+1),_=kn(i,r+1,a+1),p=kn(i+1,r+1,a+1),d=c+(u-c)*s,S=h+(f-h)*s,x=m+(g-m)*s,v=_+(p-_)*s,A=d+(S-d)*o,w=x+(v-x)*o;return A+(w-A)*l}function Vc(n,e,t){let i=0,r=.5,a=n,s=e,o=t;for(let l=0;l<3;l++)i+=r*i_(a,s,o),a*=2.04,s*=2.04,o*=2.04,r*=.5;return i}function Ku(){const e=Math.cos(-1.05),t=Math.sin(-1.05),i=Math.cos(-.28),r=Math.sin(-.28),s=[(l,c)=>[1,-c,-l],(l,c)=>[-1,-c,l],(l,c)=>[l,1,c],(l,c)=>[l,-1,-c],(l,c)=>[l,-c,1],(l,c)=>[-l,-c,-1]].map(l=>{const c=document.createElement("canvas");c.width=128,c.height=128;const u=c.getContext("2d");if(!u)throw new Error("Could not acquire 2D canvas context for Milky Way cubemap");const h=u.createImageData(128,128),f=h.data;for(let m=0;m<128;m++){const g=(m+.5)/128*2-1;for(let _=0;_<128;_++){const p=(_+.5)/128*2-1,[d,S,x]=l(p,g),v=1/Math.hypot(d,S,x),A=d*v,w=S*v,T=x*v,C=w*e-T*t,M=w*t+T*e,y=A*i+M*r,R=C,L=-A*r+M*i,N=Math.exp(-R*R*20),G=Math.exp(-R*R*5.5),z=Vc(y*4,R*4,L*4),W=Gc(.36,.72,Vc(y*6.8+3.1,R*6.8+1.7,L*6.8+2.4))*Math.exp(-R*R*68),Z=Math.max(1e-4,Math.hypot(y,L)),H=Math.max(0,y/Z*.75+L/Z*.66),ne=Math.pow(H,2.5),le=N*(.28+.72*Gc(.28,.82,z))*(1-W*.7),X=Math.min(.11,le*.088+G*.012+le*ne*.042),K=ju(ne*.65),me=(.24+(.56-.24)*K)*X*255*1.4,V=(.37+(.45-.37)*K)*X*255*1.4,$=(.58+(.34-.58)*K)*X*255*1.4,re=(m*128+_)*4;f[re]=Math.min(255,Math.round(8+me)),f[re+1]=Math.min(255,Math.round(14+V)),f[re+2]=Math.min(255,Math.round(28+$)),f[re+3]=255}}return u.putImageData(h,0,0),c}),o=new qo(s);return o.colorSpace=St,o.needsUpdate=!0,o}const r_=`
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
`,a_=`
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
`;function s_(n){const t=new Float32Array(10200),i=new Float32Array(3400*3),r=new Float32Array(3400),a=new Float32Array(3400),s=At(12345);for(let c=0;c<3400;c++){const u=6200+s()*2800,h=s()*Math.PI*2,f=Math.acos(2*s()-1);t[c*3]=u*Math.sin(f)*Math.cos(h),t[c*3+1]=u*Math.cos(f),t[c*3+2]=u*Math.sin(f)*Math.sin(h);const m=Math.pow(s(),4.2);r[c]=1.15+m*3.1,a[c]=.3+m*.68;const g=s();g<.14?(i[c*3]=.68,i[c*3+1]=.82,i[c*3+2]=1):g<.34?(i[c*3]=.84,i[c*3+1]=.91,i[c*3+2]=1):g>.88?(i[c*3]=1,i[c*3+1]=.78,i[c*3+2]=.58):g>.74?(i[c*3]=1,i[c*3+1]=.93,i[c*3+2]=.78):(i[c*3]=.96,i[c*3+1]=.97,i[c*3+2]=1)}const o=new gt;o.setAttribute("position",new xt(t,3)),o.setAttribute("aColor",new xt(i,3)),o.setAttribute("aSize",new xt(r,1)),o.setAttribute("aAlpha",new xt(a,1));const l=new Wt({vertexShader:r_,fragmentShader:a_,uniforms:{uPixelRatio:{value:n}},transparent:!0,depthWrite:!1,blending:dt});return new Nr(o,l)}function Wc(n,e,t,i,r,a,s,o,l,c){const u=new er(1,0),h=new In({color:16777215,roughness:o,metalness:.05}),f=new Tu(u,h,n),m=At(l),g=new Tt,_=new ke,p=t-e;for(let d=0;d<n;d++){const S=c?m():(m()+m())*.5,x=(e+S*p)*Se.AU_TO_UNITS,v=m()*Math.PI*2,A=(m()-.5)*i*(c?.55+S*.45:1);g.position.set(Math.cos(v)*x,A,Math.sin(v)*x),g.rotation.set(m()*Math.PI,m()*Math.PI,m()*Math.PI);const w=r+m()*(a-r);g.scale.set(w*(.72+m()*.52),w*(.58+m()*.46),w*(.72+m()*.52)),g.updateMatrix(),f.setMatrixAt(d,g.matrix);const T=s[Math.floor(m()*s.length)];_.setHex(T),_.multiplyScalar(.82+m()*.3),f.setColorAt(d,_)}return f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f}function Xc(n,e,t,i,r,a,s,o,l){const c=new Float32Array(n*3),u=new Float32Array(n*3),h=At(s),f=t-e;for(let _=0;_<n;_++){const p=o?h():(h()+h())*.5,d=(e+p*f)*Se.AU_TO_UNITS,S=h()*Math.PI*2,x=(h()-.5)*i;c[_*3]=Math.cos(S)*d,c[_*3+1]=x,c[_*3+2]=Math.sin(S)*d;const v=.5+h()*.32;o?(u[_*3]=v*.72,u[_*3+1]=v*.84,u[_*3+2]=v):(u[_*3]=v,u[_*3+1]=v*.88,u[_*3+2]=v*.76)}const m=new gt;m.setAttribute("position",new xt(c,3)),m.setAttribute("color",new xt(u,3));const g=new Dr({size:r,sizeAttenuation:!1,map:l,vertexColors:!0,transparent:!0,opacity:a,depthWrite:!1});return new Nr(m,g)}function o_(n){const t=new Float32Array(3300),i=new Float32Array(1100*3),r=At(9201);for(let l=0;l<1100;l++){const c=1500+r()*1100,u=r()*Math.PI*2,h=Math.acos(2*r()-1);t[l*3]=c*Math.sin(h)*Math.cos(u),t[l*3+1]=c*Math.cos(h),t[l*3+2]=c*Math.sin(h)*Math.sin(u);const f=.58+r()*.28;i[l*3]=f*.76,i[l*3+1]=f*.88,i[l*3+2]=f}const a=new gt;a.setAttribute("position",new xt(t,3)),a.setAttribute("color",new xt(i,3));const s=new Dr({size:1.4,sizeAttenuation:!1,map:n,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:dt}),o=new Nr(a,s);return o.visible=!1,{points:o,material:s}}function l_(n,e=1){const t=new Xt,i=Ku(),r=s_(e);t.add(r);const a=new Xt,s=Wc(320,1.95,2.45,7,.22,.52,[7893356,9076338,6578268],.92,5150,!1),o=Xc(750,1.95,2.45,7.5,1.2,.22,5151,!1,n);a.add(s),a.add(o),t.add(a);const l=new Xt,c=Wc(260,4.85,6.85,30,.38,.85,[8097702,9347509,6583435],.82,7310,!0),u=Xc(900,4.85,6.85,34,1.3,.18,7311,!0,n);l.add(c),l.add(u),l.rotation.x=.03,t.add(l);const h=o_(n);t.add(h.points);const f=_n("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)"),m=[],g=new I(2850,520,-2450),_=(p,d,S,x)=>{const v=new Wn(new Cn({map:f,color:d,blending:dt,transparent:!0,opacity:x,depthWrite:!1}));return v.position.copy(p),v.scale.set(S,S,1),t.add(v),m.push(v),v};return _(g,16739146,34,.9),_(g,16766663,12,1),_(g.clone().add(new I(-170,95,-80)),16774358,44,.92),_(g.clone().add(new I(-130,70,-60)),16763520,30,.88),{group:t,milkyWayCube:i,mainBeltGroup:a,kuiperBeltGroup:l,oortCloud:h.points,oortMaterial:h.material,dustMaterials:[o.material,u.material],proximaWorldPos:g,oortLabelPos:new I(-1320,420,620),kuiperLabelPos:new I(-4.2*Se.AU_TO_UNITS,22,3.8*Se.AU_TO_UNITS),glowTexture:f,starSprites:m}}function c_(n,e,t){n.mainBeltGroup.rotation.y+=18e-5,n.kuiperBeltGroup.rotation.y+=6e-5,n.oortCloud.rotation.y+=15e-6;const i=t&&e>=750;if(n.oortCloud.visible=i,i){const r=Math.max(0,Math.min(1,(e-750)/1450));n.oortMaterial.opacity=.22*r}else n.oortMaterial.opacity=0}function u_(n,e,t){const i=n.milkyWayCube,r=n.glowTexture;n.milkyWayCube=Ku(),t.background=n.milkyWayCube;for(const a of n.dustMaterials)a.map=e,a.needsUpdate=!0;n.oortMaterial.map=e,n.oortMaterial.needsUpdate=!0,n.glowTexture=_n("rgba(255, 255, 255, 1)","rgba(255, 255, 255, 0.18)");for(const a of n.starSprites)a.material.map=n.glowTexture,a.material.needsUpdate=!0;i.dispose(),r.dispose()}function Yc(n,e,t){const i=[];for(let r=0;r<=128;r++){const a=r/128*Math.PI*2;i.push(new I(Math.cos(a)*n,0,-Math.sin(a)*n))}return new Lr(new gt().setFromPoints(i),new Qi({color:e,transparent:!0,opacity:t}))}function _r(n,e){return{line:new Lr(new gt,new Qi({color:n,transparent:!0,opacity:e})),points:[]}}function xr(n,e,t,i){(n.points.length===0||n.points[n.points.length-1].distanceTo(e)>t)&&(n.points.push(e.clone()),n.points.length>i&&n.points.shift(),n.line.geometry.setFromPoints(n.points))}function d_(n,e){const t=new vh;t.background=new ke(527900);const i=new Kt(48,window.innerWidth/window.innerHeight,.1,14e3),r=new _g({antialias:!0,powerPreference:"high-performance"});r.setSize(window.innerWidth,window.innerHeight),r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setClearColor(527900,1),n.innerHTML="",n.appendChild(r.domElement);const a=new Ih(1976635,.65);t.add(a);const s=new Va(16776171,3.2,0,0);s.position.set(0,0,0),t.add(s);let o=Cr();const l=l_(o,r.getPixelRatio());t.background=l.milkyWayCube,t.add(l.group);let c=_a("sun");const u=new je(new Pt(Se.SUN_VISUAL_RADIUS,36,36),new It({map:c,color:16765565}));t.add(u);let h=_n("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)");const f=new Wn(new Cn({map:h,color:16765565,blending:dt,transparent:!0,depthWrite:!1}));f.scale.set(Se.SUN_VISUAL_RADIUS*2.9,Se.SUN_VISUAL_RADIUS*2.9,1),t.add(f);let m=Fc();const g=new Wn(new Cn({map:m,color:16765565,blending:dt,transparent:!0,depthWrite:!1,opacity:.88}));g.scale.set(Se.SUN_VISUAL_RADIUS*5.6,Se.SUN_VISUAL_RADIUS*5.6,1),t.add(g);let _=_n("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)");const p=new Wn(new Cn({map:_,color:16757611,blending:dt,transparent:!0,depthWrite:!1}));p.scale.set(Se.SUN_VISUAL_RADIUS*9.8,Se.SUN_VISUAL_RADIUS*9.8,1),t.add(p);const d=new je(new Pt(1,32,24),new It({color:3718648,transparent:!0,opacity:0,depthWrite:!1,blending:dt,side:yt}));d.visible=!1,t.add(d);const S=new je(new Pt(1,32,24),new It({color:16347926,transparent:!0,opacity:0,depthWrite:!1,blending:dt,side:yt}));S.visible=!1,t.add(S);const x=new Xt;x.visible=!1;const v=new je(new Pt(2.6,40,40),new It({color:0}));x.add(v);let A=Oc();const w=new Wn(new Cn({map:A,blending:dt,transparent:!0,depthWrite:!1}));w.scale.set(7.8,7.8,1),x.add(w);let T=zc();const C=new je(new fi(3.1,9.2,72),new It({map:T,side:yt,transparent:!0,blending:dt,depthWrite:!1,opacity:.92}));C.rotation.x=Math.PI/2-.24,x.add(C),t.add(x);const M=new je(new Pt(5.6,28,28),new It({map:c,color:16743234}));M.visible=!1,t.add(M);const y=new Wn(new Cn({map:h,color:16739125,blending:dt,transparent:!0,depthWrite:!1,opacity:.9}));y.scale.set(25,25,1),y.visible=!1,t.add(y);const R=new Va(16751723,0,0,0);t.add(R);const L=_r(16743234,.6);t.add(L.line);const N=ui.map(se=>{t.add(Yc(se.au*Se.AU_TO_UNITS,se.colorHex,.22));const xe=new je(new Pt(se.visualRadius,24,24),new In({color:se.colorHex,roughness:.75,metalness:.05}));let Ce;se.hasRings&&(Ce=new je(new fi(se.visualRadius*1.35,se.visualRadius*2.2,48),new It({color:14075804,side:yt,transparent:!0,opacity:.55})),Ce.rotation.x=Math.PI/2.4,xe.add(Ce)),t.add(xe);const Ge=_r(se.colorHex,se.isInnerNBody?.45:.32);return t.add(Ge.line),{config:se,mesh:xe,trail:Ge,saturnRingsMesh:Ce}});t.add(Yc(Se.AU_TO_UNITS,3718648,.14));const G=_r(3718648,.65);t.add(G.line);const z=new Xt;t.add(z);const W=Xg();qu(W,e,0,0);let Z=_a("moon");const H=new je(new Pt(Se.EARTH_VISUAL_RADIUS,36,36),new In({map:W.texture,emissive:726825,emissiveIntensity:.34,roughness:.68,metalness:.08}));z.add(H);const ne=new je(new Pt(Se.EARTH_VISUAL_RADIUS*1.055,32,32),n_(6797311,.72,2.7));z.add(ne);const le=new je(new Pt(Se.EARTH_VISUAL_RADIUS*1.03,24,24),new It({color:959977,transparent:!0,opacity:.16,wireframe:!1}));z.add(le);const X=new je(new Pt(Se.MOON_VISUAL_RADIUS,32,32),new In({map:Z,emissive:1120295,emissiveIntensity:.24,roughness:.78,metalness:.04}));z.add(X);const K=new je(new Ko(.32,0),new It({color:16707722,wireframe:!0}));z.add(K);const me=[];for(let se=0;se<=96;se++){const xe=se/96*Math.PI*2;me.push(new I(Math.cos(xe),0,Math.sin(xe)))}const V=new Lr(new gt().setFromPoints(me),new Qi({color:8490232,transparent:!0,opacity:.35}));z.add(V);const $=_r(3462041,.55);z.add($.line);const re=_r(3718648,.72);z.add(re.line);const ie={scene:t,camera:i,renderer:r,sunLight:s,sunMesh:u,sunInnerHalo:f,sunCoronaSprite:g,sunOuterAura:p,nebulaInnerMesh:d,nebulaOuterMesh:S,blackHoleGroup:x,blackHoleDisk:C,intruderMesh:M,intruderHalo:y,intruderLight:R,intruderTrail:L,earthSystemGroup:z,earthMesh:H,earthAtmoMesh:ne,earthTideBulge:le,moonMesh:X,barycenterMarker:K,hillRingMesh:V,earthTrail:$,moonTrail:re,earthHelioTrail:G,planets:N,deepSpace:l,earthSurface:W,moonTexture:Z};return r.domElement.addEventListener("webglcontextlost",se=>{se.preventDefault()}),r.domElement.addEventListener("webglcontextrestored",()=>{r.setClearColor(527900,1);const se=[o,c,h,m,_,A,T,Z];o=Cr(),u_(l,o,t),c=_a("sun"),u.material.map=c,u.material.needsUpdate=!0,M.material.map=c,M.material.needsUpdate=!0,h=_n("rgba(255, 255, 255, 0.95)","rgba(255, 255, 255, 0.42)"),f.material.map=h,f.material.needsUpdate=!0,y.material.map=h,y.material.needsUpdate=!0,m=Fc(),g.material.map=m,g.material.needsUpdate=!0,_=_n("rgba(255, 255, 255, 0.24)","rgba(255, 255, 255, 0.07)"),p.material.map=_,p.material.needsUpdate=!0,A=Oc(),w.material.map=A,w.material.needsUpdate=!0,T=zc(),C.material.map=T,C.material.needsUpdate=!0,Z=_a("moon"),X.material.map=Z,X.material.needsUpdate=!0,ie.moonTexture=Z,W.texture.needsUpdate=!0;for(const xe of se)xe.dispose()}),ie}function Bs(n){n.earthHelioTrail.points=[],n.earthHelioTrail.line.geometry.setFromPoints([])}function Hs(n){n.intruderTrail.points=[],n.intruderTrail.line.geometry.setFromPoints([])}function qc(n){n.earthTrail.points=[],n.moonTrail.points=[],n.earthTrail.line.geometry.setFromPoints([]),n.moonTrail.line.geometry.setFromPoints([])}function $c(n){for(const e of n.planets)e.trail&&(e.trail.points=[],e.trail.line.geometry.setFromPoints([]))}function Mr(n,e){n.earthMesh.scale.setScalar(e.earthRadius),n.earthAtmoMesh.scale.setScalar(e.earthRadius)}function Zu(n){const e=n.solar.rAU*Se.AU_TO_UNITS,t=Math.max(1.25,n.sun.visualRadiusAU*Se.AU_TO_UNITS);return Math.max(Se.EARTH_VISUAL_RADIUS*n.earthRadius+.55,e-t-.55)}function Da(n,e){const t=e.sun,i=t.phase===de.BlackHole;if(n.sunMesh.visible=!i,n.sunInnerHalo.visible=!i,n.sunCoronaSprite.visible=!i,n.sunOuterAura.visible=!i,n.blackHoleGroup.visible=i,i){n.sunLight.color.setHex(16628340),n.sunLight.intensity=.28,n.blackHoleDisk.rotation.z+=.012,n.nebulaInnerMesh.visible=!1,n.nebulaOuterMesh.visible=!1;for(const h of n.planets)h.saturnRingsMesh&&(h.saturnRingsMesh.material.opacity=.55*t.saturnRingIntegrity);return}const r=Math.max(1.25,t.visualRadiusAU*Se.AU_TO_UNITS);n.sunMesh.scale.setScalar(r/Se.SUN_VISUAL_RADIUS),n.sunMesh.material.color.setHex(t.colorHex);const a=t.visualRadiusAU>.35,s=t.phase===de.WhiteDwarf,o=a?2.15:s?3.2:2.9,l=a?3.2:s?5:5.6,c=a?4.4:s?7.2:9.8;n.sunInnerHalo.scale.set(r*o,r*o,1),n.sunInnerHalo.material.color.setHex(t.colorHex),n.sunCoronaSprite.scale.set(r*l,r*l,1),n.sunCoronaSprite.material.color.setHex(t.colorHex),n.sunOuterAura.scale.set(r*c,r*c,1),n.sunOuterAura.material.color.setHex(t.colorHex),t.phase===de.RedGiant?n.sunLight.color.setHex(16756872):t.phase===de.WhiteDwarf?n.sunLight.color.setHex(14412542):n.sunLight.color.setHex(16776171),n.sunLight.intensity=t.lightIntensity;const u=t.nebulaProgress>.005;if(n.nebulaInnerMesh.visible=u,n.nebulaOuterMesh.visible=u,u){const h=Math.max(0,Math.min(1,(t.elapsedYears-330)/170)),f=18+260*h,m=28+410*h;n.nebulaInnerMesh.scale.set(f,f*.86,f),n.nebulaOuterMesh.scale.set(m,m*.92,m),n.nebulaInnerMesh.material.opacity=.18*t.nebulaProgress,n.nebulaOuterMesh.material.opacity=.14*t.nebulaProgress,n.nebulaInnerMesh.rotation.y+=.0014,n.nebulaOuterMesh.rotation.y-=9e-4}for(const h of n.planets)h.saturnRingsMesh&&(h.saturnRingsMesh.material.opacity=.55*t.saturnRingIntegrity)}function Gn(n,e){const t=e.climate,i=e.status===Re.Collided,{iceCover:r,heatFactor:a,dustFactor:s,magmaFactor:o}=Gu(e);if(i){(Math.abs(o-t.lastTextureHeat)>.02||Math.abs(r-t.lastTextureIce)>.02||Math.abs(t.liquidWater-t.lastTextureWater)>.02||Math.abs(t.lifeProb-t.lastTextureLife)>2.5||t.lastTextureWater<0)&&(Yg(n.earthSurface,o,r,t.liquidWater,t.lifeProb),t.lastTextureHeat=o,t.lastTextureIce=r,t.lastTextureWater=t.liquidWater,t.lastTextureLife=t.lifeProb),o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.1):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.28),o>.08?ln(n.earthAtmoMesh.material,16347926,.35+o*.55):r>.5?ln(n.earthAtmoMesh.material,12248829,.72):t.liquidWater>.2?ln(n.earthAtmoMesh.material,6207743,.62):t.atmosphere>.35?ln(n.earthAtmoMesh.material,9741240,.48):ln(n.earthAtmoMesh.material,6583435,.18);return}o>.005?(n.earthMesh.material.emissive.setHex(14235658),n.earthMesh.material.emissiveIntensity=o*1.15):(n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34);const l=e.asteroidImpact,c=l.impacted?Math.exp(-l.yearsSinceImpact/11):0,u=Math.max(s,c);(Math.abs(r-t.lastTextureIce)>.025||Math.abs(a-t.lastTextureHeat)>.025||l.impacted&&(l.lastVisualAge<0||Math.abs(l.yearsSinceImpact-l.lastVisualAge)>.35)||!l.impacted&&s>.05)&&(qu(n.earthSurface,r,a,s,l.impacted?{u:l.craterU,v:l.craterV,years:l.yearsSinceImpact,sootIntensity:c}:void 0),t.lastTextureIce=r,t.lastTextureHeat=a,l.impacted&&(l.lastVisualAge=l.yearsSinceImpact)),o>.05?ln(n.earthAtmoMesh.material,16347926,Math.min(.9,.32+o*.52)):a>.35?ln(n.earthAtmoMesh.material,16347926,Math.min(.92,.52+a*.36)):u>.14?ln(n.earthAtmoMesh.material,10257003,.55+Math.min(.32,u*.35)):r>.65?ln(n.earthAtmoMesh.material,12248829,.78):u>.05?ln(n.earthAtmoMesh.material,9741240,.7):ln(n.earthAtmoMesh.material,6797311,Math.max(.24,Math.min(.88,.72*t.atmosphere)))}function h_(n,e){Da(n,e),c_(n.deepSpace,e.cam.distance,e.cameraMode===Ne.Solar),n.sunMesh.rotation.y+=.002,n.sunCoronaSprite.material.rotation+=8e-4;const t=e.intruder;if(n.intruderMesh.visible=t.active,n.intruderHalo.visible=t.active,n.intruderLight.intensity=t.active?1.8:0,t.active){const T=t.xAU*Se.AU_TO_UNITS,C=t.zAU*Se.AU_TO_UNITS;n.intruderMesh.position.set(T,0,C),n.intruderHalo.position.set(T,0,C),n.intruderLight.position.set(T,0,C),n.intruderMesh.rotation.y+=.006,xr(n.intruderTrail,n.intruderMesh.position,2.4,240)}const i=e.solar.xAU*Se.AU_TO_UNITS,r=e.solar.zAU*Se.AU_TO_UNITS;n.earthSystemGroup.visible=!e.solar.engulfed,n.earthSystemGroup.position.set(i,0,r),e.solar.engulfed||xr(n.earthHelioTrail,n.earthSystemGroup.position,1.8,260);for(let T=0;T<n.planets.length;T++){const C=n.planets[T],M=e.solarPlanets[T];C.mesh.visible=!M.engulfed,C.trail&&(C.trail.line.visible=!M.engulfed),!M.engulfed&&(C.mesh.position.set(M.xAU*Se.AU_TO_UNITS,0,M.zAU*Se.AU_TO_UNITS),C.mesh.rotation.y+=.008,C.trail&&xr(C.trail,C.mesh.position,2.2,220))}const a=e.earthHelioAngle,s=Math.cos(a),o=-Math.sin(a),l=-Math.sin(a),c=-Math.cos(a),u=Zu(e),h=Math.min(1,u/7),f=Se.LUNAR_DISTANCE_TO_UNITS/ce.LUNAR_DISTANCE_KM*h,m=Math.max(1.25,e.sun.visualRadiusAU*Se.AU_TO_UNITS),g=e.earthMass,_=ce.MOON_MASS_IN_EARTH_MASSES,p=g+_,d=(e.rel.x*s+e.rel.y*l)*f,S=e.rel.z*f,x=(e.rel.x*o+e.rel.y*c)*f,v=-_/p,A=g/p;if(e.status!==Re.Collided){n.earthMesh.position.set(d*v,S*v,x*v),n.earthAtmoMesh.position.copy(n.earthMesh.position),n.earthTideBulge.position.copy(n.earthMesh.position),n.moonMesh.position.set(d*A,S*A,x*A);const T=n.moonMesh.getWorldPosition(new I);n.moonMesh.visible=!e.solar.engulfed&&T.length()>m+Se.MOON_VISUAL_RADIUS*.9;const C=Math.max(.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)/ce.LUNAR_DISTANCE_KM),M=Xa(e,C),y=1+Math.min(.45,Math.log10(1+M)*.14);n.earthTideBulge.scale.set(e.earthRadius,e.earthRadius,e.earthRadius*y),n.earthTideBulge.lookAt(T),n.earthMesh.rotation.y+=.012,n.moonMesh.rotation.y+=.01,xr(n.earthTrail,n.earthMesh.position,.25,180),xr(n.moonTrail,n.moonMesh.position,.25,220)}else n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0),n.earthMesh.rotation.y+=.018;const w=el(e)*f;n.hillRingMesh.scale.setScalar(Math.min(180,w)),n.hillRingMesh.visible=e.cameraMode===Ne.Earth&&!e.solar.escaped,n.barycenterMarker.rotation.y+=.025,n.barycenterMarker.visible=e.cameraMode===Ne.Earth}const f_=new ke(16347926),p_=new ke(9741240),ks=Math.PI/2-.14;function m_(){return{debrisGroup:null,debrisRing:null,protoMoonMesh:null,protoMoonBaseOrbitRadius:5.1,fragments:[],particles:null,particleAngles:new Float32Array(0),particleRadii:new Float32Array(0),particleSpeeds:new Float32Array(0),particleHeights:new Float32Array(0),particleEscaping:new Uint8Array(0),particleEscapeVels:[],lastParticleHeat:-1,shockwaveSphere:null,shockwaveRing:null,flashLight:null}}function jc(n,e,t){e.debrisGroup&&n.earthSystemGroup.remove(e.debrisGroup),e.debrisGroup=null,e.debrisRing=null,e.protoMoonMesh=null,e.fragments=[],e.particles=null,e.particleAngles=new Float32Array(0),e.particleRadii=new Float32Array(0),e.particleSpeeds=new Float32Array(0),e.particleHeights=new Float32Array(0),e.particleEscaping=new Uint8Array(0),e.particleEscapeVels=[],e.lastParticleHeat=-1,e.shockwaveSphere=null,e.shockwaveRing=null,e.flashLight=null,t.collision.timer=0,t.collision.shake=0,t.collision.postCollisionYears=0,t.collision.protoMoonProgress=0,t.collision.protoMoonAngleRad=-1.15,t.collision.ringRemaining=1,t.collision.bioRecovery=0,n.earthMesh.visible=!0,n.earthMesh.material.emissive.setHex(726825),n.earthMesh.material.emissiveIntensity=.34,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!0,n.moonMesh.visible=!0}function g_(n,e,t){n.earthMesh.visible=!0,n.earthAtmoMesh.visible=!0,n.earthTideBulge.visible=!1,n.moonMesh.visible=!1,n.earthMesh.position.set(0,0,0),n.earthAtmoMesh.position.set(0,0,0);const i=new Xt;i.position.set(0,0,0),n.earthSystemGroup.add(i);const r=Se.EARTH_VISUAL_RADIUS*t,a=new Va(16772565,11,55,0);i.add(a);const s=new je(new Pt(r*.95,24,24),new It({color:16707722,transparent:!0,opacity:.9,blending:dt,depthWrite:!1}));i.add(s);const o=new je(new fi(r*.9,r*1.55,48),new It({color:16347926,side:yt,transparent:!0,opacity:.85,blending:dt,depthWrite:!1}));o.rotation.x=ks,i.add(o);const l=new je(new fi(r*1.48,r*3.15,72),new It({map:qg(),color:16347926,side:yt,transparent:!0,opacity:0,depthWrite:!1}));l.rotation.x=ks,i.add(l);const c=new Xt;c.rotation.x=ks-Math.PI/2,i.add(c);const u=r*3.25,h=new je(new Pt(Se.MOON_VISUAL_RADIUS*.58,28,28),new In({map:n.moonTexture,emissive:1120295,emissiveIntensity:.24,roughness:.84,metalness:.04}));h.visible=!1,h.scale.setScalar(.01),c.add(h);const f=new er(.16,0),m=[];for(let y=0;y<64;y++){const R=Math.random()>.35,L=new ke(R?15357964:12730636),N=new ke(R?9741240:6583435),G=new In({color:L.clone(),emissive:new ke(16347926),emissiveIntensity:R?1.2:.4,roughness:.88}),z=new je(f,G),W=.4+Math.random()*1.1,Z=new I(W,W*(.55+Math.random()*.5),W*(.55+Math.random()*.5));z.scale.copy(Z);const H=Math.random()*Math.PI*2,ne=r*(1.45+Math.random()*1.7),le=.72/Math.sqrt(Math.max(1,ne)),X=(Math.random()-.5)*r*.32,K=y>=54,me=2.6+Math.random()*3.8,V=new I(Math.cos(H)*me,(Math.random()-.5)*me*.4,Math.sin(H)*me);z.position.set(Math.cos(H)*r*1.05,X*.4,Math.sin(H)*r*1.05);const $=new I((Math.random()-.5)*3.5,(Math.random()-.5)*3.5,(Math.random()-.5)*3.5);c.add(z),m.push({mesh:z,baseScale:Z,hotColor:L,coolColor:N,orbitRadius:ne,orbitAngle:H,orbitSpeed:le,heightOffset:X,escaping:K,escapeVelocity:V,angularVelocity:$})}const g=960,_=new Float32Array(g*3),p=new Float32Array(g*3),d=new Float32Array(g),S=new Float32Array(g),x=new Float32Array(g),v=new Float32Array(g),A=new Uint8Array(g),w=[];for(let y=0;y<g;y++){const R=Math.random()*Math.PI*2,L=r*(1.42+Math.random()*1.75),N=(Math.random()-.5)*r*.28,G=.78/Math.sqrt(Math.max(1,L)),z=Math.random()<.14?1:0;d[y]=R,S[y]=L,x[y]=G,v[y]=N,A[y]=z;const W=2+Math.random()*5.2;w.push(new I(Math.cos(R)*W,(Math.random()-.5)*W*.45,Math.sin(R)*W)),_[y*3]=Math.cos(R)*r*1.02,_[y*3+1]=N,_[y*3+2]=Math.sin(R)*r*1.02,p[y*3]=1,p[y*3+1]=.55,p[y*3+2]=.22}const T=new gt;T.setAttribute("position",new xt(_,3)),T.setAttribute("color",new xt(p,3));const C=new Dr({size:.36,map:Cr(),vertexColors:!0,transparent:!0,opacity:.88,blending:dt,depthWrite:!1}),M=new Nr(T,C);c.add(M),e.debrisGroup=i,e.debrisRing=l,e.protoMoonMesh=h,e.protoMoonBaseOrbitRadius=u,e.fragments=m,e.particles=M,e.particleAngles=d,e.particleRadii=S,e.particleSpeeds=x,e.particleHeights=v,e.particleEscaping=A,e.particleEscapeVels=w,e.lastParticleHeat=1,e.shockwaveSphere=s,e.shockwaveRing=o,e.flashLight=a}function __(n,e,t){if(e.status!==Re.Collided||!n.debrisGroup)return;e.collision.timer+=t;const i=e.collision.timer,r=e.collision.postCollisionYears,a=Math.exp(-r/9),s=1-a,o=e.collision.ringRemaining,l=e.collision.protoMoonProgress,c=zu(e),u=Se.EARTH_VISUAL_RADIUS*e.earthRadius,h=Zu(e),f=u*3.15,m=Math.min(1,h/Math.max(.1,f));if(n.debrisGroup.scale.setScalar(m),n.flashLight&&(n.flashLight.intensity=Math.max(0,11*Math.exp(-i*1.9))),n.shockwaveSphere){const d=1+i*6.5;n.shockwaveSphere.scale.set(d,d,d),n.shockwaveSphere.material.opacity=Math.max(0,.9*Math.exp(-i*1.6))}if(n.shockwaveRing){const d=1+i*7.8;n.shockwaveRing.scale.set(d,d,1),n.shockwaveRing.material.opacity=Math.max(0,.85*Math.exp(-i*.8))}if(n.debrisRing){const d=Math.min(1,Math.max(0,(i-.3)*.45));n.debrisRing.material.opacity=d*.62*o,n.debrisRing.material.color.copy(f_).lerp(p_,s),n.debrisRing.rotation.z+=t*.14}if(n.protoMoonMesh)if(l>.02&&Fr(e)){n.protoMoonMesh.visible=!0;const d=.18+l*.82;n.protoMoonMesh.scale.setScalar(d);const S=n.protoMoonBaseOrbitRadius+c*1.65,x=Math.min(S,h/Math.max(.1,m)),v=e.collision.protoMoonAngleRad;n.protoMoonMesh.position.set(Math.cos(v)*x,0,Math.sin(v)*x),n.protoMoonMesh.rotation.y+=t*.25}else n.protoMoonMesh.visible=!1;const g=1-Math.exp(-t*2.2),_=a>.01?a*1.15:0,p=Math.max(.18,Math.sqrt(o))*(1-l*.28);for(let d=0;d<n.fragments.length;d++){const S=n.fragments[d];if(S.escaping)S.mesh.position.addScaledVector(S.escapeVelocity,t),S.escapeVelocity.multiplyScalar(Math.exp(-t*.18)),S.mesh.visible=o>.25;else{S.mesh.visible=d/54<=o*1.15,S.orbitAngle+=S.orbitSpeed*t;const x=Math.cos(S.orbitAngle)*S.orbitRadius,v=Math.sin(S.orbitAngle)*S.orbitRadius,A=S.heightOffset*(1-Math.min(1,r/80)*.82);S.mesh.position.x+=(x-S.mesh.position.x)*g,S.mesh.position.y+=(A-S.mesh.position.y)*g,S.mesh.position.z+=(v-S.mesh.position.z)*g,S.mesh.scale.copy(S.baseScale).multiplyScalar(p)}S.mesh.material.color.copy(S.hotColor).lerp(S.coolColor,s),S.mesh.material.emissiveIntensity=_,S.mesh.rotation.x+=S.angularVelocity.x*t,S.mesh.rotation.y+=S.angularVelocity.y*t,S.mesh.rotation.z+=S.angularVelocity.z*t}if(n.particles){const d=n.particles.geometry.attributes.position,S=d.array,x=Math.exp(-t*.22);for(let A=0;A<n.particleAngles.length;A++)if(n.particleEscaping[A]===1){const w=n.particleEscapeVels[A];S[A*3]+=w.x*t,S[A*3+1]+=w.y*t,S[A*3+2]+=w.z*t,w.multiplyScalar(x)}else{n.particleAngles[A]+=n.particleSpeeds[A]*t;const w=n.particleRadii[A],T=n.particleAngles[A],C=Math.cos(T)*w,M=Math.sin(T)*w,y=n.particleHeights[A]*(1-Math.min(1,r/80)*.78);S[A*3]+=(C-S[A*3])*g,S[A*3+1]+=(y-S[A*3+1])*g,S[A*3+2]+=(M-S[A*3+2])*g}if(d.needsUpdate=!0,Math.abs(a-n.lastParticleHeat)>.025){const A=n.particles.geometry.attributes.color,w=A.array,T=.68+a*.32,C=.74-a*.19,M=.82-a*.6;for(let y=0;y<n.particleAngles.length;y++)w[y*3]=T,w[y*3+1]=C,w[y*3+2]=M;A.needsUpdate=!0,n.lastParticleHeat=a}const v=n.particles.material;v.opacity=.88*Math.max(.04,o)}}const An=new I,Ot=new I;function cn(n,e,t){const i=document.createElement("div");i.className="absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap",i.style.willChange="transform",i.style.display="none";const r=document.createElement("span");r.className=e;const a=document.createElement("span");return a.className=t,a.textContent=n,i.appendChild(r),i.appendChild(a),{root:i,textSpan:a}}function x_(n){n.innerHTML="";const e=cn("Sol","w-1.5 h-1.5 rounded-full bg-amber-300/90","text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase");n.appendChild(e.root);const t=cn("Tierra","w-2 h-2 rounded-full border border-[#5eb8ff] bg-[#5eb8ff]/15","text-[10px] font-mono-tech font-medium text-[#f1f5f9] tracking-wider uppercase");n.appendChild(t.root);const i=cn("Luna","w-1.5 h-1.5 rounded-full border border-slate-300/80","text-[10px] font-mono-tech text-slate-200 tracking-wider uppercase");n.appendChild(i.root);const r=cn("Proto-Luna","w-1.5 h-1.5 rounded-full border border-[#f4b860]/80","text-[10px] font-mono-tech text-[#f4b860]/90 tracking-wider uppercase");n.appendChild(r.root);const a=cn("Cinturón de Kuiper","w-1 h-1 rounded-full bg-sky-300/60","text-[9px] font-mono-tech text-sky-200/70 tracking-widest uppercase");n.appendChild(a.root);const s=cn("Nube de Oort","w-1.5 h-1.5 rounded-full border border-sky-200/50","text-[9px] font-mono-tech text-sky-100/75 tracking-widest uppercase");n.appendChild(s.root);const o=cn("Próxima Centauri · 4.24 al","w-1.5 h-1.5 rounded-full bg-orange-400","text-[10px] font-mono-tech text-orange-200/90 tracking-wider uppercase");n.appendChild(o.root);const l=cn("Estrella Intrusa · 0.75 M☉","w-2 h-2 rounded-full bg-orange-400","text-[10px] font-mono-tech font-medium text-orange-200 tracking-wider uppercase");n.appendChild(l.root);const c=cn("Asteroide · 10 km","w-2 h-2 rounded-full bg-orange-500","text-[10px] font-mono-tech font-medium text-orange-200 tracking-wider uppercase");n.appendChild(c.root);const u=cn("Eyección Solar (CME)","w-2 h-2 rounded-full bg-amber-300","text-[10px] font-mono-tech font-medium text-amber-200 tracking-wider uppercase");n.appendChild(u.root);const h=new Map;for(const f of ui){const m=cn(f.name,"w-1 h-1 rounded-full bg-slate-300/70","text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase");n.appendChild(m.root),h.set(f.name,m.root)}return{container:n,sun:e.root,sunText:e.textSpan,earth:t.root,earthText:t.textSpan,moon:i.root,protoMoon:r.root,kuiper:a.root,oort:s.root,proxima:o.root,intruder:l.root,dinoAsteroid:c.root,cme:u.root,planets:h}}function un(n,e,t,i,r,a){if(An.copy(e),An.y+=a,An.project(t),An.z<-1||An.z>1||Math.abs(An.x)>1.05||Math.abs(An.y)>1.05){n.style.display="none";return}const s=(An.x*.5+.5)*i,o=(-An.y*.5+.5)*r;n.style.display="flex",n.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -135%)`}function M_(n,e,t,i,r){if(!r.showLabels){n.container.style.display="none";return}n.container.style.display="block";const a=window.innerWidth,s=window.innerHeight,o=r.cameraMode!==Ne.Earth;if(o||r.cam.lockToSun){r.sun.phase===de.BlackHole?n.sunText.textContent="Agujero Negro · 1.00 M☉":r.sun.phase===de.Subgiant?n.sunText.textContent="Sol · Subgigante":r.sun.phase===de.RedGiant?n.sunText.textContent="Gigante Roja":r.sun.phase===de.PlanetaryNebula?n.sunText.textContent="Nebulosa":r.sun.phase===de.WhiteDwarf?n.sunText.textContent="Enana Blanca":n.sunText.textContent="Sol",Ot.set(0,0,0);const u=r.sun.phase===de.BlackHole?8.2:r.sun.visualRadiusAU*Se.AU_TO_UNITS+3.5;un(n.sun,Ot,e.camera,a,s,u)}else n.sun.style.display="none";if(r.solar.engulfed)n.earth.style.display="none",n.moon.style.display="none",n.protoMoon.style.display="none";else{r.status===Re.Collided?r.climate.tempC>525?n.earthText.textContent="Tierra · Magma":r.climate.lifeProb>=15?n.earthText.textContent="Tierra · Renacida":r.climate.iceCover>.35?n.earthText.textContent="Tierra · Helada":r.climate.liquidWater>.2?n.earthText.textContent="Tierra · Primordial":n.earthText.textContent="Tierra · Basalto":r.climate.tempC>525?n.earthText.textContent="Tierra · Incandescente":(r.sun.phase===de.WhiteDwarf||r.sun.phase===de.BlackHole)&&r.climate.tempC<-100?n.earthText.textContent="Tierra · Congelada":n.earthText.textContent="Tierra",e.earthMesh.getWorldPosition(Ot);const u=r.cameraMode===Ne.Earth?r.earthRadius*2.2:3.2;un(n.earth,Ot,e.camera,a,s,u),r.cameraMode===Ne.Earth&&r.status!==Re.Collided?(e.moonMesh.getWorldPosition(Ot),un(n.moon,Ot,e.camera,a,s,1.5)):n.moon.style.display="none",r.cameraMode===Ne.Earth&&r.status===Re.Collided&&r.collision.protoMoonProgress>=.2&&t.protoMoonMesh&&t.protoMoonMesh.visible?(t.protoMoonMesh.getWorldPosition(Ot),un(n.protoMoon,Ot,e.camera,a,s,1.15)):n.protoMoon.style.display="none"}for(let u=0;u<e.planets.length;u++){const h=e.planets[u],f=r.solarPlanets[u],m=n.planets.get(h.config.name);if(m){if(!o||f.engulfed){m.style.display="none";continue}h.mesh.getWorldPosition(Ot),un(m,Ot,e.camera,a,s,h.config.visualRadius+2.4)}}const l=r.cameraMode===Ne.Solar,c=r.cam.distance;if(l&&c>=480&&c<1900?un(n.kuiper,e.deepSpace.kuiperLabelPos,e.camera,a,s,0):n.kuiper.style.display="none",l&&c>=1100?un(n.oort,e.deepSpace.oortLabelPos,e.camera,a,s,0):n.oort.style.display="none",l&&c>=900?un(n.proxima,e.deepSpace.proximaWorldPos,e.camera,a,s,65):n.proxima.style.display="none",r.intruder.active?(e.intruderMesh.getWorldPosition(Ot),un(n.intruder,Ot,e.camera,a,s,9.5)):n.intruder.style.display="none",r.asteroidImpact.active&&!r.asteroidImpact.impacted&&!r.solar.engulfed&&i.asteroidMesh.visible?(i.asteroidMesh.getWorldPosition(Ot),un(n.dinoAsteroid,Ot,e.camera,a,s,1.3)):n.dinoAsteroid.style.display="none",r.solarStorm.active&&!r.solarStorm.hitEarth){const u=r.solarStorm.frontAU*Se.AU_TO_UNITS;Ot.set(r.solarStorm.dirX*u,0,r.solarStorm.dirZ*u),un(n.cme,Ot,e.camera,a,s,14)}else n.cme.style.display="none"}function Oi(n,e,t,i,r,a,s,o,l="rgba(148, 163, 184, 0.24)"){if(n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle=l,n.lineWidth=.8,n.stroke(),!(r<=.005)){if(n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip(),n.fillStyle=s,n.beginPath(),r>=.995)n.arc(e,t,i,0,Math.PI*2);else{const c=i*Math.abs(2*r-1);a?(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!1),r>.5?n.ellipse(e,t,c,i,0,Math.PI/2,Math.PI*1.5,!1):n.ellipse(e,t,c,i,0,Math.PI/2,-Math.PI/2,!0)):(n.arc(e,t,i,-Math.PI/2,Math.PI/2,!0),r>.5?n.ellipse(e,t,c,i,0,Math.PI/2,-Math.PI/2,!0):n.ellipse(e,t,c,i,0,Math.PI/2,Math.PI*1.5,!1))}n.closePath(),n.fill(),n.restore()}}function v_(n,e,t,i,r){const a=n.createLinearGradient(0,t*.25,0,t-18);a.addColorStop(0,"rgba(16, 185, 129, 0)"),a.addColorStop(.75,`rgba(16, 185, 129, ${(.22*i).toFixed(3)})`),a.addColorStop(1,`rgba(52, 211, 153, ${(.14*i).toFixed(3)})`),n.fillStyle=a,n.fillRect(0,t*.25,e,t-18),n.save(),n.globalCompositeOperation="lighter";const s=[{baseY:t*.34,amp:14,freq:2.3,speed:1.1,height:48,alpha:.42},{baseY:t*.28,amp:11,freq:3.1,speed:-.85,height:42,alpha:.32},{baseY:t*.42,amp:10,freq:1.8,speed:1.4,height:34,alpha:.28}];for(let o=0;o<s.length;o++){const l=s[o];for(let c=0;c<e;c+=3){const u=c/e,h=Math.sin(u*Math.PI*l.freq+r*l.speed)*l.amp+Math.sin(u*Math.PI*5.2-r*1.7+o)*5,f=Math.sin(u*Math.PI),m=.5+.5*Math.sin(u*46+r*2.8+o*2.1),g=l.alpha*i*f*(.45+.75*m);if(g<.01)continue;const _=l.baseY+h-l.height*(.85+.25*m),p=l.baseY+h+8,d=n.createLinearGradient(c,p,c,_);d.addColorStop(0,"rgba(52, 211, 153, 0)"),d.addColorStop(.24,`rgba(52, 211, 153, ${g.toFixed(3)})`),d.addColorStop(.55,`rgba(34, 211, 238, ${(g*.78).toFixed(3)})`),d.addColorStop(.84,`rgba(168, 85, 247, ${(g*.65).toFixed(3)})`),d.addColorStop(1,"rgba(168, 85, 247, 0)"),n.fillStyle=d,n.fillRect(c,_,3.2,p-_)}}n.restore()}function Fo(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,a=n.height,s=t.phase;if(e.solar.engulfed){const M=i.createRadialGradient(r*.5,a*.5,10,r*.5,a*.5,r*.72);M.addColorStop(0,"#fef08a"),M.addColorStop(.42,"#ef4423"),M.addColorStop(1,"#7c1a08"),i.fillStyle=M,i.fillRect(0,0,r,a),i.fillStyle="#fff7ed",i.font="bold 12px Inter, sans-serif",i.textAlign="center",i.fillText("Planeta absorbido por el Sol",r*.5,a*.52);return}const o=e.sun.phase===de.BlackHole||e.solar.escaped&&e.solar.rAU>10,l=o?0:e.status===Re.Collided?.35:.04+s.illum*.22,c=i.createLinearGradient(0,0,0,a);o?(c.addColorStop(0,"#02040a"),c.addColorStop(.7,"#040812"),c.addColorStop(1,"#060b16")):e.sun.phase===de.RedGiant?(c.addColorStop(0,"#2a0f14"),c.addColorStop(.68,"#5c1f16"),c.addColorStop(1,"#8c3119")):e.sun.phase===de.WhiteDwarf?(c.addColorStop(0,"#04070f"),c.addColorStop(.7,"#09101f"),c.addColorStop(1,"#111c33")):(c.addColorStop(0,"#0a1224"),c.addColorStop(.7,`rgba(17, 26, 46, ${(.95-l*.3).toFixed(2)})`),c.addColorStop(1,"#1e2f4f")),i.fillStyle=c,i.fillRect(0,0,r,a);const u=At(777),h=o?.9:Math.max(.28,.85-s.illum*.45);i.fillStyle=`rgba(255,255,255,${h.toFixed(2)})`;for(let M=0;M<48;M++)i.fillRect(u()*r,u()*(a-26),1.2,1.2);e.solarStorm.auroraIntensity>.02&&!e.solar.engulfed&&v_(i,r,a,e.solarStorm.auroraIntensity,e.solarStorm.elapsedSec),i.fillStyle="#080e1c",i.beginPath(),i.moveTo(0,a),i.lineTo(0,a-22),i.quadraticCurveTo(r*.25,a-34,r*.5,a-20),i.quadraticCurveTo(r*.78,a-10,r,a-26),i.lineTo(r,a),i.closePath(),i.fill();const f=14,m=r*.23,g=a*.46,_=i.createRadialGradient(m-4,g-4,2,m,g,f);o?(_.addColorStop(0,"#64748b"),_.addColorStop(1,"#334155"),Oi(i,m,g,f,1,!0,_,"#0f172a")):(_.addColorStop(0,"#e2e8f0"),_.addColorStop(1,"#94a3b8"),Oi(i,m,g,f,s.illum,s.isWaxing,_,"#0f172a")),i.fillStyle="#94a3b8",i.font="10px Inter, sans-serif",i.textAlign="center",i.fillText("Luna ref. (0.52°)",m,g+f+16);const p=r*.7,d=a*.45;if(e.status===Re.Collided){const M=Math.exp(-e.collision.postCollisionYears/9),y=e.collision.ringRemaining,R=Math.max(.08,.72*y),L=o&&M<.15?36:Math.round(168+M*86),N=o&&M<.15?44:Math.round(182-M*46),G=o&&M<.15?58:Math.round(202-M*150);if(i.save(),i.translate(r*.52,a*.88),i.rotate(-.18),i.strokeStyle=`rgba(${L}, ${N}, ${G}, ${R.toFixed(3)})`,i.lineWidth=Math.max(2,11*y+M*5),i.beginPath(),i.ellipse(0,0,r*.78,a*.58,0,Math.PI*1.06,Math.PI*1.94),i.stroke(),i.strokeStyle=`rgba(${L}, ${N}, ${G}, ${(R*.45).toFixed(3)})`,i.lineWidth=Math.max(1,5*y),i.beginPath(),i.ellipse(0,0,r*.72,a*.53,0,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.restore(),t.hasActiveSatellite){const z=Math.max(4,Math.min(52,f*t.angularSizeMultiplier));if(o){Oi(i,p,d,z,0,!1,"#02040a","#02040a","rgba(148, 163, 184, 0.14)"),i.fillStyle="#94a3b8",i.fillText("Sin luz solar",p,Math.min(a-30,d+z+16));return}if(s.isSolarEclipse){const H=i.createRadialGradient(p,d,z*.9,p,d,z*1.85);H.addColorStop(0,"rgba(254, 240, 138, 0.85)"),H.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),H.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=H,i.beginPath(),i.arc(p,d,z*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const H=i.createRadialGradient(p,d,z*.6,p,d,z*2);H.addColorStop(0,`rgba(203, 213, 225, ${(.28*s.illum).toFixed(2)})`),H.addColorStop(1,"rgba(148, 163, 184, 0)"),i.fillStyle=H,i.beginPath(),i.arc(p,d,z*2,0,Math.PI*2),i.fill()}const W=s.isWaxing?z*.3:-z*.3,Z=i.createRadialGradient(p+W,d-z*.25,z*.1,p,d,z);Z.addColorStop(0,"#f1f5f9"),Z.addColorStop(.7,"#94a3b8"),Z.addColorStop(1,"#475569"),Oi(i,p,d,z,s.illum,s.isWaxing,Z,"#0b1120"),i.fillStyle="#e2e8f0",i.fillText(s.isSolarEclipse?"Eclipse Solar":"Proto-Luna",p,Math.min(a-30,d+z+16))}else i.fillStyle=M>.25?"#fdba74":"#cbd5e1",i.fillText(M>.25?"Anillo incandescente":"Anillo rocoso",p,a-32);return}const x=Math.max(12e3,t.currentDistanceKm)/ce.LUNAR_DISTANCE_KM,v=1/Math.max(.25,x),A=Math.max(3,Math.min(52,f*v));if(o){Oi(i,p,d,A,0,!1,"#02040a","#02040a","rgba(148, 163, 184, 0.14)"),i.fillStyle="#94a3b8",i.fillText("Sin luz solar",p,Math.min(a-30,d+A+16));return}if(s.isSolarEclipse){const M=i.createRadialGradient(p,d,A*.9,p,d,A*1.85);M.addColorStop(0,"rgba(254, 240, 138, 0.85)"),M.addColorStop(.4,"rgba(251, 146, 60, 0.35)"),M.addColorStop(1,"rgba(251, 146, 60, 0)"),i.fillStyle=M,i.beginPath(),i.arc(p,d,A*1.85,0,Math.PI*2),i.fill()}else if(s.illum>.05){const M=.28*s.illum,y=i.createRadialGradient(p,d,A*.6,p,d,A*2.1);y.addColorStop(0,`rgba(203, 213, 225, ${M.toFixed(2)})`),y.addColorStop(1,"rgba(56, 189, 248, 0)"),i.fillStyle=y,i.beginPath(),i.arc(p,d,A*2.1,0,Math.PI*2),i.fill()}const w=s.isWaxing?A*.3:-A*.3,T=i.createRadialGradient(p+w,d-A*.25,A*.1,p,d,A);T.addColorStop(0,"#f8fafc"),T.addColorStop(.7,"#cbd5e1"),T.addColorStop(1,"#64748b"),Oi(i,p,d,A,s.illum,s.isWaxing,T,"#0b1120"),i.fillStyle="#e2e8f0";const C=e.status===Re.Ruptured?"Escapando al espacio":s.isSolarEclipse?"Eclipse Solar":"Luna simulada";i.fillText(C,p,Math.min(a-30,d+A+16))}const S_=`
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,y_=`
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  float edgeX = sin(vUv.x * 3.14159265);
  float edgeY = sin(vUv.y * 3.14159265);
  float mask = pow(max(0.0, edgeX * edgeY), 0.72);
  float wave = 0.55 + 0.45 * sin(vUv.x * 16.0 - uTime * 5.2 + sin(vUv.y * 12.0 + uTime * 3.0) * 1.6);
  float streak = 0.5 + 0.5 * sin(vUv.y * 28.0 + uTime * 4.5);
  float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 1.2);
  vec3 hotCore = vec3(1.0, 0.94, 0.72);
  vec3 plasmaOrange = vec3(0.98, 0.52, 0.14);
  vec3 col = mix(plasmaOrange, hotCore, clamp(wave * 0.65 + rim * 0.45, 0.0, 1.0));
  float alpha = mask * (0.38 + 0.34 * wave + 0.18 * streak + 0.25 * rim) * uOpacity;
  gl_FragColor = vec4(col, alpha);
}
`,b_=`
varying vec3 vLocalDir;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vLocalDir = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,E_=`
uniform float uTime;
uniform float uIntensity;
varying vec3 vLocalDir;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vec3 viewDir = normalize(vViewPos);
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.0);
  float nose = smoothstep(-0.15, 1.0, vLocalDir.z);
  float hotTip = pow(max(0.0, vLocalDir.z), 5.0);
  float ripple = 0.5 + 0.5 * sin(vLocalDir.z * 14.0 - uTime * 6.5);
  float ring = pow(smoothstep(0.1, 0.95, ripple), 2.0);
  vec3 cyanShield = vec3(0.22, 0.74, 0.97);
  vec3 violetEdge = vec3(0.55, 0.45, 0.98);
  vec3 goldImpact = vec3(1.0, 0.78, 0.36);
  vec3 col = mix(violetEdge, cyanShield, nose);
  col = mix(col, goldImpact, hotTip * (0.48 + 0.28 * ripple));
  float alpha = (fresnel * 0.78 + nose * 0.14 + hotTip * 0.35 + ring * nose * 0.18) * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
}
`,Kc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Zc=`
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  float a = vUv.x * 6.2831853;
  float rays = 0.5 + 0.5 * sin(a * 11.0 + uTime * 2.4 + sin(a * 5.0 - uTime * 1.3) * 1.4);
  float fine = 0.5 + 0.5 * sin(a * 23.0 - uTime * 3.8);
  float shimmer = pow(rays, 1.6) * (0.65 + 0.35 * fine);
  float vertical = sin(vUv.y * 3.14159265);
  vec3 emerald = vec3(0.2, 0.85, 0.58);
  vec3 cyan = vec3(0.18, 0.82, 0.92);
  vec3 violet = vec3(0.68, 0.36, 0.96);
  vec3 col = mix(emerald, cyan, smoothstep(0.15, 0.6, vUv.y));
  col = mix(col, violet, smoothstep(0.5, 0.95, vUv.y));
  float alpha = vertical * (0.35 + 0.85 * shimmer) * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
}
`;function A_(n){const e=[],i=[2.05,2.65],r=26;for(let s=0;s<i.length;s++){const o=i[s];for(let l=0;l<10;l++){const c=l/10*Math.PI*2,u=Math.cos(c),h=Math.sin(c),f=Math.max(0,u),m=Math.max(0,-u),g=1-.18*f+.55*m;for(let _=0;_<r;_++){const p=-1.16+_/r*2.32,d=-1.16+(_+1)/r*2.32,S=n*o*Math.cos(p)*Math.cos(p),x=n*o*Math.cos(d)*Math.cos(d),v=S*Math.cos(p)*g,A=x*Math.cos(d)*g;e.push(v*h,S*Math.sin(p),v*u,A*h,x*Math.sin(d),A*u)}}}const a=new gt;return a.setAttribute("position",new mt(e,3)),a}function T_(n){const e=new Xt;e.visible=!1,n.scene.add(e);let t=_n("rgba(255, 252, 230, 1)","rgba(251, 146, 60, 0.55)");const i=new Wn(new Cn({map:t,blending:dt,transparent:!0,depthWrite:!1,opacity:.95}));i.scale.set(22,22,1),e.add(i);const r=new je(new Pt(1,32,20,-.58,1.16,Math.PI*.28,Math.PI*.44),new Wt({vertexShader:S_,fragmentShader:y_,uniforms:{uTime:{value:0},uOpacity:{value:0}},transparent:!0,blending:dt,side:yt,depthWrite:!1}));e.add(r);const a=280,s=At(4409),o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a);for(let T=0;T<a;T++){const C=(s()-.5)*.98,M=(s()-.5)*.52,y=Math.cos(M);c[T*3]=y*Math.cos(C),c[T*3+1]=Math.sin(M),c[T*3+2]=y*Math.sin(C),u[T]=s()*.56;const R=s();l[T*3]=1,l[T*3+1]=.52+R*.42,l[T*3+2]=.14+R*.58}let h=Cr();const f=new gt;f.setAttribute("position",new xt(o,3)),f.setAttribute("color",new xt(l,3));const m=new Nr(f,new Dr({size:2.3,map:h,vertexColors:!0,transparent:!0,opacity:.85,blending:dt,depthWrite:!1}));e.add(m);const g=new Xt;g.visible=!1,n.earthSystemGroup.add(g);const _=new Pt(Se.EARTH_VISUAL_RADIUS*2.15,32,20,0,Math.PI*2,0,Math.PI*.58);_.rotateX(Math.PI/2);const p=new je(_,new Wt({vertexShader:b_,fragmentShader:E_,uniforms:{uTime:{value:0},uIntensity:{value:0}},transparent:!0,blending:dt,side:yt,depthWrite:!1}));g.add(p);const d=new Th(A_(Se.EARTH_VISUAL_RADIUS),new Qi({color:6207743,transparent:!0,opacity:0,blending:dt,depthWrite:!1}));g.add(d);const S=Se.EARTH_VISUAL_RADIUS,x=new Wt({vertexShader:Kc,fragmentShader:Zc,uniforms:{uTime:{value:0},uIntensity:{value:0}},transparent:!0,blending:dt,side:yt,depthWrite:!1}),v=new je(new Ga(S*.62,S*.44,S*.34,48,1,!0),x);v.position.y=S*.9,g.add(v);const A=new Wt({vertexShader:Kc,fragmentShader:Zc,uniforms:{uTime:{value:0},uIntensity:{value:0}},transparent:!0,blending:dt,side:yt,depthWrite:!1}),w=new je(new Ga(S*.44,S*.62,S*.34,48,1,!0),A);return w.position.y=-S*.9,g.add(w),n.renderer.domElement.addEventListener("webglcontextrestored",()=>{const T=t,C=h;t=_n("rgba(255, 252, 230, 1)","rgba(251, 146, 60, 0.55)"),h=Cr(),i.material.map=t,i.material.needsUpdate=!0,m.material.map=h,m.material.needsUpdate=!0,T.dispose(),C.dispose()}),{cmeGroup:e,flareSprite:i,cmeWaveMesh:r,cmeParticles:m,cmeParticleDirs:c,cmeParticleLag:u,magGroup:g,bowShockMesh:p,fieldLines:d,auroraNorthMesh:v,auroraSouthMesh:w}}function va(n){n.cmeGroup.visible=!1,n.magGroup.visible=!1,n.cmeWaveMesh.material.uniforms.uOpacity.value=0,n.bowShockMesh.material.uniforms.uIntensity.value=0,n.fieldLines.material.opacity=0,n.auroraNorthMesh.material.uniforms.uIntensity.value=0,n.auroraSouthMesh.material.uniforms.uIntensity.value=0}function w_(n,e,t){const i=t.solarStorm;if(!i.active){n.cmeGroup.visible=!1,n.magGroup.visible=!1;return}const r=Math.max(0,1-Math.max(0,i.frontAU-2.2)/2.6);if(n.cmeGroup.visible=r>.01,n.cmeGroup.visible){const s=Math.max(1.25,t.sun.visualRadiusAU*Se.AU_TO_UNITS),o=i.elapsedSec<2.8;if(n.flareSprite.visible=o,o){const p=Math.max(0,1-i.elapsedSec/2.8),d=1+.25*Math.sin(i.elapsedSec*9);n.flareSprite.position.set(i.dirX*s*1.02,0,i.dirZ*s*1.02);const S=18+18*p*d;n.flareSprite.scale.set(S,S,1),n.flareSprite.material.opacity=p*.95}const l=i.frontAU*Se.AU_TO_UNITS,c=Math.atan2(i.dirZ,-i.dirX);n.cmeWaveMesh.scale.setScalar(l),n.cmeWaveMesh.rotation.y=c,n.cmeWaveMesh.material.uniforms.uTime.value=i.elapsedSec,n.cmeWaveMesh.material.uniforms.uOpacity.value=r*.9;const u=n.cmeParticles.geometry.attributes.position,h=u.array,f=n.cmeParticleDirs,m=n.cmeParticleLag,g=i.dirX,_=i.dirZ;for(let p=0;p<m.length;p++){const S=Math.max(.12,i.frontAU-m[p])*Se.AU_TO_UNITS,x=f[p*3],v=f[p*3+1],A=f[p*3+2];h[p*3]=(x*g-A*_)*S,h[p*3+1]=v*S,h[p*3+2]=(x*_+A*g)*S}u.needsUpdate=!0,n.cmeParticles.material.opacity=r*.85}const a=!t.solar.engulfed&&(i.impactIntensity>.01||i.auroraIntensity>.01);if(n.magGroup.visible=a,a){n.magGroup.position.copy(e.earthMesh.position);const s=t.earthRadius*Math.max(.75,Math.min(1.25,Math.pow(t.earthMass,.25)));n.magGroup.scale.setScalar(s);const o=Math.atan2(-t.solar.xAU,-t.solar.zAU);n.bowShockMesh.rotation.y=o,n.bowShockMesh.material.uniforms.uTime.value=i.elapsedSec,n.bowShockMesh.material.uniforms.uIntensity.value=i.impactIntensity,n.fieldLines.rotation.y=o,n.fieldLines.material.opacity=i.impactIntensity*.56,n.auroraNorthMesh.material.uniforms.uTime.value=i.elapsedSec,n.auroraNorthMesh.material.uniforms.uIntensity.value=i.auroraIntensity,n.auroraSouthMesh.material.uniforms.uTime.value=i.elapsedSec,n.auroraSouthMesh.material.uniforms.uIntensity.value=i.auroraIntensity}}function R_(){return{event:Lt.Normal,eventAgeYears:0,tempC:14.8,targetTempC:14.8,seasonalWaveC:0,iceCover:.12,liquidWater:.88,atmosphere:1,solarAtmoRetention:1,axialStability:.96,lifeProb:96,factors:{temp:100,grav:100,tides:100,axial:96},lastTextureIce:-1,lastTextureHeat:-1,lastTextureWater:-1,lastTextureLife:-1,history:[{years:0,tempC:14.8,lifeProb:96}]}}function Ju(){return{initialDistanceDL:1,earthMass:1,earthRadius:1,gravityMultiplier:1,sunInitialDistanceAU:1,sun:Dg(),intruder:Ag(),asteroidImpact:yg(),solarStorm:Ng(),solar:{xAU:1,zAU:0,vxAU:0,vzAU:-Math.sqrt(ce.SUN_MU_AU3_PER_DAY2),rAU:1,escaped:!1,engulfed:!1},earthHelioAngle:0,rel:{x:0,y:0,z:0,vx:0,vy:0,vz:0},minDistanceKm:0,maxDistanceKm:0,status:Re.Stable,collision:{impactVelocityKmS:0,energyJoules:0,chicxulubEquivalent:0,timer:0,shake:0,postCollisionYears:0,protoMoonProgress:0,protoMoonAngleRad:-1.15,ringRemaining:1,bioRecovery:0},paused:!1,timeScale:rt.Days,speedMultiplier:1,daysElapsed:0,asteroidsDeflected:0,climate:R_(),cameraMode:Ne.Earth,cam:{yaw:.65,pitch:.42,distance:30,targetDistance:30,lockToSun:!1,isDragging:!1,lastX:0,lastY:0,pinchDistance:0},showLabels:!0,activeExperimentId:null,solarPlanets:Wg()}}function Jc(n){const e=n.cameraMode,t=n.cam,i=n.showLabels,r=Ju();Object.assign(n,r),n.cameraMode=e,n.cam=t,n.showLabels=i}function B(n){const e=document.getElementById(n);if(!e)throw new Error(`Required DOM element not found: #${n}`);return e}const C_='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',P_='<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';function Sa(n){B("mass-slider").value=n.earthMass.toFixed(2),B("mass-val").textContent=`${n.earthMass.toFixed(2)} M⊕`,B("radius-slider").value=n.earthRadius.toFixed(2),B("radius-val").textContent=`${n.earthRadius.toFixed(2)} R⊕`,B("gravity-slider").value=n.gravityMultiplier.toFixed(2),B("gravity-val").textContent=`${n.gravityMultiplier.toFixed(2)}× G`}function Tn(n){B("time-scale-select").value=n.timeScale,B("speed-slider").value=n.speedMultiplier.toFixed(1),B("speed-val").textContent=`${n.speedMultiplier.toFixed(1)}×`}function ya(n){B("dist-slider").value=n.toFixed(2),B("dist-val").textContent=`${n.toFixed(2)}× DL`,B("dist-km-val").textContent=`${Math.round(n*ce.LUNAR_DISTANCE_KM).toLocaleString("es")} km`}function Gs(n){B("sun-dist-slider").value=n.toFixed(2),B("sun-dist-val").textContent=`${n.toFixed(2)} UA`}function vr(n){const e=B("sun-dist-slider");e.min=n?"0.05":"0.35",e.step=n?"0.01":"0.05",B("btn-wd-hz").classList.toggle("hidden",!n)}function U_(n){document.querySelectorAll(".cam-btn").forEach(e=>{const t=e.dataset.cam===n;e.className=t?"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex items-center gap-1.5":"cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5";const i=e.querySelector("svg");i&&i.classList.toggle("text-[#5eb8ff]",t)})}function Sr(n){B("climate-event-badge").textContent=nr[n].label,document.querySelectorAll(".event-btn").forEach(e=>{e.className=e.dataset.event===n?"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-[#5eb8ff]/15 text-slate-100 border border-[#5eb8ff]/45 transition":"event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-300 border border-blue-200/15 transition"})}function wn(n){B("btn-play-pause").innerHTML=n?C_:P_}function zi(n){const e=B("btn-lock-sun");e.className=n?"px-2 py-1 rounded-lg text-[11px] font-medium text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5"}function Qc(n){const e=B("btn-toggle-perf");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function eu(n){const e=B("btn-toggle-labels");e.className=n?"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5":"px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5";const t=e.querySelector("svg");t&&t.classList.toggle("text-[#5eb8ff]",n)}function ba(n){const e=B("btn-dying-sun"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-[#f4b860]/50 bg-[#f4b860]/15 text-[#f4b860] transition flex items-center justify-center gap-1.5",t&&(t.textContent="Evolución solar activa")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-red-400/35 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Iniciar Muerte del Sol (500 a)"))}function Bi(n){const e=B("btn-intruder-star"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Estrella intrusa en tránsito")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Lanzar Estrella Intrusa (0.75 M☉)"))}function yr(n){const e=B("btn-black-hole"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/55 bg-violet-500/20 text-violet-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Agujero Negro activo (1 M☉)")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/35 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Colapsar Sol en Agujero Negro (1 M☉)"))}function Ea(n){const e=B("btn-dino-asteroid"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Asteroide Chicxulub activo")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Impacto Asteroide 10 km (Chicxulub)"))}function br(n){const e=B("btn-solar-storm"),t=e.querySelector("span");n?(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-emerald-400/55 bg-emerald-500/20 text-emerald-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Tormenta solar en curso")):(e.className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 transition flex items-center justify-center gap-1.5",t&&(t.textContent="Lanzar Tormenta Solar (Auroras)"))}function Qu(n){Object.values(Tr).forEach(e=>{B(`tab-${e}`).classList.toggle("hidden",e!==n)}),document.querySelectorAll(".tab-btn").forEach(e=>{e.className=e.dataset.tab===n?"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 border-b-2 border-[#5eb8ff] transition":"tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition"})}function Vs(n){document.querySelectorAll(".experiment-card").forEach(e=>{const t=n!==null&&e.dataset.experiment===n;e.className=t?"experiment-card w-full text-left p-2.5 rounded-lg bg-[#f4b860]/12 border border-[#f4b860]/50 transition space-y-1":"experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1"})}function I_(n){const e=B("experiments-list");e.innerHTML="";for(const t of Du){const i=document.createElement("button");i.type="button",i.dataset.experiment=t.id,i.className="experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1";const r=document.createElement("div");r.className="flex items-center justify-between gap-2";const a=document.createElement("span");a.className="text-[9px] font-mono-tech uppercase tracking-wider text-[#f4b860]",a.textContent=t.tag;const s=document.createElement("span");s.className="text-[9px] font-mono-tech text-slate-400",s.textContent="Probar →",r.appendChild(a),r.appendChild(s);const o=document.createElement("div");o.className="text-[12px] font-semibold text-slate-100 leading-snug",o.textContent=t.title;const l=document.createElement("p");l.className="text-[10px] text-slate-300/85 leading-snug",l.textContent=t.description,i.appendChild(r),i.appendChild(o),i.appendChild(l),i.addEventListener("click",()=>{n.onRunExperiment(t.id)}),e.appendChild(i)}}function Aa(n,e,t){n.classList.toggle("lg:flex",t),n.classList.toggle("lg:hidden",!t),e.className=t?"px-2 py-1 rounded-lg text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition":"px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-blue-300/10 transition"}function Ws(n){const e=n==="explore";B("left-tab-explore").classList.toggle("hidden",!e),B("left-tab-lab").classList.toggle("hidden",e),B("btn-left-explore").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#f4b860] transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition",B("btn-left-lab").className=e?"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition":"flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#5eb8ff] transition"}function L_(){const n=document.querySelectorAll(".lab-accordion-trigger");n.forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.accordion;if(!t)return;const i=document.querySelector(`[data-accordion-body="${t}"]`),r=i!==null&&!i.classList.contains("hidden");n.forEach(a=>{const s=a.dataset.accordion;if(!s)return;const o=document.querySelector(`[data-accordion-body="${s}"]`),l=a.querySelector(".accordion-chevron"),c=s===t&&!r;o&&o.classList.toggle("hidden",!c),l&&l.classList.toggle("rotate-180",c)})})})}function D_(n){I_(n),L_(),B("btn-left-explore").addEventListener("click",()=>Ws("explore")),B("btn-left-lab").addEventListener("click",()=>Ws("lab")),B("btn-open-lab-from-explore").addEventListener("click",()=>Ws("lab"));let e=!0,t=!0;const i=B("left-panel"),r=B("right-panel"),a=B("btn-toggle-left"),s=B("btn-toggle-right"),o=B("btn-toggle-hud"),l=()=>{const u=e||t;o.classList.toggle("text-slate-200",u),o.classList.toggle("text-[#5eb8ff]",!u)};a.addEventListener("click",()=>{e=!e,Aa(i,a,e),l()}),s.addEventListener("click",()=>{t=!t,Aa(r,s,t),l()});const c=()=>{const u=!(e||t);e=u,t=u,Aa(i,a,u),Aa(r,s,u),l()};o.addEventListener("click",c),B("btn-toggle-perf").addEventListener("click",()=>{n.onTogglePerf()}),B("btn-toggle-labels").addEventListener("click",()=>{n.onToggleLabels()}),window.addEventListener("keydown",u=>{const h=u.target;if(h&&(h.tagName==="INPUT"||h.tagName==="SELECT"||h.tagName==="TEXTAREA")||u.metaKey||u.ctrlKey||u.altKey)return;const f=u.key.toLowerCase();u.code==="Space"?(u.preventDefault(),n.onTogglePlayPause()):f==="1"?n.onSelectCameraMode(Ne.Earth):f==="2"?n.onSelectCameraMode(Ne.Inner):f==="3"?n.onSelectCameraMode(Ne.Solar):f==="f"?n.onToggleSunLock():f==="l"?n.onToggleLabels():f==="p"?n.onTogglePerf():f==="h"?c():f==="r"&&n.onResetSimulation()}),B("dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeMoonDistance(h)}),document.querySelectorAll(".dist-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.dist??"1.0");n.onChangeMoonDistance(h)})}),B("btn-collision-course").addEventListener("click",()=>n.onLaunchCollisionCourse()),B("mass-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyMass(h)}),B("radius-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeBodyRadius(h)}),B("gravity-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeGravity(h)}),document.querySelectorAll(".body-preset").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.bodyPreset;h&&n.onApplyBodyPreset(h)})}),B("btn-reset-phys").addEventListener("click",()=>n.onResetPhysics()),B("sun-dist-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);n.onChangeSunDistance(h)}),document.querySelectorAll(".au-preset").forEach(u=>{u.addEventListener("click",()=>{const h=parseFloat(u.dataset.au??"1.0");n.onChangeSunDistance(h)})}),B("btn-eject-solar").addEventListener("click",()=>n.onEjectSolarOrbit()),B("btn-wd-hz").addEventListener("click",()=>n.onChangeSunDistance(.06)),B("btn-dying-sun").addEventListener("click",()=>n.onStartSolarDeath()),B("btn-intruder-star").addEventListener("click",()=>n.onLaunchIntruderStar()),B("btn-black-hole").addEventListener("click",()=>n.onCollapseBlackHole()),B("btn-dino-asteroid").addEventListener("click",()=>n.onLaunchDinoAsteroid()),B("btn-solar-storm").addEventListener("click",()=>n.onLaunchSolarStorm()),document.querySelectorAll(".event-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.event;h&&n.onSelectClimateScenario(h)})}),document.querySelectorAll(".cam-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.cam;h&&n.onSelectCameraMode(h)})}),B("btn-lock-sun").addEventListener("click",()=>n.onToggleSunLock()),B("btn-play-pause").addEventListener("click",()=>n.onTogglePlayPause()),B("time-scale-select").addEventListener("change",u=>{const h=u.currentTarget.value;n.onChangeTimeScale(h)}),B("speed-slider").addEventListener("input",u=>{const h=parseFloat(u.currentTarget.value);B("speed-val").textContent=`${h.toFixed(1)}×`,n.onChangeSpeed(h)}),B("btn-jump-decade").addEventListener("click",()=>n.onJumpDecade()),B("btn-reset").addEventListener("click",()=>n.onResetSimulation()),document.querySelectorAll(".tab-btn").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.tab;h&&(Qu(h),n.onSelectTelemetryTab(h))})}),B("mobile-toggle-left").addEventListener("click",()=>{i.classList.toggle("hidden"),i.classList.toggle("flex"),r.classList.add("hidden"),r.classList.remove("flex")}),B("mobile-toggle-right").addEventListener("click",()=>{r.classList.toggle("hidden"),r.classList.toggle("flex"),i.classList.add("hidden"),i.classList.remove("flex")}),B("close-left-mobile").addEventListener("click",()=>{i.classList.add("hidden"),i.classList.remove("flex")}),B("close-right-mobile").addEventListener("click",()=>{r.classList.add("hidden"),r.classList.remove("flex")})}function N_(n){const e=B("perf-hud"),t=B("perf-fps"),i=B("perf-ram"),r=B("perf-cpu"),a=B("perf-gpu"),s=n.getContext(),o=s instanceof WebGL2RenderingContext,l=o?s.getExtension("EXT_disjoint_timer_query_webgl2"):null;let c=!0,u=performance.now(),h=0,f=0,m=0,g=null,_=!1,p=null;const d=()=>{if(!o||!l||!g||s.isContextLost())return;const S=s.getQueryParameter(g,s.QUERY_RESULT_AVAILABLE),x=s.getParameter(l.GPU_DISJOINT_EXT);if(S){if(!x){const v=s.getQueryParameter(g,s.QUERY_RESULT);Number.isFinite(v)&&v>=0&&(p=v/1e6)}s.deleteQuery(g),g=null}};return{beginFrame(S){f=performance.now(),h===0&&S>0&&(u=S),d()},beginGpuPass(){if(_=!1,!o||!l||g||s.isContextLost())return;const S=s.createQuery();S&&(s.beginQuery(l.TIME_ELAPSED_EXT,S),g=S,_=!0)},endGpuPass(){!o||!l||!_||s.isContextLost()||(s.endQuery(l.TIME_ELAPSED_EXT),_=!1)},endFrame(){var v;const S=performance.now();m+=Math.max(0,S-f),h++;const x=S-u;if(!(x<400)){if(c){const A=Math.round(h*1e3/Math.max(1,x));t.textContent=`${A}`,t.className=A>=50?"text-emerald-300 font-semibold":A>=30?"text-[#f4b860] font-semibold":"text-red-300 font-semibold";const w=performance.memory;w&&w.usedJSHeapSize>0?i.textContent=`${Math.round(w.usedJSHeapSize/1048576)} MB`:i.textContent="N/D";const T=m/Math.max(1,h),C=Math.min(100,Math.round(T/16.67*100));r.textContent=`${C}% (${T.toFixed(1)}ms)`,r.className=C>=80?"text-red-300 font-semibold":C>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold";const M=n.info.render.calls,y=n.info.render.triangles;if(p!==null){const R=Math.min(100,Math.round(p/16.67*100));a.textContent=`${R}% · ${M}c`,a.className=R>=80?"text-red-300 font-semibold":R>=45?"text-[#f4b860] font-semibold":"text-emerald-300 font-semibold",(v=a.parentElement)==null||v.setAttribute("title",`GPU: ${p.toFixed(1)} ms (${R}% de 16.7 ms) · ${M} draw calls · ${(y/1e3).toFixed(1)}k tri`)}else a.textContent=`${M}c · ${(y/1e3).toFixed(1)}k tri`,a.className="text-slate-100"}u=S,h=0,m=0}},setVisible(S){c=S,e.classList.toggle("hidden",!c),e.classList.toggle("md:flex",c),c||e.classList.remove("flex")}}}function tu(n){return`${n>=0?"+":""}${n.toFixed(1)} °C`}function Er(n){return`${n>=0?"+":""}${Math.round(n)} °C`}function Oo(n){const e=B("hdr-status-dot"),t=B("hdr-sim-state");n.solar.engulfed?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="ENGULLIDA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===de.RedGiant?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="GIGANTE ROJA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.sun.phase===de.PlanetaryNebula?(e.className="w-2 h-2 rounded-full bg-cyan-300 shrink-0",t.textContent="NEBULOSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none"):n.sun.phase===de.WhiteDwarf?(e.className="w-2 h-2 rounded-full bg-[#5eb8ff] shrink-0",t.textContent="ENANA BLANCA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#5eb8ff] leading-none"):n.sun.phase===de.BlackHole?(e.className="w-2 h-2 rounded-full bg-violet-400 shrink-0",t.textContent="AGUJERO NEGRO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-violet-300 leading-none"):n.sun.phase===de.Subgiant?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="SUBGIGANTE",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.intruder.active&&!n.intruder.departed?(e.className="w-2 h-2 rounded-full bg-orange-400 shrink-0",t.textContent="INTRUSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-orange-300 leading-none"):n.asteroidImpact.active&&!n.asteroidImpact.impacted?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="ASTEROIDE 10 KM",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.asteroidImpact.impacted&&n.asteroidImpact.yearsSinceImpact<22?(e.className="w-2 h-2 rounded-full bg-orange-400 shrink-0",t.textContent="INVIERNO IMPACTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-orange-300 leading-none"):n.solarStorm.active&&!n.solarStorm.hitEarth?(e.className="w-2 h-2 rounded-full bg-cyan-300 shrink-0",t.textContent="TORMENTA SOLAR",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none"):n.solarStorm.active&&n.solarStorm.hitEarth&&n.solarStorm.auroraIntensity>.08?(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="AURORAS · G5",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none"):n.status===Re.Collided?n.climate.tempC>525?(e.className="w-2 h-2 rounded-full bg-red-400 shrink-0",t.textContent="COLISIÓN",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none"):n.climate.lifeProb>=5?(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="RENACIMIENTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none"):(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="POST-IMPACTO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):n.paused?(e.className="w-2 h-2 rounded-full bg-[#f4b860] shrink-0",t.textContent="PAUSA",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none"):(e.className="w-2 h-2 rounded-full bg-emerald-400 shrink-0",t.textContent="EN VIVO",t.className="hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none")}function F_(n,e){const t=B("live-story-banner"),i=B("live-story-title"),r=B("live-story-text");let a="Planeta en equilibrio",s="Clima templado, océanos líquidos y órbita lunar estable.",o="border-l-emerald-400";if(n.solar.engulfed)a="Tierra y Luna engullidas",s="El radio de la Gigante Roja absorbió la órbita terrestre; observa el destino de Marte, Júpiter y Saturno.",o="border-l-red-400";else if(n.sun.phase===de.PlanetaryNebula)a="Nebulosa Planetaria",s="El Sol expulsa sus capas exteriores; todos los planetas sobrevivientes migran hacia afuera al caer la masa solar.",o="border-l-cyan-300";else if(n.sun.phase===de.WhiteDwarf)n.climate.lifeProb>=20?(a="Refugio junto a la Enana Blanca",s="La Tierra rescatada descongela sus océanos en la estrecha zona habitable (0.06 UA), aunque la marea solar arranca a la Luna.",o="border-l-emerald-400"):n.climate.liquidWater>=.15||n.climate.tempC>=5?(a="Océanos junto a la Enana Blanca",s=n.status===Re.Collided?"La Tierra rescatada mantiene agua líquida en 0.06 UA; tras el impacto, la biosfera tarda siglos en recuperarse.":"La Tierra rescatada descongela sus océanos gracias al calor compacto de la Enana Blanca en 0.06 UA.",o="border-l-[#5eb8ff]"):n.climate.atmosphere>=.5?(a="Tierra rescatada congelada",s="Al alejarla durante la Gigante Roja conservó su atmósfera y hielo. Acércala a 0.06 UA para probar la zona habitable.",o="border-l-[#5eb8ff]"):(a="Enana Blanca fría",s="Queda un núcleo compacto de 0.55 M☉; el sistema solar sobreviviente queda congelado y en penumbra eterna.",o="border-l-[#5eb8ff]");else if(n.sun.phase===de.RedGiant)a="El Sol es una Gigante Roja",s=`Luminosidad ${Math.round(n.sun.luminositySolar)}× L☉ y masa ${n.sun.massSolar.toFixed(2)} M☉: las órbitas se expanden mientras los planetas interiores arden o son engullidos.`,o="border-l-red-400";else if(n.sun.phase===de.BlackHole)a="Sol colapsado en Agujero Negro",s="La masa sigue en 1.00 M☉: todas las órbitas continúan intactas, pero sin luz la superficie se congela hacia -240 °C.",o="border-l-violet-400";else if(n.sun.phase===de.Subgiant)a="El Sol entra en Subgigante",s="El brillo solar sube con fuerza; los océanos terrestres empiezan a hervir y el viento estelar erosiona la atmósfera.",o="border-l-[#f4b860]";else if(n.intruder.active&&!n.intruder.departed){const f=Math.hypot(n.intruder.xAU,n.intruder.zAU),m=Math.hypot(n.intruder.xAU-n.solar.xAU,n.intruder.zAU-n.solar.zAU);a=n.intruder.perihelionPassed?"Estrella intrusa alejándose":"Estrella intrusa en el sistema",s=`Enana naranja (0.75 M☉) a ${f.toFixed(2)} UA del Sol y ${m.toFixed(2)} UA de la Tierra; su gravedad deforma todas las órbitas.`,o="border-l-orange-400"}else if(n.status===Re.Collided){const f=n.climate.tempC,m=n.collision.protoMoonProgress;f>525?(a="Océano de magma global",s=`La Luna formó un anillo incandescente; la Tierra brilla sobre 525 °C en ${n.solar.rAU.toFixed(2)} UA.`,o="border-l-red-400"):n.climate.lifeProb>=15?(a="Tierra renacida con Proto-Luna",s="La biosfera resurge sobre los océanos mientras el anillo se disipa y la Proto-Luna migra hacia afuera.",o="border-l-emerald-400"):n.climate.iceCover>=.25?(a=m>=.25?"Planeta helado con Proto-Luna":"Planeta helado con anillo",s="La corteza ya no emite luz roja; el vapor re-condensado se congela bajo un anillo rocoso fino.",o="border-l-[#5eb8ff]"):n.climate.liquidWater>=.15?(a=m>=.25?"Océanos primordiales y Proto-Luna":"Océanos primordiales estériles",s="El vapor retenido volvió a llover formando mares sobre basalto oscuro; una nueva luna orbita afuera.",o="border-l-[#5eb8ff]"):(a="Corteza basáltica oscura",s="Por debajo de 525 °C la incandescencia se apagó; el anillo se enfría a roca gris y polvo fino.",o="border-l-[#f4b860]")}else n.solar.escaped?(a="Tierra errante sin Sol",s="La radiación solar cae hacia cero y los océanos se congelan en el espacio.",o="border-l-[#5eb8ff]"):n.status===Re.Ruptured?(a="La Luna escapó",s="Sin su satélite, el eje terrestre oscila y las estaciones se vuelven extremas.",o="border-l-[#f4b860]"):n.climate.tempC>65?(a="Invernadero desbocado",s="El calor extremo evapora los océanos y reduce la probabilidad de vida.",o="border-l-red-400"):n.climate.iceCover>.75?(a="Glaciación profunda",s="El hielo refleja la luz solar y atrapa a la Tierra en un frío severo.",o="border-l-[#5eb8ff]"):n.asteroidImpact.active&&!n.asteroidImpact.impacted?(a="Asteroide de 10 km en rumbo",s="Bólido tipo Chicxulub entrando hacia la superficie iluminada; levantará una nube global de polvo y hollín.",o="border-l-red-400"):n.asteroidImpact.impacted&&n.asteroidImpact.yearsSinceImpact<22?(a="Invierno de Impacto (Chicxulub)",s=`Año ${n.asteroidImpact.yearsSinceImpact.toFixed(1)} post-impacto: el hollín global bloquea la luz solar y frena la fotosíntesis.`,o="border-l-[#f4b860]"):n.asteroidImpact.impacted&&n.asteroidImpact.yearsSinceImpact>=22&&n.climate.lifeProb<82?(a="Recuperación tras extinción",s="El polvo estratosférico se disipa, el CO2 modera el frío y los ecosistemas sobrevivientes vuelven a expandirse.",o="border-l-emerald-400"):n.solarStorm.active&&!n.solarStorm.hitEarth?(a="Eyección Solar (CME) en camino",s=`Onda de plasma a ${n.solarStorm.frontAU.toFixed(2)} UA avanzando hacia la Tierra (${n.solar.rAU.toFixed(2)} UA) sin alterar órbitas.`,o="border-l-[#f4b860]"):n.solarStorm.active&&n.solarStorm.hitEarth&&n.solarStorm.auroraIntensity>.05?(a="Tormenta Geomagnética y Auroras",s="El campo magnético desvía el plasma solar hacia los polos, encendiendo auroras boreales sin alterar órbitas ni clima.",o="border-l-emerald-400"):n.climate.event!==Lt.Normal?(a=`Escenario: ${nr[n.climate.event].label}`,s="Observa la gráfica de historial o pulsa +10a para ver la evolución climática.",o="border-l-[#f4b860]"):n.earthMass>=3?(a="Mundo tipo Supertierra",s="La alta gravedad retiene una atmósfera densa y acelera la órbita lunar.",o="border-l-[#5eb8ff]"):e.earthSurfaceGravityRel<.45?(a="Gravedad insuficiente",s="La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.",o="border-l-[#f4b860]"):n.status===Re.Perturbed&&(a="Órbita lunar perturbada",s="La gravedad del Sol deforma la trayectoria de la Luna y amenaza con romperla.",o="border-l-[#f4b860]");t.className=`px-3.5 py-2.5 bg-blue-300/[0.05] border-b border-blue-200/15 border-l-2 ${o} space-y-0.5`,i.textContent=a,r.textContent=s;const l=B("lab-moon-hint");if(n.solar.engulfed)l.textContent="La Tierra y la Luna fueron absorbidas por la envoltura solar.";else if(n.status===Re.Collided){const f=n.collision.protoMoonProgress;n.collision.postCollisionYears<25?l.textContent="Anillo lunar caliente enfriándose rápido hacia roca gris.":f>=.25?l.textContent=`Más allá del límite de Roche se agrupa una Proto-Luna (${Math.round(f*100)}%).`:l.textContent="Restos lunares enfriados formando un anillo rocoso cada vez más fino."}else n.status===Re.Ruptured?l.textContent="La Luna superó la Esfera de Hill y se aleja de la Tierra.":n.sun.active&&n.sun.massSolar<.95?l.textContent="Al bajar la masa solar, la Esfera de Hill crece y retiene mejor a la Luna.":e.currentDistanceDL<.65?l.textContent="Muy cerca: mareas gigantes y riesgo alto de colisión.":e.hillOccupancyPct>55?l.textContent="Cerca del límite de Hill: el Sol puede arrancar la Luna de su órbita.":l.textContent="Órbita estable con mareas oceánicas regulares.";const c=B("lab-earth-hint"),u=e.earthSurfaceGravityRel;u<.45?c.textContent=`Gravedad ${u.toFixed(2)} g: demasiado baja, la atmósfera escapa al espacio.`:u>1.75?c.textContent=`Gravedad ${u.toFixed(2)} g: atmósfera muy densa y fuerte peso superficial.`:c.textContent=`Gravedad ${u.toFixed(2)} g: retiene bien una atmósfera habitable.`;const h=B("lab-sun-hint");if(n.solar.engulfed)h.textContent="La Tierra fue absorbida por la Gigante Roja. Pulsa Restaurar para reiniciar.";else if(n.sun.phase===de.BlackHole)h.textContent="Agujero Negro (1.00 M☉, R_s ~3 km): la gravedad no cambia, solo se apaga la luz.";else if(n.sun.active){const f=Math.min(500,Math.round(n.sun.elapsedYears));h.textContent=`${Vu(n.sun.phase)} (${f}/500 a) · Masa ${n.sun.massSolar.toFixed(2)} M☉.`}else n.solar.escaped?h.textContent="Fuera de órbita solar: sin calor del Sol la superficie se congela.":n.solar.rAU<.85?h.textContent="Demasiado cerca del Sol: calor extremo y evaporación oceánica.":n.solar.rAU>1.38?h.textContent="Zona fría: la luz solar es débil y el agua tiende a congelarse.":h.textContent="Zona habitable: permite océanos líquidos estables."}function O_(n,e){const t=B("hdr-time");if(n.sun.epochYearOffset>0){const i=n.sun.epochYearOffset+n.sun.elapsedYears,r=Math.floor(i),a=Math.floor((i-r)*ce.SIDEREAL_YEAR_DAYS);t.textContent=`Año +${r.toLocaleString("es")} · Día ${a}`}else t.textContent=`Día ${Math.floor(n.daysElapsed).toLocaleString("es")} · Año ${e.yearsElapsed.toFixed(1)}`;Oo(n)}function z_(n){const e=B("solar-status-pill");n.solar.engulfed?(e.textContent="Engullida",e.className="text-[9px] font-mono-tech text-red-300"):n.solar.escaped?(e.textContent="Escape",e.className="text-[9px] font-mono-tech text-red-300"):(e.textContent=`${n.solar.rAU.toFixed(2)} UA`,e.className="text-[9px] font-mono-tech text-emerald-300")}function B_(n,e){const t=n.climate,i=Math.round(t.lifeProb);B("clim-temp-val").textContent=n.solar.engulfed?"> 3,000 °C":tu(t.tempC),B("clim-eq-temp").textContent=n.solar.engulfed?"Interior solar":`Eq. ${tu(t.targetTempC)}`;const r=Math.max(0,Math.min(100,(t.tempC+120)/270*100));B("clim-temp-marker").style.left=`${r.toFixed(1)}%`,B("clim-flux").textContent=n.solar.engulfed?"Flujo solar: plasma":n.sun.phase===de.BlackHole?"Flujo solar: 0.00× (sin luz)":`Flujo solar: ${e.solarFlux>=10?Math.round(e.solarFlux):e.solarFlux.toFixed(2)}×`;let a="Templado Habitable",s="font-medium text-emerald-300";n.solar.engulfed?(a="Planeta Engullido",s="font-medium text-red-300"):n.status===Re.Collided?t.tempC>525?(a="Océano de Magma",s="font-medium text-red-300"):t.lifeProb>=15?(a="Renacimiento Biológico",s="font-medium text-emerald-300"):t.iceCover>=.25?(a="Mundo Helado Estéril",s="font-medium text-[#5eb8ff]"):t.liquidWater>=.15?(a="Océano Primordial",s="font-medium text-[#5eb8ff]"):(a="Basalto Oscuro",s="font-medium text-slate-300"):t.tempC>525?(a="Roca Incandescente",s="font-medium text-red-300"):n.sun.phase===de.BlackHole&&t.tempC<-100?(a="Noche Eterna Congelada",s="font-medium text-violet-300"):n.sun.phase===de.WhiteDwarf&&t.tempC<-100?(a=t.atmosphere>=.5?"Bola de Nieve Rescatada":"Roca Congelada Sin Aire",s="font-medium text-[#5eb8ff]"):t.event===Lt.Winter&&t.eventAgeYears<22?(a="Invierno de Impacto",s="font-medium text-[#f4b860]"):t.tempC<-30?(a="Tierra Bola de Nieve",s="font-medium text-[#5eb8ff]"):t.tempC<2?(a="Glaciación Severa",s="font-medium text-[#5eb8ff]"):t.tempC>85?(a="Invernadero Desbocado",s="font-medium text-red-300"):t.tempC>38&&(a="Tierra Hipercálida",s="font-medium text-[#f4b860]");const o=B("clim-state-label");o.textContent=a,o.className=s;const l=i>=65?"text-emerald-300":i>=30?"text-[#f4b860]":"text-red-300",c=i>=65?"bg-emerald-400":i>=30?"bg-[#f4b860]":"bg-red-400",u=B("clim-life-val");u.textContent=`${i}%`,u.className=`text-lg font-semibold font-mono-tech ${l} leading-none`;const h=B("clim-life-bar");h.style.width=`${i}%`,h.className=`h-full rounded-full ${c} transition-all duration-300`,B("fac-temp").textContent=`${t.factors.temp}%`,B("fac-temp-bar").style.width=`${t.factors.temp}%`,B("fac-grav").textContent=`${t.factors.grav}%`,B("fac-grav-bar").style.width=`${t.factors.grav}%`,B("fac-tides").textContent=`${t.factors.tides}%`,B("fac-tides-bar").style.width=`${t.factors.tides}%`,B("fac-axial").textContent=`${t.factors.axial}%`,B("fac-axial-bar").style.width=`${t.factors.axial}%`,B("clim-ice-val").textContent=`${Math.round(t.iceCover*100)}%`,B("clim-water-val").textContent=`${Math.round(t.liquidWater*100)}%`,B("clim-atmo-val").textContent=`${t.atmosphere.toFixed(2)} atm`,B("clim-axial-val").textContent=`${Math.round(t.axialStability*100)}%`;let f="Ecosistemas estables con océanos líquidos y clima moderado.";if(n.solar.engulfed?f="Al estar demasiado cerca del Sol, la Tierra cayó dentro de la fotosfera de la Gigante Roja y se vaporizó junto con la Luna.":n.sun.phase===de.BlackHole?f="Sin radiación solar (0× L☉), la Tierra se congela hacia -240 °C conservando su órbita de 1.00 UA y 1.00 atm; solo la vida geotérmica profunda podría persistir.":n.sun.phase===de.WhiteDwarf?t.lifeProb>=20?f="En 0.06 UA alrededor de la Enana Blanca, la Tierra rescatada mantiene agua líquida gracias al calor compacto, aunque pierde estabilidad lunar por la Esfera de Hill.":t.liquidWater>=.15||t.tempC>=5?f=n.status===Re.Collided?"Los océanos volvieron a ser líquidos bajo la Enana Blanca, pero la biosfera aún se está recuperando tras el impacto lunar.":"En la zona habitable de la Enana Blanca el agua líquida persiste gracias a la atmósfera que salvaste durante la Gigante Roja.":t.atmosphere>=.5?f="Al evitar la radiación extrema de la Gigante Roja, la Tierra conservó su atmósfera y océanos congelados. Prueba acercarla a 0.06 UA.":f="Tras perder su atmósfera y océanos durante la Gigante Roja, la Tierra orbita como un mundo helado y oscuro.":n.sun.phase===de.PlanetaryNebula?f="El superviento solar expulsa la atmósfera residual mientras la luz cae abruptamente y la corteza se enfría.":n.sun.phase===de.RedGiant&&t.tempC>525?f="La radiación extrema de la Gigante Roja funde parte de la corteza y arrasa la atmósfera pese a que la órbita se expande.":n.status===Re.Collided?t.tempC>525?f="Por encima de 525 °C (punto de Draper) la lava emite luz roja visible. La gravedad retiene una atmósfera densa de vapor y CO2.":t.lifeProb>=15?f="La vida microbiana y vegetal vuelve a colonizar continentes y océanos bajo la Proto-Luna mientras el anillo residual se desvanece.":t.iceCover>=.25?f="Bajo 525 °C desaparece la incandescencia; el vapor retenido se congela sobre el basalto oscuro mientras el anillo se adelgaza.":t.liquidWater>=.15?f=t.factors.temp>=50&&t.factors.grav>=50?"La habitabilidad física ya se recuperó, pero el planeta sigue estéril: el renacimiento biológico inicia tras ~1,500 años.":"El vapor de agua volvió a condensarse en océanos oscuros estériles.":f="La corteza ya se enfrió bajo 525 °C y se ve negra/gris sin brillo rojo, envuelta por vapor residual y un anillo de roca gris.":n.asteroidImpact.impacted&&t.event===Lt.Winter?f=t.eventAgeYears<22?"Impacto tipo Chicxulub (10 km): la nube global de hollín y polvo baja la temperatura ~25 °C y provoca una extinción parcial (~25–30% de supervivencia). Avanza décadas para ver la recuperación.":"El hollín del asteroide se asentó y el rebote térmico por CO2 de carbonatos evita una glaciación eterna; la biosfera se recupera gradualmente en décadas.":n.solar.escaped?f="Al perder al Sol, la Tierra se congela hacia el cero absoluto; solo sobreviviría vida microbiana en fosas geotérmicas profundas.":t.iceCover>.75?f="Retroalimentación hielo-albedo: los glaciares reflejan la luz solar atrapando al planeta en una Era de Hielo profunda.":t.tempC>65?f="La evaporación acelerada dispara el efecto invernadero, hirviendo los océanos y reduciendo drásticamente la habitabilidad.":n.status===Re.Ruptured?f="Sin su satélite estabilizador, el eje terrestre oscila de forma caótica a lo largo de décadas, generando estaciones extremas.":t.atmosphere<.35&&(f="La baja gravedad superficial permite el escape atmosférico al espacio, desprotegiendo el agua líquida."),B("clim-summary").textContent=f,!B("tab-climate").classList.contains("hidden")){const m=B("climate-chart");$u(m,n);const g=t.history,_=B("clim-chart-span");if(g.length>=2){const p=g[0].years,d=g[g.length-1].years;_.textContent=`${p.toFixed(1)}–${d.toFixed(1)}a`}else g.length===1?_.textContent=`${g[0].years.toFixed(1)}a`:_.textContent="0.0a"}}function H_(n,e){const t=B("orb-status-badge"),i=B("collision-card"),r=B("coll-desc"),a=n.status===Re.Collided,s=e.hasActiveSatellite&&!n.solar.engulfed;if(n.solar.engulfed)i.classList.add("hidden"),t.textContent="Engullida por el Sol",t.className="text-[11px] font-medium text-red-300";else if(a){const u=n.collision.protoMoonProgress,h=n.climate.tempC>525;t.textContent=n.climate.lifeProb>=15?"Renacida + Proto-Luna":s?"Tierra + Proto-Luna":"Tierra + Anillo",t.className=n.climate.lifeProb>=15?"text-[11px] font-medium text-emerald-300":"text-[11px] font-medium text-[#f4b860]",i.classList.remove("hidden"),i.className=h?"px-3.5 py-3 bg-red-500/10 border-l-2 border-red-400 space-y-1":"px-3.5 py-3 bg-blue-300/[0.06] border-l-2 border-[#f4b860] space-y-1",B("coll-vel").textContent=`Velocidad: ${n.collision.impactVelocityKmS.toFixed(1)} km/s`,B("coll-energy").textContent=`Energía: ${n.collision.energyJoules.toExponential(2)} J (${n.collision.chicxulubEquivalent.toExponential(1)}× Chicxulub)`,B("coll-age").textContent=u>=.02?`Tras impacto: ${Math.round(n.collision.postCollisionYears).toLocaleString("es")} a · Proto-Luna ${Math.round(u*100)}%`:`Tras el impacto: ${n.collision.postCollisionYears.toFixed(1)} años`,r.textContent=h?"La Tierra sigue en su órbita solar como océano de magma bajo un anillo caliente recién formado.":n.climate.lifeProb>=15?"El anillo residual se disipa lentamente mientras la Proto-Luna se aleja por fricción de marea y estabiliza el eje.":s?"La Proto-Luna ya orbita fuera del límite de Roche generando mareas reales y alejándose gradualmente.":"La corteza ya se enfrió bajo 525 °C; los restos lunares orbitan como anillo rocoso cada vez más plano."}else i.classList.add("hidden"),n.status===Re.Ruptured?(t.textContent="Órbita rota",t.className="text-[11px] font-medium text-red-300"):n.status===Re.Perturbed?(t.textContent="Perturbada",t.className="text-[11px] font-medium text-[#f4b860]"):n.sun.active&&n.sun.massSolar<.98?(t.textContent=`Expandiendo (${n.solar.rAU.toFixed(2)} UA)`,t.className="text-[11px] font-medium text-[#f4b860]"):(t.textContent="Estable",t.className="text-[11px] font-medium text-emerald-300");B("orb-dist-now").textContent=n.solar.engulfed?"--":s?`${e.currentDistanceDL.toFixed(2)}× DL`:"Anillo",B("orb-dist-km").textContent=n.solar.engulfed?"Vaporizada":s?`${Math.round(e.currentDistanceKm).toLocaleString("es")} km`:`Anillo ${Math.round(n.collision.ringRemaining*100)}%`,B("orb-hill-pct").textContent=s?`${e.hillOccupancyPct.toFixed(1)}%`:"--",B("orb-hill-km").textContent=n.solar.engulfed?"Sin esfera activa":`R_Hill: ${(e.hillRadiusKm/1e6).toFixed(2)}M km`;const o=n.solar.engulfed?0:e.tidalMultiplier;B("orb-tide").textContent=`${o>=100?Math.round(o):o.toFixed(1)}× Luna`,B("orb-tide-desc").textContent=o>40?"Fricción geológica extrema":o>6?"Megamareas continentales":o<.2?"Sin mareas lunares":"Mareas moderadas",B("orb-period").textContent=n.status===Re.Ruptured||!s?"Sin órbita":e.orbitalPeriodDays<2?`${(e.orbitalPeriodDays*24).toFixed(1)} h`:`${e.orbitalPeriodDays.toFixed(1)} días`,B("orb-bary").textContent=s?`Baricentro: ${e.barycenterOffsetKm<1e3?`${Math.round(e.barycenterOffsetKm)} km`:`${(e.barycenterOffsetKm/1e3).toFixed(1)}k km`}`:"Sin satélite";const l=e.earthSurfaceGravityRel,c=e.moonSurfaceGravityRel;B("phys-earth-g").textContent=`${(l*ce.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${l.toFixed(2)} g)`,B("phys-earth-dens").textContent=`${e.earthDensityGcm3.toFixed(2)} g/cm³`,B("phys-moon-label").textContent=e.satelliteLabel,B("phys-moon-g").textContent=s?`${(c*ce.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${c.toFixed(2)} g)`:"--",B("phys-moon-dens").textContent=s?`${e.moonDensityGcm3.toFixed(2)} g/cm³`:"--"}function Xs(n){if(n.engulfed)return{text:"Engullido",className:"font-mono-tech text-red-300"};if(n.ejected)return{text:"Expulsado",className:"font-mono-tech text-red-300"};const e=Math.hypot(n.xAU,n.zAU);return n.closeEncounters>0||n.eccentricity>.04?{text:`Desviado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:n.eccentricity>.015?{text:`Perturbado (e=${n.eccentricity.toFixed(3)})`,className:"font-mono-tech text-[#f4b860]"}:{text:`${e.toFixed(2)} UA · e=${n.eccentricity.toFixed(3)}`,className:"font-mono-tech text-[#5eb8ff]"}}function k_(n,e){const t=n.sun,i=B("sys-sun-phase");i.textContent=Vu(t.phase),i.className=t.phase===de.RedGiant?"text-[11px] font-medium text-red-300":t.phase===de.PlanetaryNebula?"text-[11px] font-medium text-cyan-200":t.phase===de.WhiteDwarf?"text-[11px] font-medium text-[#5eb8ff]":t.phase===de.BlackHole?"text-[11px] font-medium text-violet-300":"text-[11px] font-medium text-[#f4b860]";const r=t.luminositySolar>=10?`${Math.round(t.luminositySolar)}×`:t.luminositySolar<.05?`${t.luminositySolar.toFixed(3)}×`:`${t.luminositySolar.toFixed(1)}×`,a=t.active?` · ${Math.min(500,Math.round(t.elapsedYears))}/500 a`:"";B("sys-sun-metrics").textContent=t.phase===de.BlackHole?"1.00 M☉ · 0× L☉ · R_s 3 km":`${t.massSolar.toFixed(2)} M☉ · ${r} L☉ · R ${t.visualRadiusAU.toFixed(2)} UA${a}`;let s="Estrella estable fusionando hidrógeno en su núcleo.";if(t.phase===de.BlackHole?s="Horizonte de eventos de ~3 km con 1.00 M☉: ningún planeta es succionado; todas las órbitas siguen iguales en oscuridad total.":t.phase===de.Subgiant?s="El hidrógeno central se agota y la fotosfera empieza a expandirse.":t.phase===de.RedGiant?s="Envoltura roja gigante perdiendo masa: expande las órbitas y engulle planetas interiores.":t.phase===de.PlanetaryNebula?s="Las capas exteriores se desprenden como gas luminoso dejando el núcleo expuesto.":t.phase===de.WhiteDwarf&&(s="Remanente estelar denso y tenue enfriándose lentamente en el centro del sistema."),n.intruder.active||n.intruder.minSunDistanceAU<90){const _=n.intruder.departed?"salió del sistema":"en tránsito";s+=` Intrusa (0.75 M☉) ${_} · perihelio ${n.intruder.minSunDistanceAU.toFixed(2)} UA · mín. Tierra ${n.intruder.minEarthDistanceAU.toFixed(2)} UA.`}B("sys-sun-desc").textContent=s;const o=e.planetaryPullFactor;B("sys-total-mass").textContent=`${e.totalMass.toFixed(2)} M⊕`,B("sys-jupiter-ratio").textContent=`${e.jupiterMassPct.toFixed(2)}% de Júpiter · ${e.sunMassPct.toFixed(4)}% del Sol`;const l=n.solarPlanets.find(_=>_.name==="Mercurio");if(l){const _=Xs(l),p=B("imp-mercury-pull");p.textContent=_.text,p.className=_.className,B("imp-mercury-desc").textContent=l.engulfed?"Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.":l.ejected?"Un encuentro cercano expulsó a Mercurio del Sistema Solar.":`Temp. aprox.: ${Er(l.estimatedTempC)}. Órbita N-cuerpos activa.`}const c=n.solarPlanets.find(_=>_.name==="Venus");if(c){const _=Xs(c),p=B("imp-venus-pull");p.textContent=_.text,p.className=_.className,B("imp-venus-desc").textContent=c.engulfed?"Pese a expandirse levemente, Venus fue engullido por la Gigante Roja.":c.ejected?"Un encuentro cercano lanzó a Venus fuera de su órbita solar.":c.closeEncounters>0?`${c.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${Er(c.estimatedTempC)}. Física N-cuerpos activa.`}const u=n.solarPlanets.find(_=>_.name==="Marte");if(u){const _=Xs(u),p=B("imp-mars-pull");p.textContent=_.text,p.className=_.className;const d=u.estimatedTempC,S=t.active&&d>=-5&&d<=55?" · Zona templada temporal: sus casquetes se descongelan.":t.phase===de.WhiteDwarf?" · Congelado bajo la Enana Blanca.":t.phase===de.BlackHole?" · Congelado en oscuridad total.":"";B("imp-mars-desc").textContent=u.engulfed?"Absorbido por el Sol en expansión.":u.ejected?"Un encuentro cercano lanzó a Marte hacia el espacio exterior.":u.closeEncounters>0?`${u.closeEncounters} encuentro(s) cercano(s) modificaron su excentricidad (tirón ${o.toFixed(1)}×).`:`Temp. aprox.: ${Er(d)}${S}`}const h=n.solarPlanets.find(_=>_.name==="Júpiter"),f=n.solarPlanets.find(_=>_.name==="Saturno"),m=B("imp-jup-status"),g=B("imp-jup-desc");if(h&&f){const _=Math.hypot(h.xAU,h.zAU),p=Math.hypot(f.xAU,f.zAU),d=Math.round(t.saturnRingIntegrity*100);if(t.active&&t.massSolar<.98){m.textContent="Expandiendo órbitas",m.className="font-mono-tech text-[#f4b860]";const S=t.phase===de.RedGiant&&t.luminositySolar>40?" Europa y Encélado se descongelan temporalmente.":t.phase===de.WhiteDwarf?" Sus lunas heladas vuelven a congelarse.":"";g.textContent=`Júpiter en ${_.toFixed(2)} UA (${Er(h.estimatedTempC)}) · Saturno en ${p.toFixed(2)} UA (${Er(f.estimatedTempC)}). Hielo en anillos de Saturno: ${d}%.${S}`}else m.textContent="Estables",m.className="font-mono-tech text-emerald-300",g.textContent=`Júpiter (${_.toFixed(2)} UA, 318 M⊕) y Saturno (${p.toFixed(2)} UA) integran sus órbitas vía RK4. Anillos de Saturno: ${d}%.`}B("imp-asteroids").textContent=`${n.asteroidsDeflected} desvíos`}function G_(n,e){const t=e.phase,i=B("sky-phase-badge");if(n.solar.engulfed)i.textContent="Sin cielo · Engullida",B("sky-ang-size").textContent="--",B("sky-deg").textContent="En el interior solar",B("sky-brightness").textContent="Plasma",B("sky-bright-max").textContent="Tierra vaporizada",B("sky-desc").textContent="La Tierra y la Luna dejaron de existir al quedar dentro de la Gigante Roja.";else if(i.textContent=e.hasActiveSatellite?`${t.name} · ${t.illumPct}%`:t.name,n.solarStorm.auroraIntensity>.12&&!n.solar.engulfed&&(i.textContent+=" · Auroras"),n.status===Re.Collided&&!e.hasActiveSatellite)B("sky-ang-size").textContent="Anillo",B("sky-deg").textContent="Arco en el horizonte",B("sky-brightness").textContent=n.collision.postCollisionYears<25?"Resplandor ígneo":"Brillo rocoso",B("sky-bright-max").textContent=`Densidad ${Math.round(n.collision.ringRemaining*100)}%`,B("sky-desc").textContent="En lugar de la Luna, un enorme anillo de escombros cruza el cielo, enfriándose de naranja incandescente a polvo gris.";else{const r=e.liveBrightnessMultiplier,a=e.fullBrightnessMultiplier;B("sky-ang-size").textContent=`${e.angularSizeMultiplier.toFixed(2)}× Luna`,B("sky-deg").textContent=`${e.angularSizeDegrees.toFixed(2)}° en el cielo`,B("sky-brightness").textContent=r<.05?"Noche oscura":`${r>=100?Math.round(r):r.toFixed(1)}× Luna`,B("sky-bright-max").textContent=`Máx. llena: ${a>=100?Math.round(a):a.toFixed(1)}×`;const s=n.solarStorm.auroraIntensity>.12&&!n.solar.engulfed?"Tormenta geomagnética (G5): la magnetosfera desvía el viento solar hacia los polos, encendiendo auroras boreales verdes y violetas en el cielo.":n.sun.phase===de.BlackHole?"Sin luz solar que reflejar, la Luna no tiene fases y queda en negro absoluto, visible solo al ocultar estrellas.":n.solar.escaped&&n.solar.rAU>10?"Lejos del Sol en el espacio interestelar, la Luna no recibe luz y solo se distingue al ocultar estrellas.":n.sun.phase===de.RedGiant?"La Gigante Roja tiñe el cielo de carmesí y multiplica el brillo reflejado sobre la Luna.":n.sun.phase===de.WhiteDwarf?"Bajo la tenue Enana Blanca, incluso la Luna llena se vuelve casi invisible en una noche perpetua.":n.status===Re.Collided?`Anillo residual (${Math.round(n.collision.ringRemaining*100)}%) y Proto-Luna en fase ${t.name.toLowerCase()} (${t.illumPct}%), ocupando ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`:n.status===Re.Ruptured?"Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.":t.isSolarEclipse?"Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.":`Fase ${t.name.toLowerCase()} (${t.illumPct}%): la Luna a ${e.currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${e.angularSizeDegrees.toFixed(2)}° en el cielo.`;B("sky-desc").textContent=s}if(!B("tab-sky").classList.contains("hidden")){const r=B("sky-canvas");Fo(r,n,e)}}function V_(n,e){O_(n,e),F_(n,e),z_(n),B_(n,e),H_(n,e),k_(n,e),G_(n,e)}const W_=Object.freeze({[De.Info]:"border-l-[#5eb8ff]",[De.Warn]:"border-l-[#f4b860]",[De.Danger]:"border-l-red-400"});function Ye(n,e=De.Info){const t=document.getElementById("toast-container");if(!t)return;const i=document.createElement("div");i.className=`toast-enter px-3.5 py-2 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${W_[e]} text-slate-100 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`,i.textContent=n,t.appendChild(i),window.setTimeout(()=>{i.style.transition="opacity 0.3s ease",i.style.opacity="0",window.setTimeout(()=>i.remove(),320)},3200)}function X_(){const n=B("canvas-container"),e=Ju(),t=d_(n,e.climate.iceCover),i=x_(B("labels-overlay")),r=Kg(t.scene),a=$g(t),s=T_(t),o=m_(),l=N_(t.renderer),c=new I,u=new I;let h=performance.now(),f=0,m=0,g=!1,_=!0;const p=()=>{V_(e,Ds(e))},d=()=>{e.activeExperimentId!==null&&(e.activeExperimentId=null,Vs(null))},S=X=>{X===de.Subgiant?Ye("El Sol entra en fase Subgigante: su brillo empieza a aumentar.",De.Warn):X===de.RedGiant?Ye("Gigante Roja: el Sol se expande, pierde masa y altera las órbitas.",De.Danger):X===de.PlanetaryNebula?Ye("Nebulosa Planetaria: el Sol expulsa sus capas exteriores.",De.Info):X===de.WhiteDwarf&&(vr(!0),Ye("Enana Blanca: ahora puedes acercar la Tierra hasta 0.05 UA para probar su zona habitable.",De.Info))},x=X=>{for(const K of X)K.type==="engulfed"?Ye(`El Sol en fase de Gigante Roja engulló a ${K.planetName}.`,De.Danger):K.type==="ejected"?Ye(`La gravedad alteró tanto la órbita que ${K.planetName} salió expulsado del Sistema Solar.`,De.Danger):Ye(`Encuentro cercano: la Tierra perturbó la órbita de ${K.planetName}.`,De.Warn)},v=()=>{e.cameraMode===Ne.Earth&&z(Ne.Inner),p(),Ye("La Gigante Roja engulló a la Tierra y a la Luna.",De.Danger)},A=()=>{if(d(),e.sun.active){Ye("La evolución solar ya está en marcha.",De.Info);return}e.sun.active=!0,e.sun.epochYearOffset=Tc,e.paused=!1,(e.timeScale===rt.Days||e.timeScale===rt.Months)&&(e.timeScale=rt.Decades),e.speedMultiplier<1.5&&(e.speedMultiplier=1.5),e.cameraMode===Ne.Earth&&z(Ne.Inner),wn(!1),Tn(e),ba(!0),yr(!1),p(),Ye("Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).",De.Warn)},w=()=>{d(),Hs(t),xc(e),e.paused=!1,e.timeScale===rt.Days&&(e.timeScale=rt.Months),e.speedMultiplier<1.2&&(e.speedMultiplier=1.5),e.cameraMode===Ne.Earth&&z(Ne.Solar),wn(!1),Tn(e),Bi(!0),p(),Ye("Estrella intrusa (0.75 M☉) detectada entrando al Sistema Solar en trayectoria hiperbólica.",De.Warn)},T=()=>{if(d(),e.sun.phase===de.BlackHole){Ye("El Sol ya es un Agujero Negro de 1.00 M☉.",De.Info);return}wc(e),e.paused=!1,(e.timeScale===rt.Days||e.timeScale===rt.Months)&&(e.timeScale=rt.Years),e.speedMultiplier<1.5&&(e.speedMultiplier=1.5),e.cameraMode===Ne.Earth&&z(Ne.Inner),wn(!1),Tn(e),ba(!1),yr(!0),vr(!1),Da(t,e),Gn(t,e),p(),Ye("Sol colapsado en Agujero Negro de 1.00 M☉: todas las órbitas siguen iguales, pero la luz se apaga.",De.Info)},C=()=>{const X=e.asteroidImpact,K=t.earthMesh.rotation.y,me=X.impactNormalX,V=Math.max(-1,Math.min(1,X.impactNormalY)),$=X.impactNormalZ,re=Math.cos(K),ie=Math.sin(K),se=me*re-$*ie,xe=me*ie+$*re;X.craterU=(Math.atan2(xe,-se)/(Math.PI*2)+1)%1,X.craterV=Math.acos(V)/Math.PI,X.impactEarthRotY=K,X.lastVisualAge=-1,e.climate.lastTextureIce=-1},M=()=>{if(e.solar.engulfed){Ye("La Tierra fue engullida por el Sol; pulsa Restaurar primero.",De.Warn);return}if(e.status===Re.Collided){Ye("La Tierra ya está en fase post-colisión lunar; pulsa Restaurar primero.",De.Warn);return}d(),xa(a),gc(e),e.paused=!1,e.timeScale=rt.Days,e.speedMultiplier=1,z(Ne.Earth),wn(!1),Tn(e),Ea(!0),p(),Ye("Asteroide de 10 km (Chicxulub) detectado en rumbo directo a la Tierra.",De.Danger)},y=()=>{e.paused=!1,e.timeScale=rt.Days,e.speedMultiplier=.6,z(Ne.Earth),e.cam.lockToSun=!0,e.cam.yaw=.34,e.cam.pitch=.16,e.cam.targetDistance=20,zi(!0),wn(!1),Tn(e),br(!0),Qu(Tr.Sky)},R=()=>{if(e.sun.phase===de.BlackHole){Ye("Un Agujero Negro sin estrella activa no emite tormentas solares.",De.Warn);return}if(e.solar.engulfed){Ye("La Tierra fue engullida por el Sol.",De.Warn);return}d(),va(s),Pc(e),y(),p(),Ye("Eyección de masa coronal (CME) lanzada desde el Sol hacia la Tierra.",De.Info)},L=X=>{e.status!==Re.Collided&&(e.status=Re.Collided,e.collision=Lg(e,X),Ig(e),g_(t,o,e.earthRadius),Gn(t,e),p(),Ye("Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.",De.Danger))},N=()=>{jc(t,o,e),qc(t);const X=Cg(e);X.collided&&L(X.impactVelocityKmPerDay)},G=X=>{Og(e,X),Bs(t)},z=X=>{e.cameraMode=X,X!==Ne.Earth&&e.cam.lockToSun&&(e.cam.lockToSun=!1,zi(!1)),e.cam.targetDistance=Mg[X].computeTargetDistance(e.initialDistanceDL,Se.LUNAR_DISTANCE_TO_UNITS),U_(X)},W=()=>{if(e.solar.engulfed){Ye("La Tierra fue engullida por el Sol.",De.Info);return}!e.cam.lockToSun||e.cameraMode!==Ne.Earth?(e.cam.lockToSun=!0,e.cam.yaw=.28,e.cam.pitch=.14,e.cameraMode!==Ne.Earth&&z(Ne.Earth),zi(!0),Ye("Cámara fijada hacia el Sol desde la Tierra. Arrastra para ajustar el ángulo.",De.Info)):(e.cam.yaw=e.earthHelioAngle+Math.PI/2+e.cam.yaw,e.cam.lockToSun=!1,zi(!1),Ye("Cámara libre restaurada.",De.Info))},Z=()=>{const K=10*ce.SIDEREAL_YEAR_DAYS,me=120,V=K/me;e.daysElapsed+=K,e.asteroidImpact.active&&!e.asteroidImpact.impacted&&(Nu(e),e.collision.shake=.45,C(),Sr(Lt.Winter));const $=new Map;let re=null,ie=!1,se=!1,xe=!1;for(let Ce=0;Ce<me;Ce++){const Ge=Rc(e,V);Ge.phaseChangedTo&&(re=Ge.phaseChangedTo);const Le=Mc(e,V);Le.perihelionNow&&(se=!0),Le.departedNow&&(xe=!0),Uc(e,V).engulfedNow&&(ie=!0);const U=Nc(e,V);for(const lt of U)(lt.type==="engulfed"||lt.type==="ejected"||!$.has(lt.planetName))&&$.set(lt.planetName,lt.type);Ac(e,V,!0),e.asteroidImpact.active&&e.asteroidImpact.impacted&&_c(e,.05,V)}if(re&&S(re),se&&Ye(`La estrella intrusa alcanzó su perihelio a ${e.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,De.Danger),xe&&(Bi(!1),Ye("La estrella intrusa abandonó el Sistema Solar.",De.Info)),ie&&v(),x(Array.from($,([Ce,Ge])=>({planetName:Ce,type:Ge}))),!e.solar.engulfed&&e.status!==Re.Collided){const Ce=Za(e),Ge=Math.max(ce.LUNAR_DISTANCE_KM*.25,Math.hypot(e.rel.x,e.rel.y,e.rel.z)),Le=2*Math.PI*Math.sqrt(Math.pow(Ge,3)/Math.max(1e6,Ce)),at=e.status===Re.Ruptured?24:Math.min(30,K%Math.max(5,Le)),U=yc(e,at);U.collided?L(U.impactVelocityKmPerDay):U.rupturedNow&&Ye("La Luna escapó de la Esfera de Hill.",De.Danger)}Bs(t),Gn(t,e),p(),Ye(`Salto +10 años · Temp: ${e.climate.tempC.toFixed(1)} °C · Vida: ${Math.round(e.climate.lifeProb)}%`,De.Info)},H=()=>{Jc(e),$c(t),Hs(t),xa(a),va(s),wn(e.paused),Tn(e),Sr(e.climate.event),Gs(e.sunInitialDistanceAU),ya(e.initialDistanceDL),Sa(e),Vs(null),ba(!1),yr(!1),Ea(!1),br(!1),Bi(!1),vr(!1),e.cam.lockToSun=!1,zi(!1),Mr(t,e),G(1),N(),z(Ne.Earth),Da(t,e),Gn(t,e),t.earthSystemGroup.visible=!0,p(),Ye("Todo restaurado a condiciones iniciales.",De.Info)},ne=X=>{const K=Du.find(me=>me.id===X);K&&(Jc(e),$c(t),jc(t,o,e),Bs(t),qc(t),Hs(t),xa(a),va(s),e.activeExperimentId=K.id,e.timeScale=K.timeScale,e.speedMultiplier=K.speedMultiplier,e.paused=!1,K.moonDistanceDL!==void 0&&(e.initialDistanceDL=K.moonDistanceDL),K.earthMass!==void 0&&(e.earthMass=K.earthMass),K.earthRadius!==void 0&&(e.earthRadius=K.earthRadius),K.sunDistanceAU!==void 0&&(e.sunInitialDistanceAU=K.sunDistanceAU),K.climateScenario!==void 0&&(e.climate.event=K.climateScenario,e.climate.eventAgeYears=0),G(e.sunInitialDistanceAU),N(),K.launchCollision&&bc(e),K.ejectSolar&&Ic(e),K.startSolarDeath&&(e.sun.active=!0,e.sun.epochYearOffset=Tc),K.launchIntruderStar&&xc(e),K.collapseToBlackHole&&wc(e),K.launchDinoAsteroid&&gc(e),K.launchSolarStorm&&Pc(e),Tn(e),wn(!1),Sr(e.climate.event),Gs(e.sunInitialDistanceAU),ya(e.initialDistanceDL),Sa(e),Vs(K.id),ba(!!K.startSolarDeath),yr(!!K.collapseToBlackHole),Ea(!!K.launchDinoAsteroid),br(!!K.launchSolarStorm),Bi(!!K.launchIntruderStar),vr(!1),Mr(t,e),z(K.cameraMode),K.launchSolarStorm&&y(),Da(t,e),Gn(t,e),p(),Ye(`Experimento activo: ${K.title}`,K.launchCollision||K.ejectSolar?De.Warn:De.Info))};Qg(t.renderer.domElement,t.camera,t.renderer,e),D_({onRunExperiment:ne,onChangeMoonDistance:X=>{d(),e.initialDistanceDL=X,ya(X),N(),p()},onLaunchCollisionCourse:()=>{d(),e.status===Re.Collided&&N(),bc(e),e.paused=!1,wn(!1),Oo(e),Ye("Rumbo de colisión activado: la Tierra y la Luna en trayectoria de impacto.",De.Danger)},onChangeBodyMass:X=>{d(),e.earthMass=X,B("mass-val").textContent=`${X.toFixed(2)} M⊕`,p()},onChangeBodyRadius:X=>{d(),e.earthRadius=X,B("radius-val").textContent=`${X.toFixed(2)} R⊕`,Mr(t,e);const K=Math.hypot(e.rel.x,e.rel.y,e.rel.z);e.status!==Re.Collided&&K<=tl(e)&&L(Math.hypot(e.rel.vx,e.rel.vy,e.rel.vz)),p()},onChangeGravity:X=>{d(),e.gravityMultiplier=X,B("gravity-val").textContent=`${X.toFixed(2)}× G`,p()},onApplyBodyPreset:X=>{d();const K=xg[X];e.earthMass=K.mass,e.earthRadius=K.radius,Sa(e),Mr(t,e),p()},onResetPhysics:H,onChangeSunDistance:X=>{d(),e.sunInitialDistanceAU=X,Gs(X),G(X),p()},onEjectSolarOrbit:()=>{d(),Ic(e),z(Ne.Inner),Ye("Impulso hiperbólico aplicado: la Tierra abandona la órbita solar.",De.Danger)},onStartSolarDeath:A,onLaunchIntruderStar:w,onCollapseBlackHole:T,onLaunchDinoAsteroid:M,onLaunchSolarStorm:R,onSelectClimateScenario:X=>{d(),e.climate.event=X,e.climate.eventAgeYears=0,Sr(X),Ye(`Escenario climático: ${nr[X].label}. Usa +10a o acelera el tiempo para ver su evolución.`,De.Info)},onSelectCameraMode:z,onToggleSunLock:W,onTogglePlayPause:()=>{e.paused=!e.paused,wn(e.paused),Oo(e)},onChangeTimeScale:X=>{e.timeScale=X},onChangeSpeed:X=>{e.speedMultiplier=X},onJumpDecade:Z,onResetSimulation:H,onSelectTelemetryTab:X=>{if(X===Tr.Sky){const K=B("sky-canvas");Fo(K,e,Ds(e))}else if(X===Tr.Climate){const K=B("climate-chart");$u(K,e)}},onToggleLabels:()=>{e.showLabels=!e.showLabels,eu(e.showLabels)},onTogglePerf:()=>{_=!_,l.setVisible(_),Qc(_)}});const le=X=>{if(g)return;m=requestAnimationFrame(le),l.beginFrame(X);const K=Math.min(.05,Math.max(.001,(X-h)/1e3));if(h=X,!e.paused){const V=vg[e.timeScale],$=V.baseDaysPerSecond*e.speedMultiplier*K;e.daysElapsed+=$;const re=Rc(e,$);re.phaseChangedTo&&S(re.phaseChangedTo);const ie=Mc(e,$);ie.perihelionNow&&Ye(`La estrella intrusa alcanzó su perihelio a ${e.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,De.Danger),ie.departedNow&&(Bi(!1),Ye("La estrella intrusa abandonó el Sistema Solar.",De.Info));const se=Uc(e,$);if(se.engulfedNow?v():se.escapedNow&&Ye("La Tierra salió de la órbita solar y se aleja al espacio interestelar.",De.Danger),Ac(e,$,V.isFastForward),x(Nc(e,$)),!e.solar.engulfed&&e.status!==Re.Collided){const Ge=V.isFastForward?Math.min($,8):$,Le=yc(e,Ge);Le.collided?L(Le.impactVelocityKmPerDay):Le.rupturedNow&&Ye("La Luna escapó de la Esfera de Hill.",De.Danger)}t.earthMesh.getWorldPosition(c);const xe=t.moonMesh.visible?t.moonMesh.getWorldPosition(u):null;e.asteroidsDeflected+=Zg(r,e,$,c,xe),_c(e,K,$).impactedNow&&(C(),Sr(Lt.Winter),(e.timeScale===rt.Days||e.timeScale===rt.Months)&&(e.timeScale=rt.Years,e.speedMultiplier=1.2,Tn(e)),Gn(t,e),p(),Ye("Impacto tipo Chicxulub (10 km): nube global de hollín y extinción parcial; observa la recuperación en décadas.",De.Warn)),Gn(t,e)}__(o,e,K);const me=Fg(e,e.paused?0:K);if(me.hitEarthNow&&Ye("La tormenta solar alcanzó la Tierra: la magnetosfera la desvía y enciende auroras boreales.",De.Info),me.finishedNow&&(br(!1),p(),Ye("La tormenta solar concluyó sin alterar las órbitas.",De.Info)),h_(t,e),jg(a,t,e),w_(s,t,e),Jg(t,e,K),l.beginGpuPass(),t.renderer.render(t.scene,t.camera),l.endGpuPass(),M_(i,t,o,a,e),f++,f%5===0)p();else if(e.solarStorm.auroraIntensity>.02&&f%2===0&&!B("tab-sky").classList.contains("hidden")){const V=B("sky-canvas");Fo(V,e,Ds(e))}l.endFrame()};return G(1),Tn(e),ya(e.initialDistanceDL),Sa(e),Mr(t,e),N(),z(Ne.Earth),e.cam.lockToSun=!1,zi(!1),vr(!1),yr(!1),Ea(!1),br(!1),Bi(!1),xa(a),va(s),eu(e.showLabels),Qc(_),l.setVisible(_),Gn(t,e),p(),h=performance.now(),m=requestAnimationFrame(le),()=>{g||(g=!0,cancelAnimationFrame(m),t.renderer.dispose(),n.innerHTML="")}}let Na;try{Na=X_()}catch(n){console.error("Error al iniciar la simulación:",n),Ye("Ocurrió un error al inicializar la escena 3D.",De.Danger)}window.addEventListener("pagehide",()=>{Na==null||Na()});
