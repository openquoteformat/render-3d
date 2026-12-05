var __oqf3d=(()=>{var Ka=Object.defineProperty;var $p=Object.getOwnPropertyDescriptor;var Xp=Object.getOwnPropertyNames;var qp=Object.prototype.hasOwnProperty;var Yp=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var fu=(n,t)=>{for(var e in t)Ka(n,e,{get:t[e],enumerable:!0})},Zp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Xp(t))!qp.call(n,s)&&s!==e&&Ka(n,s,{get:()=>t[s],enumerable:!(i=$p(t,s))||i.enumerable});return n};var Jp=n=>Zp(Ka({},"__esModule",{value:!0}),n);var Pp={};fu(Pp,{GLTFExporter:()=>iu});var iu,Dp=Yp(()=>{iu=class{parseAsync(){return Promise.reject(new Error("exportGLTF is not included in the plugin bundle"))}}});var G1={};fu(G1,{create3DPlugin:()=>Hp,default:()=>V1,supports:()=>zp});var Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kp=0,pu=1,jp=2;var Sd=1,$c=2,Kn=3,Ei=0,Qe=1,gn=2,Si=0,Os=1,mu=2,gu=3,xu=4,Qp=5,Wi=100,tm=101,em=102,nm=103,im=104,sm=200,rm=201,om=202,am=203,Il=204,Pl=205,lm=206,cm=207,hm=208,um=209,dm=210,fm=211,pm=212,mm=213,gm=214,Dl=0,Ll=1,Nl=2,zs=3,Ul=4,Ol=5,Fl=6,Bl=7,wd=0,xm=1,_m=2,wi=0,ym=1,vm=2,bm=3,zr=4,Mm=5,Sm=6,wm=7;var Ed=300,Hs=301,Vs=302,qi=303,kl=304,fa=306,Gs=1e3,Xi=1001,zl=1002,cn=1003,Em=1004;var ao=1005;var xn=1006,ja=1007;var jn=1008;var ii=1009,Td=1010,Ad=1011,Dr=1012,Xc=1013,Yi=1014,Qn=1015,Hr=1016,qc=1017,Yc=1018,Ws=1020,Cd=35902,Rd=1021,Id=1022,ln=1023,Pd=1024,Dd=1025,Fs=1026,$s=1027,Ld=1028,Zc=1029,Nd=1030,Jc=1031;var Kc=1033,Uo=33776,Oo=33777,Fo=33778,Bo=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,$l=36196,Xl=37492,ql=37496,Yl=37808,Zl=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,ko=36492,lc=36494,cc=36495,Ud=36283,hc=36284,uc=36285,dc=36286;var zo=2300,fc=2301,Qa=2302,_u=2400,yu=2401,vu=2402;var Tm=3200,Am=3201;var Od=0,Cm=1,Fn="",Se="srgb",er="srgb-linear",pa="linear",ue="srgb";var xs=7680;var bu=519,Rm=512,Im=513,Pm=514,Fd=515,Dm=516,Lm=517,Nm=518,Um=519,pc=35044;var Mu="300 es",ti=2e3,Ho=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,Rr=Math.PI/180,Lr=180/Math.PI;function ei(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function ke(n,t,e){return Math.max(t,Math.min(e,n))}function jc(n,t){return(n%t+t)%t}function Om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fm(n,t,e){return n!==t?(e-n)/(t-n):0}function Ir(n,t,e){return(1-e)*n+e*t}function Bm(n,t,e,i){return Ir(n,t,1-Math.exp(-e*i))}function km(n,t=1){return t-Math.abs(jc(n,t*2)-t)}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gm(n,t){return n+Math.random()*(t-n)}function Wm(n){return n*(.5-Math.random())}function $m(n){n!==void 0&&(Su=n);let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(n){return n*Rr}function qm(n){return n*Lr}function Ym(n){return(n&n-1)===0&&n!==0}function Zm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Km(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*p,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bd={DEG2RAD:Rr,RAD2DEG:Lr,generateUUID:ei,clamp:ke,euclideanModulo:jc,mapLinear:Om,inverseLerp:Fm,lerp:Ir,damp:Bm,pingpong:km,smoothstep:zm,smootherstep:Hm,randInt:Vm,randFloat:Gm,randFloatSpread:Wm,seededRandom:$m,degToRad:Xm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Zm,floorPowerOfTwo:Jm,setQuaternionFromProperEuler:Km,normalize:he,denormalize:Cn},Nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],u=s[6],b=s[1],v=s[4],y=s[7],C=s[2],E=s[5],S=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*m+a*v+l*E,r[6]=o*u+a*y+l*S,r[1]=c*x+h*b+p*C,r[4]=c*m+h*v+p*E,r[7]=c*u+h*y+p*S,r[2]=d*x+f*b+g*C,r[5]=d*m+f*v+g*E,r[8]=d*u+f*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*p+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=p*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Xt;function kd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){let n=Vo("canvas");return n.style.display="block",n}var wu={};function Ar(n){n in wu||(wu[n]=!0,console.warn(n))}function Qm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function t0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function e0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:er,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=ni(n.r),n.g=ni(n.g),n.b=ni(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fn?pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eu=[.64,.33,.3,.6,.15,.06],Tu=[.2126,.7152,.0722],Au=[.3127,.329],Cu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[er]:{primaries:Eu,whitePoint:Au,transfer:pa,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Tu,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Eu,whitePoint:Au,transfer:ue,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Tu,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var _s,mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Vo("canvas")),_s.width=t.width,_s.height=t.height;let i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ni(e[i]/255)*255):e[i]=ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,tn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=xn,o=jn,a=ln,l=ii,c=n.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ei(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ed;tn.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,C=(u+1)/2,E=(h+d)/4,S=(p+x)/4,R=(g+m)/4;return v>y&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=S/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=S/r,s=R/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(p-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gc=class extends si{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends gc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(p!==x||l!==d||c!==f||h!==g){let m=1-a,u=l*d+c*f+h*g+p*x,b=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,u*b);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let y=a*b;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,p=p*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=C,c*=C,h*=C,p*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*p+l*f-c*d,t[e+1]=l*g+h*d+c*p-a*f,t[e+2]=c*g+h*f+a*d-l*p,t[e+3]=h*g-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=i+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),p=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*p+this._w*d,this._x=i*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new O,Iu=new Rn,Zi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),co.subVectors(this.max,_r),ys.subVectors(t.a,_r),vs.subVectors(t.b,_r),bs.subVectors(t.c,_r),gi.subVectors(vs,ys),xi.subVectors(bs,vs),Fi.subVectors(ys,bs);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return!il(e,ys,vs,bs,co)||(e=[1,0,0,0,1,0,0,0,1],!il(e,ys,vs,bs,co))?!1:(ho.crossVectors(gi,xi),e=[ho.x,ho.y,ho.z],il(e,ys,vs,bs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,lo=new Zi,ys=new O,vs=new O,bs=new O,gi=new O,xi=new O,Fi=new O,_r=new O,co=new O,ho=new O,Bi=new O;function il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var s0=new Zi,yr=new O,sl=new O,Xs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):s0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(sl)),this.expandByPoint(yr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new O,rl=new O,uo=new O,_i=new O,ol=new O,fo=new O,al=new O,qs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=_i.dot(this.direction),l=-_i.dot(uo),c=_i.lengthSq(),h=Math.abs(1-o*o),p,d,f,g;if(h>0)if(p=o*l-a,d=o*a-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let x=1/h;p*=x,d*=x,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(rl).addScaledVector(uo,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){ol.subVectors(e,t),fo.subVectors(i,t),al.crossVectors(ol,fo);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(fo.crossVectors(_i,fo));if(l<0)return null;let c=a*this.direction.dot(ol.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,s,r,o,a,l,c,h,p,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,p,d,f,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=d,u[3]=f,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*p,g=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*p,g=c*h,x=c*p;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*p,g=c*h,x=c*p;e[0]=d-x*a,e[4]=-o*p,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*p,g=a*h,x=a*p;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*p,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*p,e[8]=g*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+g,e[10]=d-x*p}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+x,e[5]=o*h,e[9]=f*p-g,e[2]=g*p-f,e[6]=a*h,e[10]=x*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,o0)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),yi.crossVectors(i,on),yi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),yi.crossVectors(i,on)),yi.normalize(),po.crossVectors(on,yi),s[0]=yi.x,s[4]=po.x,s[8]=on.x,s[1]=yi.y,s[5]=po.y,s[9]=on.y,s[2]=yi.z,s[6]=po.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],u=i[14],b=i[3],v=i[7],y=i[11],C=i[15],E=s[0],S=s[4],R=s[8],M=s[12],_=s[1],w=s[5],I=s[9],P=s[13],L=s[2],U=s[6],N=s[10],F=s[14],B=s[3],z=s[7],H=s[11],K=s[15];return r[0]=o*E+a*_+l*L+c*B,r[4]=o*S+a*w+l*U+c*z,r[8]=o*R+a*I+l*N+c*H,r[12]=o*M+a*P+l*F+c*K,r[1]=h*E+p*_+d*L+f*B,r[5]=h*S+p*w+d*U+f*z,r[9]=h*R+p*I+d*N+f*H,r[13]=h*M+p*P+d*F+f*K,r[2]=g*E+x*_+m*L+u*B,r[6]=g*S+x*w+m*U+u*z,r[10]=g*R+x*I+m*N+u*H,r[14]=g*M+x*P+m*F+u*K,r[3]=b*E+v*_+y*L+C*B,r[7]=b*S+v*w+y*U+C*z,r[11]=b*R+v*I+y*N+C*H,r[15]=b*M+v*P+y*F+C*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*l*p-s*c*p-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*p-e*a*f-r*o*p+i*o*f+r*a*h-i*c*h)+u*(-s*a*h-e*l*p+e*a*d+s*o*p-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],u=t[15],b=p*m*c-x*d*c+x*l*f-a*m*f-p*l*u+a*d*u,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*u-o*d*u,y=h*x*c-g*p*c+g*a*f-o*x*f-h*a*u+o*p*u,C=g*p*l-h*x*l-g*a*d+o*x*d+h*a*m-o*p*m,E=e*b+i*v+s*y+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=b*S,t[1]=(x*d*r-p*m*r-x*s*f+i*m*f+p*s*u-i*d*u)*S,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*u+i*l*u)*S,t[3]=(p*l*r-a*d*r-p*s*c+i*d*c+a*s*f-i*l*f)*S,t[4]=v*S,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*u+e*d*u)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*S,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*S,t[8]=y*S,t[9]=(g*p*r-h*x*r-g*i*f+e*x*f+h*i*u-e*p*u)*S,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*u+e*a*u)*S,t[11]=(h*a*r-o*p*r-h*i*c+e*p*c+o*i*f-e*a*f)*S,t[12]=C*S,t[13]=(h*x*s-g*p*s+g*i*d-e*x*d-h*i*m+e*p*m)*S,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*S,t[15]=(o*p*s-h*a*s+h*i*l-e*p*l-o*i*d+e*a*d)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,g=r*p,x=o*h,m=o*p,u=a*p,b=l*c,v=l*h,y=l*p,C=i.x,E=i.y,S=i.z;return s[0]=(1-(x+u))*C,s[1]=(f+y)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+u))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+v)*S,s[9]=(m-b)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let c=1/r,h=1/o,p=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=p,En.elements[9]*=p,En.elements[10]*=p,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===ti)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti){let l=this.elements,c=1/(e-t),h=1/(i-s),p=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,x;if(a===ti)g=(o+r)*p,x=-2*p;else if(a===Ho)g=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ms=new O,En=new Me,r0=new O(0,0,0),o0=new O(1,1,1),yi=new O,po=new O,on=new O,Pu=new Me,Du=new Rn,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,Lu=new O,Ss=new Rn,Yn=new Me,mo=new O,vr=new O,l0=new O,c0=new Rn,Nu=new O(1,0,0),Uu=new O(0,1,0),Ou=new O(0,0,1),Fu={type:"added"},h0={type:"removed"},ws={type:"childadded",child:null},ll={type:"childremoved",child:null},ze=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new kn,i=new Rn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Xt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(vr,mo,this.up):Yn.lookAt(mo,vr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,l0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,c0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new O(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new O,Zn=new O,cl=new O,Jn=new O,Es=new O,Ts=new O,Bu=new O,hl=new O,ul=new O,dl=new O,fl=new de,pl=new de,ml=new de,Mi=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),Zn.subVectors(i,e),cl.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Zn),l=Tn.dot(cl),c=Zn.dot(Zn),h=Zn.dot(cl),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fl,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),Zn.subVectors(t,e),Tn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Tn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,i),Ts.subVectors(r,i),hl.subVectors(t,i);let l=Es.dot(hl),c=Ts.dot(hl);if(l<=0&&c<=0)return e.copy(i);ul.subVectors(t,s);let h=Es.dot(ul),p=Ts.dot(ul);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Es,o);dl.subVectors(t,r);let f=Es.dot(dl),g=Ts.dot(dl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ts,a);let m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return Bu.subVectors(r,s),a=(p-h)/(p-h+(f-g)),e.copy(s).addScaledVector(Bu,a);let u=1/(m+x+d);return o=x*u,a=d*u,e.copy(i).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},go={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=jc(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ie.fromWorkingColorSpace(qe.copy(this),t),Math.round(ke(qe.r*255,0,255))*65536+Math.round(ke(qe.g*255,0,255))*256+Math.round(ke(qe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Se){ie.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(go);let i=Ir(vi.h,go.h,e),s=Ir(vi.s,go.s,e),r=Ir(vi.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Gt;Gt.NAMES=zd;var u0=0,oi=class extends si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ei(),this.name="",this.blending=Os,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new O,xo=new Nt,hn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var Xo=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qo=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},d0=0,mn=new Me,xl=new ze,As=new O,an=new Zi,br=new Zi,Oe=new O,Be=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?qo:Xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(an.min,br.min),an.expandByPoint(Oe),Oe.addVectors(an.max,br.max),an.expandByPoint(Oe)):(an.expandByPoint(br.min),an.expandByPoint(br.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(t,c),Oe.add(As)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let c=new O,h=new O,p=new O,d=new Nt,f=new Nt,g=new Nt,x=new O,m=new O;function u(R,M,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),p.fromBufferAttribute(i,_),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),p.sub(c),f.sub(d),g.sub(d);let w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(p,-f.y).multiplyScalar(w),m.copy(p).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),a[R].add(x),a[M].add(x),a[_].add(x),l[R].add(m),l[M].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,M=b.length;R<M;++R){let _=b[R],w=_.start,I=_.count;for(let P=w,L=w+I;P<L;P+=3)u(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new O,y=new O,C=new O,E=new O;function S(R){C.fromBufferAttribute(s,R),E.copy(C);let M=a[R];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(E,M);let w=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,w)}for(let R=0,M=b.length;R<M;++R){let _=b[R],w=_.start,I=_.count;for(let P=w,L=w+I;P<L;P+=3)S(t.getX(P+0)),S(t.getX(P+1)),S(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,p=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let u=0;u<h;u++)d[g++]=c[f++]}return new hn(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new Me,ki=new qs,_o=new Xs,zu=new O,yo=new O,vo=new O,bo=new O,_l=new O,Mo=new O,Hu=new O,So=new O,Ae=class extends ze{constructor(t=new Be,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(_l.fromBufferAttribute(p,t),o?Mo.addScaledVector(_l,h):Mo.addScaledVector(_l.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(_o.containsPoint(ki.origin)===!1&&(ki.intersectSphere(_o,zu)===null||ki.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),ki.copy(t.ray).applyMatrix4(ku),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,C=v;y<C;y+=3){let E=a.getX(y),S=a.getX(y+1),R=a.getX(y+2);s=wo(this,u,t,i,c,h,p,E,S,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=wo(this,o,t,i,c,h,p,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,C=v;y<C;y+=3){let E=y,S=y+1,R=y+2;s=wo(this,u,t,i,c,h,p,E,S,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let b=m,v=m+1,y=m+2;s=wo(this,o,t,i,c,h,p,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function f0(n,t,e,i,s,r,o,a){let l;if(t.side===Qe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:n}}function wo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,yo),n.getVertexPosition(l,vo),n.getVertexPosition(c,bo);let h=f0(n,t,e,i,yo,vo,bo,Hu);if(h){let p=new O;Mi.getBarycoord(Hu,yo,vo,bo,p),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,l,c,p,new Nt)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,p,new Nt)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,p,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Mi.getNormal(yo,vo,bo,d.normal),h.face=d,h.barycoord=p}return h}var Ji=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(p,2));function g(x,m,u,b,v,y,C,E,S,R,M){let _=y/S,w=C/R,I=y/2,P=C/2,L=E/2,U=S+1,N=R+1,F=0,B=0,z=new O;for(let H=0;H<N;H++){let K=H*w-P;for(let $=0;$<U;$++){let ut=$*_-I;z[x]=ut*b,z[m]=K*v,z[u]=L,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[u]=E>0?1:-1,h.push(z.x,z.y,z.z),p.push($/S),p.push(1-H/R),F+=1}}for(let H=0;H<R;H++)for(let K=0;K<S;K++){let $=d+K+U*H,ut=d+K+U*(H+1),X=d+(K+1)+U*(H+1),j=d+(K+1)+U*H;l.push($,ut,j),l.push(ut,X,j),B+=6}a.addGroup(f,B,M),f+=B,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Ys(n[e]);for(let s in i)t[s]=i[s]}return t}function p0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var m0={clone:Ys,merge:Ze},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=p0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Yo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new O,Vu=new Nt,Gu=new Nt,Fe=class extends Yo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Rs=1,_c=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Cs,Rs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Cs,Rs,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Cs,Rs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Cs,Rs,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Cs,Rs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zo=class extends tn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Si});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=xn),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},yl=new O,_0=new O,y0=new Xt,An=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yl.subVectors(i,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||y0.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Xs,Eo=new O,Nr=class{constructor(t=new An,e=new An,i=new An,s=new An,r=new An,o=new An){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],p=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],u=s[12],b=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-f,y-u).normalize(),i[1].setComponents(l+r,d+c,m+f,y+u).normalize(),i[2].setComponents(l+o,d+h,m+g,y+b).normalize(),i[3].setComponents(l-o,d-h,m-g,y-b).normalize(),i[4].setComponents(l-a,d-p,m-x,y-v).normalize(),e===ti)i[5].setComponents(l+a,d+p,m+x,y+v).normalize();else if(e===Ho)i[5].setComponents(a,p,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function v0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<p.length;f++){let g=p[d],x=p[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,p[d]=x)}p.length=d+1;for(let f=0,g=p.length;f<g;f++){let x=p[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zs=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let b=u*d-o;for(let v=0;v<c;v++){let y=v*p-r;g.push(y,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let v=b+c*u,y=b+c*(u+1),C=b+1+c*(u+1),E=b+1+c*u;f.push(v,y,E),f.push(y,C,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,yg=`struct PhysicalMaterial {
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
}`,vg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:b0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:D0,bsdfs:L0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:vg,lights_fragment_maps:bg,lights_fragment_end:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Cg,map_particle_fragment:Rg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Lg,morphcolor_vertex:Ng,morphnormal_vertex:Ug,morphtarget_pars_vertex:Og,morphtarget_vertex:Fg,normal_fragment_begin:Bg,normal_fragment_maps:kg,normal_pars_fragment:zg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:yx,background_vert:vx,background_frag:bx,backgroundCube_vert:Mx,backgroundCube_frag:Sx,cube_vert:wx,cube_frag:Ex,depth_vert:Tx,depth_frag:Ax,distanceRGBA_vert:Cx,distanceRGBA_frag:Rx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Dx,linedashed_frag:Lx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Ox,meshlambert_frag:Fx,meshmatcap_vert:Bx,meshmatcap_frag:kx,meshnormal_vert:zx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:$x,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:Zx,shadow_vert:Jx,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},pt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},On={basic:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ze([pt.points,pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ze([pt.common,pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ze([pt.sprite,pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ze([pt.common,pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ze([pt.lights,pt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};On.physical={uniforms:Ze([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var To={r:0,b:0,g:0},Hi=new kn,t_=new Me;function e_(n,t,e,i,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,h,p=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,y=g(b);y===null?u(a,l):y&&y.isColor&&(u(y,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===fa)?(h===void 0&&(h=new Ae(new Ji(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ys(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(v.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Hi)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,(p!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,p=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new Zs(2,2),new zn({name:"BackgroundMaterial",uniforms:Ys(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,p=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,v){b.getRGB(To,Hd(n)),i.buffers.color.setClear(To.r,To.g,To.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:x,addToRenderList:m}}function n_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,w,I,P,L){let U=!1,N=p(P,I,w);r!==N&&(r=N,c(r.object)),U=f(_,P,I,L),U&&g(_,P,I,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(_,w,I,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function p(_,w,I){let P=I.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let U=L[w.id];U===void 0&&(U={},L[w.id]=U);let N=U[P];return N===void 0&&(N=d(l()),U[P]=N),N}function d(_){let w=[],I=[],P=[];for(let L=0;L<e;L++)w[L]=0,I[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:P,object:_,attributes:{},index:null}}function f(_,w,I,P){let L=r.attributes,U=w.attributes,N=0,F=I.getAttributes();for(let B in F)if(F[B].location>=0){let H=L[B],K=U[B];if(K===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),H===void 0||H.attribute!==K||K&&H.data!==K.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function g(_,w,I,P){let L={},U=w.attributes,N=0,F=I.getAttributes();for(let B in F)if(F[B].location>=0){let H=U[B];H===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let K={};K.attribute=H,H&&H.data&&(K.data=H.data),L[B]=K,N++}r.attributes=L,r.attributesNum=N,r.index=P}function x(){let _=r.newAttributes;for(let w=0,I=_.length;w<I;w++)_[w]=0}function m(_){u(_,0)}function u(_,w){let I=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;I[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),L[_]!==w&&(n.vertexAttribDivisor(_,w),L[_]=w)}function b(){let _=r.newAttributes,w=r.enabledAttributes;for(let I=0,P=w.length;I<P;I++)w[I]!==_[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function v(_,w,I,P,L,U,N){N===!0?n.vertexAttribIPointer(_,w,I,L,U):n.vertexAttribPointer(_,w,I,P,L,U)}function y(_,w,I,P){x();let L=P.attributes,U=I.getAttributes(),N=w.defaultAttributeValues;for(let F in U){let B=U[F];if(B.location>=0){let z=L[F];if(z===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let H=z.normalized,K=z.itemSize,$=t.get(z);if($===void 0)continue;let ut=$.buffer,X=$.type,j=$.bytesPerElement,at=X===n.INT||X===n.UNSIGNED_INT||z.gpuType===Xc;if(z.isInterleavedBufferAttribute){let rt=z.data,bt=rt.stride,ht=z.offset;if(rt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<B.locationSize;Tt++)u(B.location+Tt,rt.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Tt=0;Tt<B.locationSize;Tt++)m(B.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Tt=0;Tt<B.locationSize;Tt++)v(B.location+Tt,K/B.locationSize,X,H,bt*j,(ht+K/B.locationSize*Tt)*j,at)}else{if(z.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)u(B.location+rt,z.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let rt=0;rt<B.locationSize;rt++)v(B.location+rt,K/B.locationSize,X,H,K*j,K/B.locationSize*rt*j,at)}}else if(N!==void 0){let H=N[F];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(B.location,H);break;case 3:n.vertexAttrib3fv(B.location,H);break;case 4:n.vertexAttrib4fv(B.location,H);break;default:n.vertexAttrib1fv(B.location,H)}}}}b()}function C(){R();for(let _ in i){let w=i[_];for(let I in w){let P=w[I];for(let L in P)h(P[L].object),delete P[L];delete w[I]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let I in w){let P=w[I];for(let L in P)h(P[L].object),delete P[L];delete w[I]}delete i[_.id]}function S(_){for(let w in i){let I=i[w];if(I[_.id]===void 0)continue;let P=I[_.id];for(let L in P)h(P[L].object),delete P[L];delete I[_.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function i_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,p){p!==0&&(n.drawArraysInstanced(i,c,h,p),e.update(h,i,p))}function a(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,p);let f=0;for(let g=0;g<p;g++)f+=h[g];e.update(f,i,1)}function l(c,h,p,d){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,p);let g=0;for(let x=0;x<p;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ln&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ii&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Qn&&!R)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function r_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new An,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||i!==0||s;return s=d,i=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,u=n.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,v=b*4,y=u.clippingState||null;l.value=y,y=h(g,d,v,f);for(let C=0;C!==v;++C)y[C]=e[C];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,d,f,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(p[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function o_(n){let t=new WeakMap;function e(o,a){return a===qi?o.mapping=Hs:a===kl&&(o.mapping=Vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qi||a===kl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new yc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jo=class extends Yo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,Wu=[.125,.215,.35,.446,.526,.582],$i=20,vl=new Jo,$u=new Gt,bl=null,Ml=0,Sl=0,wl=!1,Gi=(1+Math.sqrt(5))/2,Is=1/Gi,Xu=[new O(-Gi,Is,0),new O(Gi,Is,0),new O(-Is,0,Gi),new O(Is,0,Gi),new O(0,Gi,-Is),new O(0,Gi,Is),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ti=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Ml,Sl),this._renderer.xr.enabled=wl,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Hr,format:ln,colorSpace:er,depthBuffer:!1},s=qu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a_(r)),this._blurMaterial=l_(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,vl)}_sceneToCubeUV(t,e,i,s){let a=new Fe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor($u),h.toneMapping=wi,h.autoClear=!1;let f=new ai({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new Ae(new Ji,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy($u),x=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):b===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let v=this._cubeSize;Ao(s,b*v,u>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,vl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xu[(s-r-1)%Xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Ae(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let u=[],b=0;for(let S=0;S<$i;++S){let R=S/x,M=Math.exp(-R*R/2);u.push(M),S===0?b+=M:S<m&&(b+=2*M)}for(let S=0;S<u.length;S++)u[S]=u[S]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],C=3*y*(s>v-Us?s-v+Us:0),E=4*(this._cubeSize-y);Ao(e,C,E,3*y,2*y),l.setRenderTarget(e),l.render(p,vl)}};function a_(n){let t=[],e=[],i=[],s=n,r=n-Us+1+Wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Us?l=Wu[o-n+Us-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,p=1+c,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,g=6,x=3,m=2,u=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(u*g*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,R=E>2?0:-1,M=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];b.set(M,x*g*E),v.set(d,m*g*E);let _=[E,E,E,E,E,E];y.set(_,u*g*E)}let C=new Be;C.setAttribute("position",new hn(b,x)),C.setAttribute("uv",new hn(v,m)),C.setAttribute("faceIndex",new hn(y,u)),t.push(C),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qu(n,t,e){let i=new ri(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function l_(n,t,e){let i=new Float32Array($i),s=new O(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Yu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Zu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function c_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===qi||l===kl,h=l===Hs||l===Vs;if(c||h){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ti(n)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ti(n)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function h_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,t,e,i){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=p.morphAttributes;for(let g in f){let x=f[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(p){let d=[],f=p.index,g=p.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,y=b.length;v<y;v+=3){let C=b[v+0],E=b[v+1],S=b[v+2];d.push(C,E,E,S,S,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let C=v+0,E=v+1,S=v+2;d.push(C,E,E,S,S,C)}}else return;let m=new(kd(d)?qo:Xo)(d,1);m.version=x;let u=r.get(p);u&&t.remove(u),r.set(p,m)}function h(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:h}}function d_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];e.update(m,i,1)}function p(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,f[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let u=0;for(let b=0;b<g;b++)u+=f[b]*x[b];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function f_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function p_(n,t,e){let i=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==p){let M=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*C*4*p),S=new Wo(E,y,C,p);S.type=Qn,S.needsUpdate=!0;let R=v*4;for(let _=0;_<p;_++){let w=m[_],I=u[_],P=b[_],L=y*C*4*_;for(let U=0;U<w.count;U++){let N=U*R;f===!0&&(s.fromBufferAttribute(w,U),E[L+N+0]=s.x,E[L+N+1]=s.y,E[L+N+2]=s.z,E[L+N+3]=0),g===!0&&(s.fromBufferAttribute(I,U),E[L+N+4]=s.x,E[L+N+5]=s.y,E[L+N+6]=s.z,E[L+N+7]=0),x===!0&&(s.fromBufferAttribute(P,U),E[L+N+8]=s.x,E[L+N+9]=s.y,E[L+N+10]=s.z,E[L+N+11]=P.itemSize===4?s.w:1)}}d={count:p,texture:S,size:new Nt(y,C)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function m_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,p=t.get(l,h);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return p}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ko=class extends tn{constructor(t,e,i,s,r,o,a,l,c,h=Fs){if(h!==Fs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Fs&&(i=Yi),i===void 0&&h===$s&&(i=Ws),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gd=new tn,Ju=new Ko(1,1),Wd=new Wo,$d=new xc,Xd=new Zo,Ku=[],ju=[],Qu=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ma(n,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function g_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function v_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,i))return;ed.set(i),n.uniformMatrix2fv(this.addr,!1,ed),De(e,i)}}function b_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,i))return;td.set(i),n.uniformMatrix3fv(this.addr,!1,td),De(e,i)}}function M_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),De(e,i)}}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function A_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ju.compareFunction=Fd,r=Ju):r=Gd,e.setTexture2D(t||r,s)}function D_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$d,s)}function L_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xd,s)}function N_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wd,s)}function U_(n){switch(n){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return y_;case 35674:return v_;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return C_;case 36295:return R_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return N_}}function O_(n,t){n.uniform1fv(this.addr,t)}function F_(n,t){let e=nr(t,this.size,2);n.uniform2fv(this.addr,e)}function B_(n,t){let e=nr(t,this.size,3);n.uniform3fv(this.addr,e)}function k_(n,t){let e=nr(t,this.size,4);n.uniform4fv(this.addr,e)}function z_(n,t){let e=nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function H_(n,t){let e=nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function V_(n,t){let e=nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function G_(n,t){n.uniform1iv(this.addr,t)}function W_(n,t){n.uniform2iv(this.addr,t)}function $_(n,t){n.uniform3iv(this.addr,t)}function X_(n,t){n.uniform4iv(this.addr,t)}function q_(n,t){n.uniform1uiv(this.addr,t)}function Y_(n,t){n.uniform2uiv(this.addr,t)}function Z_(n,t){n.uniform3uiv(this.addr,t)}function J_(n,t){n.uniform4uiv(this.addr,t)}function K_(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gd,r[o])}function j_(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$d,r[o])}function Q_(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xd,r[o])}function ty(n,t,e){let i=this.cache,s=t.length,r=ma(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wd,r[o])}function ey(n){switch(n){case 5126:return O_;case 35664:return F_;case 35665:return B_;case 35666:return k_;case 35674:return z_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return $_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return ty}}var vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U_(e.type)}},bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ey(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function nd(n,t){n.seq.push(t),n.map[t.id]=t}function ny(n,t,e){let i=n.name,s=i.length;for(El.lastIndex=0;;){let r=El.exec(i),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nd(e,c===void 0?new vc(a,n,t):new bc(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Mc(a),nd(e,p)),e=p}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ny(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function id(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var iy=37297,sy=0;function ry(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sd=new Xt;function oy(n){ie._getMatrix(sd,ie.workingColorSpace,n);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ry(n.getShaderSource(t),o)}else return s}function ay(n,t){let e=oy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ly(n,t){let e;switch(t){case ym:e="Linear";break;case vm:e="Reinhard";break;case bm:e="Cineon";break;case zr:e="ACESFilmic";break;case Sm:e="AgX";break;case wm:e="Neutral";break;case Mm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Co=new O;function cy(){ie.getLuminanceCoefficients(Co);let n=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function uy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cr(n){return n!==""}function od(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(n){return n.replace(fy,my)}var py=new Map;function my(n,t){let e=Zt[t];if(e===void 0){let i=py.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(gy,xy)}function xy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _y(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function yy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function by(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wd:t="ENVMAP_BLENDING_MULTIPLY";break;case xm:t="ENVMAP_BLENDING_MIX";break;case _m:t="ENVMAP_BLENDING_ADD";break}return t}function My(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Sy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_y(e),c=yy(e),h=vy(e),p=by(e),d=My(e),f=hy(e),g=uy(r),x=s.createProgram(),m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),u.length>0&&(u+=`
`)):(m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),u=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==wi?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ay("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Sc(o),o=od(o,e),o=ad(o,e),a=Sc(a),a=od(a,e),a=ad(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=b+m+o,y=b+u+a,C=id(s,s.VERTEX_SHADER,v),E=id(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(w){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(C).trim(),L=s.getShaderInfoLog(E).trim(),U=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,E);else{let F=rd(s,C,"vertex"),B=rd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+F+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||L==="")&&(N=!1);N&&(w.diagnostics={runnable:U,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:L,prefix:u}})}s.deleteShader(C),s.deleteShader(E),R=new ks(s,x),M=dy(s,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,iy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var wy=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ey(n,t,e,i,s,r,o){let a=new $o,l=new wc,c=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,w,I,P){let L=I.fog,U=P.geometry,N=M.isMeshStandardMaterial?I.environment:null,F=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),B=F&&F.mapping===fa?F.image.height:null,z=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=H!==void 0?H.length:0,$=0;U.morphAttributes.position!==void 0&&($=1),U.morphAttributes.normal!==void 0&&($=2),U.morphAttributes.color!==void 0&&($=3);let ut,X,j,at;if(z){let ce=On[z];ut=ce.vertexShader,X=ce.fragmentShader}else ut=M.vertexShader,X=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),at=l.getFragmentShaderID(M);let rt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),ht=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,Vt=!!M.map,Bt=!!M.matcap,jt=!!F,V=!!M.aoMap,fn=!!M.lightMap,Qt=!!M.bumpMap,te=!!M.normalMap,Ot=!!M.displacementMap,xe=!!M.emissiveMap,Ut=!!M.metalnessMap,D=!!M.roughnessMap,T=M.anisotropy>0,Y=M.clearcoat>0,et=M.dispersion>0,st=M.iridescence>0,tt=M.sheen>0,Dt=M.transmission>0,gt=T&&!!M.anisotropyMap,St=Y&&!!M.clearcoatMap,ne=Y&&!!M.clearcoatNormalMap,lt=Y&&!!M.clearcoatRoughnessMap,wt=st&&!!M.iridescenceMap,Ft=st&&!!M.iridescenceThicknessMap,kt=tt&&!!M.sheenColorMap,Et=tt&&!!M.sheenRoughnessMap,ee=!!M.specularMap,Yt=!!M.specularColorMap,pe=!!M.specularIntensityMap,k=Dt&&!!M.transmissionMap,mt=Dt&&!!M.thicknessMap,Q=!!M.gradientMap,nt=!!M.alphaMap,yt=M.alphaTest>0,xt=!!M.alphaHash,Wt=!!M.extensions,we=wi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(we=n.toneMapping);let $e={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:ut,fragmentShader:X,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:ht,instancingColor:ht&&P.instanceColor!==null,instancingMorph:ht&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:er,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:Bt,envMap:jt,envMapMode:jt&&F.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:fn,bumpMap:Qt,normalMap:te,displacementMap:d&&Ot,emissiveMap:xe,normalMapObjectSpace:te&&M.normalMapType===Cm,normalMapTangentSpace:te&&M.normalMapType===Od,metalnessMap:Ut,roughnessMap:D,anisotropy:T,anisotropyMap:gt,clearcoat:Y,clearcoatMap:St,clearcoatNormalMap:ne,clearcoatRoughnessMap:lt,dispersion:et,iridescence:st,iridescenceMap:wt,iridescenceThicknessMap:Ft,sheen:tt,sheenColorMap:kt,sheenRoughnessMap:Et,specularMap:ee,specularColorMap:Yt,specularIntensityMap:pe,transmission:Dt,transmissionMap:k,thicknessMap:mt,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Os&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:yt,alphaHash:xt,combine:M.combine,mapUv:Vt&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:fn&&x(M.lightMap.channel),bumpMapUv:Qt&&x(M.bumpMap.channel),normalMapUv:te&&x(M.normalMap.channel),displacementMapUv:Ot&&x(M.displacementMap.channel),emissiveMapUv:xe&&x(M.emissiveMap.channel),metalnessMapUv:Ut&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:gt&&x(M.anisotropyMap.channel),clearcoatMapUv:St&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(M.sheenRoughnessMap.channel),specularMapUv:ee&&x(M.specularMap.channel),specularColorMapUv:Yt&&x(M.specularColorMap.channel),specularIntensityMapUv:pe&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:mt&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(te||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Vt||nt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:bt,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:$,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===Qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Wt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&M.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function u(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(b(_,M),v(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=g[M.type],w;if(_){let I=On[_];w=m0.clone(I.uniforms)}else w=M.uniforms;return w}function C(M,_){let w;for(let I=0,P=h.length;I<P;I++){let L=h[I];if(L.cacheKey===_){w=L,++w.usedTimes;break}}return w===void 0&&(w=new Sy(n,_,M,r),h.push(w)),w}function E(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:R}}function Ty(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ay(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ud(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p,d,f,g,x,m){let u=n[t];return u===void 0?(u={id:p.id,object:p,geometry:d,material:f,groupOrder:g,renderOrder:p.renderOrder,z:x,group:m},n[t]=u):(u.id=p.id,u.object=p,u.geometry=d,u.material=f,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=x,u.group=m),t++,u}function a(p,d,f,g,x,m){let u=o(p,d,f,g,x,m);f.transmission>0?i.push(u):f.transparent===!0?s.push(u):e.push(u)}function l(p,d,f,g,x,m){let u=o(p,d,f,g,x,m);f.transmission>0?i.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function c(p,d){e.length>1&&e.sort(p||Ay),i.length>1&&i.sort(d||hd),s.length>1&&s.sort(d||hd)}function h(){for(let p=t,d=n.length;p<d;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ud,n.set(i,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ry(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Py=0;function Dy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ly(n){let t=new Ry,e=Iy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Me,o=new Me;function a(c){let h=0,p=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,u=0,b=0,v=0,y=0,C=0,E=0,S=0;c.sort(Dy);for(let M=0,_=c.length;M<_;M++){let w=c[M],I=w.color,P=w.intensity,L=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*P,p+=I.g*P,d+=I.b*P;else if(w.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(w.sh.coefficients[N],P);S++}else if(w.isDirectionalLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=w.shadow.matrix,b++}i.directional[f]=N,f++}else if(w.isSpotLight){let N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(I).multiplyScalar(P),N.distance=L,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,i.spot[x]=N;let F=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,F.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[x]=F.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=U,y++}x++}else if(w.isRectAreaLight){let N=t.get(w);N.color.copy(I).multiplyScalar(P),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=N,m++}else if(w.isPointLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let F=w.shadow,B=e.get(w);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=w.shadow.matrix,v++}i.point[g]=N,g++}else if(w.isHemisphereLight){let N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(P),N.groundColor.copy(w.groundColor).multiplyScalar(P),i.hemi[u]=N,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=S,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=S,i.version=Py++)}function l(c,h){let p=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let v=c[u];if(v.isDirectionalLight){let y=i.directional[p];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function dd(n){let t=new Ly(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ny(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(n),t.set(s,[a])):r>=o.length?(a=new dd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Tc=class extends oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function Fy(n,t,e){let i=new Nr,s=new Nt,r=new Nt,o=new de,a=new Tc({depthPacking:Am}),l=new Ac,c={},h=e.maxTextureSize,p={[Ei]:Qe,[Qe]:Ei,[gn]:gn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Uy,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sd;let u=this.type;this.render=function(E,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Si),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=u!==Kn&&this.type===Kn,L=u===Kn&&this.type!==Kn;for(let U=0,N=E.length;U<N;U++){let F=E[U],B=F.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();if(s.multiply(z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||P===!0||L===!0){let K=this.type!==Kn?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new ri(s.x,s.y,K),B.map.texture.name=F.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let H=B.getViewportCount();for(let K=0;K<H;K++){let $=B.getViewport(K);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(o),B.updateMatrices(F,K),i=B.getFrustum(),y(S,R,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===Kn&&b(B,R),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(M,_,w)};function b(E,S){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,R,f,x,null)}function v(E,S,R,M){let _=null,w=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=_.uuid,P=S.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let U=L[P];U===void 0&&(U=_.clone(),L[P]=U,S.addEventListener("dispose",C)),_=U}if(_.visible=S.visible,_.wireframe=S.wireframe,M===Kn?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:p[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=n.properties.get(_);I.light=R}return _}function y(E,S,R,M,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Kn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let P=t.update(E),L=E.material;if(Array.isArray(L)){let U=P.groups;for(let N=0,F=U.length;N<F;N++){let B=U[N],z=L[B.materialIndex];if(z&&z.visible){let H=v(E,z,M,_);E.onBeforeShadow(n,E,S,R,P,H,B),n.renderBufferDirect(R,null,P,H,E,B),E.onAfterShadow(n,E,S,R,P,H,B)}}}else if(L.visible){let U=v(E,L,M,_);E.onBeforeShadow(n,E,S,R,P,U,null),n.renderBufferDirect(R,null,P,U,E,null),E.onAfterShadow(n,E,S,R,P,U,null)}}let I=E.children;for(let P=0,L=I.length;P<L;P++)y(I[P],S,R,M,_)}function C(E){E.target.removeEventListener("dispose",C);for(let R in c){let M=c[R],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var By={[Dl]:Ll,[Nl]:Fl,[Ul]:Bl,[zs]:Ol,[Ll]:Dl,[Fl]:Nl,[Bl]:Ul,[Ol]:zs};function ky(n,t){function e(){let k=!1,mt=new de,Q=null,nt=new de(0,0,0,0);return{setMask:function(yt){Q!==yt&&!k&&(n.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){k=yt},setClear:function(yt,xt,Wt,we,$e){$e===!0&&(yt*=we,xt*=we,Wt*=we),mt.set(yt,xt,Wt,we),nt.equals(mt)===!1&&(n.clearColor(yt,xt,Wt,we),nt.copy(mt))},reset:function(){k=!1,Q=null,nt.set(-1,0,0,0)}}}function i(){let k=!1,mt=!1,Q=null,nt=null,yt=null;return{setReversed:function(xt){if(mt!==xt){let Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let we=yt;yt=null,this.setClear(we)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?rt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!k&&(n.depthMask(xt),Q=xt)},setFunc:function(xt){if(mt&&(xt=By[xt]),nt!==xt){switch(xt){case Dl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=xt}},setLocked:function(xt){k=xt},setClear:function(xt){yt!==xt&&(mt&&(xt=1-xt),n.clearDepth(xt),yt=xt)},reset:function(){k=!1,Q=null,nt=null,yt=null,mt=!1}}}function s(){let k=!1,mt=null,Q=null,nt=null,yt=null,xt=null,Wt=null,we=null,$e=null;return{setTest:function(ce){k||(ce?rt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!k&&(n.stencilMask(ce),mt=ce)},setFunc:function(ce,Mn,Wn){(Q!==ce||nt!==Mn||yt!==Wn)&&(n.stencilFunc(ce,Mn,Wn),Q=ce,nt=Mn,yt=Wn)},setOp:function(ce,Mn,Wn){(xt!==ce||Wt!==Mn||we!==Wn)&&(n.stencilOp(ce,Mn,Wn),xt=ce,Wt=Mn,we=Wn)},setLocked:function(ce){k=ce},setClear:function(ce){$e!==ce&&(n.clearStencil(ce),$e=ce)},reset:function(){k=!1,mt=null,Q=null,nt=null,yt=null,xt=null,Wt=null,we=null,$e=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},p={},d=new WeakMap,f=[],g=null,x=!1,m=null,u=null,b=null,v=null,y=null,C=null,E=null,S=new Gt(0,0,0),R=0,M=!1,_=null,w=null,I=null,P=null,L=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=F>=2);let z=null,H={},K=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),ut=new de().fromArray(K),X=new de().fromArray($);function j(k,mt,Q,nt){let yt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(k,xt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<Q;Wt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(mt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return xt}let at={};at[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(zs),Qt(!1),te(pu),rt(n.CULL_FACE),V(Si);function rt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function bt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ht(k,mt){return p[k]!==mt?(n.bindFramebuffer(k,mt),p[k]=mt,k===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=mt),k===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Tt(k,mt){let Q=f,nt=!1;if(k){Q=d.get(mt),Q===void 0&&(Q=[],d.set(mt,Q));let yt=k.textures;if(Q.length!==yt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Wt=yt.length;xt<Wt;xt++)Q[xt]=n.COLOR_ATTACHMENT0+xt;Q.length=yt.length,nt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Q)}function Vt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let Bt={[Wi]:n.FUNC_ADD,[tm]:n.FUNC_SUBTRACT,[em]:n.FUNC_REVERSE_SUBTRACT};Bt[nm]=n.MIN,Bt[im]=n.MAX;let jt={[sm]:n.ZERO,[rm]:n.ONE,[om]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[dm]:n.SRC_ALPHA_SATURATE,[hm]:n.DST_COLOR,[lm]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[um]:n.ONE_MINUS_DST_COLOR,[cm]:n.ONE_MINUS_DST_ALPHA,[fm]:n.CONSTANT_COLOR,[pm]:n.ONE_MINUS_CONSTANT_COLOR,[mm]:n.CONSTANT_ALPHA,[gm]:n.ONE_MINUS_CONSTANT_ALPHA};function V(k,mt,Q,nt,yt,xt,Wt,we,$e,ce){if(k===Si){x===!0&&(bt(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),k!==Qp){if(k!==m||ce!==M){if((u!==Wi||y!==Wi)&&(n.blendEquation(n.FUNC_ADD),u=Wi,y=Wi),ce)switch(k){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,C=null,E=null,S.set(0,0,0),R=0,m=k,M=ce}return}yt=yt||mt,xt=xt||Q,Wt=Wt||nt,(mt!==u||yt!==y)&&(n.blendEquationSeparate(Bt[mt],Bt[yt]),u=mt,y=yt),(Q!==b||nt!==v||xt!==C||Wt!==E)&&(n.blendFuncSeparate(jt[Q],jt[nt],jt[xt],jt[Wt]),b=Q,v=nt,C=xt,E=Wt),(we.equals(S)===!1||$e!==R)&&(n.blendColor(we.r,we.g,we.b,$e),S.copy(we),R=$e),m=k,M=!1}function fn(k,mt){k.side===gn?bt(n.CULL_FACE):rt(n.CULL_FACE);let Q=k.side===Qe;mt&&(Q=!Q),Qt(Q),k.blending===Os&&k.transparent===!1?V(Si):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let nt=k.stencilWrite;a.setTest(nt),nt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(k){_!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),_=k)}function te(k){k!==Kp?(rt(n.CULL_FACE),k!==w&&(k===pu?n.cullFace(n.BACK):k===jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),w=k}function Ot(k){k!==I&&(N&&n.lineWidth(k),I=k)}function xe(k,mt,Q){k?(rt(n.POLYGON_OFFSET_FILL),(P!==mt||L!==Q)&&(n.polygonOffset(mt,Q),P=mt,L=Q)):bt(n.POLYGON_OFFSET_FILL)}function Ut(k){k?rt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+U-1),z!==k&&(n.activeTexture(k),z=k)}function T(k,mt,Q){Q===void 0&&(z===null?Q=n.TEXTURE0+U-1:Q=z);let nt=H[Q];nt===void 0&&(nt={type:void 0,texture:void 0},H[Q]=nt),(nt.type!==k||nt.texture!==mt)&&(z!==Q&&(n.activeTexture(Q),z=Q),n.bindTexture(k,mt||at[k]),nt.type=k,nt.texture=mt)}function Y(){let k=H[z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(k){ut.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ut.copy(k))}function Et(k){X.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function ee(k,mt){let Q=c.get(mt);Q===void 0&&(Q=new WeakMap,c.set(mt,Q));let nt=Q.get(k);nt===void 0&&(nt=n.getUniformBlockIndex(mt,k.name),Q.set(k,nt))}function Yt(k,mt){let nt=c.get(mt).get(k);l.get(mt)!==nt&&(n.uniformBlockBinding(mt,nt,k.__bindingPointIndex),l.set(mt,nt))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,H={},p={},d=new WeakMap,f=[],g=null,x=!1,m=null,u=null,b=null,v=null,y=null,C=null,E=null,S=new Gt(0,0,0),R=0,M=!1,_=null,w=null,I=null,P=null,L=null,ut.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:ht,drawBuffers:Tt,useProgram:Vt,setBlending:V,setMaterial:fn,setFlipSided:Qt,setCullFace:te,setLineWidth:Ot,setPolygonOffset:xe,setScissorTest:Ut,activeTexture:D,bindTexture:T,unbindTexture:Y,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:wt,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:ne,texStorage3D:lt,texSubImage2D:tt,texSubImage3D:Dt,compressedTexSubImage2D:gt,compressedTexSubImage3D:St,scissor:kt,viewport:Et,reset:pe}}function fd(n,t,e,i){let s=zy(i);switch(e){case Rd:return n*t;case Pd:return n*t;case Dd:return n*t*2;case Ld:return n*t/s.components*s.byteLength;case Zc:return n*t/s.components*s.byteLength;case Nd:return n*t*2/s.components*s.byteLength;case Jc:return n*t*2/s.components*s.byteLength;case Id:return n*t*3/s.components*s.byteLength;case ln:return n*t*4/s.components*s.byteLength;case Kc:return n*t*4/s.components*s.byteLength;case Uo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ko:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ud:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zy(n){switch(n){case ii:case Td:return{byteLength:1,components:1};case Dr:case Ad:case Hr:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Yi:case Xc:case Qn:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Hy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return f?new OffscreenCanvas(D,T):Vo("canvas")}function x(D,T,Y){let et=1,st=Ut(D);if((st.width>Y||st.height>Y)&&(et=Y/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let tt=Math.floor(et*st.width),Dt=Math.floor(et*st.height);p===void 0&&(p=g(tt,Dt));let gt=T?g(tt,Dt):p;return gt.width=tt,gt.height=Dt,gt.getContext("2d").drawImage(D,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Dt+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function m(D){return D.generateMipmaps}function u(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,T,Y,et,st=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let tt=T;if(T===n.RED&&(Y===n.FLOAT&&(tt=n.R32F),Y===n.HALF_FLOAT&&(tt=n.R16F),Y===n.UNSIGNED_BYTE&&(tt=n.R8)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.R8UI),Y===n.UNSIGNED_SHORT&&(tt=n.R16UI),Y===n.UNSIGNED_INT&&(tt=n.R32UI),Y===n.BYTE&&(tt=n.R8I),Y===n.SHORT&&(tt=n.R16I),Y===n.INT&&(tt=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(tt=n.RG32F),Y===n.HALF_FLOAT&&(tt=n.RG16F),Y===n.UNSIGNED_BYTE&&(tt=n.RG8)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Y===n.UNSIGNED_INT&&(tt=n.RG32UI),Y===n.BYTE&&(tt=n.RG8I),Y===n.SHORT&&(tt=n.RG16I),Y===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Y===n.UNSIGNED_INT&&(tt=n.RGB32UI),Y===n.BYTE&&(tt=n.RGB8I),Y===n.SHORT&&(tt=n.RGB16I),Y===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Y===n.BYTE&&(tt=n.RGBA8I),Y===n.SHORT&&(tt=n.RGBA16I),Y===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),T===n.RGBA){let Dt=st?pa:ie.getTransfer(et);Y===n.FLOAT&&(tt=n.RGBA32F),Y===n.HALF_FLOAT&&(tt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(tt=Dt===ue?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(D,T){let Y;return D?T===null||T===Yi||T===Ws?Y=n.DEPTH24_STENCIL8:T===Qn?Y=n.DEPTH32F_STENCIL8:T===Dr&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===Ws?Y=n.DEPTH_COMPONENT24:T===Qn?Y=n.DEPTH_COMPONENT32F:T===Dr&&(Y=n.DEPTH_COMPONENT16),Y}function C(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==cn&&D.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function E(D){let T=D.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&h.delete(T)}function S(D){let T=D.target;T.removeEventListener("dispose",S),_(T)}function R(D){let T=i.get(D);if(T.__webglInit===void 0)return;let Y=D.source,et=d.get(Y);if(et){let st=et[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(D),Object.keys(et).length===0&&d.delete(Y)}i.remove(D)}function M(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let Y=D.source,et=d.get(Y);delete et[T.__cacheKey],o.memory.textures--}function _(D){let T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let st=0;st<T.__webglFramebuffer[et].length;st++)n.deleteFramebuffer(T.__webglFramebuffer[et][st]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=D.textures;for(let et=0,st=Y.length;et<st;et++){let tt=i.get(Y[et]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(Y[et])}i.remove(D)}let w=0;function I(){w=0}function P(){let D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function L(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function U(D,T){let Y=i.get(D);if(D.isVideoTexture&&Ot(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){let et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,D,T);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function N(D,T){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){X(Y,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function F(D,T){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){X(Y,D,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function B(D,T){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){j(Y,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let z={[Gs]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},H={[cn]:n.NEAREST,[Em]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},K={[Rm]:n.NEVER,[Um]:n.ALWAYS,[Im]:n.LESS,[Fd]:n.LEQUAL,[Pm]:n.EQUAL,[Nm]:n.GEQUAL,[Dm]:n.GREATER,[Lm]:n.NOTEQUAL};function $(D,T){if(T.type===Qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===ja||T.magFilter===ao||T.magFilter===jn||T.minFilter===xn||T.minFilter===ja||T.minFilter===ao||T.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,z[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,H[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==ao&&T.minFilter!==jn||T.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ut(D,T){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",E));let et=T.source,st=d.get(et);st===void 0&&(st={},d.set(et,st));let tt=L(T);if(tt!==D.__cacheKey){st[tt]===void 0&&(st[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[tt].usedTimes++;let Dt=st[D.__cacheKey];Dt!==void 0&&(st[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(T)),D.__cacheKey=tt,D.__webglTexture=st[tt].texture}return Y}function X(D,T,Y){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);let st=ut(D,T),tt=T.source;e.bindTexture(et,D.__webglTexture,n.TEXTURE0+Y);let Dt=i.get(tt);if(tt.version!==Dt.__version||st===!0){e.activeTexture(n.TEXTURE0+Y);let gt=ie.getPrimaries(ie.workingColorSpace),St=T.colorSpace===Fn?null:ie.getPrimaries(T.colorSpace),ne=T.colorSpace===Fn||gt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let lt=x(T.image,!1,s.maxTextureSize);lt=xe(T,lt);let wt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),kt=v(T.internalFormat,wt,Ft,T.colorSpace,T.isVideoTexture);$(et,T);let Et,ee=T.mipmaps,Yt=T.isVideoTexture!==!0,pe=Dt.__version===void 0||st===!0,k=tt.dataReady,mt=C(T,lt);if(T.isDepthTexture)kt=y(T.format===$s,T.type),pe&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,wt,Ft,null));else if(T.isDataTexture)if(ee.length>0){Yt&&pe&&e.texStorage2D(n.TEXTURE_2D,mt,kt,ee[0].width,ee[0].height);for(let Q=0,nt=ee.length;Q<nt;Q++)Et=ee[Q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,wt,Ft,Et.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Et.width,Et.height,0,wt,Ft,Et.data);T.generateMipmaps=!1}else Yt?(pe&&e.texStorage2D(n.TEXTURE_2D,mt,kt,lt.width,lt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,wt,Ft,lt.data)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,wt,Ft,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Yt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,kt,ee[0].width,ee[0].height,lt.depth);for(let Q=0,nt=ee.length;Q<nt;Q++)if(Et=ee[Q],T.format!==ln)if(wt!==null)if(Yt){if(k)if(T.layerUpdates.size>0){let yt=fd(Et.width,Et.height,T.format,T.type);for(let xt of T.layerUpdates){let Wt=Et.data.subarray(xt*yt/Et.data.BYTES_PER_ELEMENT,(xt+1)*yt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,xt,Et.width,Et.height,1,wt,Wt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,lt.depth,wt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Et.width,Et.height,lt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,lt.depth,wt,Ft,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Et.width,Et.height,lt.depth,0,wt,Ft,Et.data)}else{Yt&&pe&&e.texStorage2D(n.TEXTURE_2D,mt,kt,ee[0].width,ee[0].height);for(let Q=0,nt=ee.length;Q<nt;Q++)Et=ee[Q],T.format!==ln?wt!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,wt,Ft,Et.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Et.width,Et.height,0,wt,Ft,Et.data)}else if(T.isDataArrayTexture)if(Yt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,kt,lt.width,lt.height,lt.depth),k)if(T.layerUpdates.size>0){let Q=fd(lt.width,lt.height,T.format,T.type);for(let nt of T.layerUpdates){let yt=lt.data.subarray(nt*Q/lt.data.BYTES_PER_ELEMENT,(nt+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,wt,Ft,yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,Ft,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,wt,Ft,lt.data);else if(T.isData3DTexture)Yt?(pe&&e.texStorage3D(n.TEXTURE_3D,mt,kt,lt.width,lt.height,lt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,Ft,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,wt,Ft,lt.data);else if(T.isFramebufferTexture){if(pe)if(Yt)e.texStorage2D(n.TEXTURE_2D,mt,kt,lt.width,lt.height);else{let Q=lt.width,nt=lt.height;for(let yt=0;yt<mt;yt++)e.texImage2D(n.TEXTURE_2D,yt,kt,Q,nt,0,wt,Ft,null),Q>>=1,nt>>=1}}else if(ee.length>0){if(Yt&&pe){let Q=Ut(ee[0]);e.texStorage2D(n.TEXTURE_2D,mt,kt,Q.width,Q.height)}for(let Q=0,nt=ee.length;Q<nt;Q++)Et=ee[Q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,wt,Ft,Et):e.texImage2D(n.TEXTURE_2D,Q,kt,wt,Ft,Et);T.generateMipmaps=!1}else if(Yt){if(pe){let Q=Ut(lt);e.texStorage2D(n.TEXTURE_2D,mt,kt,Q.width,Q.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Ft,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,wt,Ft,lt);m(T)&&u(et),Dt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function j(D,T,Y){if(T.image.length!==6)return;let et=ut(D,T),st=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);let tt=i.get(st);if(st.version!==tt.__version||et===!0){e.activeTexture(n.TEXTURE0+Y);let Dt=ie.getPrimaries(ie.workingColorSpace),gt=T.colorSpace===Fn?null:ie.getPrimaries(T.colorSpace),St=T.colorSpace===Fn||Dt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let ne=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let nt=0;nt<6;nt++)!ne&&!lt?wt[nt]=x(T.image[nt],!0,s.maxCubemapSize):wt[nt]=lt?T.image[nt].image:T.image[nt],wt[nt]=xe(T,wt[nt]);let Ft=wt[0],kt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),ee=v(T.internalFormat,kt,Et,T.colorSpace),Yt=T.isVideoTexture!==!0,pe=tt.__version===void 0||et===!0,k=st.dataReady,mt=C(T,Ft);$(n.TEXTURE_CUBE_MAP,T);let Q;if(ne){Yt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,ee,Ft.width,Ft.height);for(let nt=0;nt<6;nt++){Q=wt[nt].mipmaps;for(let yt=0;yt<Q.length;yt++){let xt=Q[yt];T.format!==ln?kt!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,xt.width,xt.height,kt,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,xt.width,xt.height,kt,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,ee,xt.width,xt.height,0,kt,Et,xt.data)}}}else{if(Q=T.mipmaps,Yt&&pe){Q.length>0&&mt++;let nt=Ut(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,ee,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,wt[nt].width,wt[nt].height,kt,Et,wt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,wt[nt].width,wt[nt].height,0,kt,Et,wt[nt].data);for(let yt=0;yt<Q.length;yt++){let Wt=Q[yt].image[nt].image;Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,Wt.width,Wt.height,kt,Et,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,ee,Wt.width,Wt.height,0,kt,Et,Wt.data)}}else{Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,Et,wt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,kt,Et,wt[nt]);for(let yt=0;yt<Q.length;yt++){let xt=Q[yt];Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,kt,Et,xt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,ee,kt,Et,xt.image[nt])}}}m(T)&&u(n.TEXTURE_CUBE_MAP),tt.__version=st.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,Y,et,st,tt){let Dt=r.convert(Y.format,Y.colorSpace),gt=r.convert(Y.type),St=v(Y.internalFormat,Dt,gt,Y.colorSpace),ne=i.get(T),lt=i.get(Y);if(lt.__renderTarget=T,!ne.__hasExternalTextures){let wt=Math.max(1,T.width>>tt),Ft=Math.max(1,T.height>>tt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,St,wt,Ft,T.depth,0,Dt,gt,null):e.texImage2D(st,tt,St,wt,Ft,0,Dt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,st,lt.__webglTexture,0,Qt(T)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,st,lt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(D,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let et=T.depthTexture,st=et&&et.isDepthTexture?et.type:null,tt=y(T.stencilBuffer,st),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=Qt(T);te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,tt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,tt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,tt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,D)}else{let et=T.textures;for(let st=0;st<et.length;st++){let tt=et[st],Dt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),St=v(tt.internalFormat,Dt,gt,tt.colorSpace),ne=Qt(T);Y&&te(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,St,T.width,T.height):te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,St,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,St,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let st=et.__webglTexture,tt=Qt(T);if(T.depthTexture.format===Fs)te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(T.depthTexture.format===$s)te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ht(D){let T=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let et=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=et}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");bt(T.__webglFramebuffer,D)}else if(Y){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),rt(T.__webglDepthbuffer[et],D,!1);else{let st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),rt(T.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(D,T,Y){let et=i.get(D);T!==void 0&&at(et.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ht(D)}function Vt(D){let T=D.texture,Y=i.get(D),et=i.get(T);D.addEventListener("dispose",S);let st=D.textures,tt=D.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,o.memory.textures++),tt){Y.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[gt]=[];for(let St=0;St<T.mipmaps.length;St++)Y.__webglFramebuffer[gt][St]=n.createFramebuffer()}else Y.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)Y.__webglFramebuffer[gt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let gt=0,St=st.length;gt<St;gt++){let ne=i.get(st[gt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&te(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){let St=st[gt];Y.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[gt]);let ne=r.convert(St.format,St.colorSpace),lt=r.convert(St.type),wt=v(St.internalFormat,ne,lt,St.colorSpace,D.isXRRenderTarget===!0),Ft=Qt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,wt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),$(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)at(Y.__webglFramebuffer[gt][St],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,St);else at(Y.__webglFramebuffer[gt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(T)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let gt=0,St=st.length;gt<St;gt++){let ne=st[gt],lt=i.get(ne);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),$(n.TEXTURE_2D,ne),at(Y.__webglFramebuffer,D,ne,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),m(ne)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),$(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)at(Y.__webglFramebuffer[St],D,T,n.COLOR_ATTACHMENT0,gt,St);else at(Y.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,gt,0);m(T)&&u(gt),e.unbindTexture()}D.depthBuffer&&ht(D)}function Bt(D){let T=D.textures;for(let Y=0,et=T.length;Y<et;Y++){let st=T[Y];if(m(st)){let tt=b(D),Dt=i.get(st).__webglTexture;e.bindTexture(tt,Dt),u(tt),e.unbindTexture()}}}let jt=[],V=[];function fn(D){if(D.samples>0){if(te(D)===!1){let T=D.textures,Y=D.width,et=D.height,st=n.COLOR_BUFFER_BIT,tt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(D),gt=T.length>1;if(gt)for(let St=0;St<T.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);let ne=i.get(T[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,Y,et,0,0,Y,et,st,n.NEAREST),l===!0&&(jt.length=0,V.length=0,jt.push(n.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.resolveDepthBuffer===!1&&(jt.push(tt),V.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let St=0;St<T.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);let ne=i.get(T[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Qt(D){return Math.min(s.maxSamples,D.samples)}function te(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function xe(D,T){let Y=D.colorSpace,et=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==er&&Y!==Fn&&(ie.getTransfer(Y)===ue?(et!==ln||st!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=Tt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=at,this.useMultisampledRTT=te}function Vy(n,t){function e(i,s=Fn){let r,o=ie.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Td)return n.BYTE;if(i===Ad)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Id)return n.RGB;if(i===ln)return n.RGBA;if(i===Pd)return n.LUMINANCE;if(i===Dd)return n.LUMINANCE_ALPHA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===Ld)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Nd)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Uo||i===Oo||i===Fo||i===Bo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Xl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===hc||i===uc||i===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cc=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gy={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$y=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zn({vertexShader:Wy,fragmentShader:$y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,g=null,x=new Rc,m=e.getContextAttributes(),u=null,b=null,v=[],y=[],C=new Nt,E=null,S=new Fe;S.viewport=new de;let R=new Fe;R.viewport=new de;let M=[S,R],_=new Cc,w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=v[X];return j===void 0&&(j=new Pr,v[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=v[X];return j===void 0&&(j=new Pr,v[X]=j),j.getGripSpace()},this.getHand=function(X){let j=v[X];return j===void 0&&(j=new Pr,v[X]=j),j.getHandSpace()};function P(X){let j=y.indexOf(X.inputSource);if(j===-1)return;let at=v[j];at!==void 0&&(at.update(X.inputSource,X.frame,c||o),at.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let X=0;X<v.length;X++){let j=y[X];j!==null&&(y[X]=null,v[X].disconnect(j))}w=null,I=null,x.reset(),t.setRenderTarget(u),f=null,d=null,p=null,s=null,b=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:ln,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,at=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?$s:Fs,at=m.stencil?Ws:Yi);let bt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ri(d.textureWidth,d.textureHeight,{format:ln,type:ii,depthTexture:new Ko(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(X){for(let j=0;j<X.removed.length;j++){let at=X.removed[j],rt=y.indexOf(at);rt>=0&&(y[rt]=null,v[rt].disconnect(at))}for(let j=0;j<X.added.length;j++){let at=X.added[j],rt=y.indexOf(at);if(rt===-1){for(let ht=0;ht<v.length;ht++)if(ht>=y.length){y.push(at),rt=ht;break}else if(y[ht]===null){y[ht]=at,rt=ht;break}if(rt===-1)break}let bt=v[rt];bt&&bt.connect(at)}}let N=new O,F=new O;function B(X,j,at){N.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(at.matrixWorld);let rt=N.distanceTo(F),bt=j.projectionMatrix.elements,ht=at.projectionMatrix.elements,Tt=bt[14]/(bt[10]-1),Vt=bt[14]/(bt[10]+1),Bt=(bt[9]+1)/bt[5],jt=(bt[9]-1)/bt[5],V=(bt[8]-1)/bt[0],fn=(ht[8]+1)/ht[0],Qt=Tt*V,te=Tt*fn,Ot=rt/(-V+fn),xe=Ot*-V;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(xe),X.translateZ(Ot),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ut=Tt+Ot,D=Vt+Ot,T=Qt-xe,Y=te+(rt-xe),et=Bt*Vt/D*Ut,st=jt*Vt/D*Ut;X.projectionMatrix.makePerspective(T,Y,et,st,Ut,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function z(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,at=X.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(at=x.depthFar)),_.near=R.near=S.near=j,_.far=R.far=S.far=at,(w!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,I=_.far),S.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=S.layers.mask|R.layers.mask;let rt=X.parent,bt=_.cameras;z(_,rt);for(let ht=0;ht<bt.length;ht++)z(bt[ht],rt);bt.length===2?B(_,S,R):_.projectionMatrix.copy(S.projectionMatrix),H(X,_,rt)};function H(X,j,at){at===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let K=null;function $(X,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let rt=!1;at.length!==_.cameras.length&&(_.cameras.length=0,rt=!0);for(let ht=0;ht<at.length;ht++){let Tt=at[ht],Vt=null;if(f!==null)Vt=f.getViewport(Tt);else{let jt=p.getViewSubImage(d,Tt);Vt=jt.viewport,ht===0&&(t.setRenderTargetTextures(b,jt.colorTexture,d.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(b))}let Bt=M[ht];Bt===void 0&&(Bt=new Fe,Bt.layers.enable(ht),Bt.viewport=new de,M[ht]=Bt),Bt.matrix.fromArray(Tt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Tt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),ht===0&&(_.matrix.copy(Bt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),rt===!0&&_.cameras.push(Bt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let ht=p.getDepthInformation(at[0]);ht&&ht.isValid&&ht.texture&&x.init(t,ht,s.renderState)}}for(let at=0;at<v.length;at++){let rt=y[at],bt=v[at];rt!==null&&bt!==void 0&&bt.update(rt,j,c||o)}K&&K(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let ut=new Vd;ut.setAnimationLoop($),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},Vi=new kn,Xy=new Me;function qy(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Hd(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&f(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,b,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Qe&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Qe&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,Vi.copy(y),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Qe&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let C=v.program;i.updateUBOMapping(b,C);let E=t.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let v=p();b.__bindingPointIndex=v;let y=n.createBuffer(),C=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function p(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],y=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,S=y.length;E<S;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,_=R.length;M<_;M++){let w=R[M];if(f(w,E,M,C)===!0){let I=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],L=0;for(let U=0;U<P.length;U++){let N=P[U],F=x(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+L,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,y,C){let E=b.value,S=v+"_"+y;if(C[S]===void 0)return typeof E=="number"||typeof E=="boolean"?C[S]=E:C[S]=E.clone(),!0;{let R=C[S];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[S]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(b){let v=b.uniforms,y=0,C=16;for(let S=0,R=v.length;S<R;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,w=M.length;_<w;_++){let I=M[_],P=Array.isArray(I.value)?I.value:[I.value];for(let L=0,U=P.length;L<U;L++){let N=P[L],F=x(N),B=y%C,z=B%F.boundary,H=B+z;y+=z,H!==0&&C-H<F.storage&&(y+=C-H),I.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=F.storage}}}let E=y%C;return E>0&&(y+=C-E),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Js=class{constructor(t={}){let{canvas:e=jm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,C=!1,E=0,S=0,R=null,M=-1,_=null,w=new de,I=new de,P=null,L=new Gt(0),U=0,N=e.width,F=e.height,B=1,z=null,H=null,K=new de(0,0,N,F),$=new de(0,0,N,F),ut=!1,X=new Nr,j=!1,at=!1,rt=new Me,bt=new Me,ht=new O,Tt=new de,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function jt(){return R===null?B:1}let V=i;function fn(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),V===null){let G="webgl2";if(V=fn(G,A),V===null)throw fn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,te,Ot,xe,Ut,D,T,Y,et,st,tt,Dt,gt,St,ne,lt,wt,Ft,kt,Et,ee,Yt,pe,k;function mt(){Qt=new h_(V),Qt.init(),Yt=new Vy(V,Qt),te=new s_(V,Qt,t,Yt),Ot=new ky(V,Qt),te.reverseDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),xe=new f_(V),Ut=new Ty,D=new Hy(V,Qt,Ot,Ut,te,Yt,xe),T=new o_(y),Y=new c_(y),et=new v0(V),pe=new n_(V,et),st=new u_(V,et,xe,pe),tt=new m_(V,st,et,xe),kt=new p_(V,te,D),lt=new r_(Ut),Dt=new Ey(y,T,Y,Qt,te,pe,lt),gt=new qy(y,Ut),St=new Cy,ne=new Ny(Qt),Ft=new e_(y,T,Y,Ot,tt,f,l),wt=new Fy(y,tt,te),k=new Yy(V,xe,te,Ot),Et=new i_(V,Qt,xe),ee=new d_(V,Qt,xe),xe.programs=Dt.programs,y.capabilities=te,y.extensions=Qt,y.properties=Ut,y.renderLists=St,y.shadowMap=wt,y.state=Ot,y.info=xe}mt();let Q=new Ic(y,V);this.xr=Q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(N,F,!1))},this.getSize=function(A){return A.set(N,F)},this.setSize=function(A,G,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,F=G,e.width=Math.floor(A*B),e.height=Math.floor(G*B),Z===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(N*B,F*B).floor()},this.setDrawingBufferSize=function(A,G,Z){N=A,F=G,B=Z,e.width=Math.floor(A*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(K)},this.setViewport=function(A,G,Z,J){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,G,Z,J),Ot.viewport(w.copy(K).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy($)},this.setScissor=function(A,G,Z,J){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,G,Z,J),Ot.scissor(I.copy($).multiplyScalar(B).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(A){Ot.setScissorTest(ut=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){H=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(A=!0,G=!0,Z=!0){let J=0;if(A){let W=!1;if(R!==null){let ct=R.texture.format;W=ct===Kc||ct===Jc||ct===Zc}if(W){let ct=R.texture.type,_t=ct===ii||ct===Yi||ct===Dr||ct===Ws||ct===qc||ct===Yc,Rt=Ft.getClearColor(),It=Ft.getClearAlpha(),zt=Rt.r,$t=Rt.g,Pt=Rt.b;_t?(g[0]=zt,g[1]=$t,g[2]=Pt,g[3]=It,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=zt,x[1]=$t,x[2]=Pt,x[3]=It,V.clearBufferiv(V.COLOR,0,x))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT),Z&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),ne.dispose(),Ut.dispose(),T.dispose(),Y.dispose(),tt.dispose(),pe.dispose(),k.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ru),Q.removeEventListener("sessionend",ou),Oi.stop()};function nt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=xe.autoReset,G=wt.enabled,Z=wt.autoUpdate,J=wt.needsUpdate,W=wt.type;mt(),xe.autoReset=A,wt.enabled=G,wt.autoUpdate=Z,wt.needsUpdate=J,wt.type=W}function xt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Wt(A){let G=A.target;G.removeEventListener("dispose",Wt),we(G)}function we(A){$e(A),Ut.remove(A)}function $e(A){let G=Ut.get(A).programs;G!==void 0&&(G.forEach(function(Z){Dt.releaseProgram(Z)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Z,J,W,ct){G===null&&(G=Vt);let _t=W.isMesh&&W.matrixWorld.determinant()<0,Rt=Vp(A,G,Z,J,W);Ot.setMaterial(J,_t);let It=Z.index,zt=1;if(J.wireframe===!0){if(It=st.getWireframeAttribute(Z),It===void 0)return;zt=2}let $t=Z.drawRange,Pt=Z.attributes.position,se=$t.start*zt,me=($t.start+$t.count)*zt;ct!==null&&(se=Math.max(se,ct.start*zt),me=Math.min(me,(ct.start+ct.count)*zt)),It!==null?(se=Math.max(se,0),me=Math.min(me,It.count)):Pt!=null&&(se=Math.max(se,0),me=Math.min(me,Pt.count));let _e=me-se;if(_e<0||_e===1/0)return;pe.setup(W,J,Rt,Z,It);let je,oe=Et;if(It!==null&&(je=et.get(It),oe=ee,oe.setIndex(je)),W.isMesh)J.wireframe===!0?(Ot.setLineWidth(J.wireframeLinewidth*jt()),oe.setMode(V.LINES)):oe.setMode(V.TRIANGLES);else if(W.isLine){let Lt=J.linewidth;Lt===void 0&&(Lt=1),Ot.setLineWidth(Lt*jt()),W.isLineSegments?oe.setMode(V.LINES):W.isLineLoop?oe.setMode(V.LINE_LOOP):oe.setMode(V.LINE_STRIP)}else W.isPoints?oe.setMode(V.POINTS):W.isSprite&&oe.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)oe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,$n=W._multiDrawCounts,ae=W._multiDrawCount,Sn=It?et.get(It).bytesPerElement:1,gs=Ut.get(J).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)gs.setValue(V,"_gl_DrawID",rn),oe.render(Lt[rn]/Sn,$n[rn])}else if(W.isInstancedMesh)oe.renderInstances(se,_e,W.count);else if(Z.isInstancedBufferGeometry){let Lt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,$n=Math.min(Z.instanceCount,Lt);oe.renderInstances(se,_e,$n)}else oe.render(se,_e)};function ce(A,G,Z){A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=Qe,A.needsUpdate=!0,oo(A,G,Z),A.side=Ei,A.needsUpdate=!0,oo(A,G,Z),A.side=gn):oo(A,G,Z)}this.compile=function(A,G,Z=null){Z===null&&(Z=A),u=ne.get(Z),u.init(G),v.push(u),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),A!==Z&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),u.setupLights();let J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Rt=ct[_t];ce(Rt,Z,W),J.add(Rt)}else ce(ct,Z,W),J.add(ct)}),v.pop(),u=null,J},this.compileAsync=function(A,G,Z=null){let J=this.compile(A,G,Z);return new Promise(W=>{function ct(){if(J.forEach(function(_t){Ut.get(_t).currentProgram.isReady()&&J.delete(_t)}),J.size===0){W(A);return}setTimeout(ct,10)}Qt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Mn=null;function Wn(A){Mn&&Mn(A)}function ru(){Oi.stop()}function ou(){Oi.start()}let Oi=new Vd;Oi.setAnimationLoop(Wn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){Mn=A,Q.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},Q.addEventListener("sessionstart",ru),Q.addEventListener("sessionend",ou),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,G,R),u=ne.get(A,v.length),u.init(G),v.push(u),bt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(bt),at=this.localClippingEnabled,j=lt.init(this.clippingPlanes,at),m=St.get(A,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&Ja(ct,G,-1/0,y.sortObjects)}Ja(A,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,H),Bt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Bt&&Ft.addToRenderList(m,A),this.info.render.frame++,j===!0&&lt.beginShadows();let Z=u.state.shadowsArray;wt.render(Z,A,G),j===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(u.setupLights(),G.isArrayCamera){let ct=G.cameras;if(W.length>0)for(let _t=0,Rt=ct.length;_t<Rt;_t++){let It=ct[_t];lu(J,W,A,It)}Bt&&Ft.render(A);for(let _t=0,Rt=ct.length;_t<Rt;_t++){let It=ct[_t];au(m,A,It,It.viewport)}}else W.length>0&&lu(J,W,A,G),Bt&&Ft.render(A),au(m,A,G);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,G),pe.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(u=v[v.length-1],j===!0&&lt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ja(A,G,Z,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){J&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let _t=tt.update(A),Rt=A.material;Rt.visible&&m.push(A,_t,Rt,Z,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let _t=tt.update(A),Rt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Tt.copy(_t.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){let It=_t.groups;for(let zt=0,$t=It.length;zt<$t;zt++){let Pt=It[zt],se=Rt[Pt.materialIndex];se&&se.visible&&m.push(A,_t,se,Z,Tt.z,Pt)}}else Rt.visible&&m.push(A,_t,Rt,Z,Tt.z,null)}}let ct=A.children;for(let _t=0,Rt=ct.length;_t<Rt;_t++)Ja(ct[_t],G,Z,J)}function au(A,G,Z,J){let W=A.opaque,ct=A.transmissive,_t=A.transparent;u.setupLightsView(Z),j===!0&&lt.setGlobalState(y.clippingPlanes,Z),J&&Ot.viewport(w.copy(J)),W.length>0&&ro(W,G,Z),ct.length>0&&ro(ct,G,Z),_t.length>0&&ro(_t,G,Z),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function lu(A,G,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new ri(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Hr:ii,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ct=u.state.transmissionRenderTarget[J.id],_t=J.viewport||w;ct.setSize(_t.z,_t.w);let Rt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(L),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&Ft.render(Z);let It=y.toneMapping;y.toneMapping=wi;let zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),j===!0&&lt.setGlobalState(y.clippingPlanes,J),ro(A,Z,J),D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Pt=0,se=G.length;Pt<se;Pt++){let me=G[Pt],_e=me.object,je=me.geometry,oe=me.material,Lt=me.group;if(oe.side===gn&&_e.layers.test(J.layers)){let $n=oe.side;oe.side=Qe,oe.needsUpdate=!0,cu(_e,Z,J,je,oe,Lt),oe.side=$n,oe.needsUpdate=!0,$t=!0}}$t===!0&&(D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct))}y.setRenderTarget(Rt),y.setClearColor(L,U),zt!==void 0&&(J.viewport=zt),y.toneMapping=It}function ro(A,G,Z){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ct=A.length;W<ct;W++){let _t=A[W],Rt=_t.object,It=_t.geometry,zt=J===null?_t.material:J,$t=_t.group;Rt.layers.test(Z.layers)&&cu(Rt,G,Z,It,zt,$t)}}function cu(A,G,Z,J,W,ct){A.onBeforeRender(y,G,Z,J,W,ct),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,G,Z,J,A,ct),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=Qe,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,A,ct),W.side=Ei,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,A,ct),W.side=gn):y.renderBufferDirect(Z,G,J,W,A,ct),A.onAfterRender(y,G,Z,J,W,ct)}function oo(A,G,Z){G.isScene!==!0&&(G=Vt);let J=Ut.get(A),W=u.state.lights,ct=u.state.shadowsArray,_t=W.state.version,Rt=Dt.getParameters(A,W.state,ct,G,Z),It=Dt.getProgramCacheKey(Rt),zt=J.programs;J.environment=A.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(A.isMeshStandardMaterial?Y:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Wt),zt=new Map,J.programs=zt);let $t=zt.get(It);if($t!==void 0){if(J.currentProgram===$t&&J.lightsStateVersion===_t)return uu(A,Rt),$t}else Rt.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Rt,y),$t=Dt.acquireProgram(Rt,It),zt.set(It,$t),J.uniforms=Rt.uniforms;let Pt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),uu(A,Rt),J.needsLights=Wp(A),J.lightsStateVersion=_t,J.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.directionalShadowMap.value=W.state.directionalShadowMap,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotShadowMap.value=W.state.spotShadowMap,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMap.value=W.state.pointShadowMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=$t,J.uniformsList=null,$t}function hu(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=ks.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function uu(A,G){let Z=Ut.get(A);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Vp(A,G,Z,J,W){G.isScene!==!0&&(G=Vt),D.resetTextureUnits();let ct=G.fog,_t=J.isMeshStandardMaterial?G.environment:null,Rt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:er,It=(J.isMeshStandardMaterial?Y:T).get(J.envMap||_t),zt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Pt=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,me=!!Z.morphAttributes.color,_e=wi;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=y.toneMapping);let je=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oe=je!==void 0?je.length:0,Lt=Ut.get(J),$n=u.state.lights;if(j===!0&&(at===!0||A!==_)){let pn=A===_&&J.id===M;lt.setState(J,A,pn)}let ae=!1;J.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==$n.state.version||Lt.outputColorSpace!==Rt||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==It||J.fog===!0&&Lt.fog!==ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==lt.numPlanes||Lt.numIntersection!==lt.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==$t||Lt.morphTargets!==Pt||Lt.morphNormals!==se||Lt.morphColors!==me||Lt.toneMapping!==_e||Lt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Lt.__version=J.version);let Sn=Lt.currentProgram;ae===!0&&(Sn=oo(J,G,W));let gs=!1,rn=!1,gr=!1,ye=Sn.getUniforms(),Un=Lt.uniforms;if(Ot.useProgram(Sn.program)&&(gs=!0,rn=!0,gr=!0),J.id!==M&&(M=J.id,rn=!0),gs||_!==A){Ot.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),t0(rt),e0(rt),ye.setValue(V,"projectionMatrix",rt)):ye.setValue(V,"projectionMatrix",A.projectionMatrix),ye.setValue(V,"viewMatrix",A.matrixWorldInverse);let pi=ye.map.cameraPosition;pi!==void 0&&pi.setValue(V,ht.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&ye.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,rn=!0,gr=!0)}if(W.isSkinnedMesh){ye.setOptional(V,W,"bindMatrix"),ye.setOptional(V,W,"bindMatrixInverse");let pn=W.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),ye.setValue(V,"boneTexture",pn.boneTexture,D))}W.isBatchedMesh&&(ye.setOptional(V,W,"batchingTexture"),ye.setValue(V,"batchingTexture",W._matricesTexture,D),ye.setOptional(V,W,"batchingIdTexture"),ye.setValue(V,"batchingIdTexture",W._indirectTexture,D),ye.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&ye.setValue(V,"batchingColorTexture",W._colorsTexture,D));let xr=Z.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&kt.update(W,Z,Sn),(rn||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,ye.setValue(V,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Un.envMap.value=It,Un.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Un.envMapIntensity.value=G.environmentIntensity),rn&&(ye.setValue(V,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&Gp(Un,gr),ct&&J.fog===!0&&gt.refreshFogUniforms(Un,ct),gt.refreshMaterialUniforms(Un,J,B,F,u.state.transmissionRenderTarget[A.id]),ks.upload(V,hu(Lt),Un,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ks.upload(V,hu(Lt),Un,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(V,"center",W.center),ye.setValue(V,"modelViewMatrix",W.modelViewMatrix),ye.setValue(V,"normalMatrix",W.normalMatrix),ye.setValue(V,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let pn=J.uniformsGroups;for(let pi=0,mi=pn.length;pi<mi;pi++){let du=pn[pi];k.update(du,Sn),k.bind(du,Sn)}}return Sn}function Gp(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Wp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,Z){Ut.get(A.texture).__webglTexture=G,Ut.get(A.depthTexture).__webglTexture=Z;let J=Ut.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let Z=Ut.get(A);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Z=0){R=A,E=G,S=Z;let J=!0,W=null,ct=!1,_t=!1;if(A){let It=Ut.get(A);if(It.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(It.__hasExternalTextures)D.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pt=A.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&Ut.has(Pt)&&(A.width!==Pt.image.width||A.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}let zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);let $t=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?W=$t[G][Z]:W=$t[G],ct=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?W=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?W=$t[Z]:W=$t,w.copy(A.viewport),I.copy(A.scissor),P=A.scissorTest}else w.copy(K).multiplyScalar(B).floor(),I.copy($).multiplyScalar(B).floor(),P=ut;if(Ot.bindFramebuffer(V.FRAMEBUFFER,W)&&J&&Ot.drawBuffers(A,W),Ot.viewport(w),Ot.scissor(I),Ot.setScissorTest(P),ct){let It=Ut.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,Z)}else if(_t){let It=Ut.get(A.texture),zt=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,Z||0,zt)}M=-1},this.readRenderTargetPixels=function(A,G,Z,J,W,ct,_t){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){Ot.bindFramebuffer(V.FRAMEBUFFER,Rt);try{let It=A.texture,zt=It.format,$t=It.type;if(!te.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-W&&V.readPixels(G,Z,J,W,Yt.convert(zt),Yt.convert($t),ct)}finally{let It=R!==null?Ut.get(R).__webglFramebuffer:null;Ot.bindFramebuffer(V.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,G,Z,J,W,ct,_t){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){let It=A.texture,zt=It.format,$t=It.type;if(!te.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-W){Ot.bindFramebuffer(V.FRAMEBUFFER,Rt);let Pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.bufferData(V.PIXEL_PACK_BUFFER,ct.byteLength,V.STREAM_READ),V.readPixels(G,Z,J,W,Yt.convert(zt),Yt.convert($t),0);let se=R!==null?Ut.get(R).__webglFramebuffer:null;Ot.bindFramebuffer(V.FRAMEBUFFER,se);let me=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qm(V,me,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ct),V.deleteBuffer(Pt),V.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,Z=0){A.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let J=Math.pow(2,-Z),W=Math.floor(A.image.width*J),ct=Math.floor(A.image.height*J),_t=G!==null?G.x:0,Rt=G!==null?G.y:0;D.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,_t,Rt,W,ct),Ot.unbindTexture()},this.copyTextureToTexture=function(A,G,Z=null,J=null,W=0){A.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],G=arguments[2],W=arguments[3]||0,Z=null);let ct,_t,Rt,It,zt,$t,Pt,se,me,_e=A.isCompressedTexture?A.mipmaps[W]:A.image;Z!==null?(ct=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,zt=Z.min.y,$t=Z.isBox3?Z.min.z:0):(ct=_e.width,_t=_e.height,Rt=_e.depth||1,It=0,zt=0,$t=0),J!==null?(Pt=J.x,se=J.y,me=J.z):(Pt=0,se=0,me=0);let je=Yt.convert(G.format),oe=Yt.convert(G.type),Lt;G.isData3DTexture?(D.setTexture3D(G,0),Lt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Lt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Lt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let $n=V.getParameter(V.UNPACK_ROW_LENGTH),ae=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Sn=V.getParameter(V.UNPACK_SKIP_PIXELS),gs=V.getParameter(V.UNPACK_SKIP_ROWS),rn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,_e.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,It),V.pixelStorei(V.UNPACK_SKIP_ROWS,zt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);let gr=A.isDataArrayTexture||A.isData3DTexture,ye=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Un=Ut.get(A),xr=Ut.get(G),pn=Ut.get(Un.__renderTarget),pi=Ut.get(xr.__renderTarget);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Rt;mi++)gr&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,W,$t+mi),A.isDepthTexture?(ye&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(G).__webglTexture,W,me+mi),V.blitFramebuffer(It,zt,ct,_t,Pt,se,ct,_t,V.DEPTH_BUFFER_BIT,V.NEAREST)):ye?V.copyTexSubImage3D(Lt,W,Pt,se,me+mi,It,zt,ct,_t):V.copyTexSubImage2D(Lt,W,Pt,se,me+mi,It,zt,ct,_t);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ye?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Lt,W,Pt,se,me,ct,_t,Rt,je,oe,_e.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Lt,W,Pt,se,me,ct,_t,Rt,je,_e.data):V.texSubImage3D(Lt,W,Pt,se,me,ct,_t,Rt,je,oe,_e):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Pt,se,ct,_t,je,oe,_e.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Pt,se,_e.width,_e.height,je,_e.data):V.texSubImage2D(V.TEXTURE_2D,W,Pt,se,ct,_t,je,oe,_e);V.pixelStorei(V.UNPACK_ROW_LENGTH,$n),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ae),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Sn),V.pixelStorei(V.UNPACK_SKIP_ROWS,gs),V.pixelStorei(V.UNPACK_SKIP_IMAGES,rn),W===0&&G.generateMipmaps&&V.generateMipmap(Lt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(A,G,Z=null,J=null,W=0){return A.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,A=arguments[2],G=arguments[3],W=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,Z,J,W)},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Ot.unbindTexture()},this.resetState=function(){E=0,S=0,R=null,Ot.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var jo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new O,Qo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ps,Mr=new O,Ds=new O,Ls=new O,Ns=new Nt,Sr=new Nt,qd=new Me,Ro=new O,wr=new O,Io=new O,pd=new Nt,Tl=new Nt,md=new Nt,ta=class extends ze{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pc(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Qo(i,3,0,!1)),Ps.setAttribute("uv",new Qo(i,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ls.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Po(Ro.set(-.5,-.5,0),Ls,o,Ds,s,r),Po(wr.set(.5,-.5,0),Ls,o,Ds,s,r),Po(Io.set(.5,.5,0),Ls,o,Ds,s,r),pd.set(0,0),Tl.set(1,0),md.set(1,1);let a=t.ray.intersectTriangle(Ro,wr,Io,!1,Mr);if(a===null&&(Po(wr.set(-.5,.5,0),Ls,o,Ds,s,r),Tl.set(0,1),a=t.ray.intersectTriangle(Ro,Io,wr,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:Mi.getInterpolation(Mr,Ro,wr,Io,pd,Tl,md,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Po(n,t,e,i,s,r){Ns.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Sr.x=r*Ns.x-s*Ns.y,Sr.y=s*Ns.x+r*Ns.y):Sr.copy(Ns),n.copy(t),n.x+=Sr.x,n.y+=Sr.y,n.applyMatrix4(qd)}var ea=class extends tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=cn,h=cn,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new O,ia=new O,gd=new Me,Er=new qs,Do=new Xs,Al=new O,xd=new O,Dc=class extends ze{constructor(t=new Be,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;gd.copy(s).invert(),Er.copy(t.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let u=h.getX(x),b=h.getX(x+1),v=Lo(this,t,Er,l,u,b);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),u=Lo(this,t,Er,l,x,m);u&&e.push(u)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let u=Lo(this,t,Er,l,x,x+1);u&&e.push(u)}if(this.isLineLoop){let x=Lo(this,t,Er,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(na.fromBufferAttribute(o,s),ia.fromBufferAttribute(o,r),e.distanceSqToSegment(na,ia,Al,xd)>i)return;Al.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Al);if(!(l<t.near||l>t.far))return{distance:l,point:xd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var _d=new O,yd=new O,sa=class extends Dc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)_d.fromBufferAttribute(e,s),yd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_d.distanceTo(yd);t.setAttribute("lineDistance",new le(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var In=class extends tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ra=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let f=i+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oa=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],g=0,x=[],m=i/2,u=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function b(){let y=new O,C=new O,E=0,S=(e-t)/i;for(let R=0;R<=r;R++){let M=[],_=R/r,w=_*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,L=P*l+a,U=Math.sin(L),N=Math.cos(L);C.x=w*U,C.y=-_*i+m,C.z=w*N,p.push(C.x,C.y,C.z),y.set(U,S,N).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-_),M.push(g++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let _=x[M][R],w=x[M+1][R],I=x[M+1][R+1],P=x[M][R+1];(t>0||M!==0)&&(h.push(_,w,P),E+=3),(e>0||M!==r-1)&&(h.push(w,I,P),E+=3)}c.addGroup(u,E,0),u+=E}function v(y){let C=g,E=new Nt,S=new O,R=0,M=y===!0?t:e,_=y===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let w=g;for(let I=0;I<=s;I++){let L=I/s*l+a,U=Math.cos(L),N=Math.sin(L);S.x=M*N,S.y=m*_,S.z=M*U,p.push(S.x,S.y,S.z),d.push(0,_,0),E.x=U*.5+.5,E.y=N*.5*_+.5,f.push(E.x,E.y),g++}for(let I=0;I<s;I++){let P=C+I,L=w+I;y===!0?h.push(L,L+1,P):h.push(L+1,L,P),R+=3}c.addGroup(u,R,y===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var aa=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new O,d=new O,f=[],g=[],x=[],m=[];for(let u=0;u<=i;u++){let b=[],v=u/i,y=0;u===0&&o===0?y=.5/e:u===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let E=C/e;p.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),p.y=t*Math.cos(o+v*a),p.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-v),b.push(c++)}h.push(b)}for(let u=0;u<i;u++)for(let b=0;b<e;b++){let v=h[u][b+1],y=h[u][b],C=h[u+1][b],E=h[u+1][b+1];(u!==0||o>0)&&f.push(v,y,E),(u!==i-1||l<Math.PI)&&f.push(y,C,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var la=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,p=new O,d=new O;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,u=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(x,m,b),o.push(m,u,b)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ai=class extends oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends Ai{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function No(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:r=t,a=2*e-i;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:o=t,l=2*i-e;break;case vu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+b*o[c+C]+v*o[l+C]+y*o[p+C];return r}},Nc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},Uc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,f=p+i;for(let g=0;g!==i;++g){let x=e[p+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fc;var Ki=class extends Pn{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=zo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Pn{};Oc.prototype.ValueTypeName="color";var Fc=class extends Pn{};Fc.prototype.ValueTypeName="number";var Bc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ca=class extends Pn{InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Pn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=zo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Pn{};kc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Jy=new zc,Hc=class{constructor(t){this.manager=t!==void 0?t:Jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qs=class extends Br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cl=new Me,vd=new O,bd=new O,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Md=new Me,Tr=new O,Rl=new O,Vc=class extends ha{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Tr),Rl.copy(i.position),Rl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Rl),i.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Md.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}},ua=class extends Br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gc=class extends ha{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th="\\[\\]\\.:\\/",Ky=new RegExp("["+th+"]","g"),eh="[^"+th+"]",jy="[^"+th.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",eh),tv=/(WCOD+)?/.source.replace("WCOD",jy),ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),iv=new RegExp("^"+Qy+tv+ev+nv+"$"),sv=["material","materials","bones","map"],Wc=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(t){let e=iv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Wc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $1=new Float32Array(1);var kr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var da=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yd={type:"change"},sh={type:"start"},Jd={type:"end"},ga=new qs,Zd=new An,rv=Math.cos(70*Bd.DEG2RAD),Le=new O,en=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,xa=class extends da{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Rn,this._lastTargetPosition=new O,this._quat=new Rn().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new O,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new O,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=av.bind(this),this._onPointerDown=ov.bind(this),this._onPointerUp=lv.bind(this),this._onContextMenu=mv.bind(this),this._onMouseWheel=uv.bind(this),this._onKeyDown=dv.bind(this),this._onTouchStart=fv.bind(this),this._onTouchMove=pv.bind(this),this._onMouseDown=cv.bind(this),this._onMouseMove=hv.bind(this),this._interceptControlDown=gv.bind(this),this._interceptControlUp=xv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yd),this.update(),this.state=fe.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=en:i>Math.PI&&(i-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Le.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ga.origin.copy(this.object.position),ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ga.direction))<rv?this.object.lookAt(this.target):(Zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ga.intersectPlane(Zd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(Yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ov(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function av(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case Qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case Qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(sh)}function hv(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function uv(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jd))}function dv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function fv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(sh)}function pv(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function mv(n){this.enabled!==!1&&n.preventDefault()}function gv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _v={1013:"#eae6ca",1014:"#dfcea1",1015:"#e6d6b8",1021:"#f3da0b",2004:"#e75b12",3e3:"#ab2524",3003:"#8d1d2c",3004:"#6b1c23",3020:"#cc0605",5003:"#1d1e33",5010:"#0e294b",5014:"#6c7c98",5024:"#5d9b9b",6005:"#2f4538",6009:"#27352a",6021:"#89ac76",7012:"#4d5645",7015:"#4f5358",7016:"#383e42",7021:"#2f3234",7022:"#4c4a44",7024:"#474a51",7030:"#8b8c7a",7032:"#b8b799",7035:"#cbd0cc",7036:"#7d7f7d",7038:"#b4b8b0",7039:"#6c6960",7040:"#9da3a6",7044:"#cac4b0",8003:"#7e4b26",8011:"#5a3826",8014:"#49392d",8016:"#4c2f27",8017:"#45322e",8019:"#3d3635",9001:"#fdf4e3",9002:"#d7d5cb",9003:"#ecece7",9005:"#0e0e10",9006:"#a5a5a5",9007:"#8f8f8c",9010:"#f1ece1",9011:"#1c1c1c",9016:"#f1f0ea",9017:"#1e1e1e"},Kd=["matt","satin","gloss","textured","wood","metallic"],jd="#808080",qt=class extends Error{constructor(t){super(t),this.name="VisualError"}},yv={handler:n=>console.warn(`[render-3d] ${n}`)};function rh(n){yv.handler(n)}var vv=/^#?([0-9a-f]{6})$/i,bv=/^#?([0-9a-f]{3})$/i;function Mv(n){if(typeof n!="string")return null;let t=vv.exec(n.trim());if(t)return"#"+t[1].toLowerCase();let e=bv.exec(n.trim());return e?"#"+[...e[1]].map(i=>i+i).join("").toLowerCase():null}function Mt(n,t={hex:jd,finish:"satin"}){if(n==null)return{...t};if(typeof n=="string"){let i=/^ral:?\s*(\d{4})$/i.exec(n.trim());n=i?{ral:i[1]}:{hex:n}}if(typeof n!="object"||Array.isArray(n))throw new qt(`Invalid colour: ${JSON.stringify(n)}`);let e=n.finish??t.finish??"satin";if(!Kd.includes(e))throw new qt(`Unknown finish "${e}" (expected one of ${Kd.join(", ")})`);if(n.ral!==void 0){let i=_v[String(n.ral)];return i?{hex:i,finish:e,ral:String(n.ral)}:(rh(`Unknown RAL ${n.ral}: using neutral grey`),{hex:jd,finish:e,ral:String(n.ral),unknown:!0})}if(n.hex!==void 0){let i=Mv(n.hex);if(!i)throw new qt(`Invalid hex colour: ${JSON.stringify(n.hex)}`);return{hex:i,finish:e}}throw new qt(`Colour needs "ral" or "hex": ${JSON.stringify(n)}`)}function Je(n,t){let e=parseInt(n.slice(1),16);return"#"+[e>>16&255,e>>8&255,e&255].map(s=>Math.max(0,Math.min(255,Math.round(s*t)))).map(s=>s.toString(16).padStart(2,"0")).join("")}var Vr=new Map,Gr=[];function re(n,t){if(typeof n!="string"||!n||n.includes("/"))throw new TypeError('family name must be a non-empty string without "/"');if(!t||typeof t.normalize!="function"||typeof t.build!="function")throw new TypeError(`family "${n}" needs normalize(visual) and build(normalised) functions`);Vr.has(n)||Gr.push(n),Vr.set(n,{frontZ:0,camera:{walled:!0},context:"wall",...t,name:n})}var He=n=>Vr.get(n),Wr=n=>typeof n=="string"&&Vr.has(n.split("/")[0]);function Jt(n){if(typeof n!="string"||!n)throw new qt('visual.type is required (e.g. "window/casement")');let[t,...e]=n.split("/");if(!Vr.has(t))throw new qt(`Unknown visual type "${n}". Supported families: ${Gr.join(", ")}`);return{family:t,subtype:e.join("/")}}var Ct=Symbol("normalized");function ot(n,t,{min:e=-1/0,max:i=1/0,def:s}={}){if(n==null){if(s!==void 0)return s;throw new qt(`${t} is required (a number in millimetres)`)}if(typeof n!="number"||!Number.isFinite(n))throw new qt(`${t} must be a finite number, got ${JSON.stringify(n)}`);if(n<e||n>i)throw new qt(`${t} must be between ${e} and ${i}, got ${n}`);return n}function dt(n,t,e,i){if(n==null){if(i!==void 0)return i;throw new qt(`${t} is required (one of ${e.join(", ")})`)}if(!e.includes(n))throw new qt(`${t} must be one of ${e.join(", ")}, got ${JSON.stringify(n)}`);return n}function _a(n){return n=n??{},{tint:n.tint?Mt(n.tint):null,gloss:ot(n.gloss,"glazing.gloss",{min:0,max:1,def:.7}),frosted:!!n.frosted}}var Hn={hex:"#383e42",finish:"satin"},Dn={hex:"#f1f0ea",finish:"satin"},ya=n=>n==="left"?"right":"left",Sv=["pvc","alu","wood"],va=(n,t,e)=>dt(n,t,Sv,e);function ba(n,t,{height:e,defHeight:i,style:s,material:r}){n=n??{};let o=n.color!==void 0&&n.color!==null,a=r==="pvc"?{hex:"#ecebe6",finish:"satin"}:{hex:"#c4c8cc",finish:"satin"};return{height:ot(n.height,`${t}.height`,{min:0,max:e,def:i}),style:dt(n.style,`${t}.style`,["lever","bar"],s),color:Mt(n.color,a),metal:o||r!=="pvc"}}var oh=n=>n*Math.PI/180,Qd=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],es=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Ci=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],ah=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],tf=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ir=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]};function wv(n){let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2}function $r(n){let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,o=0,a=4]=n[i];if(!o){t.push([s,r]);continue}let l=n[(i+e-1)%e],c=n[(i+1)%e],h=Math.hypot(l[0]-s,l[1]-r),p=Math.hypot(c[0]-s,c[1]-r),d=[(l[0]-s)/h,(l[1]-r)/h],f=[(c[0]-s)/p,(c[1]-r)/p],g=Math.max(-1,Math.min(1,d[0]*f[0]+d[1]*f[1])),x=Math.acos(g);if(x<.001||Math.PI-x<.001){t.push([s,r]);continue}let m=Math.tan(x/2),u=Math.min(o/m,h/2,p/2),b=u*m,v=[s+d[0]*u,r+d[1]*u],y=[s+f[0]*u,r+f[1]*u],C=[d[0]+f[0],d[1]+f[1]],E=Math.hypot(C[0],C[1]),S=b/Math.sin(x/2),R=[s+C[0]/E*S,r+C[1]/E*S],M=Math.atan2(v[1]-R[1],v[0]-R[0]),w=Math.atan2(y[1]-R[1],y[0]-R[0])-M;for(;w>Math.PI;)w-=2*Math.PI;for(;w<-Math.PI;)w+=2*Math.PI;let I=Math.max(1,a);for(let P=0;P<=I;P++){let L=M+w*P/I;t.push([R[0]+b*Math.cos(L),R[1]+b*Math.sin(L)])}}return t}function Ev(n){let t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),e=n.map((r,o)=>o),i=[],s=0;for(;e.length>3&&s++<5e3;){let r=!1;for(let o=0;o<e.length;o++){let a=e[(o+e.length-1)%e.length],l=e[o],c=e[(o+1)%e.length],h=n[a],p=n[l],d=n[c];if(t(h,p,d)<=1e-9)continue;let f=!0;for(let g of e){if(g===a||g===l||g===c)continue;let x=n[g];if(t(h,p,x)>=-1e-9&&t(p,d,x)>=-1e-9&&t(d,h,x)>=-1e-9){f=!1;break}}if(f){i.push([a,l,c]),e.splice(o,1),r=!0;break}}if(!r){let o=0,a=1/0;for(let l=0;l<e.length;l++){let c=Math.abs(t(n[e[(l+e.length-1)%e.length]],n[e[l]],n[e[(l+1)%e.length]]));c<a&&(a=c,o=l)}e.splice(o,1)}}return e.length===3&&i.push([e[0],e[1],e[2]]),i}function Tv(n,t){let e=[];for(let i of n){let s=e[e.length-1];(!s||Math.hypot(i[0]-s[0],i[1]-s[1])>1e-6)&&e.push([i[0],i[1]])}for(;e.length>1&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<=1e-6;)e.pop();if(t!=null){let i=[];for(let s=0;s<e.length;s++){let r=e[s],o=e[(s+1)%e.length];if(i.push(r),(r[1]-t)*(o[1]-t)<-1e-9){let a=(t-r[1])/(o[1]-r[1]);i.push([r[0]+(o[0]-r[0])*a,t])}}e=i}return wv(e)<0&&e.reverse(),e}function lh(n){let t=ir(n.axis),e=ir(n.inward),i=ir(n.up??[0,0,1]),[s,r]=n.mitre??[0,0],o=Math.tan(oh(s)),a=Math.tan(oh(r)),l=n.length,c=n.split??null,h=Tv(n.section,c),p=h.length,d=(_,w)=>{let[I,P]=h[_],L=w?l-I*a:I*o;return es(es(n.from,Ci(t,L)),es(Ci(e,I),Ci(i,P)))},f=[];for(let _=0;_<p;_++){let w=h[_],I=h[(_+1)%p],P=I[0]-w[0],L=I[1]-w[1],U=Math.hypot(P,L)||1;f.push(ir(es(Ci(e,L/U),Ci(i,-P/U))))}let g=Math.cos(oh(35)),x=(_,w)=>{let I=f[(_+p-1)%p],P=f[_%p],L=w===_%p?I:P;return ah(f[w],L)>g?ir(es(f[w],L)):f[w]},m=[],u=[],b=[[],[]],v={min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]},y=(_,w)=>{for(let I=0;I<3;I++)v.min[I]=Math.min(v.min[I],_[I]),v.max[I]=Math.max(v.max[I],_[I]);return m.push(_[0],_[1],_[2]),u.push(w[0],w[1],w[2]),m.length/3-1},C=(_,w,I,P,L)=>{let U=m.slice(w*3,w*3+3),N=m.slice(I*3,I*3+3),F=m.slice(P*3,P*3+3),B=tf(Qd(N,U),Qd(F,U));Math.hypot(...B)<1e-9||(ah(B,L)<0?_.push(w,P,I):_.push(w,I,P))};for(let _=0;_<p;_++){let w=(_+1)%p,I=(h[_][1]+h[w][1])/2,P=c!==null&&I<c-1e-9?b[1]:b[0],L=x(_,_),U=x(w,_),N=y(d(_,0),L),F=y(d(w,0),U),B=y(d(w,1),U),z=y(d(_,1),L);C(P,N,F,B,f[_]),C(P,N,B,z,f[_])}let E=Ev(h),S=_=>{let w=_?es(e,Ci(t,-a)):es(e,Ci(t,o)),I=ir(tf(w,i));return ah(I,t)*(_?1:-1)>=0?I:Ci(I,-1)};for(let _ of[0,1]){let w=S(_),I=h.map((P,L)=>y(d(L,_),w));for(let[P,L,U]of E)C(b[0],I[P],I[L],I[U],w)}let R=[...b[0],...b[1]],M=[];return b[0].length&&M.push({start:0,count:b[0].length,material:0}),b[1].length&&M.push({start:b[0].length,count:b[1].length,material:1}),{positions:m,normals:u,indices:R,groups:M,bbox:v,section:h}}function ef(n){return lh(n).bbox}function nf(n){let[t,e,i,s]=n.outer,[r,o,a,l]=n.hole,{z0:c,z1:h}=n,p=[],d=[],f={min:[t,e,c],max:[i,s,h]},g=[[],[]],x=(S,R,M,_,w,I)=>{let P=p.length/3;for(let L of[R,M,_,w])p.push(...L),d.push(...I);S.push(P,P+1,P+2,P,P+2,P+3)},m=S=>[[t,e,S],[i,e,S],[i,s,S],[t,s,S]],u=S=>[[r,o,S],[a,o,S],[a,l,S],[r,l,S]],b=m(h),v=u(h),y=m(c),C=u(c);for(let S=0;S<4;S++){let R=(S+1)%4;x(g[0],b[S],b[R],v[R],v[S],[0,0,1]),x(g[0],y[R],y[S],C[S],C[R],[0,0,-1]);let M=b[R][0]-b[S][0],_=b[R][1]-b[S][1],w=Math.hypot(M,_);x(g[0],y[S],y[R],b[R],b[S],[_/w,-M/w,0]);let I=v[R][0]-v[S][0],P=v[R][1]-v[S][1],L=Math.hypot(I,P);x(g[1],C[R],C[S],v[S],v[R],[-P/L,I/L,0])}let E=[...g[0],...g[1]];return{positions:p,normals:d,indices:E,groups:[{start:0,count:g[0].length,material:0},{start:g[0].length,count:g[1].length,material:1}],bbox:f}}function q(n,t,e,i,s){return{kind:"box",name:n,size:t,position:e,material:i,...s?{part:s}:{}}}function vt(n,t,e,i=[0,0,0]){return{kind:"group",name:n,position:t,rotation:i,children:e}}function sr(n,t,e,i=1,s=3e3){return{kind:"light",name:n,position:t,color:e,intensity:i,distance:s,part:"light"}}function ns(n,t){return n.faces=t,n}function Ne(n,t,e,i,s){let r=ef(t),o={kind:"extrusion",name:n,section:t.section,from:t.from,axis:t.axis,inward:t.inward,...t.up?{up:t.up}:{},length:t.length,mitre:t.mitre??[0,0],...t.split!==void 0&&t.split!==null?{split:t.split}:{},material:e,...s?{material2:s}:{},size:r.max.map((a,l)=>a-r.min[l]),position:r.max.map((a,l)=>(a+r.min[l])/2)};return i&&(o.part=i),o}function sf(n,t,e,i,s,r,o,a){return{kind:"slab",name:n,outer:t,hole:e,z0:i,z1:s,material:r,...a?{material2:a}:{},size:[t[2]-t[0],t[3]-t[1],s-i],position:[(t[0]+t[2])/2,(t[1]+t[3])/2,(i+s)/2],...o?{part:o}:{}}}function ft(n,{radius:t,radiusEnd:e,height:i,axis:s="y",segments:r=32},o,a,l){let c=Math.max(t,e??t),h=[2*c,2*c,2*c];return h[{x:0,y:1,z:2}[s]]=i,{kind:"cylinder",name:n,radius:t,...e!==void 0?{radiusEnd:e}:{},height:i,axis:s,segments:r,size:h,position:o,material:a,...l?{part:l}:{}}}function is(n,{radius:t,tube:e,axis:i="z",segments:s=48,flat:r=1},o,a,l){let c=t+e,h=[2*c,2*c,2*c];return h[{x:0,y:1,z:2}[i]]=2*e*r,{kind:"torus",name:n,radius:t,tube:e,axis:i,segments:s,flat:r,size:h,position:o,material:a,...l?{part:l}:{}}}function ve(n,t,e,i,s,r,o=12){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(...a),c=a.map(h=>Math.abs(h)+2*i);return{kind:"cylinder",name:n,radius:i,height:l,axis:a.map(h=>h/(l||1)),segments:o,size:c,position:t.map((h,p)=>(h+e[p])/2),material:s,...r?{part:r}:{}}}function Ve(n,t,e,i,s){return{kind:"sphere",name:n,radii:t,size:t.map(r=>2*r),position:e,material:i,...s?{part:s}:{}}}function Ge(n,t,e,i,s,{axis:r="z",hole:o=!1}={}){return{kind:"decal",name:n,size:t,rect:e,hole:o,axis:r,position:i,material:s,part:"shadow"}}function it(n,t,e,i,s,r,o,a,l){return q(n,[s-t,r-e,o-i],[(t+s)/2,(e+r)/2,(i+o)/2],a,l)}function li(n,t,e,i,s,r,o,a,l,c){let h=(r+o)/2;return[it(`${n}.ext`,t,e,h,i,s,o,a,c),it(`${n}.int`,t,e,r,i,s,h,l,c)]}function Xr(n,t,e,i,s,r,o,a){return[...li(`${n}.bottom`,t.x0,t.y0,t.x1,e.y0,i,s,r,o,a),...li(`${n}.top`,t.x0,e.y1,t.x1,t.y1,i,s,r,o,a),...li(`${n}.left`,t.x0,e.y0,e.x0,e.y1,i,s,r,o,a),...li(`${n}.right`,e.x1,e.y0,t.x1,e.y1,i,s,r,o,a)]}var Ht=class{constructor(){this.map={}}add(t,e,i={}){return this.map[t]={color:e.hex,finish:e.finish,...i},t}};function Ma(n){let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0],i=(s,r)=>{if(s.size&&s.position&&s.kind!=="group"&&s.kind!=="decal")for(let o=0;o<3;o++)t[o]=Math.min(t[o],r[o]+s.position[o]-s.size[o]/2),e[o]=Math.max(e[o],r[o]+s.position[o]+s.size[o]/2);else if(s.kind==="group"){let o=s.position.map((a,l)=>a+r[l]);s.children.forEach(a=>i(a,o))}};return i(n.root,[0,0,0]),{min:t,max:e}}var qr={pvc:{frameW:62,frameD:70,sashW:58,fixedW:34,r:4,rn:4,lip:9,recess:7,bead:"round",glassT:24},alu:{frameW:46,frameD:60,sashW:42,fixedW:26,r:1.2,rn:1,lip:8,recess:7,bead:"square",glassT:22},wood:{frameW:68,frameD:78,sashW:62,fixedW:42,r:3.5,rn:1,lip:10,recess:8,bead:"chamfer",glassT:26}},af={pvc:{frameW:70,frameD:80,stile:105,top:105,bottom:150,r:4,rn:4,lip:9,leafD:64,bead:"round",glassT:24},alu:{frameW:56,frameD:70,stile:90,top:90,bottom:130,r:1.2,rn:1,lip:8,leafD:56,bead:"square",glassT:24},wood:{frameW:78,frameD:90,stile:120,top:120,bottom:170,r:3.5,rn:1,lip:10,leafD:68,bead:"chamfer",glassT:26}},rf=(n,t)=>Math.atan(t/n)*180/Math.PI,un=n=>$r(n);function Sa(n,t,e,i){let s=t-Math.min(18,t*.3),r=[[0,e,n.r,n.rn],[0,i,n.r,n.rn],[s,i]];return n.bead==="square"&&r.splice(2,0,[t/2-1.2,i],[t/2-1.2,i-1.6],[t/2+1.2,i-1.6],[t/2+1.2,i]),r.push([s,i-n.lip],[t,i-n.lip],[t,e,1.2,1]),un(r)}function lf(n,t,e,i,s,r=n.glassT){let o=Math.min(16,t*.35);return un([[0,e,n.r,n.rn],[0,i,n.r,n.rn],[t-8,i],[t,i-8],[t,s+r/2],[t,s-r/2],[t-o,s-r/2],[t-o,e,1,1]])}function cf(n,t,e,i,s=n.glassT){let r=Math.min(16,t*.35),o=i-s/2-.4,a=e+1.5;return n.bead==="square"?un([[t-r-1,o],[t+3,o],[t+3,a,.8,1],[t-r-1,a]]):n.bead==="chamfer"?un([[t-r-1,o],[t+4,o],[t+4,o-5,2,1],[t-3,a,3,1],[t-r-1,a]]):un([[t-r-1,o],[t+4,o],[t+4,o-4,1.5,2],[t-4,a,5,4],[t-r-1,a]])}function hf(n,t,e,i){return un([[0,e,n.r*.6,n.rn],[0,i,n.r*.6,n.rn],[t,i,n.r*.6,n.rn],[t,e,n.r*.6,n.rn]])}function uf(n,t,e,i){return un([[0,e,n.r,n.rn],[0,i,n.r,n.rn],[t-6,i],[t,i-5],[t,e,1,1]])}function df(n,t=6,e=24){return un([[0,n-2],[0,n+t,2,2],[e,n+t,3,2],[e,n-2]])}function ff(n,t){return un([[0,n],[0,t,1,1],[5,t+3,1.5,2],[10,t-1],[31,t-40],[31,n]])}function pf(n,t,e=t/2,i=14,s=2.4){let r=e-i/2,o=t-e-i/2;return[[0,0],[n,0],[n,r],[n-s,r],[n-s,s],[s,s],[s,t-s],[n-s,t-s],[n-s,t-o],[n,t-o],[n,t],[0,t]]}function mf(n,t,e=1.6,i=8.5){let r=[],o=[];for(let a=0;a<=6;a++){let l=n*a/6,c=e*Math.sin(Math.PI*a/6);r.push([l,t+i/2+c]),o.push([l,t-i/2+c])}return[...r,[n+.8,t+i/2-.6],[n+.8,t-i/2-1.6],...o.reverse()]}function gf(n,t,e){return un([[0,e-t/2,3,3],[0,e+t/2,3,3],[n,e+t/2,4,3],[n,e-t/2,4,3]])}var hh=["round","half-round","chamfered","square","rounded"],of=(n,t,e,i,s,r,o)=>Array.from({length:o+1},(a,l)=>{let c=s+(r-s)*l/o;return[n+e*Math.cos(c),t+i*Math.sin(c)]});function xf(n,t,e,i={}){let s=i.segments??24;switch(n){case"square":return[[0,0],[0,e],[t,e],[t,0]];case"chamfered":{let r=Math.min(i.chamfer??t/3,e,t);return[[0,0],[0,e-r],[r,e],[t,e],[t,0]]}case"rounded":{let r=Math.min(i.radius??t/2,e,t);return[[0,0],[0,e],...of(t-r,e-r,r,r,Math.PI/2,0,s),[t,0]]}case"half-round":{let r=t/2,o=Math.min(e,t/2),a=[[0,0],[0,e-o]];for(let l=1;l<s;l++){let c=Math.PI*l/s;a.push([r-r*Math.cos(c),e-o+o*Math.sin(c)])}return a.push([t,e-o],[t,0]),a}default:{let r=Math.min(i.radius??t,e,t);return[[0,0],...of(r,e-r,r,r,Math.PI,Math.PI/2,s),[t,e],[t,0]]}}}function _f(n,t,e,i,s=3){return un([[0,e,i,s],[0,e+t,i,s],[n,e+t,i,s],[n,e,i,s]])}var Av={bottom:n=>({from:[n.x0,n.y0,0],axis:[1,0,0],inward:[0,1,0],length:n.x1-n.x0}),right:n=>({from:[n.x1,n.y0,0],axis:[0,1,0],inward:[-1,0,0],length:n.y1-n.y0}),top:n=>({from:[n.x1,n.y1,0],axis:[-1,0,0],inward:[0,-1,0],length:n.x1-n.x0}),left:n=>({from:[n.x0,n.y1,0],axis:[0,-1,0],inward:[1,0,0],length:n.y1-n.y0})},ch=["bottom","right","top","left"];function ci(n,t,e,i,{ext:s,int:r,zSplit:o,part:a,omit:l=[]}){let c=[];return ch.forEach((h,p)=>{if(l.includes(h))return;let d=ch[(p+3)%4],f=ch[(p+1)%4],g=l.includes(d)?0:rf(e[h],e[d]),x=l.includes(f)?0:rf(e[h],e[f]),m=Av[h](t);c.push(Ne(`${n}.${h}`,{...m,section:i(e[h]),mitre:[g,x],...r?{split:o}:{}},s,a,r))}),c}function yf(n,t){return un([[0,n],[0,n+t*.55,1,1],[3,n+t,1.5,2],[20,n+t,1.5,2],[22,n+t*.5],[22,n]])}function vf(n,t,e){return un([[n-8,e],[n+4,e],[n+4,t+4,1.5,2],[n-2,t,2,2],[n-8,t]])}function ss(n,t,e,i,s,r,o,a,l="handle"){let c=_f(s,r,e[2]-r/2,o),h=t==="y"?{from:[e[0]-s/2,e[1]+i/2,0],axis:[0,-1,0],inward:[1,0,0]}:{from:[e[0]-i/2,e[1]+s/2,0],axis:[1,0,0],inward:[0,-1,0]};return Ne(n,{...h,length:i,section:c},a,l)}function bf(n,t,e,i="handle"){let s=e-24;return[ft("handle.plate",{radius:17,height:6,axis:"z",segments:40},[n,t,e-3],i,"handle"),ft("handle.neck",{radius:6.5,height:14,axis:"z",segments:24},[n,t,e-13],i,"handle"),ft("handle.hub",{radius:9.5,height:12,axis:"z",segments:32},[n,t,s],i,"handle"),ss("handle.grip","y",[n,t-47,s],108,15,12,5,i),Ve("handle.tip",[7.5,7.5,6],[n,t-101,s],i,"handle")]}function uh(n,t,e,i,s,r="handle",o="handle"){let l=e+i*2.5,c=e+i*30;return[ss(`${o}.plate`,"y",[n,t,l],170,36,5,2.5,r),ft(`${o}.neck`,{radius:9,height:26,axis:"z",segments:24},[n,t,e+i*17],r,"handle"),ft(`${o}.hub`,{radius:12,height:14,axis:"z",segments:32},[n,t,c],r,"handle"),ss(`${o}.grip`,"x",[n+s*62,t,c],125,17,14,6,r),Ve(`${o}.tip`,[8,8.5,7],[n+s*124,t,c],r,"handle")]}function Mf(n,t,e,i="handle"){let s=[ft("handle.pull",{radius:12,height:520,axis:"y",segments:28},[n,t,e+50],i,"handle")];return[1,-1].forEach((r,o)=>{s.push(ft(`handle.pull.s${o+1}`,{radius:6.5,height:38,axis:"z",segments:20},[n,t+r*200,e+31],i,"handle"),ft(`handle.pull.base${o+1}`,{radius:16,height:6,axis:"z",segments:28},[n,t+r*200,e+3],i,"handle"))}),s.push(ft("lock.escutcheon",{radius:19,height:5,axis:"z",segments:32},[n,t-300,e+2.5],i,"handle"),ft("lock.cylinder",{radius:9.5,height:6,axis:"z",segments:24},[n,t-300,e+7],i,"handle")),s}function rr(n,t,e,i,s,r,o,a="window",l="hinge"){let c=a==="door"?{R:9,len:110,w:38,t:4.2}:{R:5.5,len:62,w:26,t:3.4},h=r+o*c.R;return{frame:[ss(`hinge${n}.frame`,"y",[t-i*c.w/2,e,s+o*c.t/2],c.len,c.w,c.t,1.2,l,"hinge")],leaf:[ft(`hinge${n}.barrel`,{radius:c.R,height:c.len,axis:"y",segments:20},[t,e,h],l,"hinge"),ss(`hinge${n}.leaf`,"y",[t+i*c.w/2,e,r+o*c.t/2],c.len,c.w,c.t,1.2,l,"hinge")]}}function wa(n,t){let e=n<1250?2:n>2250?4:3,i=n/2-t;return Array.from({length:e},(s,r)=>i-2*i*r/(e-1))}function Ea(n,t,e,i,s,r="drip"){return Ne(n,{from:[t,i,0],axis:[1,0,0],inward:[0,1,0],length:e-t,section:df(s)},r,"drip")}var rs=25,Yr=40,dh=70,Zr=1.5,Cv=75*Math.PI/180,Rv=15*Math.PI/180;function fh(n,t){let e=t.tint??{hex:t.frosted?"#f2f6f8":"#b9d3e0",finish:"gloss"};n.add("glass",e,{role:"glass",gloss:t.gloss,frosted:t.frosted}),n.add("glass.int",e,{role:"glass",inner:!0,gloss:t.gloss*.6,frosted:t.frosted}),n.add("spacer",{hex:"#2b2f33",finish:"satin"},{metal:!0}),n.add("gasket",{hex:"#1c1f22",finish:"matt"})}function ph(n,t,e,i){let s={x0:t.x0-12,y0:t.y0-12,x1:t.x1+12,y1:t.y1+12},r=s.x1-s.x0,o=s.y1-s.y0,a=(s.x0+s.x1)/2,l=(s.y0+s.y1)/2,c={x0:t.x0+9,y0:t.y0+9,x1:t.x1-9,y1:t.y1-9};return[q(`${n}.glass`,[r,o,4],[a,l,e+i/2-2],"glass","glass"),q(`${n}.glass2`,[r,o,4],[a,l,e-i/2+2],"glass.int","glass-inner"),...Xr(`${n}.spacer`,s,c,e-i/2+4.4,e+i/2-4.4,"spacer","spacer","spacer")]}function os(n){let t=n[Ct]?n:mh(n),{width:e,height:i}=t,s=qr[t.material],r=s.frameW,o=rs-s.frameD,a=(o+rs)/2,l=new Ht;l.add("frame.ext",t.exterior),l.add("frame.int",t.interior),l.add("handle",t.handle.color,t.handle.metal?{metal:!0}:{}),l.add("hinge",t.handle.color,t.handle.metal?{metal:!0}:{}),l.add("sill",{hex:"#a8acaf",finish:"satin"},{metal:!0}),l.add("drip",{hex:"#b4b8bc",finish:"satin"},{metal:!0}),fh(l,t.glazing);let c=[],h=e-2*r,p=i-2*r,d={x0:-e/2,y0:0,x1:e/2,y1:i};c.push(...ci("frame",d,{bottom:r,right:r,top:r,left:r},v=>Sa(s,v,o,rs),{ext:"frame.ext",int:"frame.int",zSplit:a,part:"frame"}));let f=e+100;c.push(Ne("sill",{from:[-f/2,-31,0],axis:[1,0,0],inward:[0,1,0],length:f,section:ff(o,rs+30)},"sill","sill"));let g=t.leaves.length,x=t.leaves.some(v=>v.opening==="sliding"),m=x?(h+(g-1)*dh)/g:(h-(g-1)*Yr)/g,u=[],b=s.frameD;if(t.leaves.forEach((v,y)=>{let C=-h/2+y*(x?m-dh:m+Yr),E=C+m/2,S=i/2,R=v.opening!=="fixed",M=Math.min(R?s.sashW:s.fixedW,m*.3),_=x?0:Zr,w=m-2*_,I=p-2*_,P=o+s.recess,L=rs-s.recess;if(x){let ht=y%2===0?8:-26;P=ht-17+a,L=ht+17+a}else R||(P=o+.18*b,L=rs-.27*b);let U=(P+L)/2,N=Math.min(s.glassT,L-P-14),F=[],B={x0:-w/2,y0:-I/2,x1:w/2,y1:I/2},z={x0:B.x0+M,y0:B.y0+M,x1:B.x1-M,y1:B.y1-M},H={bottom:M,right:M,top:M,left:M};if(F.push(...ci(`leaf${y}.sash`,B,H,ht=>lf(s,ht,P,L,U,N),{ext:"frame.ext",int:"frame.int",zSplit:U,part:"sash"})),F.push(...ci(`leaf${y}.bead`,B,H,ht=>cf(s,ht,P,U,N),{ext:"frame.int",part:"bead"})),F.push(...ph(`leaf${y}`,z,U,N)),x||F.push(Ea(`leaf${y}.drip`,B.x0+4,B.x1-4,B.y0,L)),t.muntins){let{rows:ht,cols:Tt}=t.muntins,Vt=w-2*M,Bt=I-2*M;for(let jt=1;jt<ht;jt++){let V=-Bt/2+Bt*jt/ht;F.push(...li(`leaf${y}.muntin.h${jt}`,-Vt/2,V-11,Vt/2,V+11,U-8,U+8,"frame.ext","frame.int","muntin"))}for(let jt=1;jt<Tt;jt++){let V=-Vt/2+Vt*jt/Tt;F.push(...li(`leaf${y}.muntin.v${jt}`,V-11,-Bt/2,V+11,Bt/2,U-8,U+8,"frame.ext","frame.int","muntin"))}}let K=null;if(R){let Tt=(v.hinge==="left"?1:-1)*(w/2-M/2),Vt=Math.max(-I/2+130,Math.min(I/2-M,t.handle.height-S));K=Vt+S,F.push(...bf(Tt,Vt,P,"handle"))}let $=[E,S,a],ut=[0,0,0],X=0,j=v.hinge==="left"?E-w/2:E+w/2,at=v.hinge==="left"?1:-1;v.opening==="sliding"?X=(v.hinge==="left"?-1:1)*v.open*(m-dh):R&&v.open>0&&(v.opening==="tilt"||v.opening==="tilt-turn"&&v.mode==="tilt"?($=[E,S-I/2,a],ut=[-v.open*Rv,0,0]):($=[j,S,a],ut=[0,Math.sign(E-j)*v.open*Cv,0]));let rt=0;if(t.hinges&&R&&v.opening!=="sliding"&&v.opening!=="tilt"){let ht=wa(I,150);rt=ht.length,ht.forEach((Tt,Vt)=>{F.push(...rr(`${y}.${Vt}`,-at*w/2,Tt,at,o,P,-1,"window").leaf),c.push(...rr(`${y}.${Vt}`,j,S+Tt,at,o,P,-1,"window").frame)})}if(!x){let ht={x0:C,y0:r,x1:C+m,y1:i-r},Tt={x0:ht.x0-1,y0:ht.y0-1,x1:ht.x1+1,y1:ht.y1+1},Vt={x0:ht.x0+Zr+.5,y0:ht.y0+Zr+.5,x1:ht.x1-Zr-.5,y1:ht.y1-Zr-.5};c.push(...Xr(`leaf${y}.gasket`,Tt,Vt,P+8,L-10,"gasket","gasket","gasket"))}let bt=[E-$[0]+X,S-$[1],-$[2]];c.push(vt(`leaf${y}`,[$[0],$[1],$[2]],[vt(`leaf${y}.body`,bt,F)],ut)),u.push({index:y,opening:v.opening,hinge:R&&v.opening!=="sliding"||v.opening==="sliding"?v.hinge:null,hingeX:R&&v.opening!=="sliding"?j:null,open:v.open,width:m,handleY:K,mode:v.mode,hingeCount:rt,sashWidth:M})}),!x)for(let v=1;v<g;v++){let y=-h/2+v*m+(v-.5)*Yr,C=o+s.recess,E=rs-s.recess;c.push(Ne(`mullion${v}`,{from:[y-Yr/2,r,0],axis:[0,1,0],inward:[1,0,0],length:p,section:hf(s,Yr,C,E),split:(C+E)/2},"frame.ext","frame","frame.int"))}return{type:t.type,materials:l.map,root:vt("window",[0,0,0],c),meta:{width:e,height:i,leafCount:g,leaves:u,frameWidth:r,frameDepth:s.frameD,material:t.material,handleHeight:t.handle.height,handleStyle:t.handle.style,hinges:t.hinges,muntins:t.muntins}}}var Iv=n=>Object.defineProperty(n,Ct,{value:!0}),Pv=["fixed","casement","tilt-turn","tilt","sliding"],Dv={fixed:"fixed",casement:"casement","tilt-turn":"tilt-turn",tilt:"tilt",sliding:"sliding"};function Lv(n){if(!n)return null;let t=Math.max(1,ot(n.rows,"window.muntins.rows",{min:0,max:8,def:1})),e=Math.max(1,ot(n.cols,"window.muntins.cols",{min:0,max:8,def:1}));return t===1&&e===1?null:{rows:t,cols:e}}function mh(n){let{subtype:t}=Jt(n.type),e=ot(n.width,"window.width",{min:300,max:6e3}),i=ot(n.height,"window.height",{min:300,max:4e3}),s=n.leaves;if(s===void 0&&(s=[{opening:Dv[t.split("/")[0]]??"fixed",hinge:"left"}]),!Array.isArray(s)||s.length<1||s.length>6)throw new qt("window.leaves must be an array of 1 to 6 leaves");let r=n.handedness==="interior",o=s.map((l,c)=>{let h=dt(l.opening,`window.leaves[${c}].opening`,Pv,"fixed");return{opening:h,hinge:dt(l.hinge,`window.leaves[${c}].hinge`,["left","right"],"left"),mode:dt(l.mode,`window.leaves[${c}].mode`,["turn","tilt"],h==="tilt-turn"||h==="tilt"?"tilt":"turn"),open:ot(l.open,`window.leaves[${c}].open`,{min:0,max:1,def:0})}});r&&(o=o.reverse().map(l=>({...l,hinge:ya(l.hinge)})));let a=va(n.material,"window.material","pvc");return Iv({type:n.type,width:e,height:i,leaves:o,interior:Mt(n.interiorColor,Dn),exterior:Mt(n.exteriorColor,Dn),glazing:_a(n.glazing),material:a,hinges:n.hinges!==!1,handle:ba(n.handle,"window.handle",{height:i,defHeight:Math.round(i*.5),style:"lever",material:a}),muntins:Lv(n.muntins),sill:ot(n.sill,"window.sill",{min:0,max:3e3,def:900})})}re("window",{normalize:mh,build:n=>os(n),frontZ:20,faceZ:25,camera:{walled:!0},context:"wall"});var Nv=1.5,Sf=20,wf=1,Uv=26,Ov=45,Ef=4,Tf={shutter:{sizes:[137,150,165,180,205,250],core:60,play:12,engage:17,reveal:{w:24,d:50,slot:14,vExt:34,vInt:16},face:{w:45,d:44,slot:14,vExt:31,vInt:13}},screen:{sizes:[85,100,115,130,150],core:70,play:12,engage:16,layer:1.1,reveal:{w:38,d:42,slot:9,vExt:27,vInt:15},face:{w:38,d:42,slot:9,vExt:27,vInt:15}},blind:{sizes:[40,50,60,70],core:25,play:6,engage:6,layer:.8,reveal:{w:12,d:20,slot:5,vExt:10,vInt:10},face:{w:12,d:20,slot:5,vExt:10,vInt:10}}},Fv=(n,t,e)=>Math.sqrt(e*e+4*n*t/Math.PI);function Bv(n,t,e){let i=t+e;return n.find(s=>s>=i)??Math.ceil(i/5)*5}function as(n){let t=Tf[n.product],e=n.width,i=n.height,s=n.mounting,r=n.box.kind==="plaster",o=n.product==="shutter"?n.slat.material==="pvc"?11:9:t.layer,a=Fv(i,o,t.core),l=n.box.height??n.box.size??Bv(t.sizes,a,t.play),c=r?Uv:n.box.depth??n.box.size??l,h=n.rollDirection==="exterior",p=s==="facade"||s==="integrated",d=p?t.face:t.reveal;r&&(d={w:45,d:30,slot:14,vExt:15,vInt:15});let f=h?d.vExt:d.vInt,g={product:n.product,mounting:s,W:e,H:i,bh:l,bd:c,roll:a,guide:d,engage:t.engage,base:Nv,capT:r?0:6},x,m,u,b,v,y,C,E=0,S=0,R=240;switch(n.product==="blind"?s==="sash"?"sash":"blindReveal":s){case"reveal":x=e-4,m=-2-c,u=i-.5,b=u-l,v=e/2-wf,y=-2-d.d,C=b,E=c+12,R=E+105;break;case"integrated":{E=60;let L=-E;x=e-4,m=L+d.d-c,u=i+.5+l,b=i,v=e/2,y=L+.3,C=i,S=l+1,R=Math.max(240,c+90);break}case"interior":{E=100,R=E+105,x=e+60,m=-R-c,u=i+l,b=i,v=e/2-wf,y=-2-d.d,C=i;break}case"beam":x=e,m=-c/2,u=i,b=i-l,v=e/2,y=-d.d/2,C=b,g.base=0;break;case"sash":case"blindReveal":{x=s==="sash"?e-120:e-4,m=-4-c,u=s==="sash"?i-60:i,b=u-l,v=x/2,y=0,C=b,g.base=60;break}default:x=e+2*d.w,m=.3,u=i+Sf+l,b=i+Sf,v=e/2+d.w,y=.3,C=b,E=60,R=240;break}let _=p&&s!=="integrated"?e/2:v-d.w,I=n.product!=="blind"||n.guides?2*(_+t.engage):x-8,P=n.product==="blind"?m+c-8:y+f;return n.product==="blind"&&(y=P-f),Object.assign(g,{Wt:x,bz0:m,by1:u,bz1:m+c,yTop:b,guideBack:v,guideZ:y,guideY1:C,innerX:_,cw:I,zc:P,wall:R,drop:b-g.base,interiorZ:-R}),g.fit={mounting:s,recess:E,topExtra:S,wall:R,needsWall:s!=="beam",context:(L,U)=>({wallThickness:R,topExtra:S,appui:!0,...U?{window:{z:L-E-25,w:e,h:i}}:{}})},g}function kv(n,t){let e=null;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length];if((s[0]-t)*(r[0]-t)<=0&&s[0]!==r[0]){let o=(t-s[0])/(r[0]-s[0]),a=s[1]+(r[1]-s[1])*o;if(!e||a>e.v){let l=r[0]>s[0]?1:-1,c=-(r[0]-s[0])*l,h=(r[1]-s[1])*l;e={v:a,angle:Math.atan2(-h,-c)}}}}return e??{v:n.reduce((i,s)=>Math.max(i,s[1]),0),angle:0}}function or(n){let t=as(n),e=Tf[n.product],{W:i,H:s,bh:r,bd:o,Wt:a,yTop:l,cw:c,zc:h,guide:p}=t,d=new Ht;d.add("box",n.box.color),d.add("guide",n.guideColor),d.add("finalrail",n.finalRailColor??n.guideColor);let f=[],g=n.box.kind==="none",x=xf(n.box.shape,r,o,{radius:n.box.radius??void 0,chamfer:n.box.chamfer??void 0}),m=-a/2+t.capT,u=a-2*t.capT;if(g){d.add("bracket",{hex:"#c9ccce",finish:"satin"},{metal:!0});let U=t.roll/2;f.push(ft("roll",{radius:U,height:a-16,axis:"x",segments:28},[0,l+U+2,h-U],n.product==="blind"?"fabric":"box","roll"));for(let N of[-1,1])f.push(it(`bracket${N}`,N<0?-a/2:a/2-8,l-4,h-U*2-4,N<0?-a/2+8:a/2,l+2*U+6,h+8,"bracket","bracket"))}else{if(f.push(Ne("box",{from:[m,t.by1,t.bz0],axis:[1,0,0],inward:[0,-1,0],length:u,section:x},"box","box")),t.capT)for(let U of[-1,1])f.push(Ne(`box.cap${U}`,{from:[U<0?-a/2:a/2-t.capT,t.by1,t.bz0],axis:[1,0,0],inward:[0,-1,0],length:t.capT,section:x},"guide","box"));n.box.kind==="plaster"&&(d.add("box.slot",{hex:"#2a2d30",finish:"matt"}),f.push(it("box.slot",-a/2+20,l+2,t.bz1,a/2-20,l+16,t.bz1+.6,"box.slot","box-slot")))}let b=pf(p.w,p.d,n.rollDirection==="exterior"?p.vExt:p.vInt,p.slot);if(n.product!=="blind"||n.guides)for(let U of[-1,1])f.push(Ne(`guide${U<0?"L":"R"}`,{from:[U*t.guideBack,t.base,t.guideZ],axis:[0,1,0],inward:[-U,0,0],length:t.guideY1-t.base,section:b},"guide","guide"));let y=n.product==="shutter",C=y?Ov:n.product==="screen"?42:20,E=y?15:n.product==="screen"?32:8,R=C+(y?Ef:0),M=t.base+Math.min(t.drop*n.open,t.drop-R),_=M+R,w=0;if(y){let U=n.slat.height;w=Math.max(0,Math.min(200,Math.floor((l-_)/U)));let N=w>0?(l-_)/w:U;d.add("slat",n.slatColor),d.add("slot",{hex:"#1b1e21",finish:"matt"}),w>0&&f.push(it("curtain.back",-c/2,_,h-6.5,c/2,l,h-4.5,"slot","curtain-back"));let F=n.slat.material==="pvc",B=mf(Math.max(10,N-2.5),h,F?.8:1.6,F?10:8.5);for(let z=0;z<w;z++)f.push(Ne(`slat${z}`,{from:[-c/2,l-.5-z*N,0],axis:[1,0,0],inward:[0,-1,0],length:c,section:B},"slat","slat"));w>0&&f.push(it("curtain.exit",-c/2,l-2.5,h-7,c/2,l-.2,h+7,"slot","curtain-exit")),d.add("seal",{hex:"#17191b",finish:"matt"}),f.push(it("seal",-c/2+6,M,h-5,c/2-6,M+Ef,h+5,"seal","seal"))}else{let U=n.fabricColor,N=n.openness??0,F=l-_;d.add("fabric",U,{...N>0?{opacity:Math.max(.45,1-N/100*3.5)}:{},weave:{cell:18,w:c,h:Math.max(F,1)}}),F>1&&f.push(q("fabric",[c,F,1.6],[0,_+F/2,h],"fabric","fabric"))}let I=M+R;f.push(Ne("rail",{from:[-c/2,I,0],axis:[1,0,0],inward:[0,-1,0],length:c,section:gf(C,E,h)},"finalrail","rail"));let P=[],L=n.operationSide==="left"?-1:1;if(n.operation==="strap"||n.operation==="crank"){d.add("fitting",{hex:"#eceae4",finish:"satin"}),d.add("strap",{hex:"#8d8f8c",finish:"matt"}),d.add("crank",{hex:"#a9adb0",finish:"satin"},{metal:!0});let U=L*(a/2+130),N=t.interiorZ,F=n.sill??900;if(n.operation==="strap"){let B=Math.min(Math.max(1100-F,150),s-200);f.push(q("strap.plate",[64,280,12],[U,B,N-6],"fitting","operation")),f.push(q("strap.belt",[22,560,2.5],[U,B-120-200,N-13.5],"strap","operation")),P.push("strap.plate","strap.belt")}else{let B=Math.min(Math.max(1700-F,500),s-80);f.push(ft("crank.rosette",{radius:26,height:8,axis:"z",segments:24},[U,B,N-4],"fitting","operation")),f.push(q("crank.joint",[16,24,40],[U,B-6,N-28],"crank","operation")),f.push(ft("crank.rod",{radius:5,height:900,axis:"y",segments:10},[U,B-6-450,N-44],"crank","operation")),f.push(ft("crank.arm",{radius:5.5,height:110,axis:"x",segments:10},[U+55,B-6-900,N-44],"crank","operation")),f.push(ft("crank.grip",{radius:11,height:90,axis:"z",segments:14},[U+110,B-6-900,N-44-40],"fitting","operation")),P.push("crank.rosette","crank.joint","crank.rod","crank.arm","crank.grip")}}else if(n.operation==="solar"&&!g&&n.mounting!=="interior"){d.add("solar",{hex:"#1d2a44",finish:"gloss"}),d.add("solar.frame",{hex:"#b8bcbf",finish:"satin"},{metal:!0});let U=Math.min(190,a*.4),N=Math.min(r*.55,120),F=kv(x,r*.5),B=[L*(a/2-U/2-40),t.by1-r*.5,t.bz0+F.v];f.push(vt("solar",B,[q("solar.frame",[U+6,N+6,3],[0,0,1.5],"solar.frame","solar"),q("solar.panel",[U,N,3],[0,0,3.2],"solar","solar")],[F.angle,0,0])),P.push("solar")}return{type:n.type,materials:d.map,root:vt(n.product==="shutter"?"roller-shutter":n.product==="screen"?"screen":"blind",[0,0,0],f),meta:{width:i,height:s,mounting:n.mounting,rollDirection:n.rollDirection,boxKind:n.box.kind,boxShape:n.box.shape,boxHeight:r,boxDepth:o,boxWidth:a,boxFrame:{x0:-a/2,x1:a/2,y0:t.by1-r,y1:t.by1,z0:t.bz0,z1:t.bz1},rollDiameter:Math.round(t.roll*10)/10,guide:{x0:t.guideBack,w:p.w,d:p.d,z0:t.guideZ,y0:t.base,y1:t.guideY1,innerX:t.innerX},curtain:{yTop:l,yBottom:M,width:c,z:h},drop:t.drop,openFraction:n.open,coveredHeight:t.drop*(1-n.open),slatCount:w,operation:n.operation,operationSide:n.operationSide,operationParts:P,fit:{mounting:t.mounting,recess:t.fit.recess,topExtra:t.fit.topExtra,wall:t.fit.wall}}}}function gh(n){return or(n[Ct]?n:xh(n))}var ar=200;function Ke(n,t,e,i,s,r={}){let o=new Ht;o.add("wall",{hex:r.wallColor??"#d8d5ce",finish:"textured"}),o.add("deck",{hex:"#acb0b2",finish:"textured"}),o.add("void",{hex:"#2d3238",finish:"matt"}),o.add("reveal",{hex:Je(r.wallColor??"#d8d5ce",.78),finish:"textured"}),o.add("ao",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.34}),o.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.3});let a=[],l={family:t};if(n==="terrace"){let y=e.width,C=e.depth,E=e.height;a.push(q("deck",[y+500,30,C+500],[0,-15,0],"deck","deck"));let S=y/2-60,R=C/2-60;(e.posts===2?[[-S,R],[S,R]]:[[-S,R],[S,R],[-S,-R],[S,-R]]).forEach(([I,P],L)=>a.push(Ge(`contact.post${L}`,[560,560],[120,120],[I,.6,P],"contact",{axis:"y"})));let _=r.walls??(e.posts===2?["back"]:[]),w=E+700;return _.includes("back")&&a.push(it("wall",-y/2-900,0,-C/2-ar,y/2+900,w,-C/2,"wall","wall")),_.includes("left")&&a.push(it("wall.left",-y/2-ar,0,-C/2-(_.includes("back")?ar:0),-y/2,w,C/2+900,"wall","wall")),_.includes("right")&&a.push(it("wall.right",y/2,0,-C/2-(_.includes("back")?ar:0),y/2+ar,w,C/2+900,"wall","wall")),l.walls=_,{type:"context",materials:o.map,root:vt("context",[0,0,0],a),meta:l}}let c=-e.width/2,h=e.width/2,p=e.sill??0,d=p+e.height+(r.topExtra??0),f=r.wallMargin??1400,g=Math.min(i.min[0],c)-f,x=Math.max(i.max[0],h)+f,m=Math.max(i.max[1],d)+450,u=r.wallThickness??ar,b=s-u;a.push(sf("wall",[g,0,x,m],[c,p,h,d],b,s,"wall","wall","reveal"));let v=140;if(a.push(Ge("wall.halo",[h-c+2*v,d-p+2*v],[h-c,d-p],[(c+h)/2,(p+d)/2,s+.5],"ao",{axis:"z",hole:!0})),a.push(Ge("wall.contact",[x-g,700],[x-g-700,.01],[(g+x)/2,.8,s],"contact",{axis:"y"})),n==="wall"&&(o.add("room",{hex:"#6d767c",finish:"matt"},{flat:!0,gradient:["#98a1a7","#454c52"]}),o.add("none",{hex:"#000000",finish:"matt"},{invisible:!0}),a.push(ns(it("room",c,p,b,h,d,b+20,"none","room"),{"+z":"room"}))),r.appui&&(o.add("appui",{hex:"#b9b6ae",finish:"textured"}),a.push(it("appui",c-60,p-40,b+40,h+60,p+1.5,s+40,"appui","appui"))),r.window){let y=os({type:"window/fixed",width:r.window.w,height:r.window.h,leaves:[{opening:"fixed"}],material:"pvc"});Object.assign(o.map,y.materials),a.push({...y.root,name:"placeholder-window",position:[0,p,r.window.z]})}return n==="wall-void"&&a.push(it("void",c,p,b,h,d,b+20,"void","void")),r.roof===!1?(l.opening={x0:c,x1:h,y0:p,y1:d},{type:"context",materials:o.map,root:vt("context",[0,0,0],a),meta:l}):(o.add("roof",{hex:"#7b6a60",finish:"matt"}),a.push(it("roof.fascia",g-300,m,b,x+300,m+160,s+450,"roof","roof")),a.push(it("roof.eave",g-300,m+160,b,x+300,m+230,s+350,"roof","roof")),l.opening={x0:c,x1:h,y0:p,y1:d},{type:"context",materials:o.map,root:vt("context",[0,0,0],a),meta:l})}var Af=["facade","reveal","integrated","interior"],zv=["exterior","interior"],Ta=["left","right"],Hv={hex:"#d8d5ce",finish:"textured"};function lr(n,t,e){let i=n.box??{},s=dt(i.kind,`${t}.box.kind`,e.kinds,e.defKind),r=s==="plaster",o=e.shapes??hh,a=r?dt(i.shape,`${t}.box.shape`,["square","chamfered"],"square"):dt(i.shape,`${t}.box.shape`,o,e.defShape??"round"),l=dt(n.mounting,`${t}.mounting`,e.mountings,e.defMounting(s)),c=(h,p)=>ot(h,`${t}.box.${p}`,{min:20,max:400,def:null});return{mounting:l,rollDirection:dt(n.rollDirection,`${t}.rollDirection`,zv,"exterior"),open:ot(n.open,`${t}.open`,{min:0,max:1,def:0}),box:{kind:s,shape:a,size:ot(i.size,`${t}.box.size`,{min:e.minBox??80,max:400,def:null}),height:c(i.height,"height"),depth:c(i.depth,"depth"),radius:ot(i.radius,`${t}.box.radius`,{min:1,max:400,def:null}),chamfer:ot(i.chamfer,`${t}.box.chamfer`,{min:1,max:400,def:null}),color:Mt(i.color,r?Hv:Dn)},guideColor:Mt(n.guideColor,Dn)}}var Vv=n=>Object.defineProperty(n,Ct,{value:!0}),Cf=["external","integrated","renovation","plaster"],Gv=["strap","crank","motor","solar"],Wv=["alu","pvc"];var $v={renovation:"reveal",integrated:"integrated",external:"facade",plaster:"facade"};function xh(n,t){let{subtype:e}=Jt(n.type),i=lr({...n,box:{...n.box,kind:n.box?.kind??(Cf.includes(e)?e:void 0)}},"roller-shutter",{kinds:Cf,defKind:"external",mountings:Af,defMounting:o=>$v[o]}),s=n.slat??{},r=dt(s.material,"roller-shutter.slat.material",Wv,"alu");return Vv({type:n.type,product:"shutter",width:ot(n.width??t?.width,"roller-shutter.width",{min:300,max:6e3}),height:ot(n.height??t?.height,"roller-shutter.height",{min:300,max:4e3}),...i,slatColor:Mt(n.slatColor,Dn),finalRailColor:Mt(n.finalRailColor??n.guideColor,Dn),slat:{material:r,height:ot(s.height,"roller-shutter.slat.height",{min:30,max:70,def:r==="alu"?40:50})},operation:dt(n.operation,"roller-shutter.operation",Gv,"motor"),operationSide:dt(n.operationSide,"roller-shutter.operationSide",Ta,"right"),sill:ot(t?.sill??n.sill,"roller-shutter.sill",{min:0,max:3e3,def:900})})}re("roller-shutter",{normalize:xh,build:n=>gh(n),frontZ:0,camera:{walled:!0},needsContext:!0,fit:n=>as(n).fit,context:(n,t,e,i={})=>Ke("wall","roller-shutter",n,t,e,{...i,...as(n).fit.context(e,!0)})});var Aa=120,_n=140,hi=190,Ca=200,_h=196,yh=28;function vh(n){let t=n[Ct]?n:bh(n),{width:e,depth:i,height:s}=t,r=new Ht;r.add("structure",t.structure),r.add("blade",t.blade),r.add("led",{hex:t.ledColor,finish:"matt"},{emissive:!0});let o=[],a=e/2-Aa/2,l=i/2-Aa/2,c=t.posts===4?[[-a,l],[a,l],[-a,-l],[a,-l]]:[[-a,l],[a,l]];c.forEach(([m,u],b)=>{o.push(q(`post${b}`,[Aa,s-hi,Aa],[m,(s-hi)/2,u],"structure","post"))});let h=s-hi/2;o.push(q("beam.front",[e,hi,_n],[0,h,i/2-_n/2],"structure","beam")),o.push(q("beam.back",[e,hi,_n],[0,h,-i/2+_n/2],"structure","beam"));for(let m of[-1,1])o.push(q(`beam.side${m}`,[_n,hi,i-2*_n],[m*(e/2-_n/2),h,0],"structure","beam"));let p=e-2*_n,d=i-2*_n,f=Math.max(1,Math.floor(d/Ca)),g=(d-f*Ca)/2,x=t.bladeAngle*Math.PI/180;for(let m=0;m<f;m++){let u=-d/2+g+Ca/2+m*Ca,b=[q(`blade${m}.body`,[p-4,yh,_h],[0,0,0],"blade","blade")];for(let v of[-1,1])b.push(q(`blade${m}.lip${v}`,[p-4,16,14],[0,yh/2+5,v*(_h/2-7)],"blade","blade"));t.led==="blades"&&b.push(q(`blade${m}.led`,[p-60,10,12],[0,-yh/2-4,_h/2-16],"led","led")),o.push(vt(`blade${m}`,[0,s-hi/2-10,u],b,[x,0,0]))}if(t.led==="perimeter"){let m=s-hi*.35;o.push(q("led.front",[p,22,8],[0,m,i/2-_n-4],"led","led")),o.push(q("led.back",[p,22,8],[0,m,-i/2+_n+4],"led","led"));for(let u of[-1,1])o.push(q(`led.side${u}`,[8,22,d],[u*(e/2-_n-4),m,0],"led","led"))}if(t.led!=="none"){let m=s-hi-120;for(let[u,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])o.push(sr(`light${u}${b}`,[u*e*.3,m,b*i*.3],t.ledColor,.5,4500))}return{type:t.type,materials:r.map,root:vt("pergola",[0,0,0],o),meta:{width:e,depth:i,height:s,postCount:c.length,wallMounted:t.posts===2,bladeCount:f,bladeAngle:t.bladeAngle,led:t.led,hasLed:t.led!=="none"}}}var Xv=n=>Object.defineProperty(n,Ct,{value:!0});function bh(n){Jt(n.type);let t=n.posts??4;if(t!==2&&t!==4)throw new qt(`pergola.posts must be 2 or 4, got ${JSON.stringify(n.posts)}`);let e=dt(n.led,"pergola.led",["none","perimeter","blades"],"none"),i=n.ledColor?Mt(n.ledColor).hex:"#ffd9a0";return Xv({type:n.type,width:ot(n.width,"pergola.width",{min:1500,max:12e3}),depth:ot(n.depth,"pergola.depth",{min:1500,max:8e3}),height:ot(n.height,"pergola.height",{min:1800,max:4500}),posts:t,structure:Mt(n.structureColor,Hn),blade:Mt(n.bladeColor,Hn),bladeAngle:ot(n.bladeAngle,"pergola.bladeAngle",{min:0,max:90,def:0}),led:e,ledColor:i})}re("pergola",{normalize:bh,build:n=>vh(n),frontZ:0,camera:{walled:!1,interiorFront:!0},context:"terrace"});var cr=25,ui=20,Ra=22,qv=85*Math.PI/180;function Mh(n){let t=n[Ct]?n:Sh(n),{width:e,height:i}=t,s=af[t.material],r=s.frameW,o=cr-s.frameD,a=ui-s.leafD,l=(a+ui)/2,c=new Ht;c.add("frame.ext",t.exterior),c.add("frame.int",t.interior),c.add("groove",{hex:Je(t.exterior.hex,.55),finish:"matt"}),c.add("handle",t.handle.color,t.handle.metal?{metal:!0}:{}),c.add("hinge",t.handle.color,t.handle.metal?{metal:!0}:{}),c.add("drip",{hex:"#b4b8bc",finish:"satin"},{metal:!0}),c.add("threshold",{hex:"#9fa4a8",finish:"satin"},{metal:!0}),fh(c,t.glazing);let h=[],p=e-2*r,d=i-r-Ra;h.push(...ci("frame",{x0:-e/2,y0:0,x1:e/2,y1:i},{bottom:r,right:r,top:r,left:r},F=>Sa(s,F,o,cr),{ext:"frame.ext",int:"frame.int",zSplit:(o+cr)/2,part:"frame",omit:["bottom"]}),ss("threshold","x",[0,Ra/2,cr-35],p,Ra,100,3,"threshold","threshold"));let f=3,g=p-2*f,x=d-2*f,m=Ra+f+x/2,u=[],b={x0:-g/2,y0:-x/2,x1:g/2,y1:x/2},v={bottom:s.bottom,right:s.stile,top:s.top,left:s.stile};u.push(...ci("leaf",b,v,F=>uf(s,F,a,ui),{ext:"frame.ext",int:"frame.int",zSplit:l,part:"leaf"}));let y={x0:b.x0+s.stile-3,y0:b.y0+s.bottom-3,x1:b.x1-s.stile+3,y1:b.y1-s.top+3},C=ui-5,E=null,S=F=>({x0:Math.max(F.x0,y.x0+20),x1:Math.min(F.x1,y.x1-20),y0:Math.max(F.y0,y.y0+20),y1:Math.min(F.y1,y.y1-20)});if(t.panel==="glazed-strip"&&(E=S({x0:-75,x1:75,y0:-x/2+x*.3,y1:x/2-130})),t.panel==="glazed-half"&&(E=S({x0:-g/2+140,x1:g/2-140,y0:x*.04,y1:x/2-140})),E){u.push(...Xr("leaf.infill",y,E,a,C,"frame.ext","frame.int","leaf"));let F=Math.min(s.glassT,28),B=C-6-F/2;u.push(...ph("leaf",E,B,F));let z=H=>({x0:E.x0-H,y0:E.y0-H,x1:E.x1+H,y1:E.y1+H});u.push(...ci("leaf.rib",z(22),{bottom:22,right:22,top:22,left:22},()=>yf(C-.5,4.5),{ext:"frame.ext",part:"bead"})),u.push(...ci("leaf.bead",z(14),{bottom:14,right:14,top:14,left:14},H=>vf(H,a+2.5,B-F/2-.4),{ext:"frame.int",part:"bead"}))}else u.push(...li("leaf.infill",y.x0,y.y0,y.x1,y.y1,a,C,"frame.ext","frame.int","leaf"));if(t.panel==="grooves"){let F=Math.max(2,Math.round(g/170))-1;for(let B=1;B<=F;B++){let z=-g/2+g*B/(F+1);u.push(q(`groove${B}`,[7,x-360,3],[z,0,C+.4],"groove","groove"))}}u.push(Ea("leaf.drip",b.x0+4,b.x1-4,b.y0,ui));let R=t.hinge==="left"?1:-1,M=R*(g/2-s.stile/2),_=Math.max(-x/2+300,Math.min(x/2-200,t.handle.height-m));t.handle.style==="bar"?u.push(...Mf(M,_,ui,"handle")):u.push(...uh(M,_,ui,1,-R,"handle","handle.lever")),u.push(...uh(M,_,a,-1,-R,"handle","handle"));let w=t.hinge==="left"?-g/2:g/2,I=t.hinge==="left"?1:-1,L=(t.opening==="inward"?1:-1)*R*t.open*qv,U=t.hinges?wa(x,260):[],N=t.opening==="inward"?-1:1;return U.forEach((F,B)=>{let z=rr(B,w,F,I,N<0?o:cr-s.lip,N<0?a:ui,N,"door");u.push(...z.leaf),h.push(...rr(B,w,m+F,I,N<0?o:cr-s.lip,N<0?a:ui,N,"door").frame)}),h.push(vt("leaf",[w,m,l],[vt("leaf.body",[-w,0,-l],u)],[0,L,0])),{type:t.type,materials:c.map,root:vt("door",[0,0,0],h),meta:{width:e,height:i,hinge:t.hinge,hingeX:w,opening:t.opening,open:t.open,swing:L,panel:t.panel,panelRequested:t.panelRequested,glazed:!!E,handleHeight:t.handle.height,handleStyle:t.handle.style,material:t.material,hingeCount:U.length,frameWidth:r,frameDepth:s.frameD}}}var Yv=n=>Object.defineProperty(n,Ct,{value:!0}),Zv=["plain","grooves","glazed-strip","glazed-half"];function Sh(n){Jt(n.type);let t=ot(n.width,"door.width",{min:600,max:2500}),e=ot(n.height,"door.height",{min:1500,max:3200}),i=va(n.material,"door.material","alu"),s=dt(n.hinge,"door.hinge",["left","right"],"left");n.handedness==="interior"&&(s=ya(s));let r=typeof n.panel=="string"&&Zv.includes(n.panel)?n.panel:"plain";return Yv({type:n.type,width:t,height:e,interior:Mt(n.interiorColor,Dn),exterior:Mt(n.exteriorColor,Hn),hinge:s,opening:dt(n.opening,"door.opening",["inward","outward"],"inward"),open:ot(n.open,"door.open",{min:0,max:1,def:0}),panel:r,panelRequested:n.panel??null,glazing:_a(n.glazing),material:i,hinges:n.hinges!==!1,handle:ba(n.handle,"door.handle",{height:e,defHeight:1050,style:"bar",material:i}),sill:0})}re("door",{normalize:Sh,build:n=>Mh(n),frontZ:20,camera:{walled:!0},context:"wall"});var di=200,nn=50,Ia=40,Ri=25,Jv=95*Math.PI/180,If=(n,t,e,i)=>n==="arched"?e+Pf(t)*(1-(2*i/t)**2):e,Pf=n=>Math.min(350,Math.round(n*.07)),Kv=(n,t,e)=>{let i=n-2*Ri;if(t===1)return[i];let s=e==="unequal"?.4:.5;return[i*s-Ri/2,i*(1-s)-Ri/2]};function Rf(n,t,e,i,s){let{width:r,height:o,topShape:a,infill:l,slatDirection:c}=n,h=Ri+40,p=M=>If(a,r,o,t+e*M)-20,d=M=>e*M,f=[],g=(M,_,w,I,P,L="frame",U="frame")=>f.push(q(`${s}.${M}`,[I,P,Ia],[d(_),w,0],L,U)),x=(M,_)=>{let w=p(_)-h;g(M,_,h+w/2,nn,w)};if(x("stile.hinge",nn/2),x("stile.free",i-nn/2),g("rail.bottom",i/2,h+nn/2,i,nn),a==="straight")g("rail.top",i/2,p(i/2)-nn/2,i,nn);else{let M=Math.max(4,Math.round(i/150));for(let _=0;_<M;_++){let w=i*_/M,I=i*(_+1)/M,P=p(w)-nn/2,L=p(I)-nn/2,U=Math.hypot(I-w,L-P)+4,N=Math.atan2(L-P,I-w)*e;f.push(vt(`${s}.rail.top${_}`,[d((w+I)/2),(P+L)/2,0],[q("b",[U,nn,Ia],[0,0,0],"frame","frame")],[0,0,N]))}}let m=nn,u=i-nn,b=h+nn,v=u-m,y=M=>p(M)-nn,C=(M,_,w,I)=>{let P=v/w;for(let L=0;L<w;L++){let U=m+P*(L+.5),N=I(U)-b;N>20&&f.push(q(`${s}.${M}${L}`,[20,N,20],[d(U),b+N/2,0],"infill","bar"))}},E=(M,_,w,I)=>{let L=Math.max(1,Math.ceil(v/40));for(let U=0;U<L;U++){let N=m+v*(U+.5)/L,F=_(N)-M;F>5&&f.push(q(`${s}.${w}${U}`,[v/L+.5,F,I],[d(N),M+F/2,0],"infill","panel"))}},S=(M,_,w)=>{for(let L=M+90/2,U=0;L+90/2<=_(0);L+=110,U++){let N=m,F=u;if(a==="arched"){N=u,F=m;for(let B=m;B<=u;B+=20)y(B)>=L+90/2&&(N=Math.min(N,B),F=Math.max(F,B))}F-N>40&&f.push(q(`${s}.${w}${U}`,[F-N,90,20],[d((N+F)/2),L,0],"infill","slat"))}},R=()=>Math.min(y(m),y(u));if(l==="bars")C("bar",0,Math.max(3,Math.round(v/120)),y);else if(l==="solid")E(b,y,"panel",24);else if(l==="mesh"){C("wire",0,Math.max(4,Math.round(v/60)),y);for(let M=b+50,_=0;M<R();M+=100,_++)f.push(q(`${s}.wireh${_}`,[v,8,12],[d((m+u)/2),M,0],"infill","bar"))}else if(l==="slats")if(c==="vertical"){let M=Math.max(3,Math.round(v/110)),_=v/M;for(let w=0;w<M;w++){let I=m+_*(w+.5),P=y(I)-b;f.push(q(`${s}.slat${w}`,[_-12,P,20],[d(I),b+P/2,0],"infill","slat"))}}else S(b,R,"slat");else if(l==="semi-open"){let M=b+(R()-b)*.4;E(b,()=>M,"lower",24),f.push(q(`${s}.midrail`,[v,30,Ia-10],[d((m+u)/2),M+15,0],"frame","frame"));let _=v/Math.max(3,Math.round(v/120));for(let w=m+_/2;w<u;w+=_){let I=y(w)-(M+30);I>20&&f.push(q(`${s}.upper${Math.round(w)}`,[20,I,20],[d(w),M+30+I/2,0],"infill","bar"))}}return f}function wh(n){let t=n[Ct]?n:Eh(n),{width:e,height:i}=t,s=new Ht;s.add("frame",t.color),s.add("infill",{hex:t.color.hex,finish:t.color.finish}),s.add("post",{hex:Je(t.color.hex,1),finish:t.color.finish}),s.add("motor",{hex:"#2d3238",finish:"matt"}),s.add("track",{hex:"#8d9296",finish:"satin"},{metal:!0});let r=[],o=[],a=Math.max(i,If(t.topShape,e,i,0))+150;if(t.posts)for(let l of[-1,1])r.push(q(`post${l}`,[di,a,di],[l*(e/2+di/2),a/2,0],"post","post")),r.push(q(`post${l}.cap`,[di+30,30,di+30],[l*(e/2+di/2),a+15,0],"post","post"));if(t.sliding){let l=t.opening==="left"?-1:1,c=e+400,h=c-150,p=-di/2-Ia/2-20,d=Rf({...t,width:c},-c/2,1,c,"leaf0");r.push(vt("leaf0",[-c/2+l*t.open*h,0,p],d)),o.push("leaf0");let f=t.open*h;r.push(q("track",[c+f,20,70],[l*f/2,10,p],"track","track")),t.motor&&r.push(q("motor0",[260,300,160],[-l*(e/2-100),150,p-140],"motor","motor"))}else{let l=Kv(e,t.leaves,t.split),c=t.leaves===2?[1,-1]:[t.hinge==="left"?1:-1],h=t.leaves===2?[-e/2+Ri,e/2-Ri]:[t.hinge==="left"?-e/2+Ri:e/2-Ri],p=t.leaves===2?[l[0],l[1]]:l,d=t.opening==="inward"?1:-1;p.forEach((f,g)=>{let x=c[g],m=Rf(t,h[g],x,f,`leaf${g}`),u=d*x*t.open*Jv;r.push(vt(`leaf${g}`,[h[g],0,0],m,[0,u,0])),o.push(`leaf${g}`),r.push(...[.18,.8].map((b,v)=>q(`hinge${g}.${v}`,[40,120,40],[h[g]-x*18,i*b,0],"motor","hinge")))}),t.motor&&p.forEach((f,g)=>{let x=h[g]-c[g]*100;r.push(q(`motor${g}`,[140,260,110],[x,i*.5,-150*d],"motor","motor"))})}return{type:t.type,materials:s.map,root:vt("gate",[0,0,0],r),meta:{sliding:t.sliding,leafCount:t.leaves,leaves:o,width:e,height:i,topShape:t.topShape,infill:t.infill,posts:t.posts,motor:t.motor,open:t.open,rise:t.topShape==="arched"?Pf(e):0}}}function Df(n){let t=new Ht;t.add("ground",{hex:"#b9bcbe",finish:"textured"}),t.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.3});let e=n.span,i=[q("ground",[e+3e3,30,3600],[0,-15,900],"ground","deck"),Ge("contact.gate",[e+500,700],[e-200,100],[0,.6,0],"contact",{axis:"y"})];return{type:"context",materials:t.map,root:vt("context",[0,0,0],i),meta:{family:"gate"}}}var jv=n=>Object.defineProperty(n,Ct,{value:!0}),Qv=["bars","slats","solid","mesh","semi-open"];function Eh(n){let{subtype:t}=Jt(n.type),e=t==="sliding",i=dt(n.infill??n.style,"gate.infill",Qv,"bars"),s=ot(n.width,"gate.width",{min:800,max:8e3}),r=ot(n.height,"gate.height",{min:800,max:3e3}),o=e?1:ot(n.leaves,"gate.leaves",{min:1,max:2,def:1});if(!Number.isInteger(o))throw new RangeError(`gate.leaves must be 1 or 2, got ${o}`);let a=Mt(n.color,Hn);return jv({type:n.type,sliding:e,width:s,height:r,leaves:o,split:o===2?dt(n.split,"gate.split",["equal","unequal"],"equal"):"equal",topShape:dt(n.topShape??n.top,"gate.topShape",["straight","arched"],"straight"),infill:i,slatDirection:dt(n.slatDirection,"gate.slatDirection",["vertical","horizontal"],"horizontal"),color:a,opening:e?dt(n.opening,"gate.opening",["left","right"],"left"):dt(n.opening,"gate.opening",["inward","outward"],"inward"),hinge:dt(n.hinge,"gate.hinge",["left","right"],"left"),open:ot(n.open,"gate.open",{min:0,max:1,def:0}),posts:n.posts!==!1,motor:n.motor===!0,span:s+(n.posts!==!1?2*di:0)})}re("gate",{normalize:Eh,build:n=>wh(n),frontZ:0,camera:{walled:!1},context:(n,t)=>Df(n,t)});function Th(n){let t=n[Ct]?n:Ah(n),e=or(t);if(t.mounting==="beam"&&t.support){let{post:i,beam:s}=t.support,r=t.width,o=t.height;e.materials.support={color:"#383e42",finish:"satin"};let a=l=>e.root.children.push(l);for(let l of[-1,1])a(it(`support.post${l}`,l*(r/2+i)-i/2+(l<0,0),0,-i/2,l*(r/2+i)+i/2,o,i/2,"support","support"));a(it("support.beam",-r/2-2*i,o,-s[1]/2,r/2+2*i,o+s[0],s[1]/2,"support","support"))}return e}var tb=n=>Object.defineProperty(n,Ct,{value:!0}),eb=["external","renovation","integrated"],nb=["facade","reveal","beam"],ib=["crank","motor","solar"],sb={hex:"#7e858a",finish:"textured"},Pa=120,Ch=190,Rh=140,rb=n=>!!n&&n.posts!==void 0&&n.depth!==void 0;function Ah(n,t){Jt(n.type);let e=rb(t),i=lr(n,"screen",{kinds:eb,defKind:"external",mountings:nb,minBox:60,defShape:"square",defMounting:s=>e?"beam":s==="renovation"?"reveal":"facade"});return tb({type:n.type,product:"screen",standalone:!t,width:ot(n.width??(e?t.width-2*Pa:t?.width),"screen.width",{min:300,max:6e3}),height:ot(n.height??(e?t.height-Ch:t?.height),"screen.height",{min:300,max:4e3}),...i,fabricColor:Mt(n.fabricColor,sb),openness:ot(n.openness,"screen.openness",{min:0,max:100,def:5}),finalRailColor:Mt(n.finalRailColor??n.guideColor,Hn),operation:dt(n.operation,"screen.operation",ib,"motor"),operationSide:dt(n.operationSide,"screen.operationSide",Ta,"right"),guideColor:Mt(n.guideColor,Hn),sill:ot(t?.sill??n.sill,"screen.sill",{min:0,max:3e3,def:0}),support:e?null:{post:Pa,beam:[Ch,Rh]}})}re("screen",{normalize:Ah,build:n=>Th(n),frontZ:0,camera:{walled:!0},needsContext:!0,fit:n=>as(n).fit,anchor:(n,t,e,i)=>e==="pergola"&&n.mounting==="beam"?[0,0,i==="back"?-t.depth/2+Rh/2:t.depth/2-Rh/2]:null,context:(n,t,e,i={})=>n.mounting==="beam"?Ke("terrace","screen",{width:n.width+2*Pa,depth:Pa,height:n.height+Ch,posts:2},t,e,{...i,walls:[]}):Ke("wall","screen",n,t,e,{...i,...as(n).fit.context(e,!1)})});function Ih(n){return or(n[Ct]?n:Ph(n))}var ob=n=>Object.defineProperty(n,Ct,{value:!0}),ab=["cassette","none"],lb=["reveal","sash"],Lf={hex:"#d9d4c7",finish:"textured"},cb=25-qr.pvc.frameD;function Ph(n,t){Jt(n.type);let e=lr(n,"blind",{kinds:ab,defKind:"cassette",mountings:lb,minBox:30,defMounting:()=>"reveal"});return ob({type:n.type,product:"blind",width:ot(n.width??t?.width,"blind.width",{min:300,max:3e3}),height:ot(n.height??t?.height,"blind.height",{min:300,max:3500}),...e,fabricColor:Mt(n.fabricColor,Lf),openness:ot(n.openness,"blind.openness",{min:0,max:100,def:0}),finalRailColor:Mt(n.finalRailColor??n.fabricColor,Lf),guides:!!n.guides,parentMaterial:t?.material??"pvc",sill:ot(t?.sill??n.sill,"blind.sill",{min:0,max:3e3,def:900})})}re("blind",{normalize:Ph,build:n=>Ih(n),frontZ:cb,camera:{walled:!0},needsContext:!0,anchor:(n,t,e)=>e==="window"?[0,0,25-qr[t.material??"pvc"].frameD]:null,context:(n,t,e,i={})=>Ke("wall","blind",n,t,20,{...i,window:{z:0,w:n.width,h:n.height}})});var At=18;function yn(n,t,e,i={}){return n.add(t,e,{...e.finish==="gloss"?{clearcoat:.9}:{},...i}),t}function hb(n){let t=parseInt(n.slice(1),16),e=[t>>16&255,t>>8&255,t&255],i=Math.max(...e),s=Math.min(...e),r=i?(i-s)/i:0,o=(e[0]+e[1]+e[2])/765;return r<.12&&o>.3&&o<.72?"concrete":"quartz"}function Da(n,t,e,i={}){let s=e.finish==="textured"?hb(e.hex):void 0;return n.add(t,e,{...e.finish==="gloss"?{clearcoat:1}:{},...s?{tex:s,rough:.45}:{},...i}),t}function Ii(n){n.add("inox",{hex:"#c9ccd0",finish:"satin"},{metal:!0,tex:"brushed",rough:.38}),n.add("chrome",{hex:"#e4e7ea",finish:"gloss"},{metal:!0,rough:.12,envIntensity:2.2}),n.add("blackmetal",{hex:"#22252a",finish:"satin"},{metal:!0,rough:.5}),n.add("mirror",{hex:"#ffffff",finish:"gloss"},{tex:"mirror",metalness:.85,rough:.04,envIntensity:3.4}),n.add("dark",{hex:"#17191b",finish:"matt"}),n.add("led",{hex:"#fff1d2",finish:"matt"},{emissive:!0})}function Vn(n,t,e,i,s,{vertical:r=!1,L:o=160,mat:a="inox"}={}){if(n==="gola")return[];if(n==="knob")return[ft(`${t}.stem`,{radius:5,height:16,axis:"z",segments:16},[e,i,s+8],a,"handle"),ft(`${t}.knob`,{radius:16,height:14,axis:"z",segments:28},[e,i,s+22],a,"handle")];let l=r?"y":"x",c=o/2-16,h=p=>ft(`${t}.post${p}`,{radius:4,height:24,axis:"z",segments:12},r?[e,i+p*c,s+12]:[e+p*c,i,s+12],a,"handle");return[ft(`${t}.bar`,{radius:6,height:o,axis:l,segments:20},[e,i,s+28],a,"handle"),h(-1),h(1)]}function Jr(n,t,e,i,s,r,o,a="front"){return it(n,t,e,r-At,i,s,r,o,a)}function La(n,t,e,i,{tall:s=!1,mat:r="chrome"}={}){let o=s?240:120,a=s?170:105;return[ft(`${n}.base`,{radius:22,height:10,axis:"y",segments:28},[t,e+5,i],r,"tap"),ft(`${n}.body`,{radius:s?14:17,height:o,axis:"y",segments:24},[t,e+o/2,i],r,"tap"),Ve(`${n}.elbow`,[s?13:12,s?13:12,s?13:12],[t,e+o,i],r,"tap"),ft(`${n}.spout`,{radius:s?10:11,height:a,axis:"z",segments:20},[t,e+o,i+a/2],r,"tap"),ft(`${n}.tip`,{radius:s?10:11,height:s?70:24,axis:"y",segments:20},[t,e+o-(s?35:12),i+a],r,"tap"),q(`${n}.lever`,[48,9,11],[t+30,e+o*.55,i],r,"tap")]}function Na(n,t,e,i,s,r,o,a,l,c){if(!a.length)return[it(n,t,r,i,e,r+o,s,l,c)];let h=[],p=[...a].sort((x,m)=>x.x0-m.x0),d=Math.min(...p.map(x=>x.z0)),f=Math.max(...p.map(x=>x.z1));d>i&&h.push(it(`${n}.back`,t,r,i,e,r+o,d,l,c)),s>f&&h.push(it(`${n}.front`,t,r,f,e,r+o,s,l,c));let g=t;return p.forEach((x,m)=>{x.x0>g&&h.push(it(`${n}.part${m}`,g,r,d,x.x0,r+o,f,l,c)),g=x.x1}),e>g&&h.push(it(`${n}.part${p.length}`,g,r,d,e,r+o,f,l,c)),h}function Nf(n,t,e,i){let s=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,o=e-i,a=3;return[it(`${n}.floor`,t.x0,o,t.z0,t.x1,o+a,t.z1,"inox","sink"),it(`${n}.wallL`,t.x0,o,t.z0,t.x0+a,e-1,t.z1,"inox","sink"),it(`${n}.wallR`,t.x1-a,o,t.z0,t.x1,e-1,t.z1,"inox","sink"),it(`${n}.wallB`,t.x0,o,t.z0,t.x1,e-1,t.z0+a,"inox","sink"),it(`${n}.wallF`,t.x0,o,t.z1-a,t.x1,e-1,t.z1,"inox","sink"),ft(`${n}.drain`,{radius:22,height:2,axis:"y",segments:24},[s,o+a+1,r],"dark","sink"),it(`${n}.rimL`,t.x0-14,e,t.z0-14,t.x0,e+2,t.z1+14,"inox","sink"),it(`${n}.rimR`,t.x1,e,t.z0-14,t.x1+14,e+2,t.z1+14,"inox","sink"),it(`${n}.rimB`,t.x0,e,t.z0-14,t.x1,e+2,t.z0,"inox","sink"),it(`${n}.rimF`,t.x0,e,t.z1,t.x1,e+2,t.z1+14,"inox","sink")]}var ub={"kitchen-base":{tex:"tile",hex:"#d3cdc1",finish:"satin",tileMM:900},vanity:{tex:"tile",hex:"#b9bdbf",finish:"satin",tileMM:900},wardrobe:{tex:"parquet",hex:"#e2c595",finish:"satin"},"desk-bench":{tex:"concrete",hex:"#b7bbbc",finish:"matt"}};function Uf(n,t,e={}){let i=new Ht,s=n.kind,r=ub[s],o=s!=="desk-bench";i.add("floor",{hex:e.floorColor??r.hex,finish:r.finish},{tex:r.tex,...r.tileMM?{tileMM:r.tileMM}:{}});let a=e.wallColor??"#ece9e3";s==="vanity"?i.add("wall",{hex:e.wallColor??"#e4e6e5",finish:"gloss"},{tex:"tile",tileMM:900,clearcoat:.5}):i.add("wall",{hex:a,finish:"matt"}),i.add("skirting",{hex:"#f4f3ef",finish:"satin"}),i.add("splash",{hex:"#efede7",finish:"gloss"},{tex:"tile",tileMM:560,clearcoat:.6}),i.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.3});let l=t.min[0]-2400,c=t.max[0]+2400,h=o?-200:t.min[2]-2400,p=t.max[2]+2600,d=[it("floor",l,-30,h,c,0,p,"floor","floor")];if(o){let x=Math.max(2600,t.max[1]+500);d.push(it("wall",l,0,-200,c,x,0,"wall","wall"));let m=-n.width/2,u=n.width/2;d.push(it("skirting.left",l,0,0,m,90,12,"skirting","skirting")),d.push(it("skirting.right",u,0,0,c,90,12,"skirting","skirting")),d.push(Ge("wall.contact",[c-l,500],[c-l-500,.01],[(l+c)/2,.8,40],"contact",{axis:"y"}))}if(s==="kitchen-base"&&n.worktop.present){let x=n.plinth+n.height+n.worktop.thickness;d.push(it("splashback",-n.width/2,x,0,n.width/2,x+560,12,"splash","splashback"))}let f=n.width,g=n.depth??600;return d.push(Ge("contact.furniture",[f+520,g+520],[f,g*.92],[0,.6,s==="desk-bench"?0:g/2],"contact",{axis:"y"})),{type:"context",materials:i.map,root:vt("context",[0,0,0],d),meta:{family:"furniture",kind:s}}}var ls=3,db=620;function Of(n){let{width:t,height:e,depth:i,plinth:s}=n,r=new Ht;yn(r,"carcass",n.carcass),yn(r,"front",n.front),r.add("plinth",{hex:"#2a2c2f",finish:"satin"}),Da(r,"worktop",n.worktop.color),Ii(r),r.add("gola",{hex:"#101214",finish:"matt"});let o=[],a=s+e,l=i,c=i-At;o.push(it("plinth",-t/2+At,0,40,t/2-At,s,l-60,"plinth","plinth")),o.push(it("side.left",-t/2,s,0,-t/2+At,a,c,"carcass","carcass")),o.push(it("side.right",t/2-At,s,0,t/2,a,c,"carcass","carcass")),o.push(it("bottom",-t/2+At,s,0,t/2-At,s+At,c,"carcass","carcass")),o.push(it("back",-t/2+At,s+At,0,t/2-At,a,8,"carcass","carcass")),o.push(it("rail.front",-t/2+At,a-60,c-60,t/2-At,a,c,"carcass","carcass")),o.push(it("rail.back",-t/2+At,a-60,8,t/2-At,a,70,"carcass","carcass"));let h=n.handle==="gola",p=s+ls,d=a-(h?30:ls),f=-t/2+1.5,g=t/2-1.5,x=[],m=[],u=0,b=0;if(n.layout==="drawers3"){let y=d-p-2*ls,C=d;for(let E of[y*.28,y*.36,y*.36])m.push([C-E,C]),C-=E+ls}else if(n.layout==="drawer_door"){let y=Math.min(190,(d-p)*.28);m.push([d-y,d]),x.push([p,d-y-ls])}else x.push([p,d]);x.forEach(([y,C],E)=>{let S=t<520?1:n.doors,R=(g-f-(S-1)*ls)/S;for(let M=0;M<S;M++){let _=f+M*(R+ls);o.push(Jr(`door${E}.${M}`,_,y,_+R,C,l,"front","door")),u++;let w=S===1||M===0?_+R-40:_+40;o.push(...Vn(n.handle,`handle.door${E}.${M}`,w,C-90,l,{vertical:!0,L:160}))}}),m.forEach(([y,C],E)=>{o.push(Jr(`drawer${E}`,f,y,g,C,l,"front","drawer")),b++;let S=n.handle==="knob"?(y+C)/2:C-36;o.push(...Vn(n.handle,`handle.drawer${E}`,0,S,l,{vertical:!1,L:Math.min(300,t*.5)}))}),h&&o.push(it("gola",-t/2+At,a-30,c-6,t/2-At,a-4,l-8,"gola","gola"));let v=!1;if(n.worktop.present){let y=n.worktop.thickness,C=[],E=null;if(n.worktop.sink){let S=Math.min(t-140,780);S>=260&&(E={x0:-S/2,x1:S/2,z0:170,z1:540},C.push(E),v=!0)}o.push(...Na("worktop",-t/2-2,t/2+2,0,db,a,y,C,"worktop","worktop")),E&&(o.push(...Nf("sink",E,a+y,180)),o.push(...La("tap",0,a+y,105,{tall:!0})))}return{materials:r.map,root:vt("kitchen-base",[0,0,0],o),meta:{kind:"kitchen-base",width:t,height:e,depth:i,plinth:s,layout:n.layout,doorCount:u,drawerCount:b,handle:n.handle,hasWorktop:n.worktop.present,hasSink:v,totalHeight:s+e+(n.worktop.present?n.worktop.thickness:0)}}}var Ua=3,fb=350,Dh=300;function Ff(n){let{width:t,height:e,depth:i}=n,s=new Ht;yn(s,"carcass",n.carcass),yn(s,"front",n.front),Da(s,"basin",n.basin.color),Ii(s),s.add("tap",n.taps.color,{metal:!0,rough:n.taps.color.finish==="gloss"?.14:.45,envIntensity:2}),s.add("gola",{hex:"#101214",finish:"matt"}),s.add("mirrorframe",{hex:"#d9dcde",finish:"satin"},{metal:!0,rough:.4});let r=[],o=n.mount==="wall"?fb:Dh,a=o+e,l=i,c=i-At;if(r.push(it("side.left",-t/2,o,0,-t/2+At,a,c,"carcass","carcass")),r.push(it("side.right",t/2-At,o,0,t/2,a,c,"carcass","carcass")),r.push(it("bottom",-t/2+At,o,0,t/2-At,o+At,c,"carcass","carcass")),r.push(it("back",-t/2+At,o+At,0,t/2-At,a,8,"carcass","carcass")),r.push(it("rail",-t/2+At,a-50,c-50,t/2-At,a,c,"carcass","carcass")),n.mount==="floor")for(let M of[-1,1])for(let _ of[0,1])r.push(ft(`leg${M}${_}`,{radius:17,radiusEnd:12,height:Dh,axis:"y",segments:16},[M*(t/2-60),Dh/2,_?c-60:60],"blackmetal","leg"));let h=n.handle==="gola",p=o+Ua,d=a-(h?30:Ua),f=n.drawers,g=(d-p-(f-1)*Ua)/f;for(let M=0;M<f;M++){let _=d-(M+1)*g-M*Ua,w=_+g;r.push(Jr(`drawer${M}`,-t/2+1.5,_,t/2-1.5,w,l,"front","drawer")),r.push(...Vn(n.handle,`handle.drawer${M}`,0,n.handle==="knob"?(_+w)/2:w-36,l,{L:Math.min(320,t*.45)}))}h&&r.push(it("gola",-t/2+At,a-30,c-6,t/2-At,a-4,l-8,"gola","gola"));let x={ceramic:70,solid:40,none:20}[n.basin.kind],m=a,u=[],b=Math.min(480,(t-120)/n.basin.count-60),v=n.basin.count===1?[0]:[-t/4,t/4];if(n.basin.kind!=="none"&&b>=200)for(let M of v)u.push({x0:M-b/2,x1:M+b/2,z0:125,z1:i-40});let y=6;r.push(...Na("top",-t/2-y,t/2+y,0,i+y,m,x,u,"basin","top"));for(let[M,_]of u.entries()){let w=m+x-Math.min(x-6,62),I=4;r.push(it(`bowl${M}.floor`,_.x0,w,_.z0,_.x1,w+I,_.z1,"basin","basin")),r.push(it(`bowl${M}.wallL`,_.x0,w,_.z0,_.x0+I,m+x-1,_.z1,"basin","basin")),r.push(it(`bowl${M}.wallR`,_.x1-I,w,_.z0,_.x1,m+x-1,_.z1,"basin","basin")),r.push(it(`bowl${M}.wallB`,_.x0,w,_.z0,_.x1,m+x-1,_.z0+I,"basin","basin")),r.push(it(`bowl${M}.wallF`,_.x0,w,_.z1-I,_.x1,m+x-1,_.z1,"basin","basin")),r.push(ft(`bowl${M}.drain`,{radius:20,height:2,axis:"y",segments:24},[(_.x0+_.x1)/2,w+I+1,(_.z0+_.z1)/2],"chrome","basin"))}let C=m+x,E=n.taps.count===0?[]:n.taps.count===v.length?v:n.taps.count===1?[0]:[-t/4,t/4];E.forEach((M,_)=>r.push(...La(`tap${_}`,M,C,70,{tall:!1,mat:"tap"})));let S=n.mirror,R=null;if(S.kind!=="none"){let M=C+260,_=S.width,w=S.height;S.kind==="mirror"?(S.led&&r.push(it("mirror.glow",-_/2-14,M-14,1,_/2+14,M+w+14,7,"led","led")),r.push(it("mirror",-_/2,M,7,_/2,M+w,13,"mirror","mirror"))):(r.push(it("cabinet.body",-_/2,M,0,_/2,M+w,124,"carcass","cabinet")),r.push(it("cabinet.door.left",-_/2,M+1,124,-1.5,M+w-1,140,"mirror","mirror")),r.push(it("cabinet.door.right",1.5,M+1,124,_/2,M+w-1,140,"mirror","mirror")),r.push(it("cabinet.frame.top",-_/2-6,M+w,0,_/2+6,M+w+6,142,"mirrorframe","cabinet")),r.push(it("cabinet.frame.bottom",-_/2-6,M-6,0,_/2+6,M,142,"mirrorframe","cabinet")),S.led&&r.push(it("cabinet.led",-_/2+30,M-12,100,_/2-30,M-6,120,"led","led"))),R=M+w,S.led&&r.push(sr("mirror.light",[0,M+w/2,450],"#ffe2b0",.7,2500))}return{materials:s.map,root:vt("vanity",[0,0,0],r),meta:{kind:"vanity",width:t,height:e,depth:i,mount:n.mount,drawerCount:f,handle:n.handle,basinKind:n.basin.kind,basinCount:u.length,tapCount:E.length,mirror:S.kind,mirrorLed:S.kind!=="none"&&S.led,bottomY:o,topY:C,mirrorTopY:R}}}var cs=25,Lh=50;function Bf(n){let{deskWidth:t,deskDepth:e,height:i}=n,s=n.seats/2,r=t*s,o=new Ht;yn(o,"top",n.top),o.add("frame",n.frame,{metal:!0,rough:.5}),yn(o,"pedestal",n.pedestal),o.add("screen",n.screens.color,{tex:"fabric"}),o.add("socket",{hex:"#eceae4",finish:"satin"}),Ii(o),o.add("rubber",{hex:"#17191b",finish:"matt"});let a=[],l=0,c=0,h=0,p=n.pedestals;for(let f=0;f<n.seats;f++){let g=n.desks[f];if(!g.present)continue;l++;let x=Math.floor(f/2),m=f%2===0?1:-1,u=-r/2+x*t,b=u+t,v=(u+b)/2,y=m>0?2:-e,C=m>0?e:-2;a.push(it(`desk${f}.top`,u+1,i-cs,y,b-1,i,C,"top","top"));for(let E of[-1,1]){let S=E<0?u+60:b-60;a.push(q(`desk${f}.leg${E}`,[n.electric?70:Lh,i-cs,n.electric?70:Lh],[S,(i-cs)/2,m*(e-70)],"frame","leg")),a.push(q(`desk${f}.foot${E}`,[Lh+20,8,420],[S,4,m*(e-70-150)],"frame","leg"))}if(n.electric&&a.push(q(`desk${f}.keypad`,[90,8,40],[v+t*.3,i-cs-4,m*(e-40)],"dark","keypad")),a.push(q(`desk${f}.beam`,[t-120,40,20],[v,i-cs-20,m*(e-70)],"frame","beam")),g.power){c++,a.push(q(`desk${f}.power`,[150,18,70],[v+t*.22,i+9,m*160],"socket","power"));for(let E of[-1,1])a.push(q(`desk${f}.socket${E}`,[34,2,34],[v+t*.22+E*40,i+18.5,m*160],"dark","power"))}if(h<p){h++;let E=400,S=500,R=i-cs-60-12,M=b-140-E/2,_=m*(e*.5+30);a.push(q(`ped${f}.body`,[E,R,S],[M,60+R/2,_],"pedestal","pedestal"));let w=_+m*(S/2);for(let I=0;I<3;I++){let P=(R-12)/3,L=63+I*(P+3)+P/2;a.push(q(`ped${f}.drawer${I}`,[E-6,P,18],[M,L,w+m*9],"pedestal","drawer")),a.push(...Vn("bar",`ped${f}.handle${I}`,M,L+P/2-22,0,{L:150}).map(U=>pb(U,w+m*18,m)))}for(let I of[-1,1])for(let P of[-1,1])a.push(ft(`ped${f}.castor${I}${P}`,{radius:22,height:14,axis:"x",segments:16},[M+I*(E/2-40),28,_+P*(S/2-50)],"rubber","castor"))}}l&&a.push(q("spine",[r-4,60,70],[0,i-cs-40,0],"frame","beam"));let d=n.screens;for(let f=0;f<d.count;f++){let g=-r/2+(f+.5)/d.count*r,x=Math.min(t-100,r/d.count-140);a.push(q(`screen${f}`,[x,d.height,40],[g,i+d.height/2,0],"screen","screen"));for(let m of[-1,1])a.push(q(`screen${f}.clamp${m}`,[60,90,60],[g+m*(x/2-90),i+30,0],"frame","clamp"))}return{materials:o.map,root:vt("desk-bench",[0,0,0],a),meta:{kind:"desk-bench",seats:n.seats,width:r,depth:2*e,height:i,deskCount:l,powerCount:c,screenCount:d.count,pedestalCount:h,electric:n.electric}}}function pb(n,t,e){let i=[...n.position];return i[2]=t+e*i[2],{...n,position:i}}var Pi=70,Kr=3,kf=["#3c4a5c","#8a6f5a","#c9c3b5","#5b6b57","#7a3f45","#2b2d31"],zf=[820,760,1180,900,700];function Hf(n){let{width:t,height:e,depth:i}=n,s=new Ht;yn(s,"carcass",n.carcass),yn(s,"door",n.door),s.add("plinth",{hex:"#2a2c2f",finish:"satin"}),s.add("aluminium",{hex:"#bfc3c6",finish:"satin"},{metal:!0,rough:.4}),s.add("backpanel",{hex:n.carcass.hex,finish:"matt"}),s.add("rail",{hex:"#c9ccd0",finish:"satin"},{metal:!0,tex:"brushed",rough:.35}),kf.forEach((u,b)=>s.add(`garment${b}`,{hex:u,finish:"matt"},{tex:"fabric"})),Ii(s);let r=[],o=n.doors==="hinged",a=o?i-At:i,l=t-2*At;r.push(it("plinth",-t/2+At,0,30,t/2-At,Pi,a-30,"plinth","plinth")),r.push(it("side.left",-t/2,Pi,0,-t/2+At,e,a,"carcass","carcass")),r.push(it("side.right",t/2-At,Pi,0,t/2,e,a,"carcass","carcass")),r.push(it("top",-t/2+At,e-At,0,t/2-At,e,a,"carcass","carcass")),r.push(it("bottom",-t/2+At,Pi,0,t/2-At,Pi+At,a,"carcass","carcass")),r.push(it("back",-t/2+At,Pi+At,0,t/2-At,e-At,8,"backpanel","carcass"));let c=n.bays.map(u=>u.kind).filter(u=>u!=="none");c.length||c.push("shelves");let h=c.length,p=(l-(h-1)*At)/h,d=Pi+At,f=e-At,g=o?a:n.doors==="sliding"?i-90:a,x={shelves:0,hanging:0,drawers:0,garments:0};c.forEach((u,b)=>{let v=-t/2+At+b*(p+At),y=v+p,C=(v+y)/2;b<h-1&&r.push(it(`partition${b}`,y,d,0,y+At,f,g,"carcass","carcass"));let E=(S,R)=>{x.shelves++,r.push(it(S,v,R,8,y,R+16,g-6,"carcass","shelf"))};if(u==="shelves"){let S=Math.max(2,Math.round((f-d)/340)-1);for(let R=1;R<=S;R++)E(`bay${b}.shelf${R}`,d+R*(f-d)/(S+1))}else if(u==="hanging"){x.hanging++;let S=f-268;E(`bay${b}.shelf.top`,S);let R=S-70;r.push(ft(`bay${b}.rail`,{radius:12,height:p-4,axis:"x",segments:20},[C,R,g/2],"rail","rail"));let M=Math.min(420,g-80),_=Math.min(14,Math.floor((p-90)/52));for(let w=0;w<_;w++){let I=v+45+(p-90)*(w+.5)/_,P=(w*3+b)%kf.length,L=Math.min(zf[(w*2+b)%zf.length],R-45-(d+25));r.push(ft(`bay${b}.hook${w}`,{radius:2.5,height:40,axis:"y",segments:8},[I,R-10,g/2],"rail","hanger")),r.push(q(`bay${b}.hanger${w}`,[3,5,M-20],[I,R-44,g/2],"rail","hanger")),r.push(q(`bay${b}.garment${w}`,[22+w%3*6,L,M-20],[I,R-48-L/2,g/2],`garment${P}`,"garment")),x.garments++}}else{let R=Math.max(2,Math.min(5,Math.floor((f-d)*.5/(200+Kr))));for(let _=0;_<R;_++){let w=d+2+_*(200+Kr);r.push(it(`bay${b}.drawer${_}`,v+2,w,g-At,y-2,w+200,g,"carcass","drawer")),r.push(...Vn("bar",`bay${b}.handle${_}`,C,w+200-34,g,{L:Math.min(220,p*.45)})),x.drawers++}let M=d+R*(200+Kr)+6;for(let _=1;_<=2;_++)E(`bay${b}.shelf${_}`,M+_*(f-M)/3)}n.led&&(r.push(it(`bay${b}.led`,v+10,f-6,Math.max(20,g-90),y-10,f,Math.max(40,g-70),"led","led")),r.push(sr(`bay${b}.light`,[C,f-120,g-160],"#ffe2b0",.45,2200)))});let m=0;if(o){let u=h*2,b=(l+2*At-3-(u-1)*Kr)/u;for(let v=0;v<u;v++){let y=-t/2+1.5+v*(b+Kr),C=it(`door${v}`,y,Pi+2,a,y+b,e-2,i,"door","door");r.push(n.mirrorDoors?ns(C,{"+z":"mirror"}):C),r.push(...Vn("bar",`handle.door${v}`,v%2===0?y+b-36:y+36,1050,i,{vertical:!0,L:280})),m++}}else if(n.doors==="sliding"){m=l<2300?2:3;let u=40,b=(l+(m-1)*u)/m;r.push(it("track.top",-l/2,e-At-30,i-58,l/2,e-At,i-2,"aluminium","track")),r.push(it("track.bottom",-l/2,d,i-58,l/2,d+14,i-2,"aluminium","track"));let v=d+10,y=e-At-22;for(let C=0;C<m;C++){let E=-l/2+C*(b-u),S=E+b,R=C%2===0?i-4:i-30,M=R-20,_=24;r.push(it(`leaf${C}.stile.left`,E,v,M,E+_,y,R,"aluminium","leaf")),r.push(it(`leaf${C}.stile.right`,S-_,v,M,S,y,R,"aluminium","leaf")),r.push(it(`leaf${C}.rail.top`,E+_,y-_,M,S-_,y,R,"aluminium","leaf")),r.push(it(`leaf${C}.rail.bottom`,E+_,v,M,S-_,v+_,R,"aluminium","leaf"));let w=it(`leaf${C}.panel`,E+_,v+_,M+3,S-_,y-_,R-3,"door","door");r.push(n.mirrorDoors?ns(w,{"+z":"mirror"}):w)}}return{materials:s.map,root:vt("wardrobe",[0,0,0],r),meta:{kind:"wardrobe",width:t,height:e,depth:i,bayCount:h,bays:c,doors:n.doors,doorLeaves:m,shelfCount:x.shelves,hangingRails:x.hanging,drawerCount:x.drawers,garmentCount:x.garments,mirrorDoors:n.mirrorDoors&&n.doors!=="none",led:n.led}}}var mb={"kitchen-base":Of,vanity:Ff,"desk-bench":Bf,wardrobe:Hf};function Vf(n){let t=n[Ct]?n:Nh(n);return{type:t.type,...mb[t.kind](t)}}var gb=n=>Object.defineProperty(n,Ct,{value:!0}),Gf=["kitchen-base","vanity","desk-bench","wardrobe"],$f=["bar","knob","gola"],Xf={hex:"#f1f0ea",finish:"matt"},qf={hex:"#c9a26b",finish:"wood"},xb={hex:"#8d9094",finish:"textured"};function Di(n,t,e){if(n==null)return e;if(typeof n!="boolean")throw new qt(`${t} must be true or false, got ${JSON.stringify(n)}`);return n}function hs(n,t){if(n==null)return{};if(typeof n!="object"||Array.isArray(n))throw new qt(`${t} must be an object, got ${JSON.stringify(n)}`);return n}var Wf=(n,t,e)=>{let i=ot(n,t,e);if(!Number.isInteger(i))throw new qt(`${t} must be a whole number, got ${i}`);return i};function _b(n){let t=hs(n.worktop,"furniture.worktop"),e=dt(n.drawers,"furniture.drawers",[0,1,3],0),i=dt(n.layout,"furniture.layout",["doors","drawers3","drawer_door","sink"],e===3?"drawers3":e===1?"drawer_door":"doors"),s=Di(t.present,"furniture.worktop.present",!0);return{width:ot(n.width,"furniture.width",{min:300,max:1200}),height:ot(n.height,"furniture.height",{min:500,max:1e3,def:720}),depth:ot(n.depth,"furniture.depth",{min:300,max:800,def:560}),plinth:ot(n.plinth,"furniture.plinth",{min:50,max:250,def:100}),layout:i,doors:dt(n.doors,"furniture.doors",[1,2],1),carcass:Mt(n.carcassColor,Xf),front:Mt(n.frontColor,{hex:"#e8e6df",finish:"matt"}),handle:dt(n.handle,"furniture.handle",$f,"bar"),worktop:{present:s,thickness:ot(t.thickness,"furniture.worktop.thickness",{min:10,max:80,def:30}),color:Mt(t.color,xb),sink:Di(t.sink,"furniture.worktop.sink",i==="sink")}}}function yb(n){let t=hs(n.basin,"furniture.basin"),e=hs(n.mirror,"furniture.mirror"),i=hs(n.taps,"furniture.taps"),s=dt(t.kind,"furniture.basin.kind",["ceramic","solid","none"],"ceramic"),r=ot(n.width,"furniture.width",{min:400,max:2e3}),o=dt(e.kind,"furniture.mirror.kind",["none","mirror","cabinet"],"none");return{width:r,height:ot(n.height,"furniture.height",{min:200,max:900,def:500}),depth:ot(n.depth,"furniture.depth",{min:300,max:700,def:460}),mount:dt(n.mount,"furniture.mount",["wall","floor"],"wall"),drawers:dt(n.drawers,"furniture.drawers",[1,2],1),carcass:Mt(n.carcassColor,Xf),front:Mt(n.frontColor,qf),handle:dt(n.handle,"furniture.handle",$f,"bar"),basin:{kind:s,count:dt(t.count,"furniture.basin.count",[1,2],1),color:Mt(t.color,{hex:"#f6f6f4",finish:"gloss"})},mirror:{kind:o,width:o==="none"?0:e.width===0?Math.min(r,1400):ot(e.width,"furniture.mirror.width",{min:200,max:2400,def:Math.min(r,1400)}),height:o==="none"?0:e.height===0?700:ot(e.height,"furniture.mirror.height",{min:200,max:1400,def:700}),led:Di(e.led,"furniture.mirror.led",!1)},taps:{count:dt(i.count,"furniture.taps.count",[0,1,2],1),color:Mt(i.color,{hex:"#c9ccd0",finish:"gloss"})}}}function vb(n){let t=dt(n.seats,"furniture.seats",[2,4,6],4),e=hs(n.screens,"furniture.screens"),i=ot(n.deskWidth,"furniture.deskWidth",{min:800,max:2400,def:1400}),s=ot(n.deskDepth,"furniture.deskDepth",{min:400,max:1e3,def:700}),r=[];for(let o=0;o<6;o++){let a=Array.isArray(n.desks)?n.desks[o]:void 0,l=hs(a,`furniture.desks[${o}]`);r.push({present:o<t&&Di(l.present,`furniture.desks[${o}].present`,!0),power:Di(l.power,`furniture.desks[${o}].power`,!1)})}return{seats:t,deskWidth:i,deskDepth:s,width:i*(t/2),depth:2*s,height:ot(n.height,"furniture.height",{min:600,max:900,def:740}),top:Mt(n.topColor,qf),frame:Mt(n.frameColor,{hex:"#2b2e31",finish:"satin"}),desks:r,screens:{count:Wf(e.count,"furniture.screens.count",{min:0,max:3,def:0}),height:ot(e.height,"furniture.screens.height",{min:200,max:800,def:400}),color:Mt(e.color,{hex:"#5b7a8c",finish:"textured"})},electric:Di(n.electric,"furniture.electric",!1),pedestals:Wf(n.pedestals,"furniture.pedestals",{min:0,max:6,def:0}),pedestal:Mt(n.pedestalColor,{hex:"#e9e7e1",finish:"matt"})}}var bb=["none","shelves","hanging","drawers"];function Mb(n){let e=((Array.isArray(n.bays)?n.bays.slice(0,8):null)??[{kind:"hanging"},{kind:"shelves"},{kind:"drawers"},{kind:"hanging"}]).map((i,s)=>({kind:dt(hs(i,`furniture.bays[${s}]`).kind,`furniture.bays[${s}].kind`,bb,"shelves")}));return{width:ot(n.width,"furniture.width",{min:600,max:6e3}),height:ot(n.height,"furniture.height",{min:1500,max:3e3,def:2400}),depth:ot(n.depth,"furniture.depth",{min:300,max:800,def:600}),bays:e,doors:dt(n.doors,"furniture.doors",["none","sliding","hinged"],"none"),carcass:Mt(n.carcassColor,{hex:"#e6e3da",finish:"matt"}),door:Mt(n.doorColor,{hex:"#d9d6cd",finish:"satin"}),mirrorDoors:Di(n.mirrorDoors,"furniture.mirrorDoors",!1),led:Di(n.led,"furniture.led",!1)}}function Nh(n){let{subtype:t}=Jt(n.type);if(!Gf.includes(t))throw new qt(`furniture.type must be furniture/<${Gf.join(" | ")}>, got ${JSON.stringify(n.type)}`);let e={"kitchen-base":_b,vanity:yb,"desk-bench":vb,wardrobe:Mb}[t](n);return gb({type:n.type,kind:t,...e})}re("furniture",{normalize:Nh,build:n=>Vf(n),frontZ:0,camera:{walled:!1,interiorFront:!0},context:(n,t,e,i)=>Uf(n,t,i)});var jr=Math.PI/180,Sb={s:480,m:540,l:590},wb={city:{s:540,m:565,l:590},race:{s:520,m:545,l:570}},Eb={road:12,touring:20,studded:23},Tb={alu:{r:9,flat:1.15},carbon:{r:15,flat:.8}},Kt=(n,t,e=0)=>[n,t,e],Ee=(n,t)=>n.map((e,i)=>e+t[i]),Yf=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);function Ab(n){let t=n.usage==="race",e=n.outerDiameter/2,i=t?68:70,s=t?410:440,r=(t?73:72)*jr,o=(t?73:71)*jr,a=Sb[n.frameSize]+(t?10:0),l=t?110:130,c=Kt(0,e-i),h=Kt(-Math.sqrt(s*s-i*i),e),p=Kt(-a*Math.cos(r),c[1]+a*Math.sin(r)),d=Kt(p[0]+wb[n.usage][n.frameSize],p[1]),f=Kt(d[0]+l*Math.cos(o),d[1]-l*Math.sin(o)),g=Kt(f[0]+(f[1]-e)/Math.tan(o)+42,e),x=Kt(-Math.cos(o),Math.sin(o));return{R:e,drop:i,BB:c,RA:h,S:p,Ht:d,Hb:f,FA:g,up:x,sa:r,ha:o,race:t}}function Zf(n){let t=n[Ct]?n:Uh(n),e=Ab(t),{R:i,BB:s,RA:r,S:o,Ht:a,Hb:l,FA:c,up:h,sa:p,race:d}=e,f=new Ht;f.add("frame",t.color,{clearcoat:t.color.finish==="gloss"?.9:0}),f.add("alu",{hex:"#c6c9cc",finish:"satin"},{metal:!0,tex:"brushed",rough:.35}),f.add("spoke",{hex:"#d4d7da",finish:"satin"},{metal:!0,rough:.3}),f.add("rim",t.rim==="carbon"?{hex:"#16181b",finish:"gloss"}:{hex:"#c6c9cc",finish:"satin"},t.rim==="carbon"?{clearcoat:1,metalness:.25,rough:.3}:{metal:!0,rough:.28});let g=`tread-${t.tyre}`,x=Eb[t.tyre];f.add("tyre",{hex:"#1b1c1e",finish:"matt"},{tex:g,repeat:[Math.round(2*Math.PI*(i-x)/100),1],offset:[0,.5],rough:.85}),f.add("dark",{hex:"#1a1c1f",finish:"matt"}),f.add("chain",{hex:"#35383c",finish:"satin"},{metal:!0,rough:.5}),f.add("chainring",{hex:"#2e3135",finish:"satin"},{metal:!0,rough:.4}),f.add("grip",d?{hex:"#17181a",finish:"matt"}:{hex:"#5a3a28",finish:"satin"},{tex:"leather",repeat:[10,3]}),f.add("saddle",d?{hex:"#1c1d20",finish:"satin"}:{hex:"#4a2f22",finish:"satin"},{tex:"leather",repeat:[14,10]}),f.add("chrome",{hex:"#e4e7ea",finish:"gloss"},{metal:!0,rough:.12,envIntensity:2.2}),f.add("mudguard",t.color,{clearcoat:.6}),f.add("pannier",{hex:"#2d4458",finish:"matt"},{tex:"fabric"}),f.add("pannier2",{hex:"#223545",finish:"matt"},{tex:"fabric"}),f.add("lamp",{hex:"#fff4d8",finish:"matt"},{emissive:!0}),f.add("taillight",{hex:"#ff2a1f",finish:"matt"},{emissive:!0});let m=[],u=(z,H,K,$,ut="frame",X="frame")=>m.push(ve(z,H,K,$,X,ut,16));u("tube.seat",s,o,16),u("tube.top",Ee(o,Kt(-4,0)),a,17),u("tube.down",s,l,21),u("tube.head",l,a,23),m.push(Ve("bb.shell",[26,26,38],[s[0],s[1],0],"frame","frame"));for(let z of[-1,1])u(`stay.chain${z}`,Ee(s,Kt(0,0,z*40)),Ee(r,Kt(0,0,z*56)),9),u(`stay.seat${z}`,Ee(Yf(s,o,.9),Kt(0,0,z*20)),Ee(r,Kt(0,0,z*56)),7),m.push(Ve(`dropout.rear${z}`,[13,17,7],Ee(r,Kt(0,0,z*56)),"frame","frame"));let b=Ee(l,Kt(15*-h[0],15*-h[1]));for(let z of[-1,1]){let H=Ee(Yf(b,c,.55),Kt(12,0));u(`fork.upper${z}`,Ee(b,Kt(0,0,z*52)),Ee(H,Kt(0,0,z*52)),11),u(`fork.lower${z}`,Ee(H,Kt(0,0,z*52)),Ee(c,Kt(0,0,z*50)),8.5),m.push(Ve(`dropout.front${z}`,[12,15,7],Ee(c,Kt(0,0,z*50)),"frame","frame"))}m.push(q("fork.crown",[34,22,120],[b[0],b[1],0],"frame","frame"));let y=(z=>Ee(o,Kt(-Math.cos(p)*z,Math.sin(p)*z)))(d?150:130);u("seatpost",Ee(o,Kt(0,-10)),y,13.5,"seatpost","alu"),m.push(ve("seat.clamp",Ee(o,Kt(Math.cos(p)*8,-Math.sin(p)*8)),Ee(o,Kt(-Math.cos(p)*14,Math.sin(p)*14)),18,"dark","frame"));let C=y[1]+24;m.push(Ve("saddle.rear",d?[78,22,66]:[85,28,88],[y[0]-22,C,0],"saddle","saddle")),m.push(Ve("saddle.mid",d?[70,17,40]:[75,22,55],[y[0]+52,C-1,0],"saddle","saddle")),m.push(Ve("saddle.nose",d?[55,14,24]:[58,17,32],[y[0]+118,C-2,0],"saddle","saddle"));for(let z of[-1,1])m.push(ve(`saddle.rail${z}`,[y[0]-60,C-18,z*30],[y[0]+125,C-14,z*14],3.5,"dark","saddle"));let E=Ee(a,Kt(h[0]*(d?38:120),h[1]*(d?38:120)));u("steerer",Ee(a,Kt(h[0]*-2,h[1]*-2)),E,14,"stem","alu"),m.push(ve("headset",a,Ee(a,Kt(h[0]*14,h[1]*14)),27,"dark","headset"));let S=Ee(E,Kt(d?92:78,d?-6:8));m.push(ve("stem",E,S,13,"alu","stem"));let R=d?12:11;for(let z of[-1,1]){let H=d?[Kt(S[0],S[1],z*15),Kt(S[0],S[1],z*200),Kt(S[0]+82,S[1]-22,z*208),Kt(S[0]+104,S[1]-92,z*212),Kt(S[0]+62,S[1]-150,z*214),Kt(S[0]-22,S[1]-150,z*214)]:[Kt(S[0],S[1],z*12),Kt(S[0]+12,S[1]+6,z*200),Kt(S[0]-80,S[1]+24,z*285),Kt(S[0]-95,S[1]+26,z*345)],K=d?"grip":"chrome";for(let $=0;$<H.length-1;$++)m.push(ve(`bar${z}.${$}`,H[$],H[$+1],R,d||$===H.length-2?"grip":K,"handlebar")),m.push(Ve(`bar${z}.joint${$}`,[R,R,R],H[$+1],d?"grip":"chrome","handlebar"));if(d)m.push(Ve(`hood${z}`,[44,26,24],Ee(H[2],Kt(6,-6)),"grip","lever"));else{let $=H[3];m.push(ft(`grip${z}`,{radius:16,height:120,axis:"z",segments:20},[$[0],$[1],z*285],"grip","grip")),m.push(ve(`lever${z}`,[$[0]+8,$[1]-12,z*215],[$[0]+92,$[1]-34,z*222],5,"chrome","lever")),m.push(q(`lever.body${z}`,[30,22,26],[$[0]+4,$[1]-4,z*215],"dark","lever"))}}d||m.push(ft("bell",{radius:24,radiusEnd:14,height:18,axis:"y",segments:24},[S[0]-20,S[1]+28,-95],"chrome","bell"));let M=d?105:90,_=d?40:36;m.push(is("chainring",{radius:M-4,tube:4,axis:"z",segments:48,flat:1.2},[s[0],s[1],46],"chainring","chainring"));for(let z=0;z<5;z++){let H=z/5*2*Math.PI+.3;m.push(ve(`chainring.arm${z}`,[s[0],s[1],50],[s[0]+(M-8)*Math.cos(H),s[1]+(M-8)*Math.sin(H),48],3.5,"chainring","chainring",8))}m.push(ft("chainring.hub",{radius:24,height:8,axis:"z",segments:24},[s[0],s[1],50],"alu","chainring")),m.push(ft("bb.axle",{radius:11,height:130,axis:"z",segments:16},[s[0],s[1],0],"alu","bb"));let w=-28*jr,I=172;for(let z of[1,-1]){let H=Kt(s[0]+z*I*Math.cos(w),s[1]+z*I*Math.sin(w));m.push(ve(`crank${z}`,[s[0],s[1],z*64],[H[0],H[1],z*70],10,"alu","crank")),m.push(q(`pedal${z}`,[d?95:105,16,88],[H[0],H[1],z*120],"dark","pedal")),m.push(ft(`pedal.axle${z}`,{radius:5,height:56,axis:"z",segments:10},[H[0],H[1],z*98],"alu","pedal"))}m.push(ve("chain.top",[s[0],s[1]+M,46],[r[0],r[1]+_,46],3.2,"chain","chain")),m.push(ve("chain.bottom",[s[0],s[1]-M,46],[r[0],r[1]-_,46],3.2,"chain","chain"));let P=i>335?36:32,L=Tb[t.rim],U=i-2*x-L.r+4,N=(z,H,K)=>{let $=[];$.push(is(`${z}.tyre`,{radius:i-x,tube:x,axis:"z",segments:96},[0,0,0],"tyre","tyre")),$.push(is(`${z}.rim`,{radius:U,tube:L.r,axis:"z",segments:96,flat:L.flat},[0,0,0],"rim","rim")),$.push(ft(`${z}.hub`,{radius:15,height:74,axis:"z",segments:20},[0,0,0],"alu","hub"));for(let X of[-1,1])$.push(ft(`${z}.flange${X}`,{radius:27,height:5,axis:"z",segments:24},[0,0,X*33],"alu","hub"));$.push(ft(`${z}.axle`,{radius:6,height:128,axis:"z",segments:12},[0,0,0],"alu","hub")),K&&$.push(ft(`${z}.cassette`,{radius:_,radiusEnd:_*.55,height:34,axis:"z",segments:28},[0,0,46],"chain","cassette")),!K&&t.dynamo&&$.push(ft(`${z}.dynamo`,{radius:31,height:36,axis:"z",segments:24},[0,0,32],"dark","dynamo"));let ut=U-L.r+3;for(let X=0;X<P;X++){let j=X/P*2*Math.PI,at=X%2?1:-1,rt=j+at*.5;$.push(ve(`${z}.spoke${X}`,[ut*Math.cos(j),ut*Math.sin(j),0],[27*Math.cos(rt),27*Math.sin(rt),at*33],.9,"spoke","spoke",6))}if(t.mudguards){let[X,j]=K?[22,190]:[-4,150],at=24,rt=i+9;for(let bt=0;bt<at;bt++){let ht=(X+(bt+.5)/at*(j-X))*jr,Tt=rt*((j-X)/at)*jr*1.04;$.push(vt(`${z}.guard${bt}`,[0,0,0],[q(`${z}.guard${bt}.panel`,[2.5,Tt,54],[rt,0,0],"mudguard","mudguard")],[0,0,ht]))}}return vt(z,[H,i,0],$)};m.push(N("wheel.rear",r[0],!0)),m.push(N("wheel.front",c[0],!1));let F=2*i+38;if(t.panniers>0){let z=r[0]-70,H=r[0]+300;for(let $ of[-1,1])m.push(ve(`rack.rail${$}`,[z,F,$*60],[H,F,$*60],4.5,"alu","rack")),m.push(ve(`rack.strut.rear${$}`,[z+8,F,$*60],[r[0]-4,i,$*60],4,"alu","rack")),m.push(ve(`rack.strut.front${$}`,[H,F,$*60],[r[0]+4,i+20,$*60],4,"alu","rack"));for(let $=0;$<5;$++)m.push(q(`rack.slat${$}`,[14,5,136],[z+20+$*80,F+3,0],"alu","rack"));(t.panniers===2?[1,-1]:[1]).forEach($=>{let ut=r[0]+115,X=F-8-120,j=$*116;m.push(q(`pannier${$}`,[290,240,100],[ut,X,j],"pannier","pannier")),m.push(q(`pannier${$}.lid`,[296,70,106],[ut,X+120-32,j],"pannier2","pannier")),m.push(q(`pannier${$}.buckle`,[26,40,5],[ut+70,X+120-62,j+$*60],"chrome","pannier"))})}if(t.dynamo){let z=l[0]+62,H=l[1]-6;m.push(ft("headlight",{radius:30,height:56,axis:"x",segments:24},[z,H,0],"dark","headlight")),m.push(ft("headlight.lens",{radius:25,height:4,axis:"x",segments:24},[z+29,H,0],"lamp","led")),m.push(q("taillight",[14,38,30],[o[0]-30,o[1]+58,0],"taillight","led"))}let B=(r[0]+c[0])/2;return{materials:f.map,root:vt("bicycle",[-B,0,0],m),meta:{kind:"bicycle",frameSize:t.frameSize,wheelDiameter:t.wheelDiameter,wheelbase:Math.round(c[0]-r[0]),outerDiameter:t.outerDiameter,usage:t.usage,handlebar:d?"drop":"swept-back",mudguards:t.mudguards,panniers:t.panniers,rack:t.panniers>0,rim:t.rim,dynamo:t.dynamo,tyre:t.tyre,spokeCount:P*2}}}function Jf(n,t){let e=new Ht;e.add("floor",{hex:"#b9bcbd",finish:"matt"},{tex:"concrete"}),e.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.34});let i=t.min[0]-7e3,s=t.max[0]+7e3,r=t.min[2]-7e3,o=t.max[2]+7e3,a=(t.min[0]+t.max[0])/2,l=t.max[0]-t.min[0],c=[it("floor",i,-30,r,s,0,o,"floor","floor"),Ge("contact.bicycle",[l+400,400],[l*.85,40],[a,.6,0],"contact",{axis:"y"})];return{type:"context",materials:e.map,root:vt("context",[0,0,0],c),meta:{family:"bicycle"}}}var Cb=n=>Object.defineProperty(n,Ct,{value:!0});function Kf(n,t,e){if(n==null)return e;if(typeof n!="boolean")throw new qt(`${t} must be true or false, got ${JSON.stringify(n)}`);return n}function Uh(n){let{subtype:t}=Jt(n.type),e=dt(n.usage,"bicycle.usage",["city","race"],"city"),i=dt(n.wheelDiameter,"bicycle.wheelDiameter",[26,28],28);return Cb({type:n.type,subtype:t||"city",frameSize:dt(n.frameSize,"bicycle.frameSize",["s","m","l"],"m"),wheelDiameter:i,outerDiameter:i===26?660:700,color:Mt(n.color,{hex:"#2f6f8f",finish:"gloss"}),usage:e,mudguards:e==="city"&&Kf(n.mudguards,"bicycle.mudguards",!0),panniers:dt(n.panniers,"bicycle.panniers",[0,1,2],0),rim:dt(n.rim,"bicycle.rim",["alu","carbon"],"alu"),dynamo:Kf(n.dynamo,"bicycle.dynamo",!1),tyre:dt(n.tyre,"bicycle.tyre",["road","touring","studded"],e==="race"?"road":"touring")})}re("bicycle",{normalize:Uh,build:n=>Zf(n),frontZ:0,camera:{walled:!1,interiorFront:!0},context:(n,t)=>Jf(n,t)});var jf=40,us=5;function Qf(n){let t=n[Ct]?n:Oh(n),{width:e,height:i}=t,s=new Ht,r={woodgrain:"wood",sandgrain:"textured",smooth:t.exterior.finish==="wood"?"satin":t.exterior.finish}[t.panelFinish];s.add("ext",{hex:t.exterior.hex,finish:r},r==="gloss"?{clearcoat:.8}:{}),s.add("int",t.interior),s.add("rib",{hex:Je(t.exterior.hex,.84),finish:"satin"}),s.add("joint",{hex:"#23262a",finish:"matt"}),s.add("glass",{hex:"#8fa6b2",finish:"gloss"},{role:"glass",gloss:.6}),s.add("glassframe",{hex:Je(t.exterior.hex,.7),finish:"satin"}),s.add("metal",{hex:"#b4b8bc",finish:"satin"},{metal:!0,rough:.4});let o=[];s.add("none",{hex:"#000000",finish:"matt"},{invisible:!0}),o.push(q("bounds",[e,i,2],[0,i/2,us],"none","bounds"));let a=Math.max(3,Math.round(i/520)),l=i/a,c=t.open*i,h=t.windows,p=0;for(let f=0;f<a;f++){let g=(f+.5)*l+c,x=[];x.push(ns(q(`panel${f}.body`,[e-4,l-2,jf],[0,0,-jf/2+us+0],"ext","panel"),{"-z":"int"}));let m=us+.8;if(t.panelDesign==="ribbed"||t.panelDesign==="micro-ribbed"){let u=t.panelDesign==="ribbed"?5:16,b=t.panelDesign==="ribbed"?6:2.5;for(let v=0;v<u;v++)x.push(q(`panel${f}.rib${v}`,[e-10,b,2.2],[0,-l/2+(v+.5)*l/u,m],"rib","rib"))}else if(t.panelDesign==="cassette"){let u=Math.max(1,Math.round(e/850)),b=(e-120)/u;for(let v=0;v<u;v++){let y=-e/2+60+(v+.5)*b,C=34,E=l-110;x.push(q(`panel${f}.cell${v}.t`,[b-50,C/2,2.5],[y,E/2,m],"rib","rib")),x.push(q(`panel${f}.cell${v}.b`,[b-50,C/2,2.5],[y,-E/2,m],"rib","rib")),x.push(q(`panel${f}.cell${v}.l`,[C/2,E,2.5],[y-(b-50)/2,0,m],"rib","rib")),x.push(q(`panel${f}.cell${v}.r`,[C/2,E,2.5],[y+(b-50)/2,0,m],"rib","rib"))}}if(h&&a-f===h.row){let u=Math.min(520,(e-200)/h.count-60),b=Math.min(l*.5,220);for(let v=0;v<h.count;v++){let y=-e/2+(v+.5)/h.count*e;if(p++,h.shape==="round"){let C=Math.min(u,b*1.3)/2;x.push(ft(`panel${f}.window${v}.frame`,{radius:C+14,height:6,axis:"z",segments:32},[y,0,m+1],"glassframe","window")),x.push(ft(`panel${f}.window${v}`,{radius:C,height:8,axis:"z",segments:32},[y,0,m+2],"glass","glass"))}else x.push(q(`panel${f}.window${v}.frame`,[u+28,b+28,6],[y,0,m+1],"glassframe","window")),x.push(q(`panel${f}.window${v}`,[u,b,8],[y,0,m+2],"glass","glass")),h.shape==="arched"&&x.push(ft(`panel${f}.window${v}.arch`,{radius:u/2,height:8,axis:"z",segments:32},[y,b/2,m+2],"glass","glass"))}}g<=i+l/2?o.push(vt(`panel${f}`,[0,g,0],x)):o.push(vt(`panel${f}`,[0,i+40,us-(g-i)],x,[-Math.PI/2,0,0]))}if(t.open===0)for(let f=1;f<a;f++)o.push(q(`seal${f}`,[e-4,3,3],[0,f*l,us+.2],"joint","joint"));o.push(q("seal.bottom",[e-4,14,20],[0,7+c,us-10],"joint","joint"));let d=!1;if(t.wicket&&t.open===0&&e>=1900){d=!0;let f=Math.min(900,e*.4),g=Math.min(2e3,i-150),x=-e/2+90,m=x+f,u=5,b=us+1.5;o.push(it("wicket.left",x,0,b,x+u,g,b+3,"joint","wicket")),o.push(it("wicket.right",m-u,0,b,m,g,b+3,"joint","wicket")),o.push(it("wicket.top",x,g-u,b,m,g,b+3,"joint","wicket")),o.push(it("wicket.bottom",x-4,0,b-4,m+4,24,b+10,"metal","wicket")),o.push(ft("wicket.handle.plate",{radius:22,height:5,axis:"z",segments:20},[m-70,1e3,b+4],"metal","handle")),o.push(q("wicket.handle.lever",[120,18,14],[m-70-45,1e3,b+16],"metal","handle"));for(let v of[260,g/2,g-260])o.push(ft(`wicket.hinge${Math.round(v)}`,{radius:9,height:70,axis:"y",segments:12},[x+2,v,b+4],"metal","hinge"))}return{type:t.type,materials:s.map,root:vt("garage-door",[0,0,0],o),meta:{width:e,height:i,panelCount:a,panelDesign:t.panelDesign,panelFinish:t.panelFinish,windowCount:p,windowShape:h?.shape??null,wicket:d,open:t.open}}}var Rb=n=>Object.defineProperty(n,Ct,{value:!0}),Ib=["ribbed","cassette","smooth","micro-ribbed"],Pb=["woodgrain","smooth","sandgrain"],Db=["rectangular","round","arched"];function Oh(n){Jt(n.type);let t=n.windows&&typeof n.windows=="object"&&!Array.isArray(n.windows)?n.windows:null;if(n.windows!==void 0&&n.windows!==null&&!t)throw new qt(`garage-door.windows must be an object, got ${JSON.stringify(n.windows)}`);let e=t?ot(t.count,"garage-door.windows.count",{min:0,max:8,def:0}):0;if(!Number.isInteger(e))throw new qt(`garage-door.windows.count must be a whole number, got ${e}`);if(n.wicket!==void 0&&n.wicket!==null&&typeof n.wicket!="boolean")throw new qt(`garage-door.wicket must be true or false, got ${JSON.stringify(n.wicket)}`);return Rb({type:n.type,width:ot(n.width,"garage-door.width",{min:1e3,max:7e3}),height:ot(n.height,"garage-door.height",{min:1500,max:4e3}),panelDesign:dt(n.panelDesign,"garage-door.panelDesign",Ib,"ribbed"),panelFinish:dt(n.panelFinish,"garage-door.panelFinish",Pb,"smooth"),exterior:Mt(n.exteriorColor,{hex:"#e9e8e2",finish:"satin"}),interior:Mt(n.interiorColor,{hex:"#f1f0ea",finish:"satin"}),windows:e>0?{count:e,row:ot(t.row,"garage-door.windows.row",{min:1,max:8,def:1}),shape:dt(t.shape,"garage-door.windows.shape",Db,"rectangular")}:null,wicket:n.wicket===!0,open:ot(n.open,"garage-door.open",{min:0,max:1,def:0}),sill:0})}re("garage-door",{normalize:Oh,build:n=>Qf(n),frontZ:20,camera:{walled:!0},needsContext:!0,context:"wall-void"});var hr=28,tp=6+hr/2,Lb=170*Math.PI/180;function ep(n){let t=n[Ct]?n:Fh(n),{width:e,height:i,leaves:s}=t,r=new Ht;r.add("leaf",t.color),r.add("bar",{hex:Je(t.color.hex,.94),finish:t.color.finish}),r.add("gap",{hex:Je(t.color.hex,.55),finish:"matt"}),r.add("hardware",{hex:"#2d3033",finish:"satin"},{metal:!0,rough:.5}),r.add("none",{hex:"#000000",finish:"matt"},{invisible:!0});let o=[q("bounds",[e,i,2],[0,i/2,tp],"none","bounds")],a=Math.min(e*.22,i*.2),l=g=>t.topShape==="arched"?i-a+a*Math.sqrt(Math.max(0,1-(g/(e/2))**2)):t.topShape==="sloping"?i-a*(g+e/2)/e:i,c=3,h=(e-(s-1)*c)/s,p=t.open*Lb,d=0,f=0;for(let g=0;g<s;g++){let x=s===1||g<s/2,m=-e/2+g*(h+c),u=s===1||x?-e/2:e/2,b=s<=2||g===0||g===s-1,v=[],y=(P,L)=>{let U=Math.min(P,L),N=Math.max(P,L);return[(U+N)/2-u,N-U]},C=(P,L,U,N,F,B,z)=>{let[H,K]=y(L,U);v.push(q(P,[Math.max(K,.5),F-N,hr],[H,(N+F)/2,0],B,z))},E=m,S=m+h,R=Math.min(l(E),l(S),l((E+S)/2)),M=t.panelStyle,_=70,w=M==="mixed"?Math.round(R*.42):0;if(M==="solid")C(`leaf${g}.panel`,E,S,0,R,"leaf","panel");else if(M==="boarded"||M==="mixed"){let P=t.topShape==="straight"?105:52,L=Math.max(2,Math.round(h/P)),U=h/L,N=M==="mixed"?w:R;for(let F=0;F<L;F++)C(`leaf${g}.board${F}`,E+F*U+.8,E+(F+1)*U-.8,0,N,"leaf","board"),d++}if(M.startsWith("louvred")||M==="mixed"){let P=M==="mixed"?w:0,L=R,U=70;C(`leaf${g}.stile.a`,E,E+_,P,L,"leaf","frame"),C(`leaf${g}.stile.b`,S-_,S,P,L,"leaf","frame"),C(`leaf${g}.rail.top`,E+_,S-_,L-U,L,"leaf","frame"),C(`leaf${g}.rail.bottom`,E+_,S-_,P,P+U,"leaf","frame");let N=P+U,F=L-U,z=Math.max(1,Math.floor((F-N)/46)),[H,K]=y(E+_,S-_);for(let $=0;$<z;$++){let ut=N+($+.5)*((F-N)/z);v.push(vt(`leaf${g}.louvre${$}`,[H,ut,0],[q(`leaf${g}.louvre${$}.blade`,[K,3,56],[0,0,0],"leaf","louvre")],[-35*Math.PI/180,0,0])),f++}M==="louvred-adjustable"&&v.push(ft(`leaf${g}.rod`,{radius:4,height:F-N,axis:"y",segments:10},[H,(N+F)/2,hr/2+4],"hardware","rod"))}if(t.topShape!=="straight"){let L=Math.ceil(h/9);for(let U=0;U<L;U++){let N=E+U*(h/L),F=E+(U+1)*(h/L),B=l((N+F)/2);B>R+.5&&C(`leaf${g}.cap${U}`,N+.3,F-.3,R,B,"leaf","cap")}}if(t.bar!=="none"){let P=-hr/2-5,L=Math.max(120,R*.1),U=R-Math.max(120,R*.1),[N,F]=y(E+20,S-20);if(v.push(q(`leaf${g}.bar.low`,[F,90,10],[N,L,P],"bar","bar")),v.push(q(`leaf${g}.bar.high`,[F,90,10],[N,U,P],"bar","bar")),t.bar==="z"){let B=h-40,z=U-L,H=Math.hypot(B,z),K=(E+S)/2-u,$=Math.atan2(z,B);v.push(vt(`leaf${g}.bar.brace`,[K,(L+U)/2,P],[q(`leaf${g}.bar.brace.b`,[H,90,10],[0,0,0],"bar","bar")],[0,0,x?$:-$]))}}if(b){let P=x?1:-1;for(let L of[R*.12,R*.5,R*.88])v.push(ft(`leaf${g}.pintle${Math.round(L)}`,{radius:8,height:80,axis:"y",segments:12},[0,L,hr/2+3],"hardware","hinge")),v.push(q(`leaf${g}.strap${Math.round(L)}`,[Math.min(260,h*.5),38,4],[P*Math.min(130,h*.25),L,hr/2+2],"hardware","hinge"))}let I=b?p:0;o.push(vt(`leaf${g}`,[u,0,tp],v,[0,x?-I:I,0]))}return{type:t.type,materials:r.map,root:vt("swing-shutter",[0,0,0],o),meta:{width:e,height:i,leafCount:s,panelStyle:t.panelStyle,bar:t.bar,topShape:t.topShape,open:t.open,boardCount:d,louvreCount:f}}}var Nb=n=>Object.defineProperty(n,Ct,{value:!0}),Ub=["boarded","louvred-fixed","louvred-adjustable","solid","mixed"],Ob=["none","z","straight"],Fb=["straight","arched","sloping"];function Fh(n,t){Jt(n.type);let e=ot(n.leaves,"swing-shutter.leaves",{min:1,max:4,def:2});if(!Number.isInteger(e))throw new RangeError(`swing-shutter.leaves must be a whole number, got ${e}`);let i=dt(n.panelStyle,"swing-shutter.panelStyle",Ub,"boarded");return Nb({type:n.type,width:ot(n.width??t?.width,"swing-shutter.width",{min:300,max:4e3}),height:ot(n.height??t?.height,"swing-shutter.height",{min:400,max:3500}),leaves:e,panelStyle:i,bar:dt(n.bar,"swing-shutter.bar",Ob,i==="boarded"?"z":"none"),topShape:dt(n.topShape,"swing-shutter.topShape",Fb,"straight"),color:Mt(n.color,{hex:"#e9e8e2",finish:"satin"}),open:ot(n.open,"swing-shutter.open",{min:0,max:1,def:0}),sill:ot(t?.sill??n.sill,"swing-shutter.sill",{min:0,max:3e3,def:900})})}re("swing-shutter",{normalize:Fh,build:n=>ep(n),frontZ:0,camera:{walled:!0},needsContext:!0,context:(n,t,e,i={})=>{let s={...n,width:n.width-70,height:n.height-50};return Ke("wall","swing-shutter",s,t,e,{...i,appui:!0,window:{z:-70,w:s.width,h:s.height}})}});var np={none:{h:70,d:80},fascia:{h:115,d:100},box:{h:175,d:150}},Oa=34,Fa=60,ip=n=>np[n.headrail.cover].h,Bb={flat:[0],"c-shaped":[16,0,-16],"z-shaped":[-45,0,-45],"s-shaped":[28,0,-28,0]};function sp(n){let t=n[Ct]?n:Bh(n),{width:e,height:i}=t,s=np[t.headrail.cover],r=new Ht;r.add("slat",t.slatColor,t.slatColor.finish==="gloss"?{clearcoat:.8}:{}),r.add("guide",t.guideColor),r.add("rail",t.headrail.color),r.add("cord",{hex:"#2a2c2e",finish:"matt"}),r.add("rubber",{hex:"#1b1d1f",finish:"matt"}),r.add("none",{hex:"#000000",finish:"matt"},{invisible:!0});let o=[q("bounds",[e,i,2],[0,i/2,30],"none","bounds")],a=i-s.h;o.push(q("headrail",[e,s.h,s.d],[0,i-s.h/2,s.d/2],"rail","headrail")),t.headrail.cover==="box"&&o.push(q("headrail.lip",[e-10,14,24],[0,a+7,s.d+6],"rail","headrail"));for(let C of[-1,1])o.push(q(`guide${C}`,[Oa,a,46],[C*(e/2-Oa/2),a/2,33],"guide","guide")),o.push(q(`guide${C}.slot`,[8,a-20,4],[C*(e/2-Oa/2-4),a/2,56],"rubber","guide"));let l=t.slatWidth,c=l*.85,h=a-40,p=Math.max(2,Math.floor(h/c)),d=p*9,f=h*(1-t.open)+d*t.open,g=Math.min(t.tilt,82)*Math.PI/180,x=e-2*(Oa-8)-4,m=Bb[t.slatProfile],u=2.4,b=m.length,v=l/b;for(let C=0;C<p;C++){let E=a-20-(C+.5)*(f/p),S=[],R=0,M=0;m.forEach((I,P)=>{let L=I*Math.PI/180,U=R+Math.cos(L)*v/2,N=M+Math.sin(L)*v/2;S.push(vt(`slat${C}.seg${P}`,[0,N,U],[q(`slat${C}.seg${P}.sheet`,[x,u,v+.6],[0,0,0],"slat","slat")],[-L,0,0])),R+=Math.cos(L)*v,M+=Math.sin(L)*v});let _=R/2,w=M/2;S.forEach(I=>{I.position=[0,I.position[1]-w,I.position[2]-_]}),o.push(vt(`slat${C}`,[0,E,Fa],S,[g,0,0]))}let y=a-20-f;for(let C of[-1,1])o.push(q(`cord${C}`,[6,a-y,4],[C*(e/2-150),(a+y)/2,Fa+l*.5*Math.sin(g)+2],"cord","cord"));return o.push(q("bottom.bar",[x,28,44],[0,y-14,Fa],"rail","bar")),o.push(q("bottom.seal",[x,6,30],[0,y-31,Fa],"rubber","bar")),{type:t.type,materials:r.map,root:vt("venetian-blind",[0,0,0],o),meta:{width:e,height:i,slatCount:p,slatProfile:t.slatProfile,slatWidth:l,headrail:t.headrail.cover,headrailHeight:s.h,tilt:t.tilt,open:t.open,curtainLength:Math.round(f)}}}var kb=n=>Object.defineProperty(n,Ct,{value:!0}),zb=["flat","c-shaped","z-shaped","s-shaped"],Hb=["none","fascia","box"],Vb={hex:"#e9e8e2",finish:"satin"};function Bh(n,t){Jt(n.type);let e=n.headrail===void 0||n.headrail===null?{}:n.headrail;if(typeof e!="object"||Array.isArray(e))throw new qt(`venetian-blind.headrail must be an object, got ${JSON.stringify(n.headrail)}`);let i=Mt(n.slatColor,Vb);return kb({type:n.type,width:ot(n.width??t?.width,"venetian-blind.width",{min:300,max:6e3}),height:ot(n.height??t?.height,"venetian-blind.height",{min:400,max:5e3}),slatProfile:dt(n.slatProfile,"venetian-blind.slatProfile",zb,"c-shaped"),slatWidth:ot(n.slatWidth,"venetian-blind.slatWidth",{min:40,max:130,def:80}),slatColor:i,guideColor:Mt(n.guideColor,i),headrail:{cover:dt(e.cover,"venetian-blind.headrail.cover",Hb,"fascia"),color:Mt(e.color,i)},tilt:ot(n.tilt,"venetian-blind.tilt",{min:0,max:90,def:45}),open:ot(n.open,"venetian-blind.open",{min:0,max:1,def:0}),sill:ot(t?.sill??n.sill,"venetian-blind.sill",{min:0,max:3e3,def:900})})}re("venetian-blind",{normalize:Bh,build:n=>sp(n),frontZ:0,camera:{walled:!0},needsContext:!0,context:(n,t,e,i={})=>{let s={...n,width:n.width-80,height:n.height-ip(n)};return Ke("wall","venetian-blind",s,t,e,{...i,appui:!0,window:{z:-70,w:s.width,h:s.height}})}});var Gb={cassette:{h:165,d:170},"semi-cassette":{h:140,d:135},open:{h:0,d:0}};function rp(n){let t=n[Ct]?n:kh(n),{width:e,projection:i,height:s}=t,r=new Ht;r.add("frame",t.frame,{metal:!1}),r.add("housing",t.housing.color,t.housing.color.finish==="gloss"?{clearcoat:.8}:{}),r.add("fabric",t.fabric,t.pattern==="striped"?{tex:"stripes"}:{tex:"fabric",tileMM:20}),r.add("fabric.under",{hex:Je(t.fabric.hex,.82),finish:"matt"},t.pattern==="striped"?{tex:"stripes"}:{}),r.add("hardware",{hex:"#8f9498",finish:"satin"},{metal:!0,rough:.4}),r.add("dark",{hex:"#222427",finish:"matt"});let o=[],a=Gb[t.housing.kind],l=s,c=[a.d?a.d*.55:90,l-(a.h?a.h*.78:80)],h=Math.tan(t.slope*Math.PI/180),p=130+(i-130)*t.open,d=[p,Math.max(500,c[1]-(p-c[0])*h)],f=d[0]-c[0],g=d[1]-c[1],x=Math.max(1,Math.hypot(f,g)),u=Math.hypot(i-c[0],(i-c[0])*h)*1/2,b=x>=2*u?0:Math.sqrt(u*u-x/2*(x/2)),v=[c[0]+f/2,c[1]+g/2],y=[-g/x,f/x],C=Math.min(.3*b,420),E=[v[0]+y[0]*C,v[1]+y[1]*C];if(t.housing.kind==="open"){let I=38+34*(1-t.open);for(let P of[-1,1])o.push(q(`bracket${P}`,[70,200,110],[P*(e/2-35),l-100,55],"housing","bracket"));o.push(ft("roller",{radius:I,height:e-140,axis:"x",segments:32},[0,l-70,110+I*.1],t.open<.99?"fabric.under":"hardware","roller")),o.push(ft("roller.tube",{radius:38,height:e-70,axis:"x",segments:24},[0,l-70,113],"hardware","roller"))}else{o.push(q("housing.back",[e,a.h,14],[0,l-a.h/2,7],"housing","housing")),o.push(q("housing.top",[e,14,a.d],[0,l-7,a.d/2],"housing","housing")),o.push(q("housing.front",[e,a.h-30,14],[0,l-30-(a.h-30)/2+15*(t.housing.kind==="cassette",0),a.d-7],"housing","housing"));for(let I of[-1,1])o.push(q(`housing.cap${I}`,[14,a.h,a.d],[I*(e/2-7),l-a.h/2,a.d/2],"housing","housing"));t.housing.kind==="cassette"?o.push(q("housing.bottom",[e-28,14,a.d*.6],[0,l-a.h+7,a.d*.3],"housing","housing")):o.push(ft("roller",{radius:40+20*(1-t.open),height:e-40,axis:"x",segments:28},[0,l-a.h*.5,a.d*.5],t.open<.99?"fabric.under":"hardware","roller"))}let S=e-80;if(x>20){let I=Math.atan2(g,f);o.push(vt("canvas",[0,(c[1]+d[1])/2+2,(c[0]+d[0])/2],[q("canvas.sheet",[S,3,x],[0,0,0],"fabric","canvas")],[-I,0,0]))}o.push(q("front.bar",[e-30,62,62],[0,d[1]-20,d[0]],"frame","bar"));for(let I of[-1,1])o.push(q(`front.cap${I}`,[20,70,70],[I*(e/2-25),d[1]-20,d[0]],"frame","bar"));let R=e>5200?3:2;(R===2?[-1,1].map(I=>I*(e/2-Math.max(260,e*.14))):[-1,0,1].map(I=>I*(e/2-300))).forEach((I,P)=>{o.push(ve(`arm${P}.upper`,[I,c[1],c[0]],[I,E[1],E[0]],17,"frame","arm",14)),o.push(ve(`arm${P}.lower`,[I,E[1],E[0]],[I,d[1]-6,d[0]],15,"frame","arm",14)),o.push(ft(`arm${P}.elbow`,{radius:22,height:40,axis:"x",segments:20},[I,E[1],E[0]],"hardware","arm")),o.push(q(`arm${P}.mount`,[90,150,40],[I,c[1]+10,c[0]-30],"frame","bracket"))});let _=t.valance,w=0;if(_.kind!=="none"){w=(_.kind==="roll-down",_.height);let I=d[1]-50,P=d[0]+33;if(_.shape==="wavy"){let L=Math.max(20,w-45);o.push(q("valance.strip",[e-40,L,3],[0,I-L/2,P],"fabric","valance"));let U=Math.max(1,Math.round((e-40)/150)),N=(e-40)/U;for(let F=0;F<U;F++)o.push(ft(`valance.scallop${F}`,{radius:N/2-1,radiusEnd:N/2-1,height:3,axis:"z",segments:24},[-(e-40)/2+(F+.5)*N,I-L,P],"fabric","valance"))}else o.push(q("valance.strip",[e-40,w,3],[0,I-w/2,P],"fabric","valance"));_.kind==="roll-down"&&o.push(q("valance.bar",[e-60,24,24],[0,I-w-12,P],"frame","bar"))}return{type:t.type,materials:r.map,root:vt("awning",[0,0,0],o),meta:{width:e,projection:i,height:s,housing:t.housing.kind,armCount:R,pattern:t.pattern,valance:_.kind,valanceShape:_.shape,slope:t.slope,open:t.open,frontBarZ:Math.round(d[0]),frontBarY:Math.round(d[1])}}}function op(n,t){let e=new Ht;e.add("wall",{hex:"#e2dfd8",finish:"textured"}),e.add("deck",{hex:"#9a8f82",finish:"matt"},{tex:"tile",tileMM:1200}),e.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.3});let i=t.min[0]-2e3,s=t.max[0]+2e3,r=[it("wall",i,0,-200,s,Math.max(n.height+1500,4200),0,"wall","wall"),it("deck",i,-30,0,s,0,n.projection+3500,"deck","deck")],o=os({type:"window/fixed",width:Math.min(n.width-600,2800),height:Math.min(2150,n.height-250),leaves:[{opening:"fixed"}],material:"alu"});return Object.assign(e.map,o.materials),r.push({...o.root,name:"patio-door",position:[0,0,6]}),r.push(Ge("wall.contact",[s-i,500],[s-i-500,.01],[(i+s)/2,.8,0],"contact",{axis:"y"})),{type:"context",materials:e.map,root:vt("context",[0,0,0],r),meta:{family:"awning"}}}var Wb=n=>Object.defineProperty(n,Ct,{value:!0}),$b=["open","semi-cassette","cassette"],Xb=["none","fixed","roll-down"],ap=(n,t)=>{if(n==null)return{};if(typeof n!="object"||Array.isArray(n))throw new qt(`${t} must be an object, got ${JSON.stringify(n)}`);return n};function kh(n){let{subtype:t}=Jt(n.type),e=ap(n.housing,"awning.housing"),i=ap(n.valance,"awning.valance"),s=Mt(n.frameColor,{hex:"#f1f0ea",finish:"satin"}),r=e.kind==="semi"?"semi-cassette":e.kind;return Wb({type:n.type,width:ot(n.width,"awning.width",{min:1500,max:12e3}),projection:ot(n.projection,"awning.projection",{min:500,max:5e3}),height:ot(n.height,"awning.height",{min:1800,max:5e3,def:2500}),housing:{kind:dt(r,"awning.housing.kind",$b,t==="cassette"?"cassette":"open"),color:Mt(e.color,s)},frame:s,fabric:Mt(n.fabricColor,{hex:"#e8dfc8",finish:"textured"}),pattern:dt(n.fabricPattern,"awning.fabricPattern",["plain","striped"],"plain"),valance:{kind:dt(i.kind,"awning.valance.kind",Xb,"none"),shape:dt(i.shape,"awning.valance.shape",["straight","wavy"],"straight"),height:ot(i.height,"awning.valance.height",{min:50,max:500,def:200})},slope:ot(n.slope,"awning.slope",{min:0,max:60,def:15}),open:ot(n.open,"awning.open",{min:0,max:1,def:1})})}re("awning",{normalize:kh,build:n=>rp(n),frontZ:0,camera:{walled:!1,interiorFront:!0},context:(n,t)=>op(n,t)});var vn=-20,ds=24,ge=26,qb={standard:{opacity:.4,cell:5},fine:{opacity:.5,cell:3.5},pollen:{opacity:.62,cell:3},pet:{opacity:.5,cell:9}};function lp(n){let t=n[Ct]?n:zh(n),{width:e,height:i}=t,s=new Ht;s.add("frame",t.frame);let r=qb[t.meshKind];s.add("mesh",t.mesh,{opacity:r.opacity,weave:{cell:r.cell,w:e,h:i}}),s.add("hardware",{hex:"#9aa0a4",finish:"satin"},{metal:!0,rough:.4}),s.add("dark",{hex:"#222427",finish:"matt"}),s.add("none",{hex:"#000000",finish:"matt"},{invisible:!0});let o=[q("bounds",[e,i,2],[0,i/2,vn],"none","bounds")],a=0,c=(t.hinge??"left")==="left"?-1:1;if(t.kind==="fixed"){let h=[],p=t.hinge?-c*(e/2):0,d=g=>g-(t.hinge?c*e/2:0);if(h.push(q("frame.top",[e,ge,ds],[d(0),i-ge/2,0],"frame","frame")),h.push(q("frame.bottom",[e,ge,ds],[d(0),ge/2,0],"frame","frame")),h.push(q("frame.left",[ge,i-2*ge,ds],[d(-e/2+ge/2),i/2,0],"frame","frame")),h.push(q("frame.right",[ge,i-2*ge,ds],[d(e/2-ge/2),i/2,0],"frame","frame")),h.push(q("mesh",[e-2*ge+4,i-2*ge+4,1.5],[d(0),i/2,-2],"mesh","mesh")),t.meshKind==="pet"){let g=Math.max(2,Math.round((e-2*ge)/110)),x=Math.max(2,Math.round((i-2*ge)/110));for(let m=1;m<g;m++)h.push(q(`grille.v${m}`,[2.5,i-2*ge,2.5],[d(-e/2+ge+m*(e-2*ge)/g),i/2,.5],"hardware","grille"));for(let m=1;m<x;m++)h.push(q(`grille.h${m}`,[e-2*ge,2.5,2.5],[d(0),ge+m*(i-2*ge)/x,.5],"hardware","grille"))}let f=t.hinge?d(c*-1*(e/2-ge/2)):d(e/2-ge/2);if(h.push(q("latch",[14,36,8],[f,i*.5,ds/2+3],"dark","latch")),t.hinge){for(let g of[i*.15,i*.85])h.push(ft(`hinge${Math.round(g)}`,{radius:6,height:60,axis:"y",segments:10},[d(c*(e/2-4)),g,ds/2+3],"hardware","hinge"));a=t.open*(100*Math.PI/180)}o.push(vt("screen",[t.hinge?c*(e/2):0,0,vn],h,[0,t.hinge?c<0?-a:a:0,0]))}else if(t.kind==="pleated"){let h=e-68,p=26,d=Math.ceil(h/(p*.97)),f=h*(1-.86*t.open),g=Math.min(1,f/(d*p)),x=Math.acos(g),m=c*(e/2-34),u=-c,b=i-60;o.push(q("rail.top",[e,30,34],[0,i-15,vn],"frame","frame")),o.push(q("rail.bottom",[e,30,34],[0,15,vn],"frame","frame")),o.push(q("profile.hinge",[34,b,34],[c*(e/2-17),i/2,vn],"frame","frame"));let v=m+u*f;o.push(q("profile.handle",[38,b,38],[v+u*19,i/2,vn],"frame","frame")),o.push(q("handle.grip",[10,220,14],[v+u*19,i/2,vn+26],"hardware","handle"));for(let y=0;y<d;y++){let C=m+u*((y+.5)*(f/d));o.push(vt(`pleat${y}`,[C,i/2,vn],[q(`pleat${y}.sheet`,[p,b,1.2],[0,0,0],"mesh","mesh")],[0,y%2?x:-x,0]))}o.push()}else{let h=(i-70)*(1-.92*t.open);o.push(q("cassette",[e,70,60],[0,i-35,vn],"frame","frame"));for(let p of[-1,1])o.push(q(`guide${p}`,[ge,i-70,ds],[p*(e/2-ge/2),(i-70)/2,vn],"frame","frame"));o.push(q("mesh",[e-2*ge+4,h,1.5],[0,i-70-h/2,vn-2],"mesh","mesh")),o.push(q("bottom.bar",[e-2*ge,26,30],[0,i-70-h-13,vn],"frame","frame"))}return{type:t.type,materials:s.map,root:vt("insect-screen",[0,0,0],o),meta:{width:e,height:i,kind:t.kind,meshKind:t.meshKind,hinge:t.kind==="roller"?null:t.hinge??(t.kind==="pleated"?"left":null),open:t.open}}}var Yb=n=>Object.defineProperty(n,Ct,{value:!0}),Zb=["standard","fine","pollen","pet"];function zh(n,t){let{subtype:e}=Jt(n.type);return Yb({type:n.type,kind:["fixed","pleated","roller"].includes(e)?e:"fixed",width:ot(n.width??t?.width,"insect-screen.width",{min:200,max:4e3}),height:ot(n.height??t?.height,"insect-screen.height",{min:200,max:3200}),frame:Mt(n.frameColor,{hex:"#f1f0ea",finish:"satin"}),meshKind:dt(n.meshKind,"insect-screen.meshKind",Zb,"standard"),mesh:Mt(n.meshColor,{hex:"#4a4f52",finish:"matt"}),hinge:n.hinge===void 0||n.hinge===null?null:dt(n.hinge,"insect-screen.hinge",["left","right"]),open:ot(n.open,"insect-screen.open",{min:0,max:1,def:0}),sill:ot(t?.sill??n.sill,"insect-screen.sill",{min:0,max:3e3,def:900})})}re("insect-screen",{normalize:zh,build:n=>lp(n),frontZ:0,camera:{walled:!0},needsContext:!0,context:(n,t,e,i={})=>Ke("wall","insect-screen",n,t,e,{...i,appui:!0,window:{z:-70,w:n.width,h:n.height}})});var ms={length:4600,width:1820,wheelbase:2750,tyreOuter:650},Ue=2300,Ba=1400,ka=-1350,eo=325,Jb=355,Kb=790,cp=120,hp=420,up=170,dp=300;function fp(n,t,e,i,s,r=[]){let o=[0,...r];for(let a=0;a<=i;a++)o.push(n-t+t*Math.sin(a/i*Math.PI/2));for(let a=0;a<=s;a++)o.push(n-e+e*Math.sin(a/s*Math.PI/2));return o.sort((a,l)=>a-l),o.filter((a,l)=>l===0||a-o[l-1]>3)}var dr=fp(910,cp,hp,10,28),Ln=fp(730,up,dp,8,18,[280]),za=975,jb=n=>n*n,Va=(n,t,e)=>n>t-e?e-Math.sqrt(Math.max(0,e*e-jb(n-(t-e)))):0,Qb=n=>Va(n,910,cp),no=n=>Va(n,910,hp),t1=n=>Va(n,730,up),e1=n=>Va(n,730,dp);function Hh(n){for(let t=0;t<dr.length-1;t++)if(n<=dr[t+1])return no(dr[t+1]);return no(910)}function n1(n,t){let e=175+n,i=Jb+n,s=325-e,r=Math.sqrt(i*i-s*s),o=Math.atan2(s,r),a=c=>{let h=[];for(let d=0;d<=24;d++){let f=Math.PI+o-d/24*(Math.PI+2*o);h.push([c+i*Math.cos(f),325+i*Math.sin(f),0])}return h},l=[[-Ue+t,e,80,5],...a(ka),...a(Ba),[Ue-t,e,90,5],[Ue-t,650-n*.6,0],[Ue-32-t,805-n,70,5],[900,za-n,0],[-1450,za-n,0],[-2255+t,950-n,80,5],[-Ue+t,800-n*.6,60,4]];return $r(l)}function Qr(n,t){let e=[984-t,880],i=[234-t,1413-n],s=[-290,1440-n],r=[-816+t,1413-n],o=[-1466+t,880];return{poly:$r([[...e,0],[...i,110,6],[...s,0],[...r,110,6],[...o,0]]),w0:e,w1:i,p3:s,r1:r,r0:o}}function Nn(n,t,e,i){if(!n)return null;let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=t*o[0]+e*o[1]-i,c=t*a[0]+e*a[1]-i;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return s.length>=3?s:null}var Xh=(n,t)=>{let e=[t[0]-n[0],t[1]-n[1]],i=Math.hypot(...e);return[e[0]/i,e[1]/i]},ur=n=>n>-290?1440+(n+290)/524*-27:1440+(n+290)/-526*-27;function fs(n,t,e,i,s,r,o,a,l){let c=[];for(let p=0;p<=12;p++)c.push(t+(e-t)*p/12);let h=[...c.map(p=>[p,i(Math.abs(p))]),...c.reverse().map(p=>[p,i(Math.abs(p))-s])];return Ne(n,{section:h,from:[0,r,0],axis:[0,1,0],inward:[0,0,1],up:[1,0,0],length:o-r},a,l)}var to=n=>Ue-no(n)+2,Vh=n=>-Ue+no(n)-2,Ha=(n,t,e,i,s,r)=>Ne(n,{section:t,from:[0,0,e],axis:[0,0,1],inward:[1,0,0],up:[0,1,0],length:i-e},s,r);function ps(n,t,e,i,s,r,{from:o=0,extra:a=0}={}){for(let l=o;l<e.length-1;l++){let c=i(l);if(!c)continue;let h=e[l+1]+a;if(l===0)n.push(Ha(`${t}.${l}`,c,-h,h,s,r));else for(let p of[1,-1])n.push(Ha(`${t}.${l}${p>0?"r":"l"}`,c,p>0?e[l]:-h,p>0?h:-e[l],s,r))}}function i1(n,t,e,i=28){let s=[];for(let r=0;r<=i;r++){let o=e+r/i*Math.PI;s.push([t*Math.cos(o),t*Math.sin(o)])}for(let r=i;r>=0;r--){let o=e+r/i*Math.PI;s.push([n*Math.cos(o),n*Math.sin(o)])}return s}var Gh=(n,t,e,i,s,r,o)=>[0,Math.PI].map((a,l)=>Ne(`${n}.${l}`,{section:i1(t,e,a),from:[0,0,i],axis:[0,0,1],inward:[1,0,0],up:[0,1,0],length:s-i},r,o));function Wh(n,t,e,i,s,r=0){let o=[t*Math.cos(n),t*Math.sin(n)],a=[e*Math.cos(n+r),e*Math.sin(n+r)],l=Xh(o,a),c=[-l[1],l[0]];return[[o[0]+c[0]*i/2,o[1]+c[1]*i/2],[a[0]+c[0]*s/2,a[1]+c[1]*s/2],[a[0]-c[0]*s/2,a[1]-c[1]*s/2],[o[0]-c[0]*i/2,o[1]-c[1]*i/2]]}var $h=(n,t,e,i,s,r)=>Ne(n,{section:t,from:[0,0,e],axis:[0,0,1],inward:[1,0,0],up:[0,1,0],length:i-e},s,r);function s1(n,t){let e=t.wheels.diameter,i=t.wheels.style,s=e*12.7,r=(205+(e-16)*8)/2,o=[];o.push(...Gh(`${n}.tyre.tread`,s+2,eo,-(r-26),r-26,"tyre","tyre"));for(let p of[1,-1])[[r-26,r-15,eo-2.4],[r-15,r-7,eo-8.3],[r-7,r,eo-26]].forEach(([f,g,x],m)=>o.push(...Gh(`${n}.tyre.s${p}${m}`,s+2,x,p>0?f:-g,p>0?g:-f,"tyre","tyre")));o.push(ft(`${n}.well`,{radius:s,height:8,axis:"z",segments:40},[0,0,28],"wheeldark","rim")),o.push(ft(`${n}.brake`,{radius:s*.76,height:16,axis:"z",segments:40},[0,0,46],"brake","brake")),o.push(vt(`${n}.caliper`,[0,0,0],[q(`${n}.caliper.body`,[s*.32,60,34],[s*.62,0,56],"caliper","brake")],[0,0,-35*Math.PI/180])),o.push(is(`${n}.lip`,{radius:s-3,tube:7,axis:"z",segments:48},[0,0,r-12],i==="alloy-sport"?"chrome":"wheel","rim"));let a=70,l=90,c=(p,d)=>{o.push(ft(`${n}.hub`,{radius:p,height:18,axis:"z",segments:28},[0,0,l+1],"wheel","hub")),o.push(ft(`${n}.cap`,{radius:d,height:8,axis:"z",segments:24},[0,0,l+8],"wheeldark","hub"));for(let f=0;f<5;f++){let g=f/5*2*Math.PI+.3;o.push(ft(`${n}.nut${f}`,{radius:7,height:7,axis:"z",segments:10},[(p-12)*Math.cos(g),(p-12)*Math.sin(g),l+8],"chrome","hub"))}},h=s-6;if(i==="steel-cover"){o.push(ft(`${n}.cover`,{radius:s*.97,radiusEnd:s*.9,height:14,axis:"z",segments:48},[0,0,l-2],"wheel","spoke")),o.push(is(`${n}.cover.ring`,{radius:s*.8,tube:5,axis:"z",segments:40},[0,0,l+6],"wheel","spoke"));for(let p=0;p<10;p++){let d=p/10*2*Math.PI;o.push(vt(`${n}.slot${p}`,[0,0,0],[q(`${n}.slot${p}.b`,[s*.2,17,4],[s*.62,0,l+6],"wheeldark","spoke")],[0,0,d]))}o.push(ft(`${n}.cover.centre`,{radius:46,radiusEnd:38,height:14,axis:"z",segments:24},[0,0,l+8],"wheel","hub")),o.push(ft(`${n}.cover.dot`,{radius:24,height:5,axis:"z",segments:20},[0,0,l+16],"wheeldark","hub"))}else if(i==="alloy-5"){for(let p=0;p<5;p++)o.push($h(`${n}.spoke${p}`,Wh(p/5*2*Math.PI+.55,30,h,74,104),a,l,"wheel","spoke"));c(62,30)}else if(i==="alloy-twin"){for(let p=0;p<5;p++)for(let d of[-.19,.19])o.push($h(`${n}.spoke${p}${d<0?"a":"b"}`,Wh(p/5*2*Math.PI+d+.55,36,h,24,32),a,l,"wheel","spoke"));c(54,28)}else{for(let p=0;p<14;p++)o.push($h(`${n}.spoke${p}`,Wh(p/14*2*Math.PI,40,h,22,36,.42),a+4,l+4,"wheel","spoke"));o.push(...Gh(`${n}.rimring`,h-10,h+2,a+4,l+4,"wheel","rim")),c(48,26)}return o}function pp(n){let t=n[Ct]?n:qh(n),e=t.bodyColor,i=new Ht,s=e.finish==="gloss"?{clearcoat:1}:{};i.add("paint",e,s),i.add("roofpaint",t.roofColor??e,s),i.add("mirrorpaint",t.mirrorColor??e,s);let r=t.tintedWindows?"#07090c":"#33424e";i.add("glass",{hex:r,finish:"gloss"},{clearcoat:1,metalness:.3,rough:.05,envIntensity:t.tintedWindows?1.7:2.2}),i.add("roofglass",{hex:"#06080b",finish:"gloss"},{clearcoat:1,metalness:.3,rough:.05,envIntensity:2}),i.add("tyre",{hex:"#1b1c1e",finish:"matt"},{rough:.92}),i.add("wheel",t.wheels.color,{metal:!0,rough:.35,envIntensity:1.6}),i.add("wheeldark",{hex:"#0c0d0f",finish:"matt"}),i.add("brake",{hex:"#7d8186",finish:"satin"},{metal:!0,rough:.5}),i.add("caliper",t.wheels.style==="alloy-sport"?{hex:"#b3202a",finish:"gloss"}:{hex:"#3b3e42",finish:"satin"}),i.add("chrome",{hex:"#e4e7ea",finish:"gloss"},{metal:!0,rough:.12,envIntensity:2.4}),i.add("dark",{hex:"#17181a",finish:"matt"}),i.add("grille",{hex:"#101113",finish:"satin"},{rough:.6}),i.add("under",{hex:"#0b0c0e",finish:"matt"}),i.add("handle",t.trim==="essential"?{hex:"#17181a",finish:"matt"}:t.trim==="premium"?{hex:"#e4e7ea",finish:"gloss"}:e,t.trim==="premium"?{metal:!0,rough:.15,envIntensity:2.2}:s),i.add("lens",t.headlights==="led"?{hex:"#2b3036",finish:"gloss"}:{hex:"#d3d8dc",finish:"gloss"},{clearcoat:1,rough:.08}),i.add("led",{hex:"#f2fbff",finish:"matt"},{emissive:!0}),i.add("bulb",{hex:"#ffe9a8",finish:"matt"},{emissive:!0}),i.add("tail",{hex:"#7a0c14",finish:"gloss"},{clearcoat:1,rough:.12}),i.add("tailglow",{hex:"#ff2a1f",finish:"matt"},{emissive:!0}),i.add("plate",{hex:"#d9dadb",finish:"satin"}),i.add("alu",{hex:"#c6c9cc",finish:"satin"},{metal:!0,tex:"brushed",rough:.35}),i.add("towsteel",{hex:"#2a2c2f",finish:"satin"},{metal:!0,rough:.5});let o=[];ps(o,"body",dr,u=>n1(Qb(dr[u+1]),no(dr[u+1])),"paint","body");let a=u=>[t1(Ln[u+1]),e1(Ln[u+1])];ps(o,"glass",Ln,u=>Qr(...a(u)).poly,"glass","glass");let l=Ln.findIndex(u=>u>=559),c=u=>b=>{let[v,y]=a(b),C=Qr(v-3,y-3),E=Qr(0,y-3);if(u==="A"){let S=Xh(E.w0,E.w1),R=[S[1],-S[0]];return Nn(C.poly,R[0],R[1],R[0]*E.w0[0]+R[1]*E.w0[1]-90)}if(u==="C"){let S=Xh(E.r0,E.r1),R=[-S[1],S[0]];return Nn(C.poly,R[0],R[1],R[0]*E.r0[0]+R[1]*E.r0[1]-140)}return Nn(Nn(C.poly,1,0,-195),-1,0,105)};for(let u of["A","B","C"])ps(o,`pillar${u}`,Ln,c(u),"paint","pillar",{from:l,extra:3});let h=t.roof==="panoramic"?{xr:-700,xf:120,zmax:560}:t.roof==="sunroof"?{xr:-440,xf:-20,zmax:280}:null,p=(u,b,v)=>{let[y,C]=a(u),E=Qr(y-b,C-b);return Nn(E.poly,0,1,v)},d=(u,b)=>v=>{let y=p(v,6,1335);return u!==null&&(y=Nn(y,1,0,u)),b!==null&&(y=Nn(y,-1,0,-b)),y},f=u=>h&&Ln[u+1]<=h.zmax+.5;if(ps(o,"roof",Ln,u=>f(u)?null:d(null,null)(u),"roofpaint","roof",{extra:3}),h&&(ps(o,"roof.front",Ln,u=>f(u)?d(h.xf,null)(u):null,"roofpaint","roof",{extra:3}),ps(o,"roof.rear",Ln,u=>f(u)?d(null,h.xr)(u):null,"roofpaint","roof",{extra:3}),ps(o,"roof.glass",Ln,u=>f(u)?Nn(Nn(p(u,3,1425),1,0,h.xr),-1,0,-h.xf):null,"roofglass","roofglass",{extra:2})),t.chromeTrim)for(let u of[1,-1]){let[b,v]=a(Ln.length-2),y=Qr(b-8,v-8),C=Nn(Nn(y.poly,0,1,za+4),0,-1,-(za+26));C&&o.push(Ha(`trim.belt${u>0?"r":"l"}`,C,u>0?712:-738,u>0?738:-712,"chrome","chrome"))}o.push(it("underbody",-1980,60,-690,1980,190,690,"under","under"));let g=[],x=u=>{let b=[];for(let v=0;v<=28;v++){let y=Math.PI*(v/28);b.push([u+360*Math.cos(y),325+360*Math.sin(y)])}return b};for(let u of[1,-1])for(let[b,v]of[["f",Ba],["r",ka]]){let y=[...x(v),[v+360,190],[v-360,190]];g.push(Ha(`wheelwell.${b}${u>0?"r":"l"}`,y,u>0?628:-652,u>0?652:-628,"wheeldark","wheelwell"))}o.push(...g);for(let u of[1,-1])for(let[b,v]of[["f",Ba],["r",ka]]){let y=vt(`wheel.${b}${u>0?"r":"l"}`,[v,eo,u*Kb],s1(`wheel.${b}${u>0?"r":"l"}`,t),u>0?[0,0,0]:[0,Math.PI,0]);o.push(y)}if(o.push(q("splitter",[26,56,1200],[Ue-12,215,0],"dark","bumper")),o.push(q("grille.lower",[14,150,960],[Ue-1,430,0],"grille","grille")),o.push(q("grille.upper",[14,36,880],[Ue-1,612,0],"grille","grille")),t.trim!=="essential"||t.chromeTrim)for(let u of[395,430,465])o.push(q(`grille.slat${u}`,[5,5,940],[Ue+6,u,0],"chrome","chrome"));if(t.trim==="premium"){o.push(q("grille.bar",[7,14,900],[Ue+4,585,0],"chrome","chrome"));for(let u of[1,-1])o.push(ft(`fog${u}`,{radius:30,height:12,axis:"x",segments:24},[Ue-Hh(640)-4,285,u*640],"led","led"))}let m=t.headlights==="led";for(let u of[1,-1]){if(o.push(fs(`headlight.lens${u}.a`,u*485,u*850,to,24,630,728,"lens","headlight")),o.push(fs(`headlight.lens${u}.b`,u*850,u*900,to,24,630,684,"lens","headlight")),m)o.push(fs(`headlight.drl${u}.a`,u*500,u*850,b=>to(b)+3,3,700,710,"led","led")),o.push(fs(`headlight.drl${u}.b`,u*500,u*840,b=>to(b)+3,3,664,670,"led","led"));else{let b=to(690)+3;o.push(ft(`headlight.ring${u}`,{radius:42,height:6,axis:"x",segments:28},[b,680,u*690],"chrome","headlight")),o.push(ft(`headlight.bulb${u}`,{radius:24,height:8,axis:"x",segments:24},[b+2,680,u*690],"bulb","headlight"))}o.push(q(`headlight.side${u}`,[150,40,6],[Ue-Hh(900)-110,650,u*913],"lens","headlight"))}o.push(q("rear.bumper",[26,60,1200],[-Ue+12,215,0],"dark","bumper")),o.push(q("rear.plate",[6,110,520],[-Ue-2,470,0],"plate","plate")),o.push(q("rear.plate.frame",[4,120,530],[-Ue-.5,470,0],"dark","plate")),t.chromeTrim&&o.push(q("rear.chrome",[6,12,900],[-Ue-3,790,0],"chrome","chrome"));for(let u of[1,-1])o.push(fs(`taillight${u}.a`,u*485,u*850,Vh,-16,695,775,"tail","taillight")),o.push(fs(`taillight${u}.b`,u*850,u*900,Vh,-16,695,745,"tail","taillight")),m&&o.push(fs(`taillight.led${u}`,u*500,u*845,b=>Vh(b)-3,-3,738,746,"tailglow","led")),o.push(q(`taillight.side${u}`,[150,40,6],[-Ue+Hh(900)+100,760,u*913],"tail","taillight"));t.towbar&&(o.push(ve("towbar.beam",[-2090,300,-520],[-2090,300,520],24,"towsteel","towbar")),o.push(ve("towbar.arm",[-2090,300,0],[-2395,300,0],22,"towsteel","towbar")),o.push(ve("towbar.neck",[-2395,300,0],[-2395,372,0],17,"towsteel","towbar")),o.push(Ve("towbar.ball",[26,26,26],[-2395,398,0],"chrome","towbar")),o.push(q("towbar.plate",[14,70,120],[-2380,330,0],"towsteel","towbar")));for(let u of[1,-1]){let b=u*911;for(let[v,y]of[[640,300],[-150,300],[-1e3,690]])o.push(it(`shut${u}.${v}`,v-1.5,y,b-1,v+1.5,853,b+1,"under","shutline"));for(let v of[-20,-330])o.push(q(`handle${u}.${v}`,[150,18,14],[v,803,u*917],"handle","handle"));t.trim==="essential"?o.push(q(`sill${u}`,[1700,44,8],[25,322,u*913],"dark","sill")):t.trim==="premium"&&o.push(q(`sill${u}`,[1700,12,6],[25,312,u*912],"chrome","chrome")),o.push(q(`mirror.stalk${u}`,[56,24,84],[640,1010,u*790],"mirrorpaint","mirror")),o.push(Ve(`mirror${u}`,[66,46,36],[615,1040,u*855],"mirrorpaint","mirror"))}if(t.roofBars){for(let u of[1,-1]){let b=[0,-290,-620];for(let v=0;v<2;v++)o.push(ve(`roofbar.rail${u}.${v}`,[b[v],ur(b[v])+20,u*545],[b[v+1],ur(b[v+1])+20,u*545],14,"alu","roofbar"));for(let v of[0,-620])o.push(q(`roofbar.foot${u}.${v}`,[70,18,40],[v,ur(v)+12,u*545],"dark","roofbar"))}for(let u of[-80,-540])o.push(ve(`roofbar.cross${u}`,[u,ur(u)+58,-600],[u,ur(u)+58,600],14,"alu","roofbar"));for(let u of[-80,-540])for(let b of[1,-1])o.push(q(`roofbar.clip${b}.${u}`,[46,44,40],[u,ur(u)+40,b*545],"dark","roofbar"))}return{materials:i.map,root:vt("car",[0,0,0],o),meta:{kind:"car",trim:t.trim,length:ms.length,width:ms.width,wheelbase:Ba-ka,roof:t.roof,bodyFinish:e.finish,bicolour:!!t.roofColor,wheelDiameter:t.wheels.diameter,wheelStyle:t.wheels.style,tyreOuter:ms.tyreOuter,headlights:t.headlights,tintedWindows:t.tintedWindows,roofBars:t.roofBars,towbar:t.towbar,chromeTrim:t.chromeTrim}}}function mp(n,t){let e=new Ht;e.add("road",{hex:"#a2a5a8",finish:"matt"},{tex:"asphalt",rough:.95}),e.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.4});let i=t.min[0]-9e3,s=t.max[0]+9e3,r=t.min[2]-9e3,o=t.max[2]+9e3,a=(t.min[0]+t.max[0])/2,l=(t.min[2]+t.max[2])/2,c=[it("road",i,-30,r,s,0,o,"road","floor"),Ge("contact.body",[ms.length+700,ms.width+700],[ms.length-500,ms.width-380],[a,.5,l],"contact",{axis:"y"})];return{type:"context",materials:e.map,root:vt("context",[0,0,0],c),meta:{family:"car"}}}var r1=n=>Object.defineProperty(n,Ct,{value:!0}),o1=["steel-cover","alloy-5","alloy-twin","alloy-sport"],a1=["gloss","metallic","matt"],l1={"steel-cover":"#b9bcc0","alloy-5":"#c9ccd0","alloy-twin":"#6d7176","alloy-sport":"#222326"};function Ga(n,t,e){if(n==null)return e;if(typeof n!="boolean")throw new qt(`${t} must be true or false, got ${JSON.stringify(n)}`);return n}function gp(n){return!(n==null||typeof n=="object"&&!Array.isArray(n)&&(n.hex===void 0||n.hex===null)&&(n.ral===void 0||n.ral===null))}function Yh(n,t){return gp(n)?typeof n=="string"?Mt(n):Mt({finish:t,...n},{hex:"#808080",finish:t}):null}function qh(n){let{subtype:t}=Jt(n.type),e=dt(n.trim,"car.trim",["essential","medium","premium"],"medium"),i=n.wheels&&typeof n.wheels=="object"&&!Array.isArray(n.wheels)?n.wheels:{};if(n.wheels!==void 0&&n.wheels!==null&&i!==n.wheels)throw new qt(`car.wheels must be an object, got ${JSON.stringify(n.wheels)}`);let s=dt(i.style,"car.wheels.style",o1,{essential:"steel-cover",medium:"alloy-5",premium:"alloy-twin"}[e]),r=dt(typeof n.bodyColor=="object"?n.bodyColor?.finish:void 0,"car.bodyColor.finish",a1,"gloss"),o=gp(n.bodyColor)?typeof n.bodyColor=="string"?Mt(n.bodyColor):Mt({...n.bodyColor,finish:r}):{hex:"#8f969c",finish:r};r=o.finish;let a=Yh(i.color,"satin");return r1({type:n.type,subtype:t||"sedan",trim:e,bodyColor:o,roof:dt(n.roof,"car.roof",["standard","sunroof","panoramic"],"standard"),roofColor:Yh(n.roofColor,r==="matt"?"matt":"gloss"),wheels:{diameter:dt(i.diameter,"car.wheels.diameter",[16,17,18,19],{essential:16,medium:17,premium:18}[e]),style:s,color:a??{hex:l1[s],finish:"satin"}},headlights:dt(n.headlights,"car.headlights",["halogen","led"],e==="premium"?"led":"halogen"),tintedWindows:Ga(n.tintedWindows,"car.tintedWindows",!1),roofBars:Ga(n.roofBars,"car.roofBars",!1),towbar:Ga(n.towbar,"car.towbar",!1),mirrorColor:Yh(n.mirrorColor,r==="matt"?"matt":"gloss"),chromeTrim:Ga(n.chromeTrim,"car.chromeTrim",!1)})}re("car",{normalize:qh,build:n=>pp(n),frontZ:0,camera:{walled:!1,interiorFront:!0},context:(n,t)=>mp(n,t)});var Zh=n=>He(n)?.frontZ??0,c1=new Set(["type","width","height","depth"]);function Jh(n,t){let[e,...i]=t;if(n===null||typeof n!="object"||!(e in n))return null;let s=Array.isArray(n)?[...n]:{...n};if(!i.length)return Array.isArray(s)?null:(delete s[e],s);let r=Jh(n[e],i);return r===null?null:(s[e]=r,s)}function _p(n,t=[]){let e=[];if(n===null||typeof n!="object"||Array.isArray(n))return e;for(let[i,s]of Object.entries(n))/colou?r$/i.test(i)||i==="tint"?e.push([...t,i]):e.push(..._p(s,[...t,i]));return e}var h1=/^(Invalid colour|Invalid hex colour|Unknown finish|Colour needs)/;function Wa(n,t){if(!n||typeof n!="object")throw new TypeError("visual must be an object");let{family:e}=Jt(n.type),i=n;for(let s=0;s<32;s++)try{return He(e).normalize(i,t)}catch(r){let o=r instanceof qt&&/^[\w-]+\.([\w.\[\]]+)\s/.exec(r.message),a=o?[...o[1].matchAll(/(\w+)|\[(\d+)\]/g)].map(h=>h[1]!==void 0?h[1]:Number(h[2])):[],l=a.length&&!c1.has(a[0])?Jh(i,a):null,c=o&&o[1];if(!l&&r instanceof qt&&h1.test(r.message))for(let h of _p(i)){let p=Jh(i,h);if(!p)continue;let d=!1;try{He(e).normalize(p,t),d=!0}catch(f){d=f.message!==r.message}if(d){l=p,c=h.join(".");break}}if(!l)throw r;rh(`${i.type}: ignoring invalid optional member "${c}" (${r.message})`),i=l}return He(e).normalize(i,t)}function xp(n,t){let{family:e}=Jt(n.type);return He(e).build(Wa(n,t))}function Li(n){if(!n||typeof n!="object")throw new TypeError("show() expects an OQF configured item or a visual object");if(n.visual)return n;if(n.type)return{visual:n,components:[]};throw new TypeError('Object has neither "visual" nor "type": cannot draw it')}function u1(n,t,e,i,s){let r=n.mount??"front",o=s??Zh(i),a=e.span??e.width??e.depth??0,l=t.span??t.width??0,c;switch(r){case"top":case"front":c=[0,0,o];break;case"left":c=[-(a/2+l/2),0,o];break;case"right":c=[a/2+l/2,0,o];break;case"back":c=[0,0,o-300];break;default:c=[0,0,o]}let h=He(Jt(n.type).family)?.anchor?.(t,e,i,r);h&&(c=h);let p=Array.isArray(n.offset)?n.offset:[0,0,0];return c.map((d,f)=>d+(Number(p[f])||0))}function d1(n){let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let i of n){let s=Ma(i.description);for(let r=0;r<3;r++)t[r]=Math.min(t[r],s.min[r]+i.offset[r]),e[r]=Math.max(e[r],s.max[r]+i.offset[r])}return{min:t,max:e}}function $a(n,t={}){let e=Li(n),{family:i}=Jt(e.visual.type),s=Wa(e.visual),r=[];for(let g of e.components??[])for(let x of g.instances??[]){if(!x.visual||!Wr(x.visual.type))continue;let m=He(Jt(x.visual.type).family);m.fit&&r.push(m.fit(Wa(x.visual,s)))}let o=r.length?{recess:Math.max(...r.map(g=>g.recess??0)),topExtra:Math.max(...r.map(g=>g.topExtra??0)),wall:Math.max(...r.map(g=>g.wall??0))}:null,a=He(i),l=o&&a.faceZ!==void 0?a.faceZ+o.recess:Zh(i),c=[0,s.sill??0,0],h=[],p=[];h.push({key:"root",family:i,visual:e.visual,description:xp(e.visual),offset:c,norm:s});let d=(g,x,m,u,b)=>{for(let v of g??[])(v.instances??[]).forEach((y,C)=>{let E=y.visual;if(!E)return;let S=`${b}components/${v.id}/${C}`;if(!Wr(E.type)){p.push({key:S,type:E.type??null});return}let R=Wa(E,x),M=`${b}components/${v.id}/${C}`,_=u1(E,R,x,m,m===i&&o?l:void 0).map((w,I)=>w+u[I]);h.push({key:M,family:Jt(E.type).family,visual:E,description:xp(E,x),offset:_,norm:R}),d(y.components,R,Jt(E.type).family,_,`${M}/`)})};d(e.components,s,i,c,"");let f=d1(h);if(t.context!==!1&&t.context!==null){let g=He(i).context,x=typeof t.context=="object"?t.context:{},m=o?{wallThickness:Math.max(o.wall,200),topExtra:o.topExtra,appui:!0}:{},u=typeof g=="function"?g(s,f,Zh(i),x):Ke(g,i,s,f,l,{...x,...m});h.push({key:"context",family:"context",visual:null,description:u,offset:[0,0,0]})}for(let g of h)delete g.norm;return p.length&&console.warn(`render-3d: ${p.length} component(s) not drawn (unsupported type): ${p.map(g=>g.type).join(", ")}`),{products:h,bounds:f,family:i,skipped:p}}function yp(n){let t=Li(n),e=i=>{try{return!!He(Jt(i.type).family)?.needsContext}catch{return!1}};return e(t.visual)||(t.components??[]).some(i=>(i.instances??[]).some(s=>s.visual&&e(s.visual)))}var Xa={"three-quarter":{azimuth:.6,elevation:.3},front:{azimuth:0,elevation:.05},interior:{azimuth:Math.PI-.6,elevation:.3},"rear-three-quarter":{azimuth:-.6,elevation:.3}};Xa["3/4"]=Xa["three-quarter"];function vp(n="three-quarter"){let t=Xa[n];if(!t)throw new Error(`Unknown thumbnail view "${n}" (${Object.keys(Xa).join(", ")})`);return t}function qa(n,{fov:t=35,aspect:e=1,azimuth:i=.6,elevation:s=.3,margin:r=1.12}={}){let o=n.min.map((f,g)=>(f+n.max[g])/2),a=[Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],l=f1([a[2],0,-a[0]]),c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],h=Math.tan(t*Math.PI/360),p=h*e,d=0;for(let f of[n.min[0],n.max[0]])for(let g of[n.min[1],n.max[1]])for(let x of[n.min[2],n.max[2]]){let m=[f-o[0],g-o[1],x-o[2]],u=Kh(m,a);d=Math.max(d,u+r*Math.abs(Kh(m,l))/p,u+r*Math.abs(Kh(m,c))/h)}return d=Math.max(d,1),{target:o,position:o.map((f,g)=>f+a[g]*d),distance:d}}var bp=n=>n?.18:.32,Kh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],f1=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)};var sn=class extends Error{constructor(t){super(t),this.name="PatchError"}},p1=n=>n.replace(/~1/g,"/").replace(/~0/g,"~"),jh=n=>String(n).replace(/~/g,"~0").replace(/\//g,"~1");function Ya(n){if(typeof n!="string")throw new sn(`Path must be a string, got ${JSON.stringify(n)}`);if(n==="")return[];if(!n.startsWith("/"))throw new sn(`Invalid JSON Pointer "${n}" (must start with "/")`);return n.slice(1).split("/").map(p1)}function Za(n,t){if(t[0]!=="components"||!Array.isArray(n?.components)||t.length<2)return t;let e=n.components.findIndex(r=>r&&r.id===t[1]);if(e<0)return t;let i=["components",String(e)],s=t.slice(2);return s.length&&(/^\d+$/.test(s[0])||s[0]==="-")&&i.push("instances"),i.concat(s)}var Ni=n=>n===void 0?void 0:structuredClone(n);function fr(n,t,e){let i=n;for(let s of t){if(i===null||typeof i!="object")throw new sn(`Path "${e}" does not exist`);if(Array.isArray(i)){if(!/^\d+$/.test(s)||Number(s)>=i.length)throw new sn(`Path "${e}" does not exist (bad array index "${s}")`);i=i[Number(s)]}else{if(!Object.hasOwn(i,s))throw new sn(`Path "${e}" does not exist`);i=i[s]}}return i}function tu(n,t,e){return{parent:fr(n,t.slice(0,-1),e),key:t[t.length-1]}}function Qh(n,t,e,i){if(t.length===0)return e;let{parent:s,key:r}=tu(n,t,i);if(Array.isArray(s))if(r==="-")s.push(e);else{if(!/^\d+$/.test(r)||Number(r)>s.length)throw new sn(`Bad array index "${r}" in "${i}"`);s.splice(Number(r),0,e)}else if(s&&typeof s=="object")s[r]=e;else throw new sn(`Cannot add at "${i}"`);return n}function Mp(n,t,e){if(t.length===0)throw new sn("Cannot remove the whole document");let{parent:i,key:s}=tu(n,t,e);fr(n,t,e),Array.isArray(i)?i.splice(Number(s),1):delete i[s]}function m1(n,t,e,i){if(t.length===0)return e;fr(n,t,i);let{parent:s,key:r}=tu(n,t,i);return s[Array.isArray(s)?Number(r):r]=e,n}function eu(n,t){if(n===t)return!0;if(typeof n!="object"||typeof t!="object"||n===null||t===null||Array.isArray(n)!==Array.isArray(t))return!1;let e=Object.keys(n),i=Object.keys(t);return e.length!==i.length?!1:e.every(s=>Object.hasOwn(t,s)&&eu(n[s],t[s]))}function Sp(n,t){if(!Array.isArray(t))throw new sn("A patch must be an array of operations");let e=Ni(n);return t.forEach((i,s)=>{if(!i||typeof i!="object")throw new sn(`Operation ${s} is not an object`);let r=Za(e,Ya(i.path)),o=i.path;switch(i.op){case"add":e=Qh(e,r,Ni(i.value),o);break;case"remove":Mp(e,r,o);break;case"replace":e=m1(e,r,Ni(i.value),o);break;case"test":if(!eu(fr(e,r,o),i.value))throw new sn(`Test failed at "${o}"`);break;case"copy":{let a=Za(e,Ya(i.from));e=Qh(e,r,Ni(fr(e,a,i.from)),o);break}case"move":{let a=Za(e,Ya(i.from)),l=Ni(fr(e,a,i.from));Mp(e,a,i.from),e=Qh(e,Za(e,Ya(i.path)),l,o);break}default:throw new sn(`Unknown operation "${i.op}" at index ${s}`)}}),e}function wp(n,t,e=""){let i=[],s=(r,o,a)=>{if(eu(r,o))return;if(r&&o&&typeof r=="object"&&typeof o=="object"&&Array.isArray(r)===Array.isArray(o)){if(Array.isArray(r)){if(r.length!==o.length)return i.push({op:"replace",path:a,value:Ni(o)});r.forEach((c,h)=>s(r[h],o[h],`${a}/${h}`));return}for(let c of Object.keys(r))Object.hasOwn(o,c)||i.push({op:"remove",path:`${a}/${jh(c)}`});for(let c of Object.keys(o))Object.hasOwn(r,c)?s(r[c],o[c],`${a}/${jh(c)}`):i.push({op:"add",path:`${a}/${jh(c)}`,value:Ni(o[c])});return}i.push({op:"replace",path:a,value:Ni(o)})};return s(n,t,e),i}function We(n,t,e){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var Ep=n=>n*n*(3-2*n),Ie=(n,t)=>(n%t+t)%t;function bn(n,t,e,i,s){let r=Math.floor(n),o=Math.floor(t),a=Ep(n-r),l=Ep(t-o),c=We(Ie(r,e),Ie(o,i),s),h=We(Ie(r+1,e),Ie(o,i),s),p=We(Ie(r,e),Ie(o+1,i),s),d=We(Ie(r+1,e),Ie(o+1,i),s);return c+(h-c)*a+(p-c)*l+(c-h-p+d)*a*l}function Ui(n,t,e,i,s,r){let o=0,a=.5,l=0;for(let c=0;c<s;c++){let h=2**c;o+=a*bn(n*e*h,t*i*h,e*h,i*h,r+c*17),l+=a,a*=.5}return o/l}var dn=n=>n<0?0:n>1?1:n;function Tp(n,t,e,i=48){let s=Ui(n,t,2,3,4,e)*2.4+Ui(n,t,1,2,2,e+5)*1.5,r=t*i+s,a=(.5+.5*Math.sin(r*Math.PI*2))**2.5,l=Ui(n,t,4,160,3,e+9),c=Ui(n,t,1,6,3,e+13),h=bn(n*240,t*90,240,90,e+3)>.9?.05:0;return dn(.98-.1*a-.14*l-.09*c-h)}function g1(n,t,e,i){let r=Math.floor(t*8),o=t*8-r,a=We(r,0,i+1),l=Ie(n+a,1),c=Math.floor(l*2),h=l*2-c,p=.9+.1*We(r,c,i+2),d=Tp(Ie(h*.5+We(r,c,i+4),1),Ie(o*.25+We(r,c,i+6),1),i+r,3);return Math.min(h,1-h)*(e/2)<1.4||Math.min(o,1-o)*(e/8)<1.2?.5:dn(d*p)}function x1(n,t,e){let i=Ui(n,t,3,3,5,e),s=bn(n*128,t*128,128,128,e+4),r=bn(n*48,t*48,48,48,e+8)>.93?.12:0;return dn(.74+.2*i+.06*s-r)}function _1(n,t,e){let i=bn(n*256,t*256,256,256,e),s=bn(n*100,t*100,100,100,e+2),r=Ui(n,t,4,4,3,e+5),o=s>.88?-.14:s<.1?.06:0;return dn(.9+.06*(i-.5)+.05*(r-.5)+o)}function y1(n,t,e,i,s=2){let r=n*s,o=t*s,a=Math.floor(r),l=Math.floor(o),c=(r-a)*(e/s),h=(o-l)*(e/s);if(Math.min(c,e/s-c,h,e/s-h)<1.8)return .58+.06*bn(n*64,t*64,64,64,i);let d=.93+.07*We(a,l,i);return dn(d-.04*Ui(n,t,3,3,2,i+1))}function v1(n,t,e,i){let s=Math.floor(t*e),r=We(s,0,i)*.6+We(s>>2,1,i)*.4,o=bn(n*4,t*e*.5,4,e/2,i+3);return dn(.8+.14*r+.06*o-.04)}function b1(n,t){let e=Ie(n+t,1),i=(s,r)=>Math.exp(-(((e-s)/r)**2));return dn(.82+.16*i(.3,.05)+.1*i(.62,.02)-.05*t)}function M1(n,t,e){let s=n*16,r=t*16,o=Math.floor(s),a=Math.floor(r),l=9,c=9;for(let h=-1;h<=1;h++)for(let p=-1;p<=1;p++){let d=o+p,f=a+h,g=d+We(Ie(d,16),Ie(f,16),e),x=f+We(Ie(d,16),Ie(f,16),e+7),m=Math.hypot(g-s,x-r);m<l?(c=l,l=m):m<c&&(c=m)}return dn(.62+.38*Math.min(1,(c-l)*2.2))}function S1(n,t,e,i){let s=Math.floor(n*e),r=Math.floor(t*e),o=((s>>1)+(r>>1))%2===0,a=Math.abs(Math.sin(o?(r%2+.5)*1.5:(s%2+.5)*1.5));return dn(.74+.14*a+.08*We(s,r,i))}function w1(n,t,e,i){let s=Math.abs(t-.5);return(Math.abs(s-.2)<.012?.2:.85)*(.92+.08*We(Math.floor(n*e),Math.floor(t*e),i))}function E1(n,t,e,i){let s=Math.abs(t-.5);return(Ie(n*8+(t<.5?s:-s)*2.4,1)<.2&&s>.05?.2:.85)*(.94+.06*We(Math.floor(n*e),Math.floor(t*e),i))}function T1(n,t){let e=n*12,i=t*14,s=Math.floor(i),r=Ie(e+s%2*.5,1)-.5,o=Ie(i,1)-.5;return Math.hypot(r,o)<.26?1:.35}function A1(n,t,e,i){let s=Ie(n*2,2)<1?1:.58,r=Math.floor(n*e),o=Math.floor(t*e);return dn(s*(.94+.06*((r+o)%2))-.03*We(r,o,i))}function C1(n,t,e){let i=Ui(n,t,4,4,4,e),s=bn(n*200,t*200,200,200,e+3),r=bn(n*90,t*90,90,90,e+6),o=r>.82?.14:r<.12?-.1:0;return dn(.74+.16*(i-.5)+.14*(s-.5)+o)}function R1(n,t,e){let i=bn(n*64,t*64,64,64,e),s=bn(n*160,t*160,160,160,e+4),r=i>.9?.1:i<.08?-.1:0;return dn(.9+.05*(s-.5)+r)}var pr={asphalt:{size:256,tile:1400,map:!0,bump:.7,paint:(n,t,e)=>C1(n/e,t/e,111)},flake:{size:128,tile:160,map:!0,bump:0,paint:(n,t,e)=>R1(n/e,t/e,121)},stripes:{size:128,tile:240,map:!0,bump:.15,paint:(n,t,e)=>A1(n/e,t/e,e,101)},wood:{size:256,tile:900,grain:!0,map:!0,bump:.25,paint:(n,t,e)=>Tp(n/e,t/e,11)},parquet:{size:512,tile:1120,map:!0,bump:.35,paint:(n,t,e)=>g1(n/e,t/e,e,23)},tile:{size:256,tile:1200,map:!0,bump:.6,paint:(n,t,e)=>y1(n/e,t/e,e,31)},concrete:{size:256,tile:1600,map:!0,bump:.5,paint:(n,t,e)=>x1(n/e,t/e,41)},quartz:{size:256,tile:500,map:!0,bump:.1,paint:(n,t,e)=>_1(n/e,t/e,51)},brushed:{size:256,tile:400,grain:!0,map:!0,bump:.08,paint:(n,t,e)=>v1(n/e,t/e,e,61)},mirror:{size:128,tile:1e3,map:!0,bump:0,paint:(n,t,e)=>b1(n/e,t/e)},leather:{size:128,tile:70,map:!0,bump:.5,paint:(n,t,e)=>M1(n/e,t/e,71)},fabric:{size:64,tile:24,map:!0,bump:.3,paint:(n,t,e)=>S1(n/e,t/e,e,81)},"tread-road":{size:128,tile:100,map:!1,bump:1,paint:(n,t,e)=>w1(n/e,t/e,e,91)},"tread-touring":{size:128,tile:100,map:!1,bump:1.4,paint:(n,t,e)=>E1(n/e,t/e,e,92)},"tread-studded":{size:128,tile:100,map:!1,bump:2,paint:(n,t,e)=>T1(n/e,t/e)}};function Ap(n){let t=pr[n];if(!t)return null;let{size:e}=t,i=new Uint8Array(e*e*4);for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=Math.round(dn(t.paint(r+.5,s+.5,e))*255),a=(s*e+r)*4;i[a]=i[a+1]=i[a+2]=o,i[a+3]=255}return{size:e,data:i}}var Te=.001,fi=new Map;function nu(n,t,e,i=1){if(fi.has(n))return fi.get(n);let s=document.createElement("canvas");s.width=s.height=t,e(s.getContext("2d"),t);let r=new In(s);return r.wrapS=r.wrapT=Gs,r.repeat.set(i,i),r.colorSpace=Se,fi.set(n,r),r}function I1(n,t,e){let i=nu("weave",32,(s,r)=>{s.fillStyle="#ffffff",s.fillRect(0,0,r,r),s.fillStyle="rgba(0,0,0,0.30)",s.fillRect(0,0,r,4),s.fillRect(0,0,4,r),s.fillStyle="rgba(0,0,0,0.10)",s.fillRect(16,0,8,r),s.fillRect(0,16,r,8)}).clone();return i.repeat.set(Math.max(1,t/n),Math.max(1,e/n)),i.anisotropy=4,i.needsUpdate=!0,i}function P1(n,t){let e=`proc:${n}:${t}`;if(fi.has(e))return fi.get(e);let{size:i,data:s}=Ap(n),r=new ea(s,i,i,ln);return r.wrapS=r.wrapT=Gs,r.colorSpace=t?Se:Fn,r.generateMipmaps=!0,r.minFilter=jn,r.magFilter=xn,r.anisotropy=4,r.needsUpdate=!0,fi.set(e,r),r}function D1(n,t,e,i){let s=pr[t];if(!s)return;let r=o=>{let a=P1(t,o);if(!e&&!i)return a;let l=a.clone();return l.repeat.set(e?.[0]??1,e?.[1]??1),i&&l.offset.set(i[0],i[1]),l.needsUpdate=!0,l};s.map&&(n.map=r(!0)),s.bump&&(n.bumpMap=r(!1),n.bumpScale=s.bump)}function L1(){return nu("noise",128,(n,t)=>{let e=n.createImageData(t,t);for(let i=0;i<t*t;i++){let s=110+Math.floor(Math.random()*90);e.data.set([s,s,s,255],i*4)}n.putImageData(e,0,0)},6)}function N1(n){if(n.role==="glass"){let s=!!n.frosted,r=!!n.inner;return new Fr({color:n.color,transparent:!0,opacity:s?r?.5:.7:(.14+(1-n.gloss)*.2)*(r?.8:1),roughness:s?.7:Math.max(.02,(1-n.gloss)*.35),metalness:0,envMapIntensity:.6+n.gloss*1.6,specularIntensity:1,depthWrite:!1,side:gn})}if(n.invisible)return new ai({visible:!1});if(n.flat){if(!n.gradient)return new ai({color:n.color});let s=nu(`grad:${n.gradient}`,64,(r,o)=>{let a=r.createLinearGradient(0,0,0,o);a.addColorStop(0,n.gradient[0]),a.addColorStop(1,n.gradient[1]),r.fillStyle=a,r.fillRect(0,0,o,o)});return new ai({map:s})}if(n.emissive)return new Ai({color:n.color,emissive:n.color,emissiveIntensity:3,roughness:.4});let t={color:n.color,roughness:.55,metalness:0},e=n.tex??(n.finish==="wood"?"wood":n.finish==="metallic"?"flake":null);switch(n.finish){case"matt":t.roughness=.9;break;case"gloss":t.roughness=.2;break;case"textured":t.roughness=.8,t.bumpMap=L1(),t.bumpScale=.6;break;case"wood":t.roughness=.62;break;case"metallic":t.roughness=.38,t.metalness=.4,t.envMapIntensity=1.3;break;default:t.roughness=.5}e&&D1(t,e,n.repeat,n.offset),n.weave&&(t.map=I1(n.weave.cell,n.weave.w,n.weave.h)),n.opacity!==void 0&&!n.role&&(t.transparent=!0,t.opacity=n.opacity,t.depthWrite=!1,t.side=gn),n.metal&&(t.metalness=.85,t.roughness=.32,t.envMapIntensity=1.6),n.rough!==void 0&&(t.roughness=n.rough),n.metalness!==void 0&&(t.metalness=n.metalness),n.envIntensity!==void 0&&(t.envMapIntensity=n.envIntensity);let i=n.clearcoat??(n.finish==="metallic"?.85:0);return i?new Fr({...t,clearcoat:i,clearcoatRoughness:.06}):new Ai(t)}function Rp(n){let t={};for(let[e,i]of Object.entries(n))t[e]=N1(i);return t}var U1={x:[0,0,-Math.PI/2],y:[0,0,0],z:[Math.PI/2,0,0]};function O1(n,t,e){let i=`shadow:${n}:${t}:${e}`;if(fi.has(i))return fi.get(i);let s=Math.min(1,256/Math.max(n[0],n[1])),r=Math.max(8,Math.round(n[0]*s)),o=Math.max(8,Math.round(n[1]*s)),a=document.createElement("canvas");a.width=r,a.height=o;{let c=a.getContext("2d"),h=c.createImageData(r,o),p=Math.max(1e-6,(n[0]-t[0])/2,(n[1]-t[1])/2);for(let d=0;d<o;d++)for(let f=0;f<r;f++){let g=(f+.5)/r*n[0]-n[0]/2,x=(d+.5)/o*n[1]-n[1]/2,m=Math.abs(g)-t[0]/2,u=Math.abs(x)-t[1]/2,b=Math.hypot(Math.max(m,0),Math.max(u,0))+Math.min(Math.max(m,u),0),v=b<=0?1:Math.max(0,1-b/p)**2;e&&(v=b<=0?0:v);let y=(d*r+f)*4;h.data[y]=h.data[y+1]=h.data[y+2]=0,h.data[y+3]=Math.round(v*255)}c.putImageData(h,0,0)}let l=new In(a);return l.colorSpace=Se,fi.set(i,l),l}function Cp(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return(t>>>0)%997/997}function F1(n,t,e,i,s=e.tile){let r=n.attributes.uv,o=[[t[2],t[1]],[t[2],t[1]],[t[0],t[2]],[t[0],t[2]],[t[0],t[1]],[t[0],t[1]]],a=Cp(i),l=Cp(i+"#");for(let c=0;c<6;c++){let[h,p]=o[c],d=e.grain&&p>h;for(let f=0;f<4;f++){let g=r.getX(c*4+f),x=r.getY(c*4+f);r.setXY(c*4+f,(d?x*p:g*h)/s+a,(d?g*h:x*p)/s+l)}}r.needsUpdate=!0}var B1=["+x","-x","+y","-y","+z","-z"];function io(n){let t=Rp(n.materials),e=(o,a)=>o.position.set(a[0]*Te,a[1]*Te,a[2]*Te),i=(o,a,l)=>{o.name=a.name,o.userData.mat=l[0],o.userData.mats=l,o.userData.part=a.part;let c=n.materials[l[0]],h=c?.role==="glass",p=a.part==="hinge"||a.part==="handle"||a.part==="spacer";return o.castShadow=!h&&!c?.emissive&&!p,o.receiveShadow=!h&&!p,h&&(o.renderOrder=2),o.material=l.length>1?l.map(d=>t[d]):t[l[0]],o},s=o=>{if(o.kind==="group"){let d=new Bn;return d.name=o.name,d.position.set(o.position[0]*Te,o.position[1]*Te,o.position[2]*Te),d.rotation.set(...o.rotation),o.children.forEach(f=>d.add(s(f))),d}if(o.kind==="light"){let d=new ua(o.color,o.intensity,o.distance*Te,1.5);return e(d,o.position),d}if(o.kind==="extrusion"){let d=lh(o),f=new Be;f.setAttribute("position",new le(d.positions.map(x=>x*Te),3)),f.setAttribute("normal",new le(d.normals,3)),f.setIndex(d.indices);for(let x of d.groups)f.addGroup(x.start,x.count,x.material);if(n.materials[o.material]?.finish==="metallic"){let x=pr.flake.tile,m=[];for(let u=0;u<d.positions.length;u+=3){let[b,v,y]=[d.positions[u],d.positions[u+1],d.positions[u+2]],[C,E,S]=[Math.abs(d.normals[u]),Math.abs(d.normals[u+1]),Math.abs(d.normals[u+2])];m.push(...C>=E&&C>=S?[y/x,v/x]:E>=S?[b/x,y/x]:[b/x,v/x])}f.setAttribute("uv",new le(m,2))}let g=d.groups.some(x=>x.material===1)?[o.material,o.material2??o.material]:[o.material];return i(new Ae(f,void 0),o,g)}if(o.kind==="slab"){let d=nf({outer:o.outer,hole:o.hole,z0:o.z0,z1:o.z1}),f=new Be;f.setAttribute("position",new le(d.positions.map(u=>u*Te),3)),f.setAttribute("normal",new le(d.normals,3));let g=[],x=n.materials[o.material],m=x?.tileMM??pr[x?.tex??(x?.finish==="wood"?"wood":"")]?.tile??500;for(let u=0;u<d.positions.length;u+=3)g.push(d.positions[u]/m,d.positions[u+1]/m);f.setAttribute("uv",new le(g,2)),f.setIndex(d.indices);for(let u of d.groups)f.addGroup(u.start,u.count,u.material);return i(new Ae(f,void 0),o,[o.material,o.material2??o.material])}if(o.kind==="cylinder"){let d=new oa((o.radiusEnd??o.radius)*Te,o.radius*Te,o.height*Te,o.segments??32,1),f=i(new Ae(d,void 0),o,[o.material]);return e(f,o.position),Array.isArray(o.axis)?f.quaternion.setFromUnitVectors(new O(0,1,0),new O(...o.axis)):f.rotation.set(...U1[o.axis]),f}if(o.kind==="torus"){let d=new la(o.radius*Te,o.tube*Te,16,o.segments??48),f=i(new Ae(d,void 0),o,[o.material]);return e(f,o.position),o.flat&&o.flat!==1&&(f.scale.z=o.flat),o.axis==="x"&&(f.rotation.y=Math.PI/2),o.axis==="y"&&(f.rotation.x=Math.PI/2),f}if(o.kind==="sphere"){let d=new aa(1,20,14);d.scale(o.radii[0]*Te,o.radii[1]*Te,o.radii[2]*Te);let f=i(new Ae(d,void 0),o,[o.material]);return e(f,o.position),f}if(o.kind==="decal"){let d=n.materials[o.material],f=new ai({color:0,map:O1(o.size,o.rect,o.hole),transparent:!0,opacity:d.opacity??.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!1}),g=new Ae(new Zs(o.size[0]*Te,o.size[1]*Te),f);return g.name=o.name,g.userData.part=o.part,g.userData.decal=!0,g.renderOrder=1,e(g,o.position),o.axis==="y"&&(g.rotation.x=-Math.PI/2),g}let a=new Ji(o.size[0]*Te,o.size[1]*Te,o.size[2]*Te),l=n.materials[o.material],c=pr[l?.tex??(l?.finish==="wood"?"wood":"")];c&&!l.repeat&&!l.offset&&F1(a,o.size,c,o.name,l.tileMM??c.tile);let h=o.faces?B1.map(d=>o.faces[d]??o.material):[o.material],p=i(new Ae(a,void 0),o,h);return e(p,o.position),p},r=s(n.root);return r.userData.materials=t,r}function Ip(n,t){let e=n.userData.materials??{},i=Rp(t);n.traverse(s=>{let r=s.userData.mats;s.isMesh&&r&&r.every(o=>i[o])&&(s.material=r.length>1?r.map(o=>i[o]):i[r[0]])}),Object.values(e).forEach(s=>s.dispose()),n.userData.materials=i}function mr(n){n.traverse(t=>{t.geometry&&t.geometry.dispose(),t.userData.decal&&t.material.dispose()}),Object.values(n.userData.materials??{}).forEach(t=>t.dispose())}var Ce=.001;function Lp(n,t={}){let e={background:"#e6e9ec",context:!0,shadows:!0,...t},i=new Js({antialias:!0,preserveDrawingBuffer:!!e.preserveDrawingBuffer});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.shadowMap.enabled=e.shadows,i.shadowMap.type=$c,i.toneMapping=zr,i.toneMappingExposure=1.15,i.outputColorSpace=Se,i.domElement.style.cssText="display:block;width:100%;height:100%",n.appendChild(i.domElement);let s=new Ks,r=new Gt(e.background),o=(()=>{let H=document.createElement("canvas");H.width=4,H.height=256;let K=H.getContext("2d"),$=r.clone().multiplyScalar(.93),ut=r.clone().multiplyScalar(1.03),X=rt=>`#${rt.getHexString()}`,j=K.createLinearGradient(0,0,0,256);j.addColorStop(0,X($)),j.addColorStop(.55,X(ut)),j.addColorStop(1,X(ut)),K.fillStyle=j,K.fillRect(0,0,4,256);let at=new In(H);return at.colorSpace=Se,at})();s.background=o,s.fog=new jo(r.clone().multiplyScalar(1.03),25,70);let a=new Ti(i),l=(()=>{let H=document.createElement("canvas");H.width=512,H.height=256;let K=H.getContext("2d"),$=K.createLinearGradient(0,0,0,256);$.addColorStop(0,"#6f9bd0"),$.addColorStop(.42,"#dfe8f2"),$.addColorStop(.5,"#f6f6f3"),$.addColorStop(.56,"#a9a9a3"),$.addColorStop(1,"#6f6e69"),K.fillStyle=$,K.fillRect(0,0,512,256);let ut=K.createRadialGradient(150,70,2,150,70,60);ut.addColorStop(0,"rgba(255,252,240,1)"),ut.addColorStop(1,"rgba(255,252,240,0)"),K.fillStyle=ut,K.fillRect(0,0,512,256);let X=new In(H);return X.mapping=qi,X.colorSpace=Se,X})(),c=a.fromEquirectangular(l).texture;l.dispose(),s.environment=c,s.environmentIntensity=.55,s.add(new Qs(16777215,12104874,.35));let h=new tr(16775922,1.7);h.castShadow=e.shadows,h.shadow.mapSize.set(4096,4096),h.shadow.bias=-15e-5,h.shadow.normalBias=.02,h.shadow.radius=3,s.add(h,h.target);let p=new Ae(new ra(60,64),new Ai({color:"#d5d8db",roughness:1}));p.rotation.x=-Math.PI/2,p.position.y=-.002,p.receiveShadow=!0,s.add(p);let d=new Fe(35,1,.05,200),f=new xa(d,i.domElement);f.maxPolarAngle=Math.PI*.495,f.enableDamping=!1;let g=null,x=e.view??"exterior",m=null,u=new Map,b=0,v=!1,y=()=>{b||v||(b=requestAnimationFrame(()=>{b=0,C()}))};function C(){v||(i.render(s,d),i.domElement.dataset.rendered=String(Number(i.domElement.dataset.rendered||0)+1))}f.addEventListener("change",y);function E(){let H=n.clientWidth||800,K=n.clientHeight||600;i.setSize(H,K,!1),d.aspect=H/K,d.updateProjectionMatrix(),y()}let S=typeof ResizeObserver<"u"?new ResizeObserver(E):null;S?.observe(n),E();let R=!!e.dimensions,M=new Bn;s.add(M);function _(H){let K=document.createElement("canvas");K.width=256,K.height=64;let $=K.getContext("2d");$.fillStyle="rgba(255,255,255,0.92)",$.strokeStyle="#2a3036",$.lineWidth=3,$.beginPath(),$.roundRect(4,8,248,48,14),$.fill(),$.stroke(),$.fillStyle="#1b2025",$.font="bold 30px sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText(H,128,33);let ut=new ta(new Ur({map:new In(K),depthTest:!1,transparent:!0}));return ut.renderOrder=10,ut}function w(){for(let H of[...M.children])M.remove(H),H.geometry?.dispose(),H.material?.map?.dispose(),H.material?.dispose()}function I(H,K,$,ut){let X=[H,K,H.clone().sub($),H.clone().add($),K.clone().sub($),K.clone().add($)],j=new Be().setFromPoints([X[0],X[1],X[2],X[3],X[4],X[5]]),at=new sa(j,new Or({color:2764854,depthTest:!1}));at.renderOrder=9,M.add(at);let rt=_(`${Math.round(ut)} mm`);rt.position.copy(H.clone().add(K).multiplyScalar(.5));let bt=Math.max(.24,H.distanceTo(K)*.08);rt.scale.set(bt*4,bt,1),M.add(rt)}function P(){if(w(),!R||!F)return;let H=F.products.find(Tt=>Tt.key==="root");if(!H)return;let K=U(H),[$,ut,X]=K.min.map(Tt=>Tt*Ce),[j,at,rt]=K.max.map(Tt=>Tt*Ce),bt=.18,ht=(Tt,Vt,Bt)=>new O(Tt,Vt,Bt);I(ht($,ut,rt+bt),ht(j,ut,rt+bt),ht(0,.05,0),(j-$)/Ce),I(ht(j+bt,ut,rt+bt),ht(j+bt,at,rt+bt),ht(.05,0,0),(at-ut)/Ce),F.family==="pergola"&&I(ht(j+.7,ut,X),ht(j+.7,ut,rt),ht(.05,0,0),(rt-X)/Ce),y()}function L(H){let K=new Set;for(let $ of H.products){K.add($.key);let ut=JSON.stringify([$.description.root,$.offset]),X=JSON.stringify($.description.materials),j=u.get($.key);if(j&&j.geoKey===ut){j.matKey!==X&&(Ip(j.group,$.description.materials),j.matKey=X);continue}j&&(s.remove(j.group),mr(j.group));let at=io($.description);at.position.set($.offset[0]*Ce,$.offset[1]*Ce,$.offset[2]*Ce),s.add(at),u.set($.key,{group:at,geoKey:ut,matKey:X})}for(let[$,ut]of u)K.has($)||(s.remove(ut.group),mr(ut.group),u.delete($))}function U(H){let K=Ma(H.description);return{min:K.min.map(($,ut)=>$+H.offset[ut]),max:K.max.map(($,ut)=>$+H.offset[ut])}}function N(H){let K=H.bounds;return{center:new O((K.min[0]+K.max[0])/2*Ce,(K.min[1]+K.max[1])/2*Ce,(K.min[2]+K.max[2])/2*Ce),size:new O((K.max[0]-K.min[0])*Ce,(K.max[1]-K.min[1])*Ce,(K.max[2]-K.min[2])*Ce)}}let F=null;function B(H){let{center:K,size:$}=N(H);m={center:K.clone(),size:$.clone()};let ut=He(H.family)?.camera?.walled??!0,X=x==="interior"?-1:1,at=He(H.family)?.camera?.interiorFront&&X<0?-.9:(X>0?0:Math.PI)+X*.4,rt=ut?.1:.5,bt=H.bounds,ht=qa(bt,{fov:d.fov,aspect:d.aspect,azimuth:at,elevation:rt,margin:ut?1.35:1.2}),Tt=ht.distance*Ce;d.position.set(ht.position[0]*Ce,ht.position[1]*Ce,ht.position[2]*Ce),f.target.copy(K);let Vt=e.orbit==="horizontal"||e.orbit!=="free"&&ut;f.minPolarAngle=Vt?Math.PI*.42:0,f.maxPolarAngle=Vt?Math.PI*.55:Math.PI*.495,f.enablePan=!Vt,f.minDistance=Tt*.15,f.maxDistance=Tt*4,f.update();let Bt=Math.max($.x,$.y,$.z)*1.4+1;h.position.set(K.x+X*-Bt*.6,K.y+Bt*1.1,K.z+X*Bt*1),h.target.position.copy(K);let jt=h.shadow.camera;jt.left=jt.bottom=-Bt*1.3,jt.right=jt.top=Bt*1.3,jt.near=.1,jt.far=Bt*6,jt.updateProjectionMatrix(),y()}function z(H,{refit:K}){let $=$a(H,{context:e.context});g=H,F=$,L($);let ut=N($),X=m&&(ut.size.length()>m.size.length()*1.6||ut.size.length()<m.size.length()/1.6);K||!m||X?B($):y(),P()}return{show(H){z(structuredClone(Li(H)),{refit:!0})},update(H){if(!g)throw new Error("update() called before show()");z(Sp(g,H),{refit:!1})},async exportGLTF(){let{GLTFExporter:H}=await Promise.resolve().then(()=>(Dp(),Pp)),K=[...u].filter(([$])=>$!=="context").map(([,$])=>$.group);return new H().parseAsync(K,{binary:!0})},setDimensions(H){R=!!H,P()},snapshot(){return C(),i.domElement.toDataURL("image/png")},setContext(H){e.context=H&&typeof H=="object"?H:!!H,g&&z(g,{refit:!1})},setView(H){if(H!=="exterior"&&H!=="interior")throw new Error(`Unknown view "${H}" (exterior | interior)`);x=H,F&&B(F)},fit(){F&&B(F)},setCamera({azimuth:H=0,elevation:K=.15,zoom:$=1,offset:ut=[0,0,0]}={}){if(!F)return;let{center:X,size:j}=N(F);X.add(new O(ut[0]*Ce,ut[1]*Ce,ut[2]*Ce));let at=Math.max(j.x,j.y,j.z*.8)/2/Math.tan(d.fov*Math.PI/360)*(He(F.family)?.camera?.walled??!0?2.1:1.6)*$;d.position.set(X.x+Math.sin(H)*Math.cos(K)*at,X.y+Math.sin(K)*at,X.z+Math.cos(H)*Math.cos(K)*at),f.target.copy(X),f.update(),y()},getItem(){return g?structuredClone(g):null},renderNow:C,get canvas(){return i.domElement},get scene(){return s},dispose(){v=!0,cancelAnimationFrame(b),S?.disconnect(),f.dispose();for(let H of u.values())mr(H.group);u.clear(),c.dispose(),o.dispose(),a.dispose(),i.dispose(),i.domElement.remove()}}}var so=.001,Gn=null,Np=Promise.resolve();function k1(){if(Gn)return Gn;let n=document.createElement("canvas"),t=new Js({canvas:n,antialias:!0,alpha:!0,premultipliedAlpha:!0});t.toneMapping=zr,t.toneMappingExposure=1.15,t.outputColorSpace=Se;let e=new Ks,i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,128);for(let[h,p]of[[0,"#6f9bd0"],[.42,"#dfe8f2"],[.5,"#f6f6f3"],[.56,"#a9a9a3"],[1,"#6f6e69"]])r.addColorStop(h,p);s.fillStyle=r,s.fillRect(0,0,256,128);let o=new In(i);o.mapping=qi,o.colorSpace=Se;let a=new Ti(t),l=a.fromEquirectangular(o).texture;o.dispose(),a.dispose(),e.environment=l,e.environmentIntensity=.6,e.add(new Qs(16777215,12104874,.45));let c=new tr(16775922,1.8);return c.position.set(-3,6,5),e.add(c),Gn={renderer:t,scene:e,camera:new Fe(35,1,.05,500),canvas:n,env:l},Gn}function Up(){Gn&&(Gn.env.dispose(),Gn.renderer.dispose(),Gn.renderer.forceContextLoss?.(),Gn=null)}function z1(n){let t=n.max[0]-n.min[0],e=Math.max(n.max[2]-n.min[2],200),i=new Ht;i.add("contact",{hex:"#000000",finish:"matt"},{role:"shadow",opacity:.32});let s=(n.min[0]+n.max[0])/2,r=(n.min[2]+n.max[2])/2;return{materials:i.map,root:vt("shadow",[0,0,0],[Ge("ground",[t+600,e+600],[t,e],[s,.5,r],"contact",{axis:"y"})])}}function H1(n,{width:t=256,height:e=256,background:i=null,view:s="three-quarter",timings:r}={}){let o=()=>performance.now(),a=o(),l=$a(n,{context:yp(n)?{wallMargin:500,roof:!1}:!1}),c=He(l.family)?.camera?.walled??!0,h=vp(s),p=qa(l.bounds,{aspect:t/e,azimuth:h.azimuth,elevation:s==="front"?h.elevation:bp(c),fov:35}),{renderer:d,scene:f,camera:g}=k1();d.setPixelRatio(1),d.setSize(t,e,!1),d.setClearColor(i??0,i?1:0),g.aspect=t/e,g.position.set(...p.position.map(C=>C*so)),g.lookAt(...p.target.map(C=>C*so)),g.updateProjectionMatrix();let x=o(),m=[];for(let C of l.products){let E=io(C.description);E.position.set(C.offset[0]*so,C.offset[1]*so,C.offset[2]*so),f.add(E),m.push(E)}if(l.bounds.min[1]<=50){let C=io(z1(l.bounds));f.add(C),m.push(C)}let u=o();d.render(f,g);let b=o(),v=Gn.canvas.toDataURL("image/png"),y=o();for(let C of m)f.remove(C),mr(C);return r&&Object.assign(r,{build:x-a,meshes:u-x,render:b-u,encode:y-b}),v}function Op(n,t={}){let e=Np.then(()=>H1(n,t));return Np=e.catch(()=>{}),e}var su=n=>n&&typeof n=="object";function Fp(n,t){let e=!1,i=(s,r)=>{if(typeof s=="number"&&typeof r=="number")return s!==r&&(e=!0),!0;if(!su(s)||!su(r))return s===r;if(Array.isArray(s)!==Array.isArray(r))return!1;let o=Object.keys(s),a=Object.keys(r);return o.length!==a.length?!1:o.every(l=>Object.hasOwn(r,l)&&i(s[l],r[l]))};return i(n,t)&&e}function Bp(n,t,e){let i=(s,r)=>typeof s=="number"&&typeof r=="number"?s===r?s:s+(r-s)*e:su(s)?Array.isArray(s)?s.map((o,a)=>i(o,r[a])):Object.fromEntries(Object.keys(s).map(o=>[o,i(s[o],r[o])])):s;return i(n,t)}var kp=n=>n<.5?2*n*n:1-(-2*n+2)**2/2;function zp(n){try{let t=Li(n).visual.type;return Wr(t)}catch{return!1}}function Hp(){return{supports:zp,get families(){return Gr},registerFamily:re,mount(n,t,e={}){let{tween:i=250,onError:s,...r}=e,o=Lp(n,r),a=structuredClone(Li(t));o.show(a);let l=0,c=()=>{l&&(cancelAnimationFrame(l),l=0)},h=d=>{let f=wp(a,d);if(f.length){try{o.update(f)}catch(g){if(g?.name!=="PatchError")throw g;o.show(d)}a=d}};return{update(d){c();let f=structuredClone(Li(d));if(!i||typeof requestAnimationFrame>"u"||!Fp(a,f)){h(f);return}let g=a,x=performance.now(),m=u=>{let b=Math.max(0,Math.min(1,(u-x)/i));try{h(b>=1?f:Bp(g,f,kp(b)))}catch(v){l=0,s?s(v):console.error(v);return}l=b<1?requestAnimationFrame(m):0};l=requestAnimationFrame(m)},setView:d=>o.setView(d),getItem:()=>structuredClone(a),snapshot:()=>o.snapshot(),viewer:o,dispose(){c(),o.dispose()}}},thumbnail:(n,t)=>Op(n,t),disposeThumbnails:Up}}var V1=Hp;return Jp(G1);})();
window.OQF3D=__oqf3d.create3DPlugin();
