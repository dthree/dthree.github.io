/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const y_={ROTATE:0,DOLLY:1,PAN:2},__={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,Ih=1,Jd=2,Sf=1,Qd=2,Yi=3,rs=0,Jn=1,dn=2,ss=0,ho=1,Dh=2,Uh=3,zh=4,Ga=5,gs=100,e0=101,t0=102,n0=103,i0=104,s0=200,Fs=201,o0=202,r0=203,Wc=204,Xc=205,a0=206,c0=207,l0=208,h0=209,u0=210,f0=211,d0=212,p0=213,m0=214,qc=0,jc=1,Yc=2,mo=3,$c=4,Zc=5,Kc=6,Jc=7,Tf=0,x0=1,g0=2,Ss=0,v0=1,y0=2,_0=3,b0=4,w0=5,M0=6,S0=7,Nh="attached",T0="detached",Ef=300,xo=301,go=302,Qc=303,el=304,Wa=306,vo=1e3,ci=1001,Pa=1002,Xt=1003,Af=1004,Zo=1005,It=1006,ga=1007,zn=1008,Ui=1009,Rf=1010,Cf=1011,ur=1012,Ql=1013,as=1014,Pn=1015,pn=1016,eh=1017,th=1018,fr=1020,Pf=35902,Lf=35899,If=1021,Df=1022,Gn=1023,dr=1026,pr=1027,Os=1028,nh=1029,Eo=1030,ih=1031,Xa=1033,va=33776,ya=33777,_a=33778,ba=33779,tl=35840,nl=35841,il=35842,sl=35843,ol=36196,rl=37492,al=37496,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,xl=37816,gl=37817,vl=37818,yl=37819,_l=37820,bl=37821,wl=36492,Ml=36494,Sl=36495,Tl=36283,El=36284,Al=36285,Rl=36286,mr=2300,xr=2301,ic=2302,Fh=2400,kh=2401,Oh=2402,E0=2500,A0=0,Uf=1,Cl=2,R0=3200,C0=3201,zf=0,P0=1,vs="",Cn="srgb",Nn="srgb-linear",La="linear",Kt="srgb",Gs=7680,Bh=519,L0=512,I0=513,D0=514,sh=515,U0=516,z0=517,N0=518,F0=519,Pl=35044,k0=35048,Ll="300 es",Ii=2e3,Ia=2001;function Nf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O0(){const i=gr("canvas");return i.style.display="block",i}const Vh={};function Da(...i){const e="THREE."+i.shift();console.log(e,...i)}function ct(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Mt(...i){const e="THREE."+i.shift();console.error(e,...i)}function vr(...i){const e=i.join(" ");e in Vh||(Vh[e]=!0,ct(...i))}function B0(i,e,t){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const o=n[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const ir=Math.PI/180,yo=180/Math.PI;function li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function V0(i,e,t,n,o){return n+(i-e)*(o-n)/(t-e)}function H0(i,e,t){return i!==e?(t-i)/(e-i):0}function sr(i,e,t){return(1-t)*i+t*e}function G0(i,e,t,n){return sr(i,e,1-Math.exp(-t*n))}function W0(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function j0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Y0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function Z0(i){i!==void 0&&(Hh=i);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K0(i){return i*ir}function J0(i){return i*yo}function Q0(i){return(i&i-1)===0&&i!==0}function ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function np(i,e,t,n,o){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),f=r((e-n)/2),d=s((n-e)/2),m=r((n-e)/2);switch(o){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zi={DEG2RAD:ir,RAD2DEG:yo,generateUUID:li,clamp:gt,euclideanModulo:oh,mapLinear:V0,inverseLerp:H0,lerp:sr,damp:G0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:j0,randFloat:Y0,randFloatSpread:$0,seededRandom:Z0,degToRad:K0,radToDeg:J0,isPowerOfTwo:Q0,ceilPowerOfTwo:ep,floorPowerOfTwo:tp,setQuaternionFromProperEuler:np,normalize:jt,denormalize:yi};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6],this.y=o[1]*t+o[4]*n+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*o+e.x,this.y=s*o+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Si{constructor(e=0,t=0,n=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=o}static slerpFlat(e,t,n,o,s,r,a){let l=n[o+0],c=n[o+1],h=n[o+2],u=n[o+3],f=s[r+0],d=s[r+1],m=s[r+2],g=s[r+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=l*f+c*d+h*m+u*g;x<0&&(f=-f,d=-d,m=-m,g=-g,x=-x);let p=1-a;if(x<.9995){const _=Math.acos(x),y=Math.sin(_);p=Math.sin(p*_)/y,a=Math.sin(a*_)/y,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],h=n[o+3],u=s[r],f=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,o){return this._x=e,this._y=t,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(o/2),u=a(s/2),f=l(n/2),d=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,o=Math.sin(n);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-o)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-o)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const o=Math.min(1,t/n);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+o*c-s*l,this._y=o*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-o*a,this._w=r*h-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,o=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,o=-o,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class se{constructor(e=0,t=0,n=0){se.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*o,this.y=s[1]*t+s[4]*n+s[7]*o,this.z=s[2]*t+s[5]*n+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*n),h=2*(a*t-s*o),u=2*(s*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=o+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*o,this.y=s[1]*t+s[5]*n+s[9]*o,this.z=s[2]*t+s[6]*n+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,o=this.z-e.z;return t*t+n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const o=Math.sin(t)*e;return this.x=o*Math.sin(n),this.y=Math.cos(t)*e,this.z=o*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sc=new se,Gh=new Si;class xt{constructor(e,t,n,o,s,r,a,l,c){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c)}set(e,t,n,o,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=o,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=o[0],x=o[3],p=o[6],_=o[1],y=o[4],b=o[7],T=o[2],w=o[5],A=o[8];return s[0]=r*g+a*_+l*T,s[3]=r*x+a*y+l*w,s[6]=r*p+a*b+l*A,s[1]=c*g+h*_+u*T,s[4]=c*x+h*y+u*w,s[7]=c*p+h*b+u*A,s[2]=f*g+d*_+m*T,s[5]=f*x+d*y+m*w,s[8]=f*p+d*b+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,f=a*l-h*s,d=c*s-r*l,m=t*u+n*f+o*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(o*c-h*n)*g,e[2]=(a*n-o*r)*g,e[3]=f*g,e[4]=(h*t-o*l)*g,e[5]=(o*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<9;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oc=new xt,Wh=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){const i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Kt&&(o.r=os(o.r),o.g=os(o.g),o.b=os(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Kt&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===vs?La:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:La,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const Dt=ip();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class sp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=gr("canvas")),Ws.width=e.width,Ws.height=e.height;const o=Ws.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const o=n.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=os(s[r]/255)*255;return n.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let op=0;class rh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(rc(o[r].image)):s.push(rc(o[r]))}else s=rc(o);n.url=s}return t||(e.images[this.uuid]=n),n}}function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let rp=0;const ac=new se;class yn extends Bs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,n=ci,o=ci,s=It,r=zn,a=Gn,l=Ui,c=yn.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=li(),this.name="",this.source=new rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ef;yn.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,n=0,o=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,o){return this.x=e,this.y=t,this.z=n,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,o,s;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(d+1)/2,T=(p+1)/2,w=(h+f)/4,A=(u+g)/4,R=(m+x)/4;return y>b&&y>T?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=w/n,s=A/n):b>T?b<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(b),n=w/o,s=R/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=A/s,o=R/s),this.set(n,o,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends Bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const o={width:e,height:t,depth:n.depth},s=new yn(o);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=n,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new rh(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends ap{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ff extends yn{constructor(e=null,t=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ah extends yn{constructor(e=null,t=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,di):di.fromBufferAttribute(s,r),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),Dr.subVectors(this.max,No),Xs.subVectors(e.a,No),qs.subVectors(e.b,No),js.subVectors(e.c,No),cs.subVectors(qs,Xs),ls.subVectors(js,qs),Es.subVectors(Xs,js);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Es.z,Es.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Es.z,0,-Es.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Es.y,Es.x,0];return!cc(t,Xs,qs,js,Dr)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,Xs,qs,js,Dr))?!1:(Ur.crossVectors(cs,ls),t=[Ur.x,Ur.y,Ur.z],cc(t,Xs,qs,js,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new se,new se,new se,new se,new se,new se,new se,new se],di=new se,Ir=new Ti,Xs=new se,qs=new se,js=new se,cs=new se,ls=new se,Es=new se,No=new se,Dr=new se,Ur=new se,As=new se;function cc(i,e,t,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){As.fromArray(i,s);const a=o.x*Math.abs(As.x)+o.y*Math.abs(As.y)+o.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const cp=new Ti,Fo=new se,lc=new se;class Ei{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cp.setFromPoints(e).getCenter(n);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);const t=Fo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),o=(n-this.radius)*.5;this.center.addScaledVector(Fo,o/n),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(lc)),this.expandByPoint(Fo.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bi=new se,hc=new se,zr=new se,hs=new se,uc=new se,Nr=new se,fc=new se;class Ao{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,o){hc.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(hc);const s=e.distanceTo(t)*.5,r=-this.direction.dot(zr),a=hs.dot(this.direction),l=-hs.dot(zr),c=hs.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*l-a,f=r*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const g=1/h;u*=g,f*=g,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(hc).addScaledVector(zr,f),d}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);const n=Bi.dot(this.direction),o=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,o,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,o,s){uc.subVectors(t,e),Nr.subVectors(n,e),fc.crossVectors(uc,Nr);let r=this.direction.dot(fc),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;hs.subVectors(this.origin,e);const l=a*this.direction.dot(Nr.crossVectors(hs,Nr));if(l<0)return null;const c=a*this.direction.dot(uc.cross(hs));if(c<0||l+c>r)return null;const h=-a*hs.dot(fc);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x)}set(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*o,t[1]=n[1]*o,t[2]=n[2]*o,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,o=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=r*h,d=r*u,m=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=m+d*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f+g*a,t[4]=m*a-d,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f-g*a,t[4]=-r*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*h,t[9]=g-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,d=r*u,m=a*h,g=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,d=r*c,m=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=r*l,d=r*c,m=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=r*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,hp)}lookAt(e,t,n){const o=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),us.crossVectors(n,Qn),us.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),us.crossVectors(n,Qn)),us.normalize(),Fr.crossVectors(Qn,us),o[0]=us.x,o[4]=Fr.x,o[8]=Qn.x,o[1]=us.y,o[5]=Fr.y,o[9]=Qn.y,o[2]=us.z,o[6]=Fr.z,o[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],y=n[7],b=n[11],T=n[15],w=o[0],A=o[4],R=o[8],S=o[12],v=o[1],M=o[5],E=o[9],L=o[13],C=o[2],I=o[6],U=o[10],W=o[14],H=o[3],k=o[7],q=o[11],ee=o[15];return s[0]=r*w+a*v+l*C+c*H,s[4]=r*A+a*M+l*I+c*k,s[8]=r*R+a*E+l*U+c*q,s[12]=r*S+a*L+l*W+c*ee,s[1]=h*w+u*v+f*C+d*H,s[5]=h*A+u*M+f*I+d*k,s[9]=h*R+u*E+f*U+d*q,s[13]=h*S+u*L+f*W+d*ee,s[2]=m*w+g*v+x*C+p*H,s[6]=m*A+g*M+x*I+p*k,s[10]=m*R+g*E+x*U+p*q,s[14]=m*S+g*L+x*W+p*ee,s[3]=_*w+y*v+b*C+T*H,s[7]=_*A+y*M+b*I+T*k,s[11]=_*R+y*E+b*U+T*q,s[15]=_*S+y*L+b*W+T*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+s*l*u-o*c*u-s*a*f+n*c*f+o*a*d-n*l*d)+g*(+t*l*d-t*c*f+s*r*f-o*r*d+o*c*h-s*l*h)+x*(+t*c*u-t*a*d-s*r*u+n*r*d+s*a*h-n*c*h)+p*(-o*a*h-t*l*u+t*a*f+o*r*u-n*r*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],_=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,y=m*f*c-h*x*c-m*l*d+r*x*d+h*l*p-r*f*p,b=h*g*c-m*u*c+m*a*d-r*g*d-h*a*p+r*u*p,T=m*u*l-h*g*l-m*a*f+r*g*f+h*a*x-r*u*x,w=t*_+n*y+o*b+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=_*A,e[1]=(g*f*s-u*x*s-g*o*d+n*x*d+u*o*p-n*f*p)*A,e[2]=(a*x*s-g*l*s+g*o*c-n*x*c-a*o*p+n*l*p)*A,e[3]=(u*l*s-a*f*s-u*o*c+n*f*c+a*o*d-n*l*d)*A,e[4]=y*A,e[5]=(h*x*s-m*f*s+m*o*d-t*x*d-h*o*p+t*f*p)*A,e[6]=(m*l*s-r*x*s-m*o*c+t*x*c+r*o*p-t*l*p)*A,e[7]=(r*f*s-h*l*s+h*o*c-t*f*c-r*o*d+t*l*d)*A,e[8]=b*A,e[9]=(m*u*s-h*g*s-m*n*d+t*g*d+h*n*p-t*u*p)*A,e[10]=(r*g*s-m*a*s+m*n*c-t*g*c-r*n*p+t*a*p)*A,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*g*o-m*u*o+m*n*f-t*g*f-h*n*x+t*u*x)*A,e[14]=(m*a*o-r*g*o-m*n*l+t*g*l+r*n*x-t*a*x)*A,e[15]=(r*u*o-h*a*o+h*n*l-t*u*l-r*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,o=e.y,s=e.z;return t[0]*=n,t[4]*=o,t[8]*=s,t[1]*=n,t[5]*=o,t[9]*=s,t[2]*=n,t[6]*=o,t[10]*=s,t[3]*=n,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,o))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),o=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+n,h*l-o*r,0,c*l-o*a,h*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,o,s,r){return this.set(1,n,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,n){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,u=a+a,f=s*c,d=s*h,m=s*u,g=r*h,x=r*u,p=a*u,_=l*c,y=l*h,b=l*u,T=n.x,w=n.y,A=n.z;return o[0]=(1-(g+p))*T,o[1]=(d+b)*T,o[2]=(m-y)*T,o[3]=0,o[4]=(d-b)*w,o[5]=(1-(f+p))*w,o[6]=(x+_)*w,o[7]=0,o[8]=(m+y)*A,o[9]=(x-_)*A,o[10]=(1-(f+g))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,n){const o=this.elements;let s=Ys.set(o[0],o[1],o[2]).length();const r=Ys.set(o[4],o[5],o[6]).length(),a=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],pi.copy(this);const c=1/s,h=1/r,u=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,o,s,r,a=Ii,l=!1){const c=this.elements,h=2*s/(t-e),u=2*s/(n-o),f=(t+e)/(t-e),d=(n+o)/(n-o);let m,g;if(l)m=s/(r-s),g=r*s/(r-s);else if(a===Ii)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ia)m=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,o,s,r,a=Ii,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-o),f=-(t+e)/(t-e),d=-(n+o)/(n-o);let m,g;if(l)m=1/(r-s),g=r/(r-s);else if(a===Ii)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===Ia)m=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<16;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ys=new se,pi=new rt,lp=new se(0,0,0),hp=new se(1,1,1),us=new se,Fr=new se,Qn=new se,qh=new rt,jh=new Si;class wi{constructor(e=0,t=0,n=0,o=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,o=this._order){return this._x=e,this._y=t,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],u=o[2],f=o[6],d=o[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let up=0;const Yh=new se,$s=new Si,Vi=new rt,kr=new se,ko=new se,fp=new se,dp=new Si,$h=new se(1,0,0),Zh=new se(0,1,0),Kh=new se(0,0,1),Jh={type:"added"},pp={type:"removed"},Zs={type:"childadded",child:null},dc={type:"childremoved",child:null};class on extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new se,t=new wi,n=new Si,o=new se(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new rt},normalMatrix:{value:new xt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kr.copy(e):kr.set(e,t,n);const o=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ko,kr,this.up):Vi.lookAt(kr,ko,this.up),this.quaternion.setFromRotationMatrix(Vi),o&&(Vi.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(Vi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=o,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const o=e.children[n];this.add(o.clone())}return this}}on.DEFAULT_UP=new se(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new se,Hi=new se,pc=new se,Gi=new se,Ks=new se,Js=new se,Qh=new se,mc=new se,xc=new se,gc=new se,vc=new Vt,yc=new Vt,_c=new Vt;class ai{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,o){o.subVectors(n,t),mi.subVectors(e,t),o.cross(mi);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,n,o,s){mi.subVectors(o,t),Hi.subVectors(n,t),pc.subVectors(e,t);const r=mi.dot(mi),a=mi.dot(Hi),l=mi.dot(pc),c=Hi.dot(Hi),h=Hi.dot(pc),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(r*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,o){return this.getBarycoord(e,t,n,o,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,o,s,r,a,l){return this.getBarycoord(e,t,n,o,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(r,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,o,s,r){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(vc,s.x),r.addScaledVector(yc,s.y),r.addScaledVector(_c,s.z),r}static isFrontFacing(e,t,n,o){return mi.subVectors(n,t),Hi.subVectors(e,t),mi.cross(Hi).dot(o)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,o){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,n,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),mi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,o,s){return ai.getInterpolation(e,this.a,this.b,this.c,t,n,o,s)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,o=this.b,s=this.c;let r,a;Ks.subVectors(o,n),Js.subVectors(s,n),mc.subVectors(e,n);const l=Ks.dot(mc),c=Js.dot(mc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,o);const h=Ks.dot(xc),u=Js.dot(xc);if(h>=0&&u<=h)return t.copy(o);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ks,r);gc.subVectors(e,s);const d=Ks.dot(gc),m=Js.dot(gc);if(m>=0&&d<=m)return t.copy(s);const g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Js,a);const x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return Qh.subVectors(s,o),a=(u-h)/(u-h+(d-m)),t.copy(o).addScaledVector(Qh,a);const p=1/(x+g+f);return r=g*p,a=f*p,t.copy(n).addScaledVector(Ks,r).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Or={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,o),this}setHSL(e,t,n,o=Dt.workingColorSpace){if(e=oh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=bc(r,s,e+1/3),this.g=bc(r,s,e),this.b=bc(r,s,e-1/3)}return Dt.colorSpaceToWorking(this,o),this}setStyle(e,t=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){const n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Dt.workingToColorSpace(In.copy(this),e),Math.round(gt(In.r*255,0,255))*65536+Math.round(gt(In.g*255,0,255))*256+Math.round(gt(In.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(In.copy(this),t);const n=In.r,o=In.g,s=In.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Cn){Dt.workingToColorSpace(In.copy(this),e);const t=In.r,n=In.g,o=In.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Or);const n=sr(fs.h,Or.h,t),o=sr(fs.s,Or.s,t),s=sr(fs.l,Or.l,t);return this.setHSL(n,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*o,this.g=s[1]*t+s[4]*n+s[7]*o,this.b=s[2]*t+s[5]*n+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new ut;ut.NAMES=kf;let mp=0;class Di extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=li(),this.name="",this.type="Material",this.blending=ho,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const o=t.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ys extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ts=xp();function xp(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,o[l]=24,o[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,o[l]=-c-1,o[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,o[l]=13,o[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,o[l]=24,o[l|256]=24):(n[l]=31744,n[l|256]=64512,o[l]=13,o[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function gp(i){Math.abs(i)>65504&&ct("DataUtils.toHalfFloat(): Value out of range."),i=gt(i,-65504,65504),ts.floatView[0]=i;const e=ts.uint32View[0],t=e>>23&511;return ts.baseTable[t]+((e&8388607)>>ts.shiftTable[t])}function vp(i){const e=i>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[e]+(i&1023)]+ts.exponentTable[e],ts.floatView[0]}class Br{static toHalfFloat(e){return gp(e)}static fromHalfFloat(e){return vp(e)}}const mn=new se,Vr=new We;let yp=0;class Gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[n+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,o){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}}class _p extends Gt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class Of extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bf extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bp=0;const si=new rt,wc=new on,Qs=new se,ei=new Ti,Oo=new Ti,wn=new se;class kt extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?Bf:Of)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new xt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let o=0;o<n;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ei.min,Oo.min),ei.expandByPoint(wn),wn.addVectors(ei.max,Oo.max),ei.expandByPoint(wn)):(ei.expandByPoint(Oo.min),ei.expandByPoint(Oo.max))}ei.getCenter(n);let o=0;for(let s=0,r=e.count;s<r;s++)wn.fromBufferAttribute(e,s),o=Math.max(o,n.distanceToSquared(wn));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),wn.add(Qs)),o=Math.max(o,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new se,l[R]=new se;const c=new se,h=new se,u=new se,f=new We,d=new We,m=new We,g=new se,x=new se;function p(R,S,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,v),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const M=1/(d.x*m.y-m.x*d.y);isFinite(M)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(M),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(M),a[R].add(g),a[S].add(g),a[v].add(g),l[R].add(x),l[S].add(x),l[v].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,S=_.length;R<S;++R){const v=_[R],M=v.start,E=v.count;for(let L=M,C=M+E;L<C;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new se,b=new se,T=new se,w=new se;function A(R){T.fromBufferAttribute(o,R),w.copy(T);const S=a[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),b.crossVectors(w,S);const M=b.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,M)}for(let R=0,S=_.length;R<S;++R){const v=_[R],M=v.start,E=v.count;for(let L=M,C=M+E;L<C;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new se,s=new se,r=new se,a=new se,l=new se,c=new se,h=new se,u=new se;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);o.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Gt(f,h,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(o[l]=h,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const o=e.attributes;for(const c in o){const h=o[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new rt,Rs=new Ao,Hr=new Ei,tu=new se,Gr=new se,Wr=new se,Xr=new se,Mc=new se,qr=new se,nu=new se,jr=new se;class Qt extends on{constructor(e=new kt,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){qr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Mc.fromBufferAttribute(u,e),r?qr.addScaledVector(Mc,h):qr.addScaledVector(Mc.sub(t),h))}t.add(qr)}return t}raycast(e,t){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Rs.copy(e.ray).recast(e.near),!(Hr.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Hr,tu)===null||Rs.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=r[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,T=y;b<T;b+=3){const w=a.getX(b),A=a.getX(b+1),R=a.getX(b+2);o=Yr(this,p,e,n,c,h,u,w,A,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const _=a.getX(x),y=a.getX(x+1),b=a.getX(x+2);o=Yr(this,r,e,n,c,h,u,_,y,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=r[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,T=y;b<T;b+=3){const w=b,A=b+1,R=b+2;o=Yr(this,p,e,n,c,h,u,w,A,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const _=x,y=x+1,b=x+2;o=Yr(this,r,e,n,c,h,u,_,y,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function wp(i,e,t,n,o,s,r,a){let l;if(e.side===Jn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,e.side===rs,a),l===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(jr);return c<t.near||c>t.far?null:{distance:c,point:jr.clone(),object:i}}function Yr(i,e,t,n,o,s,r,a,l,c){i.getVertexPosition(a,Gr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);const h=wp(i,e,t,n,Gr,Wr,Xr,nu);if(h){const u=new se;ai.getBarycoord(nu,Gr,Wr,Xr,u),o&&(h.uv=ai.getInterpolatedAttribute(o,a,l,c,u,new We)),s&&(h.uv1=ai.getInterpolatedAttribute(s,a,l,c,u,new We)),r&&(h.normal=ai.getInterpolatedAttribute(r,a,l,c,u,new se),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new se,materialIndex:0};ai.getNormal(Gr,Wr,Xr,f.normal),h.face=f,h.barycoord=u}return h}class Ro extends kt{constructor(e=1,t=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,o,r,2),m("x","z","y",1,-1,e,n,-t,o,r,3),m("x","y","z",1,-1,e,t,n,o,s,4),m("x","y","z",-1,-1,e,t,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(g,x,p,_,y,b,T,w,A,R,S){const v=b/A,M=T/R,E=b/2,L=T/2,C=w/2,I=A+1,U=R+1;let W=0,H=0;const k=new se;for(let q=0;q<U;q++){const ee=q*M-L;for(let j=0;j<I;j++){const Y=j*v-E;k[g]=Y*_,k[x]=ee*y,k[p]=C,c.push(k.x,k.y,k.z),k[g]=0,k[x]=0,k[p]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(j/A),u.push(1-q/R),W+=1}}for(let q=0;q<R;q++)for(let ee=0;ee<A;ee++){const j=f+ee+I*q,Y=f+ee+I*(q+1),le=f+(ee+1)+I*(q+1),xe=f+(ee+1)+I*q;l.push(j,Y,xe),l.push(Y,le,xe),H+=6}a.addGroup(d,H,S),d+=H,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const o=i[t][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=o.clone():Array.isArray(o)?e[t][n]=o.slice():e[t][n]=o}}return e}function Vn(i){const e={};for(let t=0;t<i.length;t++){const n=_o(i[t]);for(const o in n)e[o]=n[o]}return e}function Mp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Sp={clone:_o,merge:Vn};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lh extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new se,iu=new We,su=new We;class Zn extends lh{constructor(e=50,t=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const eo=-90,to=1;class Hf extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Zn(eo,to,e,t);o.layers=this.layers,this.add(o);const s=new Zn(eo,to,e,t);s.layers=this.layers,this.add(s);const r=new Zn(eo,to,e,t);r.layers=this.layers,this.add(r);const a=new Zn(eo,to,e,t);a.layers=this.layers,this.add(a);const l=new Zn(eo,to,e,t);l.layers=this.layers,this.add(l);const c=new Zn(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,o),e.render(t,s),e.setRenderTarget(n,1,o),e.render(t,r),e.setRenderTarget(n,2,o),e.render(t,a),e.setRenderTarget(n,3,o),e.render(t,l),e.setRenderTarget(n,4,o),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,o),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gf extends yn{constructor(e=[],t=xo,n,o,s,r,a,l,c,h){super(e,t,n,o,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wf extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},o=[n,n,n,n,n,n];this.texture=new Gf(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ro(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:ss});s.uniforms.tEquirect.value=t;const r=new Qt(o,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=It),new Hf(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,o=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,o);e.setRenderTarget(s)}}class _s extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ap={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hi extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Rp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=t.array[n+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new se;class Er{constructor(e,t,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array),s=jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Er(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ou=new se,ru=new Vt,au=new Vt,Cp=new se,cu=new rt,$r=new se,Tc=new Ei,lu=new rt,Ec=new Ao;class Pp extends Qt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nh,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingBox.expandByPoint($r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingSphere.expandByPoint($r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(o),e.ray.intersectsSphere(Tc)!==!1&&(lu.copy(o).invert(),Ec.copy(e.ray).applyMatrix4(lu),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,o=t.count;n<o;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===T0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,o=this.geometry;ru.fromBufferAttribute(o.attributes.skinIndex,e),au.fromBufferAttribute(o.attributes.skinWeight,e),ou.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=au.getComponent(s);if(r!==0){const a=ru.getComponent(s);cu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cp.copy(ou).applyMatrix4(cu),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Xf extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ni extends yn{constructor(e=null,t=1,n=1,o,s,r,a,l,c=Xt,h=Xt,u,f){super(null,r,a,l,c,h,o,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hu=new rt,Lp=new rt;class hh{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:Lp;hu.multiplyMatrices(a,t[s]),hu.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new hh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ni(t,e,e,Gn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,o=e.bones.length;n<o;n++){const s=e.bones[n];let r=t[s];r===void 0&&(ct("Skeleton: No bone found with UUID:",s),r=new Xf),this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let o=0,s=t.length;o<s;o++){const r=t[o];e.bones.push(r.uuid);const a=n[o];e.boneInverses.push(a.toArray())}return e}}class Hn extends Gt{constructor(e,t,n,o=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const no=new rt,uu=new rt,Zr=[],fu=new Ti,Ip=new rt,Bo=new Qt,Vo=new Ei;class Dp extends Qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Ip)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),fu.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(fu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),Vo.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(e,t){const n=this.matrixWorld,o=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,no),uu.multiplyMatrices(n,no),Bo.matrixWorld=uu,Bo.raycast(e,Zr);for(let r=0,a=Zr.length;r<a;r++){const l=Zr[r];l.instanceId=s,l.object=this,t.push(l)}Zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(o*this.count),o,this.count,Os,Pn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ac=new se,Up=new se,zp=new xt;class Ds{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,o){return this.normal.set(e,t,n),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const o=Ac.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ac),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||zp.getNormalMatrix(e),o=this.coplanarPoint(Ac).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new Ei,Np=new We(.5,.5),Kr=new se;class uh{constructor(e=new Ds,t=new Ds,n=new Ds,o=new Ds,s=new Ds,r=new Ds){this.planes=[e,t,n,o,s,r]}set(e,t,n,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii,n=!1){const o=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],_=s[12],y=s[13],b=s[14],T=s[15];if(o[0].setComponents(c-r,d-h,p-m,T-_).normalize(),o[1].setComponents(c+r,d+h,p+m,T+_).normalize(),o[2].setComponents(c+a,d+u,p+g,T+y).normalize(),o[3].setComponents(c-a,d-u,p-g,T-y).normalize(),n)o[4].setComponents(l,f,x,b).normalize(),o[5].setComponents(c-l,d-f,p-x,T-b).normalize();else if(o[4].setComponents(c-l,d-f,p-x,T-b).normalize(),t===Ii)o[5].setComponents(c+l,d+f,p+x,T+b).normalize();else if(t===Ia)o[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);const t=Np.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){const t=this.planes,n=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const o=t[n];if(Kr.x=o.normal.x>0?e.max.x:e.min.x,Kr.y=o.normal.y>0?e.max.y:e.min.y,Kr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qf extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ua=new se,za=new se,du=new rt,Ho=new Ao,Jr=new Ei,Rc=new se,pu=new se;class fh extends on{constructor(e=new kt,t=new qf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let o=1,s=t.count;o<s;o++)Ua.fromBufferAttribute(t,o-1),za.fromBufferAttribute(t,o),n[o]=n[o-1],n[o]+=Ua.distanceTo(za);e.setAttribute("lineDistance",new St(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(o),Jr.radius+=s,e.ray.intersectsSphere(Jr)===!1)return;du.copy(o).invert(),Ho.copy(e.ray).applyMatrix4(du);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let g=d,x=m-1;g<x;g+=c){const p=h.getX(g),_=h.getX(g+1),y=Qr(this,e,Ho,l,p,_,g);y&&t.push(y)}if(this.isLineLoop){const g=h.getX(m-1),x=h.getX(d),p=Qr(this,e,Ho,l,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let g=d,x=m-1;g<x;g+=c){const p=Qr(this,e,Ho,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Qr(this,e,Ho,l,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Qr(i,e,t,n,o,s,r){const a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,o),za.fromBufferAttribute(a,s),t.distanceSqToSegment(Ua,za,Rc,pu)>n)return;Rc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:pu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const mu=new se,xu=new se;class Fp extends fh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let o=0,s=t.count;o<s;o+=2)mu.fromBufferAttribute(t,o),xu.fromBufferAttribute(t,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+mu.distanceTo(xu);e.setAttribute("lineDistance",new St(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kp extends fh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class jf extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gu=new rt,Il=new Ao,ea=new Ei,ta=new se;class Ts extends on{constructor(e=new kt,t=new jf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(o),ea.radius+=s,e.ray.intersectsSphere(ea)===!1)return;gu.copy(o).invert(),Il.copy(e.ray).applyMatrix4(gu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=f,g=d;m<g;m++){const x=c.getX(m);ta.fromBufferAttribute(u,x),vu(ta,x,l,o,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=f,g=d;m<g;m++)ta.fromBufferAttribute(u,m),vu(ta,m,l,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vu(i,e,t,n,o,s,r){const a=Il.distanceSqToPoint(i);if(a<t){const l=new se;Il.closestPointToPoint(i,l),l.applyMatrix4(n);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class b_ extends yn{constructor(e,t,n,o,s,r,a,l,c){super(e,t,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dh extends yn{constructor(e,t,n=as,o,s,r,a=Xt,l=Xt,c,h=dr,u=1){if(h!==dr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,o,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yf extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $f extends kt{constructor(e=1,t=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:o},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new se,h=new We;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*o;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $f(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zf extends kt{constructor(e=1,t=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;_(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function _(){const b=new se,T=new se;let w=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const S=[],v=R/s,M=v*(t-e)+e;for(let E=0;E<=o;E++){const L=E/o,C=L*l+a,I=Math.sin(C),U=Math.cos(C);T.x=M*I,T.y=-v*n+x,T.z=M*U,u.push(T.x,T.y,T.z),b.set(I,A,U).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-v),S.push(m++)}g.push(S)}for(let R=0;R<o;R++)for(let S=0;S<s;S++){const v=g[S][R],M=g[S+1][R],E=g[S+1][R+1],L=g[S][R+1];(e>0||S!==0)&&(h.push(v,M,L),w+=3),(t>0||S!==s-1)&&(h.push(M,E,L),w+=3)}c.addGroup(p,w,0),p+=w}function y(b){const T=m,w=new We,A=new se;let R=0;const S=b===!0?e:t,v=b===!0?1:-1;for(let E=1;E<=o;E++)u.push(0,x*v,0),f.push(0,v,0),d.push(.5,.5),m++;const M=m;for(let E=0;E<=o;E++){const C=E/o*l+a,I=Math.cos(C),U=Math.sin(C);A.x=S*U,A.y=x*v,A.z=S*I,u.push(A.x,A.y,A.z),f.push(0,v,0),w.x=I*.5+.5,w.y=U*.5*v+.5,d.push(w.x,w.y),m++}for(let E=0;E<o;E++){const L=T+E,C=M+E;b===!0?h.push(C,C+1,L):h.push(C+1,C,L),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,o=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(o),t.push(s),o=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let o=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,d=(r-h)/f;return(o+d)/(s-1)}getTangent(e,t){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=t||(r.isVector2?new We:new se);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new se,o=[],s=[],r=[],a=new se,l=new rt;for(let d=0;d<=e;d++){const m=d/e;o[d]=this.getTangentAt(m,new se)}s[0]=new se,r[0]=new se;let c=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(gt(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}r[d].crossVectors(o[d],s[d])}if(t===!0){let d=Math.acos(gt(s[0].dot(s[e]),-1,1));d/=e,o[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(o[m],d*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ph extends Fi{constructor(e=0,t=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new We){const n=t,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Op extends ph{constructor(e,t,n,o,s,r){super(e,t,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function mh(){let i=0,e=0,t=0,n=0;function o(s,r,a,l){i=s,e=a,t=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let f=(r-s)/c-(a-s)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+e*s+t*r+n*a}}}const na=new se,Cc=new mh,Pc=new mh,Lc=new mh;class xh extends Fi{constructor(e=[],t=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=o}getPoint(e,t=new se){const n=t,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%s]:(na.subVectors(o[0],o[1]).add(o[0]),c=na);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(na.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Cc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),Pc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new se().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yu(i,e,t,n,o){const s=(n-e)*.5,r=(o-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*a+s*i+t}function Bp(i,e){const t=1-i;return t*t*e}function Vp(i,e){return 2*(1-i)*i*e}function Hp(i,e){return i*i*e}function or(i,e,t,n){return Bp(i,e)+Vp(i,t)+Hp(i,n)}function Gp(i,e){const t=1-i;return t*t*t*e}function Wp(i,e){const t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function qp(i,e){return i*i*i*e}function rr(i,e,t,n,o){return Gp(i,e)+Wp(i,t)+Xp(i,n)+qp(i,o)}class Kf extends Fi{constructor(e=new We,t=new We,n=new We,o=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new We){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(rr(e,o.x,s.x,r.x,a.x),rr(e,o.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jp extends Fi{constructor(e=new se,t=new se,n=new se,o=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new se){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(rr(e,o.x,s.x,r.x,a.x),rr(e,o.y,s.y,r.y,a.y),rr(e,o.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jf extends Fi{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yp extends Fi{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qf extends Fi{constructor(e=new We,t=new We,n=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new We){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(or(e,o.x,s.x,r.x),or(e,o.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends Fi{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(or(e,o.x,s.x,r.x),or(e,o.y,s.y,r.y),or(e,o.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){const n=t,o=this.points,s=(o.length-1)*e,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(yu(a,l.x,c.x,h.x,u.x),yu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new We().fromArray(o))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:Op,CatmullRomCurve3:xh,CubicBezierCurve:Kf,CubicBezierCurve3:jp,EllipseCurve:ph,LineCurve:Jf,LineCurve3:Yp,QuadraticBezierCurve:Qf,QuadraticBezierCurve3:ed,SplineCurve:td});class $p extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,o=this.curves.length;n<o;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(new Na[o.type]().fromJSON(o))}return this}}class _u extends $p{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jf(this.currentPoint.clone(),new We(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,o){const s=new Qf(this.currentPoint.clone(),new We(e,t),new We(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(e,t,n,o,s,r){const a=new Kf(this.currentPoint.clone(),new We(e,t),new We(n,o),new We(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new td(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,o,s,r),this}absarc(e,t,n,o,s,r){return this.absellipse(e,t,n,n,o,s,r),this}ellipse(e,t,n,o,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,o,s,r,a,l),this}absellipse(e,t,n,o,s,r,a,l){const c=new ph(e,t,n,o,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nd extends _u{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,o=this.holes.length;n<o;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(new _u().fromJSON(o))}return this}}function Zp(i,e,t=2){const n=e&&e.length,o=n?e[0]*t:i.length;let s=id(i,0,o,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=tm(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<o;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return yr(s,r,t,a,l,c,0),r}function id(i,e,t,n,o){let s;if(o===fm(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=bu(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=bu(r/n|0,i[r],i[r+1],s);return s&&bo(s,s.next)&&(br(s),s=s.next),s}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||an(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,o,s,r){if(!i)return;!r&&s&&rm(i,n,o,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Jp(i,n,o,s):Kp(i)){e.push(l.i,i.i,c.i),br(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Qp(ks(i),e),yr(i,e,t,n,o,s,2)):r===2&&em(i,e,t,n,o,s):yr(ks(i),e,t,n,o,s,1);break}}}function Kp(i){const e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;const o=e.x,s=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(o,s,r),u=Math.min(a,l,c),f=Math.max(o,s,r),d=Math.max(a,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ko(o,a,s,l,r,c,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jp(i,e,t,n){const o=i.prev,s=i,r=i.next;if(an(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,h=o.y,u=s.y,f=r.y,d=Math.min(a,l,c),m=Math.min(h,u,f),g=Math.max(a,l,c),x=Math.max(h,u,f),p=Dl(d,m,e,t,n),_=Dl(g,x,e,t,n);let y=i.prevZ,b=i.nextZ;for(;y&&y.z>=p&&b&&b.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==o&&y!==r&&Ko(a,h,l,u,c,f,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==o&&b!==r&&Ko(a,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==o&&y!==r&&Ko(a,h,l,u,c,f,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==o&&b!==r&&Ko(a,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qp(i,e){let t=i;do{const n=t.prev,o=t.next.next;!bo(n,o)&&od(n,t,t.next,o)&&_r(n,o)&&_r(o,n)&&(e.push(n.i,t.i,o.i),br(t),br(t.next),t=i=o),t=t.next}while(t!==i);return ks(t)}function em(i,e,t,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&lm(r,a)){let l=rd(r,a);r=ks(r,r.next),l=ks(l,l.next),yr(r,e,t,n,o,s,0),yr(l,e,t,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function tm(i,e,t,n){const o=[];for(let s=0,r=e.length;s<r;s++){const a=e[s]*n,l=s<r-1?e[s+1]*n:i.length,c=id(i,a,l,n,!1);c===c.next&&(c.steiner=!0),o.push(cm(c))}o.sort(nm);for(let s=0;s<o.length;s++)t=im(o[s],t);return t}function nm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=n-o}return t}function im(i,e){const t=sm(i,e);if(!t)return e;const n=rd(t,i);return ks(n,n.next),ks(t,t.next)}function sm(i,e){let t=e;const n=i.x,o=i.y;let s=-1/0,r;if(bo(i,t))return t;do{if(bo(i,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sd(o<c?n:s,o,l,c,o<c?s:n,o,t.x,t.y)){const u=Math.abs(o-t.y)/(n-t.x);_r(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&om(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function om(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function rm(i,e,t,n){let o=i;do o.z===0&&(o.z=Dl(o.x,o.y,e,t,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,am(o)}function am(i){let e,t=1;do{let n=i,o;i=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let c=0;c<t&&(a++,r=r.nextZ,!!r);c++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(o=n,n=n.nextZ,a--):(o=r,r=r.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=r}s.nextZ=null,t*=2}while(e>1);return i}function Dl(i,e,t,n,o){return i=(i-t)*o|0,e=(e-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sd(i,e,t,n,o,s,r,a){return(o-r)*(e-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(o-r)*(n-a)}function Ko(i,e,t,n,o,s,r,a){return!(i===r&&e===a)&&sd(i,e,t,n,o,s,r,a)}function lm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hm(i,e)&&(_r(i,e)&&_r(e,i)&&um(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||bo(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bo(i,e){return i.x===e.x&&i.y===e.y}function od(i,e,t,n){const o=sa(an(i,e,t)),s=sa(an(i,e,n)),r=sa(an(t,n,i)),a=sa(an(t,n,e));return!!(o!==s&&r!==a||o===0&&ia(i,t,e)||s===0&&ia(i,n,e)||r===0&&ia(t,i,n)||a===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sa(i){return i>0?1:i<0?-1:0}function hm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&od(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function um(i,e){let t=i,n=!1;const o=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rd(i,e){const t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),o=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bu(i,e,t,n){const o=Ul(i,e,t);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(i,e,t,n){let o=0;for(let s=e,r=t-n;s<t;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class dm{static triangulate(e,t,n=2){return Zp(e,t,n)}}class ns{static area(e){const t=e.length;let n=0;for(let o=t-1,s=0;s<t;o=s++)n+=e[o].x*e[s].y-e[s].x*e[o].y;return n*.5}static isClockWise(e){return ns.area(e)<0}static triangulateShape(e,t){const n=[],o=[],s=[];wu(e),Mu(n,e);let r=e.length;t.forEach(wu);for(let l=0;l<t.length;l++)o.push(r),r+=t[l].length,Mu(n,t[l]);const a=dm.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function wu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ad extends kt{constructor(e=new nd([new We(.5,.5),new We(-.5,.5),new We(-.5,-.5),new We(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,o=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:pm;let y,b=!1,T,w,A,R;p&&(y=p.getSpacedPoints(h),b=!0,f=!1,T=p.computeFrenetFrames(h,!1),w=new se,A=new se,R=new se),f||(x=0,d=0,m=0,g=0);const S=a.extractPoints(c);let v=S.shape;const M=S.holes;if(!ns.isClockWise(v)){v=v.reverse();for(let te=0,z=M.length;te<z;te++){const ce=M[te];ns.isClockWise(ce)&&(M[te]=ce.reverse())}}function L(te){const ce=10000000000000001e-36;let ae=te[0];for(let ye=1;ye<=te.length;ye++){const oe=ye%te.length,X=te[oe],ne=X.x-ae.x,pe=X.y-ae.y,D=ne*ne+pe*pe,P=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ae.x),Math.abs(ae.y)),G=ce*P*P;if(D<=G){te.splice(oe,1),ye--;continue}ae=X}}L(v),M.forEach(L);const C=M.length,I=v;for(let te=0;te<C;te++){const z=M[te];v=v.concat(z)}function U(te,z,ce){return z||Mt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(z,ce)}const W=v.length;function H(te,z,ce){let ae,ye,oe;const X=te.x-z.x,ne=te.y-z.y,pe=ce.x-te.x,D=ce.y-te.y,P=X*X+ne*ne,G=X*D-ne*pe;if(Math.abs(G)>Number.EPSILON){const he=Math.sqrt(P),ge=Math.sqrt(pe*pe+D*D),Q=z.x-ne/he,Ae=z.y+X/he,Se=ce.x-D/ge,Ie=ce.y+pe/ge,Re=((Se-Q)*D-(Ie-Ae)*pe)/(X*D-ne*pe);ae=Q+X*Re-te.x,ye=Ae+ne*Re-te.y;const we=ae*ae+ye*ye;if(we<=2)return new We(ae,ye);oe=Math.sqrt(we/2)}else{let he=!1;X>Number.EPSILON?pe>Number.EPSILON&&(he=!0):X<-Number.EPSILON?pe<-Number.EPSILON&&(he=!0):Math.sign(ne)===Math.sign(D)&&(he=!0),he?(ae=-ne,ye=X,oe=Math.sqrt(P)):(ae=X,ye=ne,oe=Math.sqrt(P/2))}return new We(ae/oe,ye/oe)}const k=[];for(let te=0,z=I.length,ce=z-1,ae=te+1;te<z;te++,ce++,ae++)ce===z&&(ce=0),ae===z&&(ae=0),k[te]=H(I[te],I[ce],I[ae]);const q=[];let ee,j=k.concat();for(let te=0,z=C;te<z;te++){const ce=M[te];ee=[];for(let ae=0,ye=ce.length,oe=ye-1,X=ae+1;ae<ye;ae++,oe++,X++)oe===ye&&(oe=0),X===ye&&(X=0),ee[ae]=H(ce[ae],ce[oe],ce[X]);q.push(ee),j=j.concat(ee)}let Y;if(x===0)Y=ns.triangulateShape(I,M);else{const te=[],z=[];for(let ce=0;ce<x;ce++){const ae=ce/x,ye=d*Math.cos(ae*Math.PI/2),oe=m*Math.sin(ae*Math.PI/2)+g;for(let X=0,ne=I.length;X<ne;X++){const pe=U(I[X],k[X],oe);de(pe.x,pe.y,-ye),ae===0&&te.push(pe)}for(let X=0,ne=C;X<ne;X++){const pe=M[X];ee=q[X];const D=[];for(let P=0,G=pe.length;P<G;P++){const he=U(pe[P],ee[P],oe);de(he.x,he.y,-ye),ae===0&&D.push(he)}ae===0&&z.push(D)}}Y=ns.triangulateShape(te,z)}const le=Y.length,xe=m+g;for(let te=0;te<W;te++){const z=f?U(v[te],j[te],xe):v[te];b?(A.copy(T.normals[0]).multiplyScalar(z.x),w.copy(T.binormals[0]).multiplyScalar(z.y),R.copy(y[0]).add(A).add(w),de(R.x,R.y,R.z)):de(z.x,z.y,0)}for(let te=1;te<=h;te++)for(let z=0;z<W;z++){const ce=f?U(v[z],j[z],xe):v[z];b?(A.copy(T.normals[te]).multiplyScalar(ce.x),w.copy(T.binormals[te]).multiplyScalar(ce.y),R.copy(y[te]).add(A).add(w),de(R.x,R.y,R.z)):de(ce.x,ce.y,u/h*te)}for(let te=x-1;te>=0;te--){const z=te/x,ce=d*Math.cos(z*Math.PI/2),ae=m*Math.sin(z*Math.PI/2)+g;for(let ye=0,oe=I.length;ye<oe;ye++){const X=U(I[ye],k[ye],ae);de(X.x,X.y,u+ce)}for(let ye=0,oe=M.length;ye<oe;ye++){const X=M[ye];ee=q[ye];for(let ne=0,pe=X.length;ne<pe;ne++){const D=U(X[ne],ee[ne],ae);b?de(D.x,D.y+y[h-1].y,y[h-1].x+ce):de(D.x,D.y,u+ce)}}}Z(),J();function Z(){const te=o.length/3;if(f){let z=0,ce=W*z;for(let ae=0;ae<le;ae++){const ye=Y[ae];N(ye[2]+ce,ye[1]+ce,ye[0]+ce)}z=h+x*2,ce=W*z;for(let ae=0;ae<le;ae++){const ye=Y[ae];N(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let z=0;z<le;z++){const ce=Y[z];N(ce[2],ce[1],ce[0])}for(let z=0;z<le;z++){const ce=Y[z];N(ce[0]+W*h,ce[1]+W*h,ce[2]+W*h)}}n.addGroup(te,o.length/3-te,0)}function J(){const te=o.length/3;let z=0;fe(I,z),z+=I.length;for(let ce=0,ae=M.length;ce<ae;ce++){const ye=M[ce];fe(ye,z),z+=ye.length}n.addGroup(te,o.length/3-te,1)}function fe(te,z){let ce=te.length;for(;--ce>=0;){const ae=ce;let ye=ce-1;ye<0&&(ye=te.length-1);for(let oe=0,X=h+x*2;oe<X;oe++){const ne=W*oe,pe=W*(oe+1),D=z+ae+ne,P=z+ye+ne,G=z+ye+pe,he=z+ae+pe;F(D,P,G,he)}}}function de(te,z,ce){l.push(te),l.push(z),l.push(ce)}function N(te,z,ce){B(te),B(z),B(ce);const ae=o.length/3,ye=_.generateTopUV(n,o,ae-3,ae-2,ae-1);K(ye[0]),K(ye[1]),K(ye[2])}function F(te,z,ce,ae){B(te),B(z),B(ae),B(z),B(ce),B(ae);const ye=o.length/3,oe=_.generateSideWallUV(n,o,ye-6,ye-3,ye-2,ye-1);K(oe[0]),K(oe[1]),K(oe[3]),K(oe[1]),K(oe[2]),K(oe[3])}function B(te){o.push(l[te*3+0]),o.push(l[te*3+1]),o.push(l[te*3+2])}function K(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new Na[o.type]().fromJSON(o)),new ad(n,e.options)}}const pm={generateTopUV:function(i,e,t,n,o){const s=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[o*3],h=e[o*3+1];return[new We(s,r),new We(a,l),new We(c,h)]},generateSideWallUV:function(i,e,t,n,o,s){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[o*3],d=e[o*3+1],m=e[o*3+2],g=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new We(r,1-l),new We(c,1-u),new We(f,1-m),new We(g,1-p)]:[new We(a,1-l),new We(h,1-u),new We(d,1-m),new We(x,1-p)]}};function mm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cd extends kt{constructor(e=[new We(0,-.5),new We(.5,0),new We(0,.5)],t=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:o},t=Math.floor(t),o=gt(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/t,u=new se,f=new We,d=new se,m=new se,g=new se;let x=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let _=0;_<=t;_++){const y=n+_*h*o,b=Math.sin(y),T=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*T,r.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);const A=l[3*w+0]*b,R=l[3*w+1],S=l[3*w+0]*T;c.push(A,R,S)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const b=y+_*e.length,T=b,w=b+e.length,A=b+e.length+1,R=b+1;s.push(T,w,R),s.push(A,R,w)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cd(e.points,e.segments,e.phiStart,e.phiLength)}}class Co extends kt{constructor(e=1,t=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(o),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){const _=p*f-r;for(let y=0;y<c;y++){const b=y*u-s;m.push(b,-_,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,b=_+c*(p+1),T=_+1+c*(p+1),w=_+1+c*p;d.push(y,b,w),d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.widthSegments,e.heightSegments)}}class ld extends kt{constructor(e=.5,t=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/o,d=new se,m=new We;for(let g=0;g<=o;g++){for(let x=0;x<=n;x++){const p=s+x/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<o;g++){const x=g*(n+1);for(let p=0;p<n;p++){const _=p+x,y=_,b=_+n+1,T=_+n+2,w=_+1;a.push(y,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ld(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class hd extends kt{constructor(e=new nd([new We(0,.5),new We(-.5,-.5),new We(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(s,3)),this.setAttribute("uv",new St(r,2));function c(h){const u=o.length/3,f=h.extractPoints(t);let d=f.shape;const m=f.holes;ns.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){const _=m[x];ns.isClockWise(_)===!0&&(m[x]=_.reverse())}const g=ns.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){const _=m[x];d=d.concat(_)}for(let x=0,p=d.length;x<p;x++){const _=d[x];o.push(_.x,_.y,0),s.push(0,0,1),r.push(_.x,_.y)}for(let x=0,p=g.length;x<p;x++){const _=g[x],y=_[0]+u,b=_[1]+u,T=_[2]+u;n.push(y,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return xm(t,e)}static fromJSON(e,t){const n=[];for(let o=0,s=e.shapes.length;o<s;o++){const r=t[e.shapes[o]];n.push(r)}return new hd(n,e.curveSegments)}}function xm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}class Ar extends kt{constructor(e=1,t=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new se,f=new se,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let b=0;p===0&&r===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(o+w*s)*Math.sin(r+y*a),u.y=e*Math.cos(r+y*a),u.z=e*Math.sin(o+w*s)*Math.sin(r+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+b,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=h[p][_+1],b=h[p][_],T=h[p+1][_],w=h[p+1][_+1];(p!==0||r>0)&&d.push(y,b,w),(p!==n-1||l<Math.PI)&&d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ud extends kt{constructor(e=1,t=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],c=[],h=new se,u=new se,f=new se;for(let d=0;d<=n;d++)for(let m=0;m<=o;m++){const g=m/o*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/o),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=o;m++){const g=(o+1)*d+m-1,x=(o+1)*(d-1)+m-1,p=(o+1)*(d-1)+m,_=(o+1)*d+m;r.push(g,x,_),r.push(x,p,_)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ud(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fd extends kt{constructor(e=new ed(new se(-1,-1,0),new se(-1,1,0),new se(1,1,0)),t=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:o,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new se,l=new se,c=new We;let h=new se;const u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function g(){for(let y=0;y<t;y++)x(y);x(s===!1?t:0),_(),p()}function x(y){h=e.getPointAt(y/t,h);const b=r.normals[y],T=r.binormals[y];for(let w=0;w<=o;w++){const A=w/o*Math.PI*2,R=Math.sin(A),S=-Math.cos(A);l.x=S*b.x+R*T.x,l.y=S*b.y+R*T.y,l.z=S*b.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=o;b++){const T=(o+1)*(y-1)+(b-1),w=(o+1)*y+(b-1),A=(o+1)*y+b,R=(o+1)*(y-1)+b;m.push(T,w,R),m.push(w,A,R)}}function _(){for(let y=0;y<=t;y++)for(let b=0;b<=o;b++)c.x=y/t,c.y=b/o,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new fd(new Na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class gh extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ki extends gh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gm extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vm extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _m(i){function e(o,s){return i[o]-i[s]}const t=i.length,n=new Array(t);for(let o=0;o!==t;++o)n[o]=o;return n.sort(e),n}function Su(i,e,t){const n=i.length,o=new i.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)o[r++]=i[a+l]}return o}function dd(i,e,t,n){let o=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[o++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[o++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[o++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[o++];while(s!==void 0)}class Rr{constructor(e,t,n,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,o=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<o)){for(let a=n+2;;){if(o===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=o,o=t[++n],e<o)break e}r=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(o=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(o=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,o)}return this.interpolate_(n,s,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o;for(let r=0;r!==o;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bm extends Rr{constructor(e,t,n,o){super(e,t,n,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){const o=this.parameterPositions;let s=e-2,r=e+1,a=o[s],l=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case kh:s=e,a=2*t-n;break;case Oh:s=o.length-2,a=t+o[s]-o[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:r=e,l=2*n-t;break;case Oh:r=1,l=n+o[1]-o[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(o-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,b=d*x-d*g;for(let T=0;T!==a;++T)s[T]=p*r[h+T]+_*r[c+T]+y*r[l+T]+b*r[u+T];return s}}class wm extends Rr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(o-t),u=1-h;for(let f=0;f!==a;++f)s[f]=r[c+f]*u+r[l+f]*h;return s}}class Mm extends Rr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ai{constructor(e,t,n,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};const o=e.getInterpolation();o!==e.DefaultInterpolation&&(n.interpolation=o)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]*=e}return this}trim(e,t){const n=this.times,o=n.length;let s=0,r=o-1;for(;s!==o&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==o){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Mt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,o=this.values,s=n.length;s===0&&(Mt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Mt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){Mt("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(o!==void 0&&ym(o))for(let a=0,l=o.length;a!==l;++a){const c=o[a];if(isNaN(c)){Mt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),o=this.getInterpolation()===ic,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(o)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,f=r*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,o=new n(this.name,e,t);return o.createInterpolant=this.createInterpolant,o}}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=xr;class Po extends Ai{constructor(e,t,n){super(e,t,n)}}Po.prototype.ValueTypeName="bool";Po.prototype.ValueBufferType=Array;Po.prototype.DefaultInterpolation=mr;Po.prototype.InterpolantFactoryMethodLinear=void 0;Po.prototype.InterpolantFactoryMethodSmooth=void 0;class pd extends Ai{constructor(e,t,n,o){super(e,t,n,o)}}pd.prototype.ValueTypeName="color";class wo extends Ai{constructor(e,t,n,o){super(e,t,n,o)}}wo.prototype.ValueTypeName="number";class Sm extends Rr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(o-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(s,0,r,c-a,r,c,l);return s}}class Mo extends Ai{constructor(e,t,n,o){super(e,t,n,o)}InterpolantFactoryMethodLinear(e){return new Sm(this.times,this.values,this.getValueSize(),e)}}Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;class Lo extends Ai{constructor(e,t,n){super(e,t,n)}}Lo.prototype.ValueTypeName="string";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=mr;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends Ai{constructor(e,t,n,o){super(e,t,n,o)}}So.prototype.ValueTypeName="vector";class Tm{constructor(e="",t=-1,n=[],o=E0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=o,this.uuid=li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,o=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Am(n[r]).scale(o));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Ai.toJSON(n[s]));return o}static CreateFromMorphTargetSequence(e,t,n,o){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=_m(l);l=Su(l,1,h),c=Su(c,1,h),!o&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new wo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const o=e;n=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<n.length;o++)if(n[o].name===t)return n[o];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const o={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=o[u];f||(o[u]=f=[]),f.push(c)}}const r=[];for(const a in o)r.push(this.CreateFromMorphTargetSequence(a,o[a],t,n));return r}static parseAnimation(e,t){if(ct("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Mt("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,g){if(d.length!==0){const x=[],p=[];dd(d,x,p,m),x.length!==0&&g.push(new u(f,x,p))}},o=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(const g in d){const x=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){const y=f[m];x.push(y.time),p.push(y.morphTarget===g?1:0)}o.push(new wo(".morphTargetInfluence["+g+"]",x,p))}l=d.length*r}else{const d=".bones["+t[u].name+"]";n(So,d+".position",f,"pos",o),n(Mo,d+".quaternion",f,"rot",o),n(So,d+".scale",f,"scl",o)}}return o.length===0?null:new this(s,l,o,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,o=e.length;n!==o;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Em(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wo;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return pd;case"quaternion":return Mo;case"bool":case"boolean":return Po;case"string":return Lo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Am(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Em(i.type);if(i.times===void 0){const t=[],n=[];dd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const is={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Rm{constructor(e,t,n){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Cm=new Rm;class Vs{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(o,s){n.load(e,o,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wi={};class Pm extends Error{constructor(e,t){super(e),this.response=t}}class vh extends Vs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=is.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:o});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:o});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Wi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let g=0;const x=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:b})=>{if(y)p.close();else{g+=b.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let w=0,A=h.length;w<A;w++){const R=h[w];R.onProgress&&R.onProgress(T)}p.enqueue(b),_()}},y=>{p.error(y)})}}});return new Response(x)}else throw new Pm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{is.add(`file:${e}`,c);const h=Wi[e];delete Wi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const io=new WeakMap;class Lm extends Vs{constructor(e){super(e)}load(e,t,n,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=is.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let u=io.get(r);u===void 0&&(u=[],io.set(r,u)),u.push({onLoad:t,onError:o})}return r}const a=gr("img");function l(){h(),t&&t(this);const u=io.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}io.delete(this),s.manager.itemEnd(e)}function c(u){h(),o&&o(u),is.remove(`image:${e}`);const f=io.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}io.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),is.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Im extends Vs{constructor(e){super(e)}load(e,t,n,o){const s=this,r=new Ni,a=new vh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(o!==void 0)o(h);else{h(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:ci,r.wrapT=c.wrapT!==void 0?c.wrapT:ci,r.magFilter=c.magFilter!==void 0?c.magFilter:It,r.minFilter=c.minFilter!==void 0?c.minFilter:It,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=zn),c.mipmapCount===1&&(r.minFilter=It),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,o),r}}class Dm extends Vs{constructor(e){super(e)}load(e,t,n,o){const s=new yn,r=new Lm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,o),s}}class qa extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class w_ extends qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ic=new rt,Tu=new se,Eu=new se;class yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uh,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Um extends yh{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=yo*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||o!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=o,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class zm extends qa{constructor(e,t,n=0,o=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Um}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Au=new rt,Go=new se,Dc=new se;class Nm extends yh{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new se(1,0,0),new se(-1,0,0),new se(0,0,1),new se(0,0,-1),new se(0,1,0),new se(0,-1,0)],this._cubeUps=[new se(0,1,0),new se(0,1,0),new se(0,1,0),new se(0,1,0),new se(0,0,1),new se(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,o=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),n.position.copy(Go),Dc.copy(n.position),Dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dc),n.updateMatrixWorld(),o.makeTranslation(-Go.x,-Go.y,-Go.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,n.coordinateSystem,n.reversedDepth)}}class Fm extends qa{constructor(e,t,n=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Nm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Mi extends lh{constructor(e=-1,t=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class km extends yh{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Om extends qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new km}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ar{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ja extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Uc=new WeakMap;class Bm extends Vs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=is.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{if(Uc.has(r)===!0)o&&o(Uc.get(r)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return is.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){o&&o(c),Uc.set(l,c),is.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});is.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Vm extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const _h="\\[\\]\\.:\\/",Hm=new RegExp("["+_h+"]","g"),bh="[^"+_h+"]",Gm="[^"+_h.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Xm=/(WCOD+)?/.source.replace("WCOD",Gm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Ym=new RegExp("^"+Wm+Xm+qm+jm+"$"),$m=["material","materials","bones","map"];class Zm{constructor(e,t,n){const o=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,o=this._bindings[n];o!==void 0&&o.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=n.length;o!==s;++o)n[o].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Yt{constructor(e,t,n){this.path=t,this.parsedPath=n||Yt.parseTrackName(t),this.node=Yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Yt.Composite(e,t,n):new Yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(e){const t=Ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=n.nodeName&&n.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){const s=n.nodeName.substring(o+1);$m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,o),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},o=n(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)e[t++]=n[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,o=t.propertyName;let s=t.propertyIndex;if(e||(e=Yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[o];if(r===void 0){const c=t.nodeName;Mt("PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Yt.Composite=Zm;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Ru=new rt;class Km{constructor(e,t,n=0,o=1/0){this.ray=new Ao(e,t),this.near=n,this.far=o,this.camera=null,this.layers=new ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return zl(e,this,n,t),n.sort(Cu),n}intersectObjects(e,t=!0,n=[]){for(let o=0,s=e.length;o<s;o++)zl(e[o],this,n,t);return n.sort(Cu),n}}function Cu(i,e){return i.distance-e.distance}function zl(i,e,t,n){let o=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)zl(s[r],e,t,!0)}}class M_{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class S_ extends Bs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ct("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Pu(i,e,t,n){const o=Jm(n);switch(t){case If:return i*e;case Os:return i*e/o.components*o.byteLength;case nh:return i*e/o.components*o.byteLength;case Eo:return i*e*2/o.components*o.byteLength;case ih:return i*e*2/o.components*o.byteLength;case Df:return i*e*3/o.components*o.byteLength;case Gn:return i*e*4/o.components*o.byteLength;case Xa:return i*e*4/o.components*o.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case ol:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(i){switch(i){case Ui:case Rf:return{byteLength:1,components:1};case ur:case Cf:case pn:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case as:case Ql:case Pn:return{byteLength:4,components:1};case Pf:case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let i=null,e=!1,t=null,n=null;function o(s,r){t(s,r),n=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Qm(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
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
#endif`,a1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M1=`#define PI 3.141592653589793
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
} // validated`,S1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
#endif`,q1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K1=`PhysicalMaterial material;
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
#endif`,J1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Q1=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ag=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:o1,aomap_fragment:r1,aomap_pars_fragment:a1,batching_pars_vertex:c1,batching_vertex:l1,begin_vertex:h1,beginnormal_vertex:u1,bsdfs:f1,iridescence_fragment:d1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:v1,color_fragment:y1,color_pars_fragment:_1,color_pars_vertex:b1,color_vertex:w1,common:M1,cube_uv_reflection_fragment:S1,defaultnormal_vertex:T1,displacementmap_pars_vertex:E1,displacementmap_vertex:A1,emissivemap_fragment:R1,emissivemap_pars_fragment:C1,colorspace_fragment:P1,colorspace_pars_fragment:L1,envmap_fragment:I1,envmap_common_pars_fragment:D1,envmap_pars_fragment:U1,envmap_pars_vertex:z1,envmap_physical_pars_fragment:q1,envmap_vertex:N1,fog_vertex:F1,fog_pars_vertex:k1,fog_fragment:O1,fog_pars_fragment:B1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:H1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:W1,lights_pars_begin:X1,lights_toon_fragment:j1,lights_toon_pars_fragment:Y1,lights_phong_fragment:$1,lights_phong_pars_fragment:Z1,lights_physical_fragment:K1,lights_physical_pars_fragment:J1,lights_fragment_begin:Q1,lights_fragment_maps:ex,lights_fragment_end:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:ox,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:cx,map_particle_pars_fragment:lx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:xx,normal_fragment_begin:gx,normal_fragment_maps:vx,normal_pars_fragment:yx,normal_pars_vertex:_x,normal_vertex:bx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ex,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Ix,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:kx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:Vx,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:jx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Kx,worldpos_vertex:Jx,background_vert:Qx,background_frag:eg,backgroundCube_vert:tg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:og,depth_frag:rg,distanceRGBA_vert:ag,distanceRGBA_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:xg,meshmatcap_vert:gg,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:_g,meshphong_vert:bg,meshphong_frag:wg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:Tg,meshtoon_frag:Eg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Ig},Ke={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Li={basic:{uniforms:Vn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Vn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Vn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Vn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Vn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new ut(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Vn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Vn([Ke.points,Ke.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Vn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Vn([Ke.common,Ke.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Vn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Vn([Ke.sprite,Ke.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Vn([Ke.common,Ke.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Vn([Ke.lights,Ke.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Li.physical={uniforms:Vn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const ra={r:0,b:0,g:0},Ps=new wi,Dg=new rt;function Ug(i,e,t,n,o,s,r){const a=new ut(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function g(y){let b=!1;const T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,b){const T=m(b);T&&(T.isCubeTexture||T.mapping===Wa)?(h===void 0&&(h=new Qt(new Ro(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:_o(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),Ps.copy(b.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ps)),h.material.toneMapped=Dt.getTransfer(T.colorSpace)!==Kt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Qt(new Co(2,2),new Ht({name:"BackgroundMaterial",uniforms:_o(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(T.colorSpace)!==Kt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(ra,Vf(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,b,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:x,dispose:_}}function zg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(v,M,E,L,C){let I=!1;const U=u(L,E,M);s!==U&&(s=U,c(s.object)),I=d(v,L,E,C),I&&m(v,L,E,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(I||r)&&(r=!1,b(v,M,E,L),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,M,E){const L=E.wireframe===!0;let C=n[v.id];C===void 0&&(C={},n[v.id]=C);let I=C[M.id];I===void 0&&(I={},C[M.id]=I);let U=I[L];return U===void 0&&(U=f(l()),I[L]=U),U}function f(v){const M=[],E=[],L=[];for(let C=0;C<t;C++)M[C]=0,E[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:E,attributeDivisors:L,object:v,attributes:{},index:null}}function d(v,M,E,L){const C=s.attributes,I=M.attributes;let U=0;const W=E.getAttributes();for(const H in W)if(W[H].location>=0){const q=C[H];let ee=I[H];if(ee===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function m(v,M,E,L){const C={},I=M.attributes;let U=0;const W=E.getAttributes();for(const H in W)if(W[H].location>=0){let q=I[H];q===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(q=v.instanceColor));const ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),C[H]=ee,U++}s.attributes=C,s.attributesNum=U,s.index=L}function g(){const v=s.newAttributes;for(let M=0,E=v.length;M<E;M++)v[M]=0}function x(v){p(v,0)}function p(v,M){const E=s.newAttributes,L=s.enabledAttributes,C=s.attributeDivisors;E[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),C[v]!==M&&(i.vertexAttribDivisor(v,M),C[v]=M)}function _(){const v=s.newAttributes,M=s.enabledAttributes;for(let E=0,L=M.length;E<L;E++)M[E]!==v[E]&&(i.disableVertexAttribArray(E),M[E]=0)}function y(v,M,E,L,C,I,U){U===!0?i.vertexAttribIPointer(v,M,E,C,I):i.vertexAttribPointer(v,M,E,L,C,I)}function b(v,M,E,L){g();const C=L.attributes,I=E.getAttributes(),U=M.defaultAttributeValues;for(const W in I){const H=I[W];if(H.location>=0){let k=C[W];if(k===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(k=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(k=v.instanceColor)),k!==void 0){const q=k.normalized,ee=k.itemSize,j=e.get(k);if(j===void 0)continue;const Y=j.buffer,le=j.type,xe=j.bytesPerElement,Z=le===i.INT||le===i.UNSIGNED_INT||k.gpuType===Ql;if(k.isInterleavedBufferAttribute){const J=k.data,fe=J.stride,de=k.offset;if(J.isInstancedInterleavedBuffer){for(let N=0;N<H.locationSize;N++)p(H.location+N,J.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let N=0;N<H.locationSize;N++)x(H.location+N);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let N=0;N<H.locationSize;N++)y(H.location+N,ee/H.locationSize,le,q,fe*xe,(de+ee/H.locationSize*N)*xe,Z)}else{if(k.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,k.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<H.locationSize;J++)x(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<H.locationSize;J++)y(H.location+J,ee/H.locationSize,le,q,ee*xe,ee/H.locationSize*J*xe,Z)}}else if(U!==void 0){const q=U[W];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(H.location,q);break;case 3:i.vertexAttrib3fv(H.location,q);break;case 4:i.vertexAttrib4fv(H.location,q);break;default:i.vertexAttrib1fv(H.location,q)}}}}_()}function T(){R();for(const v in n){const M=n[v];for(const E in M){const L=M[E];for(const C in L)h(L[C].object),delete L[C];delete M[E]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const M=n[v.id];for(const E in M){const L=M[E];for(const C in L)h(L[C].object),delete L[C];delete M[E]}delete n[v.id]}function A(v){for(const M in n){const E=n[M];if(E[v.id]===void 0)continue;const L=E[v.id];for(const C in L)h(L[C].object),delete L[C];delete E[v.id]}}function R(){S(),r=!0,s!==o&&(s=o,c(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Ng(i,e,t){let n;function o(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];t.update(m,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fg(i,e,t,n){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:T,maxSamples:w}}function kg(i){const e=this;let t=null,n=0,o=!1,s=!1;const r=new Ds,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||o;return o=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!o||m===null||m.length===0||s&&!x)s?h(null):c();else{const _=s?0:n,y=_*4;let b=p.clippingState||null;l.value=b,b=h(m,f,y,d);for(let T=0;T!==y;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const g=u!==null?u.length:0;let x=null;if(g!==0){if(x=l.value,m!==!0||x===null){const p=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,b=d;y!==g;++y,b+=4)r.copy(u[y]).applyMatrix4(_,a),r.normal.toArray(x,b),x[b+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function Og(i){let e=new WeakMap;function t(r,a){return a===Qc?r.mapping=xo:a===el&&(r.mapping=go),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Qc||a===el)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Wf(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",o),t(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const bs=4,Lu=[.125,.215,.35,.446,.526,.582],zs=20,Bg=256,Wo=new Mi,Iu=new ut;let zc=null,Nc=0,Fc=0,kc=!1;const Vg=new se;class Du{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,o=100,s={}){const{size:r=256,position:a=Vg}=s;zc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,Nc,Fc),this._renderer.xr.enabled=kc,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:pn,format:Gn,colorSpace:Nn,depthBuffer:!1},o=Uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Hg(s)),this._blurMaterial=Wg(s,e,t),this._ggxMaterial=Gg(s,e,t)}return o}_compileMaterial(e){const t=new Qt(new kt,e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,o,s){const l=new Zn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Iu),u.toneMapping=Ss,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new Ro,new ys({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,x=g.material;let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Iu),p=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const T=this._cubeSize;so(o,b*T,y>2?T:0,T,T),u.setRenderTarget(o),p&&u.render(g,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,o=e.mapping===xo||e.mapping===go;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());const s=o?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;so(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Wo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let s=1;s<o;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const o=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-bs?n-m+bs:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,so(s,x,p,3*g,2*g),o.setRenderTarget(s),o.render(a,Wo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-n,so(e,x,p,3*g,2*g),o.setRenderTarget(e),o.render(a,Wo)}_blur(e,t,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,o,"latitudinal",s),this._halfBlur(r,e,n,n,o,"longitudinal",s)}_halfBlur(e,t,n,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Mt("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[o];u.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zs-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):zs;x>zs&&ct(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zs}`);const p=[];let _=0;for(let A=0;A<zs;++A){const R=A/g,S=Math.exp(-R*R/2);p.push(S),A===0?_+=S:A<x&&(_+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const b=this._sizeLods[o],T=3*b*(o>y-bs?o-y+bs:0),w=4*(this._cubeSize-b);so(t,T,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Wo)}}function Hg(i){const e=[],t=[],n=[];let o=i;const s=i-bs+1+Lu.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-bs?l=Lu[r-i+bs-1]:r===0&&(l=0),t.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*d),y=new Float32Array(x*m*d),b=new Float32Array(p*m*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,R=w>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(S,g*m*w),y.set(f,x*m*w);const v=[w,w,w,w,w,w];b.set(v,p*m*w)}const T=new kt;T.setAttribute("position",new Gt(_,g)),T.setAttribute("uv",new Gt(y,x)),T.setAttribute("faceIndex",new Gt(b,p)),n.push(new Qt(T,null)),o>bs&&o--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Uu(i,e,t){const n=new ln(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,o){i.viewport.set(e,t,n,o),i.scissor.set(e,t,n,o)}function Gg(i,e,t){return new Ht({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ya(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Wg(i,e,t){const n=new Float32Array(zs),o=new se(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function zu(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Nu(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function Xg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Qc||l===el,h=l===xo||l===go;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Du(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&o(d)?(t===null&&(t=new Du(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function qg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const o=i.getExtension(n);return e[n]=o,o}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const o=t(n);return o===null&&vr("WebGLRenderer: "+n+" extension not supported."),o}}}function jg(i,e,t,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let g=0;if(d!==null){const _=d.array;g=d.version;for(let y=0,b=_.length;y<b;y+=3){const T=_[y+0],w=_[y+1],A=_[y+2];f.push(T,w,w,A,A,T)}}else if(m!==void 0){const _=m.array;g=m.version;for(let y=0,b=_.length/3-1;y<b;y+=3){const T=y+0,w=y+1,A=y+2;f.push(T,w,w,A,A,T)}}else return;const x=new(Nf(f)?Bf:Of)(f,1);x.version=g;const p=s.get(u);p&&e.remove(p),s.set(u,x)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Yg(i,e,t){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*r),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*r,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*g[_];t.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $g(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:n}}function Zg(i,e,t){const n=new WeakMap,o=new Vt;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*T*4*u),A=new Ff(w,b,T,u);A.type=Pn,A.needsUpdate=!0;const R=y*4;for(let v=0;v<u;v++){const M=x[v],E=p[v],L=_[v],C=b*T*4*v;for(let I=0;I<M.count;I++){const U=I*R;d===!0&&(o.fromBufferAttribute(M,I),w[C+U+0]=o.x,w[C+U+1]=o.y,w[C+U+2]=o.z,w[C+U+3]=0),m===!0&&(o.fromBufferAttribute(E,I),w[C+U+4]=o.x,w[C+U+5]=o.y,w[C+U+6]=o.z,w[C+U+7]=0),g===!0&&(o.fromBufferAttribute(L,I),w[C+U+8]=o.x,w[C+U+9]=o.y,w[C+U+10]=o.z,w[C+U+11]=L.itemSize===4?o.w:1)}}f={count:u,texture:A,size:new We(b,T)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Kg(i,e,t,n){let o=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(o.get(u)!==c&&(e.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const xd=new yn,Fu=new dh(1,1),gd=new Ff,vd=new ah,yd=new Gf,ku=[],Ou=[],Bu=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function Io(i,e,t){const n=i[0];if(n<=0||n>0)return i;const o=e*t;let s=ku[o];if(s===void 0&&(s=new Float32Array(o),ku[o]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(s,a)}return s}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function e2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function t2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function n2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),bn(t,n)}}function i2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),bn(t,n)}}function s2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),bn(t,n)}}function o2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function a2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function c2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function l2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function d2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=sh,s=Fu):s=xd,t.setTexture2D(e||s,o)}function p2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture3D(e||vd,o)}function m2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTextureCube(e||yd,o)}function x2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture2DArray(e||gd,o)}function g2(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return s2;case 5124:case 35670:return o2;case 35667:case 35671:return r2;case 35668:case 35672:return a2;case 35669:case 35673:return c2;case 5125:return l2;case 36294:return h2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return x2}}function v2(i,e){i.uniform1fv(this.addr,e)}function y2(i,e){const t=Io(e,this.size,2);i.uniform2fv(this.addr,t)}function _2(i,e){const t=Io(e,this.size,3);i.uniform3fv(this.addr,t)}function b2(i,e){const t=Io(e,this.size,4);i.uniform4fv(this.addr,t)}function w2(i,e){const t=Io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M2(i,e){const t=Io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S2(i,e){const t=Io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T2(i,e){i.uniform1iv(this.addr,e)}function E2(i,e){i.uniform2iv(this.addr,e)}function A2(i,e){i.uniform3iv(this.addr,e)}function R2(i,e){i.uniform4iv(this.addr,e)}function C2(i,e){i.uniform1uiv(this.addr,e)}function P2(i,e){i.uniform2uiv(this.addr,e)}function L2(i,e){i.uniform3uiv(this.addr,e)}function I2(i,e){i.uniform4uiv(this.addr,e)}function D2(i,e,t){const n=this.cache,o=e.length,s=$a(t,o);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let r=0;r!==o;++r)t.setTexture2D(e[r]||xd,s[r])}function U2(i,e,t){const n=this.cache,o=e.length,s=$a(t,o);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||vd,s[r])}function z2(i,e,t){const n=this.cache,o=e.length,s=$a(t,o);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let r=0;r!==o;++r)t.setTextureCube(e[r]||yd,s[r])}function N2(i,e,t){const n=this.cache,o=e.length,s=$a(t,o);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||gd,s[r])}function F2(i){switch(i){case 5126:return v2;case 35664:return y2;case 35665:return _2;case 35666:return b2;case 35674:return w2;case 35675:return M2;case 35676:return S2;case 5124:case 35670:return T2;case 35667:case 35671:return E2;case 35668:case 35672:return A2;case 35669:case 35673:return R2;case 5125:return C2;case 36294:return P2;case 36295:return L2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return N2}}class k2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}}class O2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],n)}}}const Oc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,e){i.seq.push(e),i.map[e.id]=e}function V2(i,e,t){const n=i.name,o=n.length;for(Oc.lastIndex=0;;){const s=Oc.exec(n),r=Oc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){Gu(t,c===void 0?new k2(a,i,e):new O2(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new B2(a),Gu(t,u)),t=u}}}class wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=e.getActiveUniform(t,o),r=e.getUniformLocation(t,s.name);V2(s,r,this)}}setValue(e,t,n,o){const s=this.map[t];s!==void 0&&s.setValue(e,n,o)}setOptional(e,t,n){const o=t[n];o!==void 0&&this.setValue(e,n,o)}static upload(e,t,n,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const n=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&n.push(r)}return n}}function Wu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const H2=37297;let G2=0;function W2(i,e){const t=i.split(`
`),n=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Xu=new xt;function X2(i){Dt._getMatrix(Xu,Dt.workingColorSpace,i);const e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+W2(i.getShaderSource(e),a)}else return s}function q2(i,e){const t=X2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j2(i,e){let t;switch(e){case v0:t="Linear";break;case y0:t="Reinhard";break;case _0:t="Cineon";break;case b0:t="ACESFilmic";break;case M0:t="AgX";break;case S0:t="Neutral";break;case w0:t="Custom";break;default:ct("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const aa=new se;function Y2(){Dt.getLuminanceCoefficients(aa);const i=aa.x.toFixed(4),e=aa.y.toFixed(4),t=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Z2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(e,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Jo(i){return i!==""}function ju(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(J2,e3)}const Q2=new Map;function e3(i,e){let t=bt[e];if(t===void 0){const n=Q2.get(e);if(n!==void 0)t=bt[n],ct('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nl(t)}const t3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(t3,n3)}function n3(i,e,t,n){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Zu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function s3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xo:case go:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o3(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function r3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tf:e="ENVMAP_BLENDING_MULTIPLY";break;case x0:e="ENVMAP_BLENDING_MIX";break;case g0:e="ENVMAP_BLENDING_ADD";break}return e}function a3(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c3(i,e,t,n){const o=i.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=i3(t),c=s3(t),h=o3(t),u=r3(t),f=a3(t),d=$2(t),m=Z2(s),g=o.createProgram();let x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(x=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?bt.tonemapping_pars_fragment:"",t.toneMapping!==Ss?j2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,q2("linearToOutputTexel",t.outputColorSpace),Y2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),r=Nl(r),r=ju(r,t),r=Yu(r,t),a=Nl(a),a=ju(a,t),a=Yu(a,t),r=$u(r),a=$u(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+x+r,b=_+p+a,T=Wu(o,o.VERTEX_SHADER,y),w=Wu(o,o.FRAGMENT_SHADER,b);o.attachShader(g,T),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function A(M){if(i.debug.checkShaderErrors){const E=o.getProgramInfoLog(g)||"",L=o.getShaderInfoLog(T)||"",C=o.getShaderInfoLog(w)||"",I=E.trim(),U=L.trim(),W=C.trim();let H=!0,k=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,g,T,w);else{const q=qu(o,T,"vertex"),ee=qu(o,w,"fragment");Mt("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+q+`
`+ee)}else I!==""?ct("WebGLProgram: Program Info Log:",I):(U===""||W==="")&&(k=!1);k&&(M.diagnostics={runnable:H,programLog:I,vertexShader:{log:U,prefix:x},fragmentShader:{log:W,prefix:p}})}o.deleteShader(T),o.deleteShader(w),R=new wa(o,g),S=K2(o,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=o.getProgramParameter(g,H2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let l3=0;class h3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u3(e),t.set(e,n)),n}}class u3{constructor(e){this.id=l3++,this.code=e,this.usedTimes=0}}function f3(i,e,t,n,o,s,r){const a=new ch,l=new h3,c=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,v,M,E,L){const C=E.fog,I=L.geometry,U=S.isMeshStandardMaterial?E.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),H=W&&W.mapping===Wa?W.image.height:null,k=m[S.type];S.precision!==null&&(d=o.getMaxPrecision(S.precision),d!==S.precision&&ct("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=q!==void 0?q.length:0;let j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let Y,le,xe,Z;if(k){const nt=Li[k];Y=nt.vertexShader,le=nt.fragmentShader}else Y=S.vertexShader,le=S.fragmentShader,l.update(S),xe=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);const J=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,N=L.isBatchedMesh===!0,F=!!S.map,B=!!S.matcap,K=!!W,te=!!S.aoMap,z=!!S.lightMap,ce=!!S.bumpMap,ae=!!S.normalMap,ye=!!S.displacementMap,oe=!!S.emissiveMap,X=!!S.metalnessMap,ne=!!S.roughnessMap,pe=S.anisotropy>0,D=S.clearcoat>0,P=S.dispersion>0,G=S.iridescence>0,he=S.sheen>0,ge=S.transmission>0,Q=pe&&!!S.anisotropyMap,Ae=D&&!!S.clearcoatMap,Se=D&&!!S.clearcoatNormalMap,Ie=D&&!!S.clearcoatRoughnessMap,Re=G&&!!S.iridescenceMap,we=G&&!!S.iridescenceThicknessMap,ue=he&&!!S.sheenColorMap,Fe=he&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,Pe=!!S.specularColorMap,qe=!!S.specularIntensityMap,$=ge&&!!S.transmissionMap,De=ge&&!!S.thicknessMap,Ne=!!S.gradientMap,Ue=!!S.alphaMap,Te=S.alphaTest>0,_e=!!S.alphaHash,Oe=!!S.extensions;let Xe=Ss;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const Qe={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:le,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:N,batchingColor:N&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Nn,alphaToCoverage:!!S.alphaToCoverage,map:F,matcap:B,envMap:K,envMapMode:K&&W.mapping,envMapCubeUVHeight:H,aoMap:te,lightMap:z,bumpMap:ce,normalMap:ae,displacementMap:f&&ye,emissiveMap:oe,normalMapObjectSpace:ae&&S.normalMapType===P0,normalMapTangentSpace:ae&&S.normalMapType===zf,metalnessMap:X,roughnessMap:ne,anisotropy:pe,anisotropyMap:Q,clearcoat:D,clearcoatMap:Ae,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ie,dispersion:P,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:we,sheen:he,sheenColorMap:ue,sheenRoughnessMap:Fe,specularMap:Ce,specularColorMap:Pe,specularIntensityMap:qe,transmission:ge,transmissionMap:$,thicknessMap:De,gradientMap:Ne,opaque:S.transparent===!1&&S.blending===ho&&S.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Te,alphaHash:_e,combine:S.combine,mapUv:F&&g(S.map.channel),aoMapUv:te&&g(S.aoMap.channel),lightMapUv:z&&g(S.lightMap.channel),bumpMapUv:ce&&g(S.bumpMap.channel),normalMapUv:ae&&g(S.normalMap.channel),displacementMapUv:ye&&g(S.displacementMap.channel),emissiveMapUv:oe&&g(S.emissiveMap.channel),metalnessMapUv:X&&g(S.metalnessMap.channel),roughnessMapUv:ne&&g(S.roughnessMap.channel),anisotropyMapUv:Q&&g(S.anisotropyMap.channel),clearcoatMapUv:Ae&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&g(S.sheenRoughnessMap.channel),specularMapUv:Ce&&g(S.specularMap.channel),specularColorMapUv:Pe&&g(S.specularColorMap.channel),specularIntensityMapUv:qe&&g(S.specularIntensityMap.channel),transmissionMapUv:$&&g(S.transmissionMap.channel),thicknessMapUv:De&&g(S.thicknessMap.channel),alphaMapUv:Ue&&g(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ae||pe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(F||Ue),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:F&&S.map.isVideoTexture===!0&&Dt.getTransfer(S.map.colorSpace)===Kt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(S.emissiveMap.colorSpace)===Kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===Jn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const M in S.defines)v.push(M),v.push(S.defines[M]);return S.isRawShaderMaterial===!1&&(_(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){const v=m[S.type];let M;if(v){const E=Li[v];M=Sp.clone(E.uniforms)}else M=S.uniforms;return M}function T(S,v){let M;for(let E=0,L=h.length;E<L;E++){const C=h[E];if(C.cacheKey===v){M=C,++M.usedTimes;break}}return M===void 0&&(M=new c3(i,v,S,s),h.push(M)),M}function w(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function d3(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:o,dispose:s}}function p3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ku(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ju(){const i=[];let e=0;const t=[],n=[],o=[];function s(){e=0,t.length=0,n.length=0,o.length=0}function r(u,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function a(u,f,d,m,g,x){const p=r(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?o.push(p):t.push(p)}function l(u,f,d,m,g,x){const p=r(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?o.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||p3),n.length>1&&n.sort(f||Ku),o.length>1&&o.sort(f||Ku)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:h,sort:c}}function m3(){let i=new WeakMap;function e(n,o){const s=i.get(n);let r;return s===void 0?(r=new Ju,i.set(n,[r])):o>=s.length?(r=new Ju,s.push(r)):r=s[o],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function x3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new ut};break;case"SpotLight":t={position:new se,direction:new se,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function g3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let v3=0;function y3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _3(i){const e=new x3,t=g3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new se);const o=new se,s=new rt,r=new rt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,_=0,y=0,b=0,T=0,w=0,A=0;c.sort(y3);for(let S=0,v=c.length;S<v;S++){const M=c[S],E=M.color,L=M.intensity,C=M.distance,I=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=E.r*L,u+=E.g*L,f+=E.b*L;else if(M.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(M.sh.coefficients[U],L);A++}else if(M.isDirectionalLight){const U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const W=M.shadow,H=t.get(M);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=M.shadow.matrix,_++}n.directional[d]=U,d++}else if(M.isSpotLight){const U=e.get(M);U.position.setFromMatrixPosition(M.matrixWorld),U.color.copy(E).multiplyScalar(L),U.distance=C,U.coneCos=Math.cos(M.angle),U.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),U.decay=M.decay,n.spot[g]=U;const W=M.shadow;if(M.map&&(n.spotLightMap[T]=M.map,T++,W.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[g]=W.matrix,M.castShadow){const H=t.get(M);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=I,b++}g++}else if(M.isRectAreaLight){const U=e.get(M);U.color.copy(E).multiplyScalar(L),U.halfWidth.set(M.width*.5,0,0),U.halfHeight.set(0,M.height*.5,0),n.rectArea[x]=U,x++}else if(M.isPointLight){const U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),U.distance=M.distance,U.decay=M.decay,M.castShadow){const W=M.shadow,H=t.get(M);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=M.shadow.matrix,y++}n.point[m]=U,m++}else if(M.isHemisphereLight){const U=e.get(M);U.skyColor.copy(M.color).multiplyScalar(L),U.groundColor.copy(M.groundColor).multiplyScalar(L),n.hemi[p]=U,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=T,R.numLightProbes=A,n.version=v3++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0;const x=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(x),u++}else if(y.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),r.identity(),s.copy(y.matrixWorld),s.premultiply(x),r.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Qu(i){const e=new _3(i),t=[],n=[];function o(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function b3(i){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new Qu(i),e.set(o,[a])):s>=r.length?(a=new Qu(i),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const w3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M3=`uniform sampler2D shadow_pass;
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
}`;function S3(i,e,t){let n=new uh;const o=new We,s=new We,r=new Vt,a=new gm({depthPacking:C0}),l=new vm,c={},h=t.maxTextureSize,u={[rs]:Jn,[Jn]:rs,[dn]:dn},f=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:w3,fragmentShader:M3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new kt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Qt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sf;let p=this.type;this.render=function(w,A,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ss),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const L=p!==Yi&&this.type===Yi,C=p===Yi&&this.type!==Yi;for(let I=0,U=w.length;I<U;I++){const W=w[I],H=W.shadow;if(H===void 0){ct("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const k=H.getFrameExtents();if(o.multiply(k),s.copy(H.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/k.x),o.x=s.x*k.x,H.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/k.y),o.y=s.y*k.y,H.mapSize.y=s.y)),H.map===null||L===!0||C===!0){const ee=this.type!==Yi?{minFilter:Xt,magFilter:Xt}:{};H.map!==null&&H.map.dispose(),H.map=new ln(o.x,o.y,ee),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const q=H.getViewportCount();for(let ee=0;ee<q;ee++){const j=H.getViewport(ee);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),E.viewport(r),H.updateMatrices(W,ee),n=H.getFrustum(),b(A,R,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Yi&&_(H,R),H.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,v,M)};function _(w,A){const R=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ln(o.x,o.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,d,g,null)}function y(w,A,R,S){let v=null;const M=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)v=M;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const E=v.uuid,L=A.uuid;let C=c[E];C===void 0&&(C={},c[E]=C);let I=C[L];I===void 0&&(I=v.clone(),C[L]=I,A.addEventListener("dispose",T)),v=I}if(v.visible=A.visible,v.wireframe=A.wireframe,S===Yi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const E=i.properties.get(v);E.light=R}return v}function b(w,A,R,S,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Yi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const L=e.update(w),C=w.material;if(Array.isArray(C)){const I=L.groups;for(let U=0,W=I.length;U<W;U++){const H=I[U],k=C[H.materialIndex];if(k&&k.visible){const q=y(w,k,S,v);w.onBeforeShadow(i,w,A,R,L,q,H),i.renderBufferDirect(R,null,L,q,w,H),w.onAfterShadow(i,w,A,R,L,q,H)}}}else if(C.visible){const I=y(w,C,S,v);w.onBeforeShadow(i,w,A,R,L,I,null),i.renderBufferDirect(R,null,L,I,w,null),w.onAfterShadow(i,w,A,R,L,I,null)}}const E=w.children;for(let L=0,C=E.length;L<C;L++)b(E[L],A,R,S,v)}function T(w){w.target.removeEventListener("dispose",T);for(const R in c){const S=c[R],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const T3={[qc]:jc,[Yc]:Kc,[$c]:Jc,[mo]:Zc,[jc]:qc,[Kc]:Yc,[Jc]:$c,[Zc]:mo};function E3(i,e){function t(){let $=!1;const De=new Vt;let Ne=null;const Ue=new Vt(0,0,0,0);return{setMask:function(Te){Ne!==Te&&!$&&(i.colorMask(Te,Te,Te,Te),Ne=Te)},setLocked:function(Te){$=Te},setClear:function(Te,_e,Oe,Xe,Qe){Qe===!0&&(Te*=Xe,_e*=Xe,Oe*=Xe),De.set(Te,_e,Oe,Xe),Ue.equals(De)===!1&&(i.clearColor(Te,_e,Oe,Xe),Ue.copy(De))},reset:function(){$=!1,Ne=null,Ue.set(-1,0,0,0)}}}function n(){let $=!1,De=!1,Ne=null,Ue=null,Te=null;return{setReversed:function(_e){if(De!==_e){const Oe=e.get("EXT_clip_control");_e?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),De=_e;const Xe=Te;Te=null,this.setClear(Xe)}},getReversed:function(){return De},setTest:function(_e){_e?J(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(_e){Ne!==_e&&!$&&(i.depthMask(_e),Ne=_e)},setFunc:function(_e){if(De&&(_e=T3[_e]),Ue!==_e){switch(_e){case qc:i.depthFunc(i.NEVER);break;case jc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case Zc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=_e}},setLocked:function(_e){$=_e},setClear:function(_e){Te!==_e&&(De&&(_e=1-_e),i.clearDepth(_e),Te=_e)},reset:function(){$=!1,Ne=null,Ue=null,Te=null,De=!1}}}function o(){let $=!1,De=null,Ne=null,Ue=null,Te=null,_e=null,Oe=null,Xe=null,Qe=null;return{setTest:function(nt){$||(nt?J(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(nt){De!==nt&&!$&&(i.stencilMask(nt),De=nt)},setFunc:function(nt,je,Rt){(Ne!==nt||Ue!==je||Te!==Rt)&&(i.stencilFunc(nt,je,Rt),Ne=nt,Ue=je,Te=Rt)},setOp:function(nt,je,Rt){(_e!==nt||Oe!==je||Xe!==Rt)&&(i.stencilOp(nt,je,Rt),_e=nt,Oe=je,Xe=Rt)},setLocked:function(nt){$=nt},setClear:function(nt){Qe!==nt&&(i.clearStencil(nt),Qe=nt)},reset:function(){$=!1,De=null,Ne=null,Ue=null,Te=null,_e=null,Oe=null,Xe=null,Qe=null}}}const s=new t,r=new n,a=new o,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,b=null,T=null,w=null,A=new ut(0,0,0),R=0,S=!1,v=null,M=null,E=null,L=null,C=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=W>=2);let k=null,q={};const ee=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),Y=new Vt().fromArray(ee),le=new Vt().fromArray(j);function xe($,De,Ne,Ue){const Te=new Uint8Array(4),_e=i.createTexture();i.bindTexture($,_e),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Ne;Oe++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(De+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return _e}const Z={};Z[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(i.DEPTH_TEST),r.setFunc(mo),ce(!1),ae(Ih),J(i.CULL_FACE),te(ss);function J($){h[$]!==!0&&(i.enable($),h[$]=!0)}function fe($){h[$]!==!1&&(i.disable($),h[$]=!1)}function de($,De){return u[$]!==De?(i.bindFramebuffer($,De),u[$]=De,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=De),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=De),!0):!1}function N($,De){let Ne=d,Ue=!1;if($){Ne=f.get(De),Ne===void 0&&(Ne=[],f.set(De,Ne));const Te=$.textures;if(Ne.length!==Te.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Oe=Te.length;_e<Oe;_e++)Ne[_e]=i.COLOR_ATTACHMENT0+_e;Ne.length=Te.length,Ue=!0}}else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Ne)}function F($){return m!==$?(i.useProgram($),m=$,!0):!1}const B={[gs]:i.FUNC_ADD,[e0]:i.FUNC_SUBTRACT,[t0]:i.FUNC_REVERSE_SUBTRACT};B[n0]=i.MIN,B[i0]=i.MAX;const K={[s0]:i.ZERO,[Fs]:i.ONE,[o0]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[l0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[h0]:i.ONE_MINUS_DST_COLOR,[c0]:i.ONE_MINUS_DST_ALPHA,[f0]:i.CONSTANT_COLOR,[d0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function te($,De,Ne,Ue,Te,_e,Oe,Xe,Qe,nt){if($===ss){g===!0&&(fe(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),$!==Ga){if($!==x||nt!==S){if((p!==gs||b!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,b=gs),nt)switch($){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",$);break}else switch($){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",$);break}_=null,y=null,T=null,w=null,A.set(0,0,0),R=0,x=$,S=nt}return}Te=Te||De,_e=_e||Ne,Oe=Oe||Ue,(De!==p||Te!==b)&&(i.blendEquationSeparate(B[De],B[Te]),p=De,b=Te),(Ne!==_||Ue!==y||_e!==T||Oe!==w)&&(i.blendFuncSeparate(K[Ne],K[Ue],K[_e],K[Oe]),_=Ne,y=Ue,T=_e,w=Oe),(Xe.equals(A)===!1||Qe!==R)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Qe),A.copy(Xe),R=Qe),x=$,S=!1}function z($,De){$.side===dn?fe(i.CULL_FACE):J(i.CULL_FACE);let Ne=$.side===Jn;De&&(Ne=!Ne),ce(Ne),$.blending===ho&&$.transparent===!1?te(ss):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),s.setMask($.colorWrite);const Ue=$.stencilWrite;a.setTest(Ue),Ue&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),oe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce($){v!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),v=$)}function ae($){$!==Kd?(J(i.CULL_FACE),$!==M&&($===Ih?i.cullFace(i.BACK):$===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),M=$}function ye($){$!==E&&(U&&i.lineWidth($),E=$)}function oe($,De,Ne){$?(J(i.POLYGON_OFFSET_FILL),(L!==De||C!==Ne)&&(i.polygonOffset(De,Ne),L=De,C=Ne)):fe(i.POLYGON_OFFSET_FILL)}function X($){$?J(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function ne($){$===void 0&&($=i.TEXTURE0+I-1),k!==$&&(i.activeTexture($),k=$)}function pe($,De,Ne){Ne===void 0&&(k===null?Ne=i.TEXTURE0+I-1:Ne=k);let Ue=q[Ne];Ue===void 0&&(Ue={type:void 0,texture:void 0},q[Ne]=Ue),(Ue.type!==$||Ue.texture!==De)&&(k!==Ne&&(i.activeTexture(Ne),k=Ne),i.bindTexture($,De||Z[$]),Ue.type=$,Ue.texture=De)}function D(){const $=q[k];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch($){$("WebGLState:",$)}}function G(){try{i.compressedTexImage3D(...arguments)}catch($){$("WebGLState:",$)}}function he(){try{i.texSubImage2D(...arguments)}catch($){$("WebGLState:",$)}}function ge(){try{i.texSubImage3D(...arguments)}catch($){$("WebGLState:",$)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch($){$("WebGLState:",$)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch($){$("WebGLState:",$)}}function Se(){try{i.texStorage2D(...arguments)}catch($){$("WebGLState:",$)}}function Ie(){try{i.texStorage3D(...arguments)}catch($){$("WebGLState:",$)}}function Re(){try{i.texImage2D(...arguments)}catch($){$("WebGLState:",$)}}function we(){try{i.texImage3D(...arguments)}catch($){$("WebGLState:",$)}}function ue($){Y.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Y.copy($))}function Fe($){le.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),le.copy($))}function Ce($,De){let Ne=c.get(De);Ne===void 0&&(Ne=new WeakMap,c.set(De,Ne));let Ue=Ne.get($);Ue===void 0&&(Ue=i.getUniformBlockIndex(De,$.name),Ne.set($,Ue))}function Pe($,De){const Ue=c.get(De).get($);l.get(De)!==Ue&&(i.uniformBlockBinding(De,Ue,$.__bindingPointIndex),l.set(De,Ue))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,q={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,b=null,T=null,w=null,A=new ut(0,0,0),R=0,S=!1,v=null,M=null,E=null,L=null,C=null,Y.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:J,disable:fe,bindFramebuffer:de,drawBuffers:N,useProgram:F,setBlending:te,setMaterial:z,setFlipSided:ce,setCullFace:ae,setLineWidth:ye,setPolygonOffset:oe,setScissorTest:X,activeTexture:ne,bindTexture:pe,unbindTexture:D,compressedTexImage2D:P,compressedTexImage3D:G,texImage2D:Re,texImage3D:we,updateUBOMapping:Ce,uniformBlockBinding:Pe,texStorage2D:Se,texStorage3D:Ie,texSubImage2D:he,texSubImage3D:ge,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ae,scissor:ue,viewport:Fe,reset:qe}}function A3(i,e,t,n,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,P){return d?new OffscreenCanvas(D,P):gr("canvas")}function g(D,P,G){let he=1;const ge=pe(D);if((ge.width>G||ge.height>G)&&(he=G/Math.max(ge.width,ge.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(he*ge.width),Ae=Math.floor(he*ge.height);u===void 0&&(u=m(Q,Ae));const Se=P?m(Q,Ae):u;return Se.width=Q,Se.height=Ae,Se.getContext("2d").drawImage(D,0,0,Q,Ae),ct("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Q+"x"+Ae+")."),Se}else return"data"in D&&ct("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,P,G,he,ge=!1){if(D!==null){if(i[D]!==void 0)return i[D];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=P;if(P===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),P===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),P===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),P===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),P===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),P===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),P===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),P===i.RGBA){const Ae=ge?La:Dt.getTransfer(he);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Ae===Kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(D,P){let G;return D?P===null||P===as||P===fr?G=i.DEPTH24_STENCIL8:P===Pn?G=i.DEPTH32F_STENCIL8:P===ur&&(G=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===as||P===fr?G=i.DEPTH_COMPONENT24:P===Pn?G=i.DEPTH_COMPONENT32F:P===ur&&(G=i.DEPTH_COMPONENT16),G}function T(D,P){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==It?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function w(D){const P=D.target;P.removeEventListener("dispose",w),R(P),P.isVideoTexture&&h.delete(P)}function A(D){const P=D.target;P.removeEventListener("dispose",A),v(P)}function R(D){const P=n.get(D);if(P.__webglInit===void 0)return;const G=D.source,he=f.get(G);if(he){const ge=he[P.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&S(D),Object.keys(he).length===0&&f.delete(G)}n.remove(D)}function S(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const G=D.source,he=f.get(G);delete he[P.__cacheKey],r.memory.textures--}function v(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(P.__webglFramebuffer[he]))for(let ge=0;ge<P.__webglFramebuffer[he].length;ge++)i.deleteFramebuffer(P.__webglFramebuffer[he][ge]);else i.deleteFramebuffer(P.__webglFramebuffer[he]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[he])}else{if(Array.isArray(P.__webglFramebuffer))for(let he=0;he<P.__webglFramebuffer.length;he++)i.deleteFramebuffer(P.__webglFramebuffer[he]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let he=0;he<P.__webglColorRenderbuffer.length;he++)P.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[he]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const G=D.textures;for(let he=0,ge=G.length;he<ge;he++){const Q=n.get(G[he]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(G[he])}n.remove(D)}let M=0;function E(){M=0}function L(){const D=M;return D>=o.maxTextures&&ct("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),M+=1,D}function C(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function I(D,P){const G=n.get(D);if(D.isVideoTexture&&X(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const he=D.image;if(he===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,D,P);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+P)}function U(D,P){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Z(G,D,P);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+P)}function W(D,P){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Z(G,D,P);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+P)}function H(D,P){const G=n.get(D);if(D.version>0&&G.__version!==D.version){J(G,D,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+P)}const k={[vo]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},q={[Xt]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},ee={[L0]:i.NEVER,[F0]:i.ALWAYS,[I0]:i.LESS,[sh]:i.LEQUAL,[D0]:i.EQUAL,[N0]:i.GEQUAL,[U0]:i.GREATER,[z0]:i.NOTEQUAL};function j(D,P){if(P.type===Pn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===It||P.magFilter===ga||P.magFilter===Zo||P.magFilter===zn||P.minFilter===It||P.minFilter===ga||P.minFilter===Zo||P.minFilter===zn)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,k[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,k[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,k[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,q[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,q[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ee[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Xt||P.minFilter!==Zo&&P.minFilter!==zn||P.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Y(D,P){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",w));const he=P.source;let ge=f.get(he);ge===void 0&&(ge={},f.set(he,ge));const Q=C(P);if(Q!==D.__cacheKey){ge[Q]===void 0&&(ge[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ge[Q].usedTimes++;const Ae=ge[D.__cacheKey];Ae!==void 0&&(ge[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(P)),D.__cacheKey=Q,D.__webglTexture=ge[Q].texture}return G}function le(D,P,G){return Math.floor(Math.floor(D/G)/P)}function xe(D,P,G,he){const Q=D.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,G,he,P.data);else{Q.sort((we,ue)=>we.start-ue.start);let Ae=0;for(let we=1;we<Q.length;we++){const ue=Q[Ae],Fe=Q[we],Ce=ue.start+ue.count,Pe=le(Fe.start,P.width,4),qe=le(ue.start,P.width,4);Fe.start<=Ce+1&&Pe===qe&&le(Fe.start+Fe.count-1,P.width,4)===Pe?ue.count=Math.max(ue.count,Fe.start+Fe.count-ue.start):(++Ae,Q[Ae]=Fe)}Q.length=Ae+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let we=0,ue=Q.length;we<ue;we++){const Fe=Q[we],Ce=Math.floor(Fe.start/4),Pe=Math.ceil(Fe.count/4),qe=Ce%P.width,$=Math.floor(Ce/P.width),De=Pe,Ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),t.texSubImage2D(i.TEXTURE_2D,0,qe,$,De,Ne,G,he,P.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Z(D,P,G){let he=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(he=i.TEXTURE_3D);const ge=Y(D,P),Q=P.source;t.bindTexture(he,D.__webglTexture,i.TEXTURE0+G);const Ae=n.get(Q);if(Q.version!==Ae.__version||ge===!0){t.activeTexture(i.TEXTURE0+G);const Se=Dt.getPrimaries(Dt.workingColorSpace),Ie=P.colorSpace===vs?null:Dt.getPrimaries(P.colorSpace),Re=P.colorSpace===vs||Se===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let we=g(P.image,!1,o.maxTextureSize);we=ne(P,we);const ue=s.convert(P.format,P.colorSpace),Fe=s.convert(P.type);let Ce=y(P.internalFormat,ue,Fe,P.colorSpace,P.isVideoTexture);j(he,P);let Pe;const qe=P.mipmaps,$=P.isVideoTexture!==!0,De=Ae.__version===void 0||ge===!0,Ne=Q.dataReady,Ue=T(P,we);if(P.isDepthTexture)Ce=b(P.format===pr,P.type),De&&($?t.texStorage2D(i.TEXTURE_2D,1,Ce,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Ce,we.width,we.height,0,ue,Fe,null));else if(P.isDataTexture)if(qe.length>0){$&&De&&t.texStorage2D(i.TEXTURE_2D,Ue,Ce,qe[0].width,qe[0].height);for(let Te=0,_e=qe.length;Te<_e;Te++)Pe=qe[Te],$?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,ue,Fe,Pe.data):t.texImage2D(i.TEXTURE_2D,Te,Ce,Pe.width,Pe.height,0,ue,Fe,Pe.data);P.generateMipmaps=!1}else $?(De&&t.texStorage2D(i.TEXTURE_2D,Ue,Ce,we.width,we.height),Ne&&xe(P,we,ue,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ce,we.width,we.height,0,ue,Fe,we.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){$&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Ce,qe[0].width,qe[0].height,we.depth);for(let Te=0,_e=qe.length;Te<_e;Te++)if(Pe=qe[Te],P.format!==Gn)if(ue!==null)if($){if(Ne)if(P.layerUpdates.size>0){const Oe=Pu(Pe.width,Pe.height,P.format,P.type);for(const Xe of P.layerUpdates){const Qe=Pe.data.subarray(Xe*Oe/Pe.data.BYTES_PER_ELEMENT,(Xe+1)*Oe/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Xe,Pe.width,Pe.height,1,ue,Qe)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Pe.width,Pe.height,we.depth,ue,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,Ce,Pe.width,Pe.height,we.depth,0,Pe.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Pe.width,Pe.height,we.depth,ue,Fe,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,Ce,Pe.width,Pe.height,we.depth,0,ue,Fe,Pe.data)}else{$&&De&&t.texStorage2D(i.TEXTURE_2D,Ue,Ce,qe[0].width,qe[0].height);for(let Te=0,_e=qe.length;Te<_e;Te++)Pe=qe[Te],P.format!==Gn?ue!==null?$?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,ue,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,Ce,Pe.width,Pe.height,0,Pe.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,ue,Fe,Pe.data):t.texImage2D(i.TEXTURE_2D,Te,Ce,Pe.width,Pe.height,0,ue,Fe,Pe.data)}else if(P.isDataArrayTexture)if($){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Ce,we.width,we.height,we.depth),Ne)if(P.layerUpdates.size>0){const Te=Pu(we.width,we.height,P.format,P.type);for(const _e of P.layerUpdates){const Oe=we.data.subarray(_e*Te/we.data.BYTES_PER_ELEMENT,(_e+1)*Te/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,we.width,we.height,1,ue,Fe,Oe)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ue,Fe,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,we.width,we.height,we.depth,0,ue,Fe,we.data);else if(P.isData3DTexture)$?(De&&t.texStorage3D(i.TEXTURE_3D,Ue,Ce,we.width,we.height,we.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ue,Fe,we.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,we.width,we.height,we.depth,0,ue,Fe,we.data);else if(P.isFramebufferTexture){if(De)if($)t.texStorage2D(i.TEXTURE_2D,Ue,Ce,we.width,we.height);else{let Te=we.width,_e=we.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ce,Te,_e,0,ue,Fe,null),Te>>=1,_e>>=1}}else if(qe.length>0){if($&&De){const Te=pe(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Ce,Te.width,Te.height)}for(let Te=0,_e=qe.length;Te<_e;Te++)Pe=qe[Te],$?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ue,Fe,Pe):t.texImage2D(i.TEXTURE_2D,Te,Ce,ue,Fe,Pe);P.generateMipmaps=!1}else if($){if(De){const Te=pe(we);t.texStorage2D(i.TEXTURE_2D,Ue,Ce,Te.width,Te.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Fe,we)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ue,Fe,we);x(P)&&p(he),Ae.__version=Q.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function J(D,P,G){if(P.image.length!==6)return;const he=Y(D,P),ge=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const Q=n.get(ge);if(ge.version!==Q.__version||he===!0){t.activeTexture(i.TEXTURE0+G);const Ae=Dt.getPrimaries(Dt.workingColorSpace),Se=P.colorSpace===vs?null:Dt.getPrimaries(P.colorSpace),Ie=P.colorSpace===vs||Ae===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Re=P.isCompressedTexture||P.image[0].isCompressedTexture,we=P.image[0]&&P.image[0].isDataTexture,ue=[];for(let _e=0;_e<6;_e++)!Re&&!we?ue[_e]=g(P.image[_e],!0,o.maxCubemapSize):ue[_e]=we?P.image[_e].image:P.image[_e],ue[_e]=ne(P,ue[_e]);const Fe=ue[0],Ce=s.convert(P.format,P.colorSpace),Pe=s.convert(P.type),qe=y(P.internalFormat,Ce,Pe,P.colorSpace),$=P.isVideoTexture!==!0,De=Q.__version===void 0||he===!0,Ne=ge.dataReady;let Ue=T(P,Fe);j(i.TEXTURE_CUBE_MAP,P);let Te;if(Re){$&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,qe,Fe.width,Fe.height);for(let _e=0;_e<6;_e++){Te=ue[_e].mipmaps;for(let Oe=0;Oe<Te.length;Oe++){const Xe=Te[Oe];P.format!==Gn?Ce!==null?$?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,0,0,Xe.width,Xe.height,Ce,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,qe,Xe.width,Xe.height,0,Xe.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,0,0,Xe.width,Xe.height,Ce,Pe,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,qe,Xe.width,Xe.height,0,Ce,Pe,Xe.data)}}}else{if(Te=P.mipmaps,$&&De){Te.length>0&&Ue++;const _e=pe(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,qe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){$?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue[_e].width,ue[_e].height,Ce,Pe,ue[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,qe,ue[_e].width,ue[_e].height,0,Ce,Pe,ue[_e].data);for(let Oe=0;Oe<Te.length;Oe++){const Qe=Te[Oe].image[_e].image;$?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,0,0,Qe.width,Qe.height,Ce,Pe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,qe,Qe.width,Qe.height,0,Ce,Pe,Qe.data)}}else{$?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ce,Pe,ue[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,qe,Ce,Pe,ue[_e]);for(let Oe=0;Oe<Te.length;Oe++){const Xe=Te[Oe];$?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,0,0,Ce,Pe,Xe.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,qe,Ce,Pe,Xe.image[_e])}}}x(P)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ge.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function fe(D,P,G,he,ge,Q){const Ae=s.convert(G.format,G.colorSpace),Se=s.convert(G.type),Ie=y(G.internalFormat,Ae,Se,G.colorSpace),Re=n.get(P),we=n.get(G);if(we.__renderTarget=P,!Re.__hasExternalTextures){const ue=Math.max(1,P.width>>Q),Fe=Math.max(1,P.height>>Q);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Q,Ie,ue,Fe,P.depth,0,Ae,Se,null):t.texImage2D(ge,Q,Ie,ue,Fe,0,Ae,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),oe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ge,we.__webglTexture,0,ye(P)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ge,we.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(D,P,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const he=P.depthTexture,ge=he&&he.isDepthTexture?he.type:null,Q=b(P.stencilBuffer,ge),Ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=ye(P);oe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,Q,P.width,P.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Q,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Q,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,D)}else{const he=P.textures;for(let ge=0;ge<he.length;ge++){const Q=he[ge],Ae=s.convert(Q.format,Q.colorSpace),Se=s.convert(Q.type),Ie=y(Q.internalFormat,Ae,Se,Q.colorSpace),Re=ye(P);G&&oe(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ie,P.width,P.height):oe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(P.depthTexture);he.__renderTarget=P,(!he.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);const ge=he.__webglTexture,Q=ye(P);if(P.depthTexture.format===dr)oe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(P.depthTexture.format===pr)oe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function F(D){const P=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const he=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),he){const ge=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,he.removeEventListener("dispose",ge)};he.addEventListener("dispose",ge),P.__depthDisposeCallback=ge}P.__boundDepthTexture=he}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const he=D.texture.mipmaps;he&&he.length>0?N(P.__webglFramebuffer[0],D):N(P.__webglFramebuffer,D)}else if(G){P.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[he]),P.__webglDepthbuffer[he]===void 0)P.__webglDepthbuffer[he]=i.createRenderbuffer(),de(P.__webglDepthbuffer[he],D,!1);else{const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Q)}}else{const he=D.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),de(P.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(D,P,G){const he=n.get(D);P!==void 0&&fe(he.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&F(D)}function K(D){const P=D.texture,G=n.get(D),he=n.get(P);D.addEventListener("dispose",A);const ge=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ae=ge.length>1;if(Ae||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=P.version,r.memory.textures++),Q){G.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(P.mipmaps&&P.mipmaps.length>0){G.__webglFramebuffer[Se]=[];for(let Ie=0;Ie<P.mipmaps.length;Ie++)G.__webglFramebuffer[Se][Ie]=i.createFramebuffer()}else G.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){G.__webglFramebuffer=[];for(let Se=0;Se<P.mipmaps.length;Se++)G.__webglFramebuffer[Se]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let Se=0,Ie=ge.length;Se<Ie;Se++){const Re=n.get(ge[Se]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&oe(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Se=0;Se<ge.length;Se++){const Ie=ge[Se];G.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Se]);const Re=s.convert(Ie.format,Ie.colorSpace),we=s.convert(Ie.type),ue=y(Ie.internalFormat,Re,we,Ie.colorSpace,D.isXRRenderTarget===!0),Fe=ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ue,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,G.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),de(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),j(i.TEXTURE_CUBE_MAP,P);for(let Se=0;Se<6;Se++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)fe(G.__webglFramebuffer[Se][Ie],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ie);else fe(G.__webglFramebuffer[Se],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);x(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let Se=0,Ie=ge.length;Se<Ie;Se++){const Re=ge[Se],we=n.get(Re);let ue=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,we.__webglTexture),j(ue,Re),fe(G.__webglFramebuffer,D,Re,i.COLOR_ATTACHMENT0+Se,ue,0),x(Re)&&p(ue)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,he.__webglTexture),j(Se,P),P.mipmaps&&P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)fe(G.__webglFramebuffer[Ie],D,P,i.COLOR_ATTACHMENT0,Se,Ie);else fe(G.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,Se,0);x(P)&&p(Se),t.unbindTexture()}D.depthBuffer&&F(D)}function te(D){const P=D.textures;for(let G=0,he=P.length;G<he;G++){const ge=P[G];if(x(ge)){const Q=_(D),Ae=n.get(ge).__webglTexture;t.bindTexture(Q,Ae),p(Q),t.unbindTexture()}}}const z=[],ce=[];function ae(D){if(D.samples>0){if(oe(D)===!1){const P=D.textures,G=D.width,he=D.height;let ge=i.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(D),Se=P.length>1;if(Se)for(let Re=0;Re<P.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Ie=D.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<P.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);const we=n.get(P[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,G,he,0,0,G,he,ge,i.NEAREST),l===!0&&(z.length=0,ce.length=0,z.push(i.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(z.push(Q),ce.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Re=0;Re<P.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);const we=n.get(P[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ye(D){return Math.min(o.maxSamples,D.samples)}function oe(D){const P=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function X(D){const P=r.render.frame;h.get(D)!==P&&(h.set(D,P),D.update())}function ne(D,P){const G=D.colorSpace,he=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Nn&&G!==vs&&(Dt.getTransfer(G)===Kt?(he!==Gn||ge!==Ui)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",G)),P}function pe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=B,this.setupRenderTarget=K,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=oe}function R3(i,e){function t(n,o=vs){let s;const r=Dt.getTransfer(o);if(n===Ui)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rf)return i.BYTE;if(n===Cf)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Df)return i.RGB;if(n===Gn)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Eo)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===va||n===ya||n===_a||n===ba)if(r===Kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===rl||n===al)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ol||n===rl)return r===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===al)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===vl||n===yl||n===_l||n===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Ml||n===Sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wl)return r===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===El||n===Al||n===Rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P3=`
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

}`;class L3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ht({vertexShader:C3,fragmentShader:P3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I3 extends Bs{constructor(e,t){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new L3,p={},_=t.getContextAttributes();let y=null,b=null;const T=[],w=[],A=new We;let R=null;const S=new Zn;S.viewport=new Vt;const v=new Zn;v.viewport=new Vt;const M=[S,v],E=new Vm;let L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=T[Z];return J===void 0&&(J=new Sc,T[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=T[Z];return J===void 0&&(J=new Sc,T[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=T[Z];return J===void 0&&(J=new Sc,T[Z]=J),J.getHandSpace()};function I(Z){const J=w.indexOf(Z.inputSource);if(J===-1)return;const fe=T[J];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,c||r),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){o.removeEventListener("select",I),o.removeEventListener("selectstart",I),o.removeEventListener("selectend",I),o.removeEventListener("squeeze",I),o.removeEventListener("squeezestart",I),o.removeEventListener("squeezeend",I),o.removeEventListener("end",U),o.removeEventListener("inputsourceschange",W);for(let Z=0;Z<T.length;Z++){const J=w[Z];J!==null&&(w[Z]=null,T[Z].disconnect(J))}L=null,C=null,x.reset();for(const Z in p)delete p[Z];e.setRenderTarget(y),d=null,f=null,u=null,o=null,b=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(o,t)),u},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",I),o.addEventListener("selectstart",I),o.addEventListener("selectend",I),o.addEventListener("squeeze",I),o.addEventListener("squeezestart",I),o.addEventListener("squeezeend",I),o.addEventListener("end",U),o.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,de=null,N=null;_.depth&&(N=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?pr:dr,de=_.stencil?fr:as);const F={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(F),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ln(f.textureWidth,f.textureHeight,{format:Gn,type:Ui,depthTexture:new dh(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ln(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),xe.setContext(o),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Z){for(let J=0;J<Z.removed.length;J++){const fe=Z.removed[J],de=w.indexOf(fe);de>=0&&(w[de]=null,T[de].disconnect(fe))}for(let J=0;J<Z.added.length;J++){const fe=Z.added[J];let de=w.indexOf(fe);if(de===-1){for(let F=0;F<T.length;F++)if(F>=w.length){w.push(fe),de=F;break}else if(w[F]===null){w[F]=fe,de=F;break}if(de===-1)break}const N=T[de];N&&N.connect(fe)}}const H=new se,k=new se;function q(Z,J,fe){H.setFromMatrixPosition(J.matrixWorld),k.setFromMatrixPosition(fe.matrixWorld);const de=H.distanceTo(k),N=J.projectionMatrix.elements,F=fe.projectionMatrix.elements,B=N[14]/(N[10]-1),K=N[14]/(N[10]+1),te=(N[9]+1)/N[5],z=(N[9]-1)/N[5],ce=(N[8]-1)/N[0],ae=(F[8]+1)/F[0],ye=B*ce,oe=B*ae,X=de/(-ce+ae),ne=X*-ce;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ne),Z.translateZ(X),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),N[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const pe=B+X,D=K+X,P=ye-ne,G=oe+(de-ne),he=te*K/D*pe,ge=z*K/D*pe;Z.projectionMatrix.makePerspective(P,G,he,ge,pe,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ee(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let J=Z.near,fe=Z.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),E.near=v.near=S.near=J,E.far=v.far=S.far=fe,(L!==E.near||C!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,C=E.far),E.layers.mask=Z.layers.mask|6,S.layers.mask=E.layers.mask&3,v.layers.mask=E.layers.mask&5;const de=Z.parent,N=E.cameras;ee(E,de);for(let F=0;F<N.length;F++)ee(N[F],de);N.length===2?q(E,S,v):E.projectionMatrix.copy(S.projectionMatrix),j(Z,E,de)};function j(Z,J,fe){fe===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=yo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(Z){return p[Z]};let Y=null;function le(Z,J){if(h=J.getViewerPose(c||r),m=J,h!==null){const fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let de=!1;fe.length!==E.cameras.length&&(E.cameras.length=0,de=!0);for(let K=0;K<fe.length;K++){const te=fe[K];let z=null;if(d!==null)z=d.getViewport(te);else{const ae=u.getViewSubImage(f,te);z=ae.viewport,K===0&&(e.setRenderTargetTextures(b,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(b))}let ce=M[K];ce===void 0&&(ce=new Zn,ce.layers.enable(K),ce.viewport=new Vt,M[K]=ce),ce.matrix.fromArray(te.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(te.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(z.x,z.y,z.width,z.height),K===0&&(E.matrix.copy(ce.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),de===!0&&E.cameras.push(ce)}const N=o.enabledFeatures;if(N&&N.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const K=u.getDepthInformation(fe[0]);K&&K.isValid&&K.texture&&x.init(K,o.renderState)}if(N&&N.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let K=0;K<fe.length;K++){const te=fe[K].camera;if(te){let z=p[te];z||(z=new Yf,p[te]=z);const ce=u.getCameraImage(te);z.sourceTexture=ce}}}}for(let fe=0;fe<T.length;fe++){const de=w[fe],N=T[fe];de!==null&&N!==void 0&&N.update(de,J,c||r)}Y&&Y(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const xe=new md;xe.setAnimationLoop(le),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}}const Ls=new wi,D3=new rt;function U3(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Vf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function o(x,p,_,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,b)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),g(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(r(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Jn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Jn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,b=_.envMapRotation;y&&(x.envMap.value=y,Ls.copy(b),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),x.envMapRotation.value.setFromMatrix4(D3.makeRotationFromEuler(Ls)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function r(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=y*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function z3(i,e,t,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const b=y.program;n.uniformBlockBinding(_,b)}function c(_,y){let b=o[_.id];b===void 0&&(m(_),b=h(_),o[_.id]=b,_.addEventListener("dispose",x));const T=y.program;n.updateUBOMapping(_,T);const w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function h(_){const y=u();_.__bindingPointIndex=y;const b=i.createBuffer(),T=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return Mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=o[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=b.length;w<A;w++){const R=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,v=R.length;S<v;S++){const M=R[S];if(d(M,w,S,T)===!0){const E=M.__offset,L=Array.isArray(M.value)?M.value:[M.value];let C=0;for(let I=0;I<L.length;I++){const U=L[I],W=g(U);typeof U=="number"||typeof U=="boolean"?(M.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,E+C,M.__data)):U.isMatrix3?(M.__data[0]=U.elements[0],M.__data[1]=U.elements[1],M.__data[2]=U.elements[2],M.__data[3]=0,M.__data[4]=U.elements[3],M.__data[5]=U.elements[4],M.__data[6]=U.elements[5],M.__data[7]=0,M.__data[8]=U.elements[6],M.__data[9]=U.elements[7],M.__data[10]=U.elements[8],M.__data[11]=0):(U.toArray(M.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,b,T){const w=_.value,A=y+"_"+b;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const R=T[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(_){const y=_.uniforms;let b=0;const T=16;for(let A=0,R=y.length;A<R;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,M=S.length;v<M;v++){const E=S[v],L=Array.isArray(E.value)?E.value:[E.value];for(let C=0,I=L.length;C<I;C++){const U=L[C],W=g(U),H=b%T,k=H%W.boundary,q=H+k;b+=k,q!==0&&T-q<W.storage&&(b+=T-q),E.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,b+=W.storage}}}const w=b%T;return w>0&&(b+=T-w),_.__size=b,_.__cache={},this}function g(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ct("WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){const y=_.target;y.removeEventListener("dispose",x);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function p(){for(const _ in o)i.deleteBuffer(o[_]);r=[],o={},s={}}return{bind:l,update:c,dispose:p}}const N3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Xi=null;function F3(){return Xi===null&&(Xi=new Ni(N3,32,32,Eo,pn),Xi.minFilter=It,Xi.magFilter=It,Xi.wrapS=ci,Xi.wrapT=ci,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class T_{constructor(e={}){const{canvas:t=O0(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const m=new Set([Xa,ih,nh]),g=new Set([Ui,as,ur,fr,eh,th]),x=new Uint32Array(4),p=new Int32Array(4);let _=null,y=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let A=!1;this._outputColorSpace=Cn;let R=0,S=0,v=null,M=-1,E=null;const L=new Vt,C=new Vt;let I=null;const U=new ut(0);let W=0,H=t.width,k=t.height,q=1,ee=null,j=null;const Y=new Vt(0,0,H,k),le=new Vt(0,0,H,k);let xe=!1;const Z=new uh;let J=!1,fe=!1;const de=new rt,N=new se,F=new Vt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function te(){return v===null?q:1}let z=n;function ce(V,be){return t.getContext(V,be)}try{const V={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r181"),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),z===null){const be="webgl2";if(z=ce(be,V),z===null)throw ce(be)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw V("WebGLRenderer: "+V.message),V}let ae,ye,oe,X,ne,pe,D,P,G,he,ge,Q,Ae,Se,Ie,Re,we,ue,Fe,Ce,Pe,qe,$,De;function Ne(){ae=new qg(z),ae.init(),qe=new R3(z,ae),ye=new Fg(z,ae,e,qe),oe=new E3(z,ae),ye.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),X=new $g(z),ne=new d3,pe=new A3(z,ae,oe,ne,ye,qe,X),D=new Og(w),P=new Xg(w),G=new Qm(z),$=new zg(z,G),he=new jg(z,G,X,$),ge=new Kg(z,he,G,X),Fe=new Zg(z,ye,pe),Re=new kg(ne),Q=new f3(w,D,P,ae,ye,$,Re),Ae=new U3(w,ne),Se=new m3,Ie=new b3(ae),ue=new Ug(w,D,P,oe,ge,d,l),we=new S3(w,ge,ye),De=new z3(z,X,ye,oe),Ce=new Ng(z,ae,X),Pe=new Yg(z,ae,X),X.programs=Q.programs,w.capabilities=ye,w.extensions=ae,w.properties=ne,w.renderLists=Se,w.shadowMap=we,w.state=oe,w.info=X}Ne();const Ue=new I3(w,z);this.xr=Ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const V=ae.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=ae.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(V){V!==void 0&&(q=V,this.setSize(H,k,!1))},this.getSize=function(V){return V.set(H,k)},this.setSize=function(V,be,Ee=!0){if(Ue.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}H=V,k=be,t.width=Math.floor(V*q),t.height=Math.floor(be*q),Ee===!0&&(t.style.width=V+"px",t.style.height=be+"px"),this.setViewport(0,0,V,be)},this.getDrawingBufferSize=function(V){return V.set(H*q,k*q).floor()},this.setDrawingBufferSize=function(V,be,Ee){H=V,k=be,q=Ee,t.width=Math.floor(V*Ee),t.height=Math.floor(be*Ee),this.setViewport(0,0,V,be)},this.getCurrentViewport=function(V){return V.copy(L)},this.getViewport=function(V){return V.copy(Y)},this.setViewport=function(V,be,Ee,Me){V.isVector4?Y.set(V.x,V.y,V.z,V.w):Y.set(V,be,Ee,Me),oe.viewport(L.copy(Y).multiplyScalar(q).round())},this.getScissor=function(V){return V.copy(le)},this.setScissor=function(V,be,Ee,Me){V.isVector4?le.set(V.x,V.y,V.z,V.w):le.set(V,be,Ee,Me),oe.scissor(C.copy(le).multiplyScalar(q).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(V){oe.setScissorTest(xe=V)},this.setOpaqueSort=function(V){ee=V},this.setTransparentSort=function(V){j=V},this.getClearColor=function(V){return V.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(V=!0,be=!0,Ee=!0){let Me=0;if(V){let ve=!1;if(v!==null){const Le=v.texture.format;ve=m.has(Le)}if(ve){const Le=v.texture.type,ze=g.has(Le),ke=ue.getClearColor(),Ge=ue.getClearAlpha(),Je=ke.r,et=ke.g,tt=ke.b;ze?(x[0]=Je,x[1]=et,x[2]=tt,x[3]=Ge,z.clearBufferuiv(z.COLOR,0,x)):(p[0]=Je,p[1]=et,p[2]=tt,p[3]=Ge,z.clearBufferiv(z.COLOR,0,p))}else Me|=z.COLOR_BUFFER_BIT}be&&(Me|=z.DEPTH_BUFFER_BIT),Ee&&(Me|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ue.dispose(),Se.dispose(),Ie.dispose(),ne.dispose(),D.dispose(),P.dispose(),ge.dispose(),$.dispose(),De.dispose(),Q.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Ot),Ue.removeEventListener("sessionend",Nt),ft.stop()};function Te(V){V.preventDefault(),Da("WebGLRenderer: Context Lost."),A=!0}function _e(){Da("WebGLRenderer: Context Restored."),A=!1;const V=X.autoReset,be=we.enabled,Ee=we.autoUpdate,Me=we.needsUpdate,ve=we.type;Ne(),X.autoReset=V,we.enabled=be,we.autoUpdate=Ee,we.needsUpdate=Me,we.type=ve}function Oe(V){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function Xe(V){const be=V.target;be.removeEventListener("dispose",Xe),Qe(be)}function Qe(V){nt(V),ne.remove(V)}function nt(V){const be=ne.get(V).programs;be!==void 0&&(be.forEach(function(Ee){Q.releaseProgram(Ee)}),V.isShaderMaterial&&Q.releaseShaderCache(V))}this.renderBufferDirect=function(V,be,Ee,Me,ve,Le){be===null&&(be=B);const ze=ve.isMesh&&ve.matrixWorld.determinant()<0,ke=Ut(V,be,Ee,Me,ve);oe.setMaterial(Me,ze);let Ge=Ee.index,Je=1;if(Me.wireframe===!0){if(Ge=he.getWireframeAttribute(Ee),Ge===void 0)return;Je=2}const et=Ee.drawRange,tt=Ee.attributes.position;let st=et.start*Je,vt=(et.start+et.count)*Je;Le!==null&&(st=Math.max(st,Le.start*Je),vt=Math.min(vt,(Le.start+Le.count)*Je)),Ge!==null?(st=Math.max(st,0),vt=Math.min(vt,Ge.count)):tt!=null&&(st=Math.max(st,0),vt=Math.min(vt,tt.count));const Pt=vt-st;if(Pt<0||Pt===1/0)return;$.setup(ve,Me,ke,Ee,Ge);let $t,zt=Ce;if(Ge!==null&&($t=G.get(Ge),zt=Pe,zt.setIndex($t)),ve.isMesh)Me.wireframe===!0?(oe.setLineWidth(Me.wireframeLinewidth*te()),zt.setMode(z.LINES)):zt.setMode(z.TRIANGLES);else if(ve.isLine){let ot=Me.linewidth;ot===void 0&&(ot=1),oe.setLineWidth(ot*te()),ve.isLineSegments?zt.setMode(z.LINES):ve.isLineLoop?zt.setMode(z.LINE_LOOP):zt.setMode(z.LINE_STRIP)}else ve.isPoints?zt.setMode(z.POINTS):ve.isSprite&&zt.setMode(z.TRIANGLES);if(ve.isBatchedMesh)if(ve._multiDrawInstances!==null)vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount,ve._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))zt.renderMultiDraw(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount);else{const ot=ve._multiDrawStarts,qt=ve._multiDrawCounts,Be=ve._multiDrawCount,pt=Ge?G.get(Ge).bytesPerElement:1,Ft=ne.get(Me).currentProgram.getUniforms();for(let Bt=0;Bt<Be;Bt++)Ft.setValue(z,"_gl_DrawID",Bt),zt.render(ot[Bt]/pt,qt[Bt])}else if(ve.isInstancedMesh)zt.renderInstances(st,Pt,ve.count);else if(Ee.isInstancedBufferGeometry){const ot=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,qt=Math.min(Ee.instanceCount,ot);zt.renderInstances(st,Pt,qt)}else zt.render(st,Pt)};function je(V,be,Ee){V.transparent===!0&&V.side===dn&&V.forceSinglePass===!1?(V.side=Jn,V.needsUpdate=!0,Fn(V,be,Ee),V.side=rs,V.needsUpdate=!0,Fn(V,be,Ee),V.side=dn):Fn(V,be,Ee)}this.compile=function(V,be,Ee=null){Ee===null&&(Ee=V),y=Ie.get(Ee),y.init(be),T.push(y),Ee.traverseVisible(function(ve){ve.isLight&&ve.layers.test(be.layers)&&(y.pushLight(ve),ve.castShadow&&y.pushShadow(ve))}),V!==Ee&&V.traverseVisible(function(ve){ve.isLight&&ve.layers.test(be.layers)&&(y.pushLight(ve),ve.castShadow&&y.pushShadow(ve))}),y.setupLights();const Me=new Set;return V.traverse(function(ve){if(!(ve.isMesh||ve.isPoints||ve.isLine||ve.isSprite))return;const Le=ve.material;if(Le)if(Array.isArray(Le))for(let ze=0;ze<Le.length;ze++){const ke=Le[ze];je(ke,Ee,ve),Me.add(ke)}else je(Le,Ee,ve),Me.add(Le)}),y=T.pop(),Me},this.compileAsync=function(V,be,Ee=null){const Me=this.compile(V,be,Ee);return new Promise(ve=>{function Le(){if(Me.forEach(function(ze){ne.get(ze).currentProgram.isReady()&&Me.delete(ze)}),Me.size===0){ve(V);return}setTimeout(Le,10)}ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Rt=null;function hn(V){Rt&&Rt(V)}function Ot(){ft.stop()}function Nt(){ft.start()}const ft=new md;ft.setAnimationLoop(hn),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(V){Rt=V,Ue.setAnimationLoop(V),V===null?ft.stop():ft.start()},Ue.addEventListener("sessionstart",Ot),Ue.addEventListener("sessionend",Nt),this.render=function(V,be){if(be!==void 0&&be.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),be.parent===null&&be.matrixWorldAutoUpdate===!0&&be.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(be),be=Ue.getCamera()),V.isScene===!0&&V.onBeforeRender(w,V,be,v),y=Ie.get(V,T.length),y.init(be),T.push(y),de.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),Z.setFromProjectionMatrix(de,Ii,be.reversedDepth),fe=this.localClippingEnabled,J=Re.init(this.clippingPlanes,fe),_=Se.get(V,b.length),_.init(),b.push(_),Ue.enabled===!0&&Ue.isPresenting===!0){const Le=w.xr.getDepthSensingMesh();Le!==null&&Lt(Le,be,-1/0,w.sortObjects)}Lt(V,be,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(ee,j),K=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,K&&ue.addToRenderList(_,V),this.info.render.frame++,J===!0&&Re.beginShadows();const Ee=y.state.shadowsArray;we.render(Ee,V,be),J===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const Me=_.opaque,ve=_.transmissive;if(y.setupLights(),be.isArrayCamera){const Le=be.cameras;if(ve.length>0)for(let ze=0,ke=Le.length;ze<ke;ze++){const Ge=Le[ze];un(Me,ve,V,Ge)}K&&ue.render(V);for(let ze=0,ke=Le.length;ze<ke;ze++){const Ge=Le[ze];nn(_,V,Ge,Ge.viewport)}}else ve.length>0&&un(Me,ve,V,be),K&&ue.render(V),nn(_,V,be);v!==null&&S===0&&(pe.updateMultisampleRenderTarget(v),pe.updateRenderTargetMipmap(v)),V.isScene===!0&&V.onAfterRender(w,V,be),$.resetDefaultState(),M=-1,E=null,T.pop(),T.length>0?(y=T[T.length-1],J===!0&&Re.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?_=b[b.length-1]:_=null};function Lt(V,be,Ee,Me){if(V.visible===!1)return;if(V.layers.test(be.layers)){if(V.isGroup)Ee=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(be);else if(V.isLight)y.pushLight(V),V.castShadow&&y.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||Z.intersectsSprite(V)){Me&&F.setFromMatrixPosition(V.matrixWorld).applyMatrix4(de);const ze=ge.update(V),ke=V.material;ke.visible&&_.push(V,ze,ke,Ee,F.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||Z.intersectsObject(V))){const ze=ge.update(V),ke=V.material;if(Me&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),F.copy(V.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),F.copy(ze.boundingSphere.center)),F.applyMatrix4(V.matrixWorld).applyMatrix4(de)),Array.isArray(ke)){const Ge=ze.groups;for(let Je=0,et=Ge.length;Je<et;Je++){const tt=Ge[Je],st=ke[tt.materialIndex];st&&st.visible&&_.push(V,ze,st,Ee,F.z,tt)}}else ke.visible&&_.push(V,ze,ke,Ee,F.z,null)}}const Le=V.children;for(let ze=0,ke=Le.length;ze<ke;ze++)Lt(Le[ze],be,Ee,Me)}function nn(V,be,Ee,Me){const{opaque:ve,transmissive:Le,transparent:ze}=V;y.setupLightsView(Ee),J===!0&&Re.setGlobalState(w.clippingPlanes,Ee),Me&&oe.viewport(L.copy(Me)),ve.length>0&&en(ve,be,Ee),Le.length>0&&en(Le,be,Ee),ze.length>0&&en(ze,be,Ee),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function un(V,be,Ee,Me){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Me.id]===void 0&&(y.state.transmissionRenderTarget[Me.id]=new ln(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?pn:Ui,minFilter:zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const Le=y.state.transmissionRenderTarget[Me.id],ze=Me.viewport||L;Le.setSize(ze.z*w.transmissionResolutionScale,ze.w*w.transmissionResolutionScale);const ke=w.getRenderTarget(),Ge=w.getActiveCubeFace(),Je=w.getActiveMipmapLevel();w.setRenderTarget(Le),w.getClearColor(U),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),K&&ue.render(Ee);const et=w.toneMapping;w.toneMapping=Ss;const tt=Me.viewport;if(Me.viewport!==void 0&&(Me.viewport=void 0),y.setupLightsView(Me),J===!0&&Re.setGlobalState(w.clippingPlanes,Me),en(V,Ee,Me),pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le),ae.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let vt=0,Pt=be.length;vt<Pt;vt++){const $t=be[vt],{object:zt,geometry:ot,material:qt,group:Be}=$t;if(qt.side===dn&&zt.layers.test(Me.layers)){const pt=qt.side;qt.side=Jn,qt.needsUpdate=!0,Tt(zt,Ee,Me,ot,qt,Be),qt.side=pt,qt.needsUpdate=!0,st=!0}}st===!0&&(pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le))}w.setRenderTarget(ke,Ge,Je),w.setClearColor(U,W),tt!==void 0&&(Me.viewport=tt),w.toneMapping=et}function en(V,be,Ee){const Me=be.isScene===!0?be.overrideMaterial:null;for(let ve=0,Le=V.length;ve<Le;ve++){const ze=V[ve],{object:ke,geometry:Ge,group:Je}=ze;let et=ze.material;et.allowOverride===!0&&Me!==null&&(et=Me),ke.layers.test(Ee.layers)&&Tt(ke,be,Ee,Ge,et,Je)}}function Tt(V,be,Ee,Me,ve,Le){V.onBeforeRender(w,be,Ee,Me,ve,Le),V.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),ve.onBeforeRender(w,be,Ee,Me,V,Le),ve.transparent===!0&&ve.side===dn&&ve.forceSinglePass===!1?(ve.side=Jn,ve.needsUpdate=!0,w.renderBufferDirect(Ee,be,Me,ve,V,Le),ve.side=rs,ve.needsUpdate=!0,w.renderBufferDirect(Ee,be,Me,ve,V,Le),ve.side=dn):w.renderBufferDirect(Ee,be,Me,ve,V,Le),V.onAfterRender(w,be,Ee,Me,ve,Le)}function Fn(V,be,Ee){be.isScene!==!0&&(be=B);const Me=ne.get(V),ve=y.state.lights,Le=y.state.shadowsArray,ze=ve.state.version,ke=Q.getParameters(V,ve.state,Le,be,Ee),Ge=Q.getProgramCacheKey(ke);let Je=Me.programs;Me.environment=V.isMeshStandardMaterial?be.environment:null,Me.fog=be.fog,Me.envMap=(V.isMeshStandardMaterial?P:D).get(V.envMap||Me.environment),Me.envMapRotation=Me.environment!==null&&V.envMap===null?be.environmentRotation:V.envMapRotation,Je===void 0&&(V.addEventListener("dispose",Xe),Je=new Map,Me.programs=Je);let et=Je.get(Ge);if(et!==void 0){if(Me.currentProgram===et&&Me.lightsStateVersion===ze)return lt(V,ke),et}else ke.uniforms=Q.getUniforms(V),V.onBeforeCompile(ke,w),et=Q.acquireProgram(ke,Ge),Je.set(Ge,et),Me.uniforms=ke.uniforms;const tt=Me.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(tt.clippingPlanes=Re.uniform),lt(V,ke),Me.needsLights=kn(V),Me.lightsStateVersion=ze,Me.needsLights&&(tt.ambientLightColor.value=ve.state.ambient,tt.lightProbe.value=ve.state.probe,tt.directionalLights.value=ve.state.directional,tt.directionalLightShadows.value=ve.state.directionalShadow,tt.spotLights.value=ve.state.spot,tt.spotLightShadows.value=ve.state.spotShadow,tt.rectAreaLights.value=ve.state.rectArea,tt.ltc_1.value=ve.state.rectAreaLTC1,tt.ltc_2.value=ve.state.rectAreaLTC2,tt.pointLights.value=ve.state.point,tt.pointLightShadows.value=ve.state.pointShadow,tt.hemisphereLights.value=ve.state.hemi,tt.directionalShadowMap.value=ve.state.directionalShadowMap,tt.directionalShadowMatrix.value=ve.state.directionalShadowMatrix,tt.spotShadowMap.value=ve.state.spotShadowMap,tt.spotLightMatrix.value=ve.state.spotLightMatrix,tt.spotLightMap.value=ve.state.spotLightMap,tt.pointShadowMap.value=ve.state.pointShadowMap,tt.pointShadowMatrix.value=ve.state.pointShadowMatrix),Me.currentProgram=et,Me.uniformsList=null,et}function ni(V){if(V.uniformsList===null){const be=V.currentProgram.getUniforms();V.uniformsList=wa.seqWithValue(be.seq,V.uniforms)}return V.uniformsList}function lt(V,be){const Ee=ne.get(V);Ee.outputColorSpace=be.outputColorSpace,Ee.batching=be.batching,Ee.batchingColor=be.batchingColor,Ee.instancing=be.instancing,Ee.instancingColor=be.instancingColor,Ee.instancingMorph=be.instancingMorph,Ee.skinning=be.skinning,Ee.morphTargets=be.morphTargets,Ee.morphNormals=be.morphNormals,Ee.morphColors=be.morphColors,Ee.morphTargetsCount=be.morphTargetsCount,Ee.numClippingPlanes=be.numClippingPlanes,Ee.numIntersection=be.numClipIntersection,Ee.vertexAlphas=be.vertexAlphas,Ee.vertexTangents=be.vertexTangents,Ee.toneMapping=be.toneMapping}function Ut(V,be,Ee,Me,ve){be.isScene!==!0&&(be=B),pe.resetTextureUnits();const Le=be.fog,ze=Me.isMeshStandardMaterial?be.environment:null,ke=v===null?w.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Nn,Ge=(Me.isMeshStandardMaterial?P:D).get(Me.envMap||ze),Je=Me.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,et=!!Ee.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),tt=!!Ee.morphAttributes.position,st=!!Ee.morphAttributes.normal,vt=!!Ee.morphAttributes.color;let Pt=Ss;Me.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Pt=w.toneMapping);const $t=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,zt=$t!==void 0?$t.length:0,ot=ne.get(Me),qt=y.state.lights;if(J===!0&&(fe===!0||V!==E)){const _t=V===E&&Me.id===M;Re.setState(Me,V,_t)}let Be=!1;Me.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==qt.state.version||ot.outputColorSpace!==ke||ve.isBatchedMesh&&ot.batching===!1||!ve.isBatchedMesh&&ot.batching===!0||ve.isBatchedMesh&&ot.batchingColor===!0&&ve.colorTexture===null||ve.isBatchedMesh&&ot.batchingColor===!1&&ve.colorTexture!==null||ve.isInstancedMesh&&ot.instancing===!1||!ve.isInstancedMesh&&ot.instancing===!0||ve.isSkinnedMesh&&ot.skinning===!1||!ve.isSkinnedMesh&&ot.skinning===!0||ve.isInstancedMesh&&ot.instancingColor===!0&&ve.instanceColor===null||ve.isInstancedMesh&&ot.instancingColor===!1&&ve.instanceColor!==null||ve.isInstancedMesh&&ot.instancingMorph===!0&&ve.morphTexture===null||ve.isInstancedMesh&&ot.instancingMorph===!1&&ve.morphTexture!==null||ot.envMap!==Ge||Me.fog===!0&&ot.fog!==Le||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Re.numPlanes||ot.numIntersection!==Re.numIntersection)||ot.vertexAlphas!==Je||ot.vertexTangents!==et||ot.morphTargets!==tt||ot.morphNormals!==st||ot.morphColors!==vt||ot.toneMapping!==Pt||ot.morphTargetsCount!==zt)&&(Be=!0):(Be=!0,ot.__version=Me.version);let pt=ot.currentProgram;Be===!0&&(pt=Fn(Me,be,ve));let Ft=!1,Bt=!1,Sn=!1;const Et=pt.getUniforms(),Zt=ot.uniforms;if(oe.useProgram(pt.program)&&(Ft=!0,Bt=!0,Sn=!0),Me.id!==M&&(M=Me.id,Bt=!0),Ft||E!==V){oe.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Et.setValue(z,"projectionMatrix",V.projectionMatrix),Et.setValue(z,"viewMatrix",V.matrixWorldInverse);const wt=Et.map.cameraPosition;wt!==void 0&&wt.setValue(z,N.setFromMatrixPosition(V.matrixWorld)),ye.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&Et.setValue(z,"isOrthographic",V.isOrthographicCamera===!0),E!==V&&(E=V,Bt=!0,Sn=!0)}if(ve.isSkinnedMesh){Et.setOptional(z,ve,"bindMatrix"),Et.setOptional(z,ve,"bindMatrixInverse");const _t=ve.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Et.setValue(z,"boneTexture",_t.boneTexture,pe))}ve.isBatchedMesh&&(Et.setOptional(z,ve,"batchingTexture"),Et.setValue(z,"batchingTexture",ve._matricesTexture,pe),Et.setOptional(z,ve,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",ve._indirectTexture,pe),Et.setOptional(z,ve,"batchingColorTexture"),ve._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",ve._colorsTexture,pe));const at=Ee.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&Fe.update(ve,Ee,pt),(Bt||ot.receiveShadow!==ve.receiveShadow)&&(ot.receiveShadow=ve.receiveShadow,Et.setValue(z,"receiveShadow",ve.receiveShadow)),Me.isMeshGouraudMaterial&&Me.envMap!==null&&(Zt.envMap.value=Ge,Zt.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Me.isMeshStandardMaterial&&Me.envMap===null&&be.environment!==null&&(Zt.envMapIntensity.value=be.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=F3()),Bt&&(Et.setValue(z,"toneMappingExposure",w.toneMappingExposure),ot.needsLights&&Ct(Zt,Sn),Le&&Me.fog===!0&&Ae.refreshFogUniforms(Zt,Le),Ae.refreshMaterialUniforms(Zt,Me,q,k,y.state.transmissionRenderTarget[V.id]),wa.upload(z,ni(ot),Zt,pe)),Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(wa.upload(z,ni(ot),Zt,pe),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&Et.setValue(z,"center",ve.center),Et.setValue(z,"modelViewMatrix",ve.modelViewMatrix),Et.setValue(z,"normalMatrix",ve.normalMatrix),Et.setValue(z,"modelMatrix",ve.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){const _t=Me.uniformsGroups;for(let wt=0,gn=_t.length;wt<gn;wt++){const Jt=_t[wt];De.update(Jt,pt),De.bind(Jt,pt)}}return pt}function Ct(V,be){V.ambientLightColor.needsUpdate=be,V.lightProbe.needsUpdate=be,V.directionalLights.needsUpdate=be,V.directionalLightShadows.needsUpdate=be,V.pointLights.needsUpdate=be,V.pointLightShadows.needsUpdate=be,V.spotLights.needsUpdate=be,V.spotLightShadows.needsUpdate=be,V.rectAreaLights.needsUpdate=be,V.hemisphereLights.needsUpdate=be}function kn(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(V,be,Ee){const Me=ne.get(V);Me.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Me.__autoAllocateDepthBuffer===!1&&(Me.__useRenderToTexture=!1),ne.get(V.texture).__webglTexture=be,ne.get(V.depthTexture).__webglTexture=Me.__autoAllocateDepthBuffer?void 0:Ee,Me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,be){const Ee=ne.get(V);Ee.__webglFramebuffer=be,Ee.__useDefaultFramebuffer=be===void 0};const ui=z.createFramebuffer();this.setRenderTarget=function(V,be=0,Ee=0){v=V,R=be,S=Ee;let Me=!0,ve=null,Le=!1,ze=!1;if(V){const Ge=ne.get(V);if(Ge.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(z.FRAMEBUFFER,null),Me=!1;else if(Ge.__webglFramebuffer===void 0)pe.setupRenderTarget(V);else if(Ge.__hasExternalTextures)pe.rebindTextures(V,ne.get(V.texture).__webglTexture,ne.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const tt=V.depthTexture;if(Ge.__boundDepthTexture!==tt){if(tt!==null&&ne.has(tt)&&(V.width!==tt.image.width||V.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(V)}}const Je=V.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ze=!0);const et=ne.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(et[be])?ve=et[be][Ee]:ve=et[be],Le=!0):V.samples>0&&pe.useMultisampledRTT(V)===!1?ve=ne.get(V).__webglMultisampledFramebuffer:Array.isArray(et)?ve=et[Ee]:ve=et,L.copy(V.viewport),C.copy(V.scissor),I=V.scissorTest}else L.copy(Y).multiplyScalar(q).floor(),C.copy(le).multiplyScalar(q).floor(),I=xe;if(Ee!==0&&(ve=ui),oe.bindFramebuffer(z.FRAMEBUFFER,ve)&&Me&&oe.drawBuffers(V,ve),oe.viewport(L),oe.scissor(C),oe.setScissorTest(I),Le){const Ge=ne.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge.__webglTexture,Ee)}else if(ze){const Ge=be;for(let Je=0;Je<V.textures.length;Je++){const et=ne.get(V.textures[Je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Je,et.__webglTexture,Ee,Ge)}}else if(V!==null&&Ee!==0){const Ge=ne.get(V.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ge.__webglTexture,Ee)}M=-1},this.readRenderTargetPixels=function(V,be,Ee,Me,ve,Le,ze,ke=0){if(!(V&&V.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ne.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge){oe.bindFramebuffer(z.FRAMEBUFFER,Ge);try{const Je=V.textures[ke],et=Je.format,tt=Je.type;if(!ye.textureFormatReadable(et)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(tt)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}be>=0&&be<=V.width-Me&&Ee>=0&&Ee<=V.height-ve&&(V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ke),z.readPixels(be,Ee,Me,ve,qe.convert(et),qe.convert(tt),Le))}finally{const Je=v!==null?ne.get(v).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(V,be,Ee,Me,ve,Le,ze,ke=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ne.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge)if(be>=0&&be<=V.width-Me&&Ee>=0&&Ee<=V.height-ve){oe.bindFramebuffer(z.FRAMEBUFFER,Ge);const Je=V.textures[ke],et=Je.format,tt=Je.type;if(!ye.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),V.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ke),z.readPixels(be,Ee,Me,ve,qe.convert(et),qe.convert(tt),0);const vt=v!==null?ne.get(v).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,vt);const Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await B0(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.deleteBuffer(st),z.deleteSync(Pt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,be=null,Ee=0){const Me=Math.pow(2,-Ee),ve=Math.floor(V.image.width*Me),Le=Math.floor(V.image.height*Me),ze=be!==null?be.x:0,ke=be!==null?be.y:0;pe.setTexture2D(V,0),z.copyTexSubImage2D(z.TEXTURE_2D,Ee,0,0,ze,ke,ve,Le),oe.unbindTexture()};const ii=z.createFramebuffer(),Wn=z.createFramebuffer();this.copyTextureToTexture=function(V,be,Ee=null,Me=null,ve=0,Le=null){Le===null&&(ve!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ve,ve=0):Le=0);let ze,ke,Ge,Je,et,tt,st,vt,Pt;const $t=V.isCompressedTexture?V.mipmaps[Le]:V.image;if(Ee!==null)ze=Ee.max.x-Ee.min.x,ke=Ee.max.y-Ee.min.y,Ge=Ee.isBox3?Ee.max.z-Ee.min.z:1,Je=Ee.min.x,et=Ee.min.y,tt=Ee.isBox3?Ee.min.z:0;else{const at=Math.pow(2,-ve);ze=Math.floor($t.width*at),ke=Math.floor($t.height*at),V.isDataArrayTexture?Ge=$t.depth:V.isData3DTexture?Ge=Math.floor($t.depth*at):Ge=1,Je=0,et=0,tt=0}Me!==null?(st=Me.x,vt=Me.y,Pt=Me.z):(st=0,vt=0,Pt=0);const zt=qe.convert(be.format),ot=qe.convert(be.type);let qt;be.isData3DTexture?(pe.setTexture3D(be,0),qt=z.TEXTURE_3D):be.isDataArrayTexture||be.isCompressedArrayTexture?(pe.setTexture2DArray(be,0),qt=z.TEXTURE_2D_ARRAY):(pe.setTexture2D(be,0),qt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,be.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,be.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,be.unpackAlignment);const Be=z.getParameter(z.UNPACK_ROW_LENGTH),pt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ft=z.getParameter(z.UNPACK_SKIP_PIXELS),Bt=z.getParameter(z.UNPACK_SKIP_ROWS),Sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,$t.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$t.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),z.pixelStorei(z.UNPACK_SKIP_ROWS,et),z.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);const Et=V.isDataArrayTexture||V.isData3DTexture,Zt=be.isDataArrayTexture||be.isData3DTexture;if(V.isDepthTexture){const at=ne.get(V),_t=ne.get(be),wt=ne.get(at.__renderTarget),gn=ne.get(_t.__renderTarget);oe.bindFramebuffer(z.READ_FRAMEBUFFER,wt.__webglFramebuffer),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Jt=0;Jt<Ge;Jt++)Et&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(V).__webglTexture,ve,tt+Jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(be).__webglTexture,Le,Pt+Jt)),z.blitFramebuffer(Je,et,ze,ke,st,vt,ze,ke,z.DEPTH_BUFFER_BIT,z.NEAREST);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ve!==0||V.isRenderTargetTexture||ne.has(V)){const at=ne.get(V),_t=ne.get(be);oe.bindFramebuffer(z.READ_FRAMEBUFFER,ii),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wn);for(let wt=0;wt<Ge;wt++)Et?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,ve,tt+wt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,ve),Zt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,Le,Pt+wt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,Le),ve!==0?z.blitFramebuffer(Je,et,ze,ke,st,vt,ze,ke,z.COLOR_BUFFER_BIT,z.NEAREST):Zt?z.copyTexSubImage3D(qt,Le,st,vt,Pt+wt,Je,et,ze,ke):z.copyTexSubImage2D(qt,Le,st,vt,Je,et,ze,ke);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zt?V.isDataTexture||V.isData3DTexture?z.texSubImage3D(qt,Le,st,vt,Pt,ze,ke,Ge,zt,ot,$t.data):be.isCompressedArrayTexture?z.compressedTexSubImage3D(qt,Le,st,vt,Pt,ze,ke,Ge,zt,$t.data):z.texSubImage3D(qt,Le,st,vt,Pt,ze,ke,Ge,zt,ot,$t):V.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Le,st,vt,ze,ke,zt,ot,$t.data):V.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Le,st,vt,$t.width,$t.height,zt,$t.data):z.texSubImage2D(z.TEXTURE_2D,Le,st,vt,ze,ke,zt,ot,$t);z.pixelStorei(z.UNPACK_ROW_LENGTH,Be),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Sn),Le===0&&be.generateMipmaps&&z.generateMipmap(qt),oe.unbindTexture()},this.initRenderTarget=function(V){ne.get(V).__webglFramebuffer===void 0&&pe.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?pe.setTextureCube(V,0):V.isData3DTexture?pe.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?pe.setTexture2DArray(V,0):pe.setTexture2D(V,0),oe.unbindTexture()},this.resetState=function(){R=0,S=0,v=null,oe.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const{min:Fl,max:ws,cos:k3,sin:Bc,PI:ca,abs:Ma,sqrt:O3}=Math,Us=64,jn=64;function qn(i,e,t){const n=Fl(1,ws(0,(t-i)/(e-i)));return n*n*(3-2*n)}function B3(i){const{position:e,bindPoint:t}=i.geometry.attributes,n=[],o=new se;for(let a=0;a<t.count;a++)Ma(t.getX(a))<.067&&t.getY(a)>.311&&t.getY(a)<.444&&t.getZ(a)>.895&&n.push(a);const s=65,r=new Float32Array(s*s);return{trace(a){r.fill(.89);for(const l of n){o.fromBufferAttribute(e,l).applyMatrix4(a);const c=32+o.x*500,h=(o.y-.305)*500;for(let u=ws(0,Math.floor(h)-2);u<=Fl(s-1,h+2.5);u++){const f=o.z-42e-5*(u-h)**2;for(let d=ws(0,Math.floor(c)-2);d<=Fl(s-1,c+2.5);d++){const m=u*s+d;r[m]=ws(r[m],f-42e-5*(d-c)**2)}}}},depth(a,l){const c=32+a*500,h=(l-.305)*500;if(c<0||c>=s-1||h<0||h>=s-1)return .89;const u=Math.floor(c),f=Math.floor(h),d=f*s+u,m=c-u,g=h-f;return((1-m)*r[d]+m*r[d+1])*(1-g)+((1-m)*r[d+s]+m*r[d+s+1])*g}}}function V3(i,e){const t=jn*(Us+1),n=T=>T<.782?T:.782+.218*Bc(.5*ca*(T-.782)/.218),o=new Gt(new Float32Array(t*3),3),s=new Gt(new Float32Array(t*2),2),r=[];for(let T=0;T<=Us;T++)for(let w=0;w<jn;w++){const A=T*jn+w,R=T*jn+(w+1)%jn;s.setXY(A,w*2*ca/jn,n(T/Us)),T<Us&&r.push(A,A+jn,R,R,A+jn,R+jn)}const a=new kt;a.setIndex(r),a.setAttribute("position",o),a.setAttribute("uv",s),a.computeVertexNormals();const l=new Ht({side:dn,vertexShader:`
   varying vec3 N,V,surfaceUV;
   void main(){
    vec4 at=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;
    V=-at.xyz;
    float end=max(0.,(uv.y-.782)/.218);
    surfaceUV=vec3(sin(uv.x)*sqrt(max(0.,1.-end*end)),.992-position.z,uv.y);
    gl_Position=projectionMatrix*at;
   }`,fragmentShader:`
   varying vec3 N,V,surfaceUV;
   float speck(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1091,.2134,.1437));
    q+=dot(q,q.yzx+43.31);
    return fract((q.x+q.y)*q.z);
   }
   // A staggered, irregular field of soft points. The highlight sits
   // on the leading face of each papilla. No square texel boundaries.
   vec3 papillae(vec2 p){
    p.x+=.17*p.y;
    vec2 cell=floor(p);
    vec3 relief=vec3(0.);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
     vec2 id=cell+vec2(i,j);
     float r=speck(id);
     vec2 d=p-id-.5-.72*(vec2(r,speck(id+51.86))-.5);
     d.y-=.11*d.x*d.x;
     float rise=exp(-dot(d,d)*(8.+6.*r));
     relief+=vec3(rise,rise*d*5.);
    }
    return relief;
   }
   void main(){
    vec3 n=normalize(N),view=normalize(V);
    if(dot(n,view)<0.)n=-n;
    vec2 st=surfaceUV.xz*vec2(34.,128.);
    st+=.37*sin(st.yx*.771)+.5*cos(st*.327);
    vec3 ridge=papillae(st);
    float noise=ridge.x-.24;
    float grain=papillae(vec2(.58*st.x-.36*st.y,.36*st.x+.58*st.y)*3.2).x-.26;
    float fade=1.-smoothstep(.42,1.8,length(fwidth(st)));
    vec3 l=normalize(mat3(viewMatrix)*vec3(-.78,.6,.24));
    float tip=smoothstep(.19,.93,surfaceUV.z);
    float edge=smoothstep(.66,.985,abs(surfaceUV.x));
    float mid=1.-smoothstep(.0,.19,abs(surfaceUV.x+.045*sin(9.*surfaceUV.z)));
    float openAir=1.-smoothstep(.028,.065,surfaceUV.y);
    float shade=(.48+.38*tip+.18*dot(l,n))*(.98-.105*mid+.135*edge)*(.31+.69*openAir);
    vec3 dye=mix(vec3(.087,.014,.018),vec3(.514,.146,.151),tip);
    vec3 r=normalize(n+fade*.127*vec3(ridge.yz+.32*vec2(grain,noise),0.));
    float window=pow(max(0.,dot(r,normalize(view+l))),43.);
    float top=pow(max(0.,dot(r,normalize(view+mat3(viewMatrix)*vec3(.42,.86,.32)))),36.);
    vec3 glint=vec3(1.,.92,.9)*(.53*window+.26*top)*(.29+.71*openAir);
    float damp=pow(1.-clamp(dot(n,view),0.,1.),3.);
    gl_FragColor=vec4(dye*shade*(1.+fade*(.145*noise+.083*grain))+tip*(glint+.034*damp),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),c=new Qt(a,l);c.name="Tongue curl",c.frustumCulled=!1,c.visible=!1,i.add(c);const h=e.reduce((T,w)=>Ma(T.x)<Ma(w.x)?T:w),u=i.geometry.attributes.position,f=B3(i),d=new rt,m=new se,g=new se,x=new xh(Array.from({length:7},()=>new se)),p=new se,_=new se,y=new se,b=new se;return(T,w)=>{const A=T.lick??0;if(c.visible=A>0&&A<1,!c.visible)return;d.copy(w.m).invert(),f.trace(d),m.fromBufferAttribute(u,h.base).applyMatrix4(d),g.fromBufferAttribute(u,h.top).applyMatrix4(d);const R=.51*m.y+.49*g.y,S=(T.lickSide??1)*(qn(.303,.768,A)*.039-.008),v=.396-.017*qn(.55,.846,A),M=x.points;if(M[0].set(0,R,.909),M[1].set(0,R,.938),M[2].set(.13*S,R-8e-4,.947),M[3].set(.36*S,R+.002,.958+.001*qn(.525,.78,A)),M[4].set(.57*S,.349,.956+.002*qn(.513,.79,A)),M[5].set(.84*S,.363,.965-.006*qn(.52,.787,A)),M[6].set(S,v,.969-.014*qn(.49,.81,A)),T.meet?.lick){const C=qn(.35,.78,A);M[3].set(.002,R-.003,.963),M[4].set(.004,R-.008,.983),M[5].set(.005,R-.018+.012*C,1.009),M[6].set(.006,R-.034+.027*C,1.058-.011*C)}x.updateArcLengths();const L=.12+.88*(qn(.041,.476,A)*qn(.938,.54,A));for(let C=0;C<=Us;C++){const I=n(C/Us),U=L*I;x.getPointAt(U,p),x.getTangentAt(U,_),b.set(1,0,0).addScaledVector(_,-_.x).normalize(),y.crossVectors(_,b);const W=ws(0,(I-.782)/.218),H=O3(ws(0,1-W*W)),k=(.012+.0052*qn(.3,.84,I))*H,q=(.00455+.00123*Bc(ca*I))*H;for(let ee=0;ee<jn;ee++){const j=ee*2*ca/jn,Y=Bc(j),le=Y*k,xe=q*k3(j)+H*(.00177*Y*Y-66e-5*Math.exp(-54*Y*Y)),Z=p.x+b.x*le,J=p.y+b.y*le,fe=p.z+b.z*le,de=fe+y.z*xe,N=f.depth(Z,J),F=ws(0,N+.0046*H-fe),B=qn(.331,.344,J)*qn(.18,.47,U),K=.001+.004*qn(.015,.033,Ma(Z))+.0042*qn(.37,.343,J),te=ws(.91*F,N+K-de);o.setXYZ(C*jn+ee,Z+y.x*xe,J+y.y*xe,de+B*te)}}o.needsUpdate=!0,a.computeVertexNormals(),c.matrixAutoUpdate=!1,c.matrix.copy(w.m),c.matrixWorldNeedsUpdate=!0}}function H3(i,e){const t=i.getObjectByName("Tongue curl"),n=t.geometry.attributes.position,o=Array.from({length:7},()=>new se),s=new rt,r=new se;return e.lickPath={value:o},e.intoMouth={value:s},e.licking={value:!1},()=>{if(e.licking.value=t.visible,!!t.visible){t.updateWorldMatrix(!0,!1),s.copy(t.matrixWorld).invert();for(let a=0;a<7;a++){const l=Math.round((.28+.11*a)*Us)*jn;o[a].fromBufferAttribute(n,l).lerp(r.fromBufferAttribute(n,l+jn/2),.5)}}}}const _d=`
 uniform bool licking;
 uniform mat4 intoMouth;
 uniform vec3 lickPath[7];
 vec3 lipContact(vec3 p){
  vec3 samplePoint=(intoMouth*vec4(p,1.)).xyz;
  vec3 a=lickPath[0],s=vec3(.49,1.,1.);
  float r=.05;
  for(int i=1;i<=6;i++){
   vec3 b=lickPath[i],d=s*(b-a),q=s*(samplePoint-a);
   float t=clamp(dot(d,q)/max(1.e-9,dot(d,d)),0.,1.);
   float tip=max(0.,(float(i)+t-5.2)*.56);
   r=min(r,length(q-d*t)+.0033*tip*tip);
   a=b;
  }
  float cover=1.-smoothstep(.004,.021,r);
  return vec3(1.)-vec3(.49,.62,.6)*cover;
 }
`,{abs:Rn,sin:ef,min:wr,max:G3,exp:Sa}=Math;function Un(i,e,t){const n=G3(0,wr(1,(t-i)/(e-i)));return n*n*(3-2*n)}const bd=.3453,wd=.0187,Md=.0098;function _i(i){return bd-wd*Un(-.012,.046,i)+Md*Un(.033,.077,i)}const W3=`
 float lipAt(float x){
  return ${bd}-${wd}*smoothstep(-.012,.046,x)+${Md}*smoothstep(.033,.077,x);
 }
`;function X3(i){const e=i.attributes.position,t=i.index.array,n=e.count,o=new Float64Array(n),s=[],r=new Map,a=[],l=[];for(let h=0;h<n;h++){const u=Rn(e.getX(h)),f=e.getY(h)-_i(u);o[h]=f,Rn(f)<195e-6&&u<.071&&e.getZ(h)>.843&&(o[h]=f<0?-195e-6:195e-6,e.setY(h,_i(u)+o[h]))}function c(h,u){if(o[h]<0==o[u]<0||e.getZ(h)<.843||e.getZ(u)<.843)return null;h>u&&([h,u]=[u,h]);let f=0,d=1;for(let p=0;p<18;p++){const _=(f+d)*.5;e.getY(h)*(1-_)+e.getY(u)*_-_i(Rn(e.getX(h)*(1-_)+e.getX(u)*_))<0==o[h]<0?f=_:d=_}const m=(f+d)*.5,g=e.getX(h)*(1-m)+e.getX(u)*m;if(Rn(g)>.066)return null;const x=h*n+u;if(!r.has(x)){const p=n+a.length*2,_={i:h,j:u,t:m,x:g,top:p,base:p+1,id:a.length};r.set(x,_),a.push(_)}return r.get(x)}for(let h=0;h<t.length;h+=3){const u=t[h],f=t[h+1],d=t[h+2];let m=c(u,f),g=c(f,d),x=c(d,u);if(!m&&!g&&!x){s.push(u,f,d);continue}let p=u,_=f,y=d;if(!m&&g||g&&x?(p=f,_=d,y=u,m=g,g=x):x&&(p=d,_=u,y=f,g=m,m=x),!g){s.push(p,m.top,y,m.top,_,y);continue}const b=o[p]>=0,T=b?m.top:m.base,w=b?g.top:g.base;s.push(p,T,y,T,w,y,b?m.base:m.top,_,b?g.base:g.top),l.push(m.id,g.id)}if(!l.length)throw Error("Missing lip edge");for(const[h,u]of Object.entries(i.attributes)){const f=u.itemSize,d=new Float32Array((n+2*a.length)*f);d.set(u.array);for(const{i:m,j:g,t:x,x:p,top:_,base:y}of a){for(let b=0;b<f;b++){const T=d[m*f+b]*(1-x)+d[g*f+b]*x;d[_*f+b]=d[y*f+b]=T}if(h==="position"){const b=wr(Rn(o[m]),Rn(o[g])),T=wr(13e-5,.22*b)*Un(.061,.035,Rn(p));d[_*3+1]=_i(Rn(p))+T,d[y*3+1]=_i(Rn(p))-T}}i.setAttribute(h,new Gt(d,f))}return i.setIndex(s),i.computeVertexNormals(),{pairs:a,segments:l}}function q3(i,e){const t=new Float32Array(i.count);for(let n=0;n<i.count;n++){const o=i.getZ(n),s=Rn(i.getX(n)),r=i.getY(n);if(o<.72||r<.162||r>=_i(s))continue;const a=_i(s)-r,l=Un(.054,.01,s-.42*a),c=1-.164*Un(.026,.066,s);t[n]=Un(.741,.894,o)*l*c*Un(.176,.278,r)}for(const{top:n}of e.pairs)t[n]=0;return t}function j3(i,e){const t=new _s;t.name="Teeth",t.matrixAutoUpdate=!1,i.add(t);const n=new Ht({uniforms:{open:{value:0}},vertexShader:`
   varying vec3 N,eye;
   varying float edge,shade;
   void main(){
    edge=-position.y;
    // Less light reaches the short row under the philtrum.
    shade=smoothstep(.008,.012,length(modelMatrix[1].xyz));
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eye=-v.xyz;gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
   varying vec3 N,eye;
   varying float edge,shade;
   uniform float open;
   void main(){
    vec3 l=normalize(mat3(viewMatrix)*vec3(-.85,.52,.12));
    float key=max(0.,dot(normalize(N),l));
    float wet=pow(max(0.,dot(normalize(N),normalize(l+normalize(eye)))),39.);
    float reveal=smoothstep(.23,.83,open);
    float access=smoothstep(.51,.989,edge)*reveal;
    float bloom=pow(max(0.,dot(normalize(N),normalize(normalize(eye)+mat3(viewMatrix)*vec3(.54,.38,.75)))),18.);
    float roundness=clamp(dot(normalize(N),normalize(eye)),0.,1.);
    float soft=.168+.54*key+.31*roundness;
    vec3 root=vec3(.043,.009,.008);
    vec3 color=mix(root,vec3(.325,.267,.22)*soft,access);
    color+=access*(vec3(.031,.03,.027)+.31*wet+.137*bloom);
    color*=(.14+.86*reveal)*(.52+.48*shade);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),o=i.geometry.attributes.bindPoint;for(const s of[-1,1])for(let r=0;r<4;r++){const a=r===3,l=s*(a?.0264+4e-4*s:.00281+r*.00581),c=new Ar(1,24,24),h=c.attributes.position;for(let g=0;g<h.count;g++){const x=h.getY(g),p=(1-x)*.5,_=a?1-.48*p-.17*p*p:.782+.056*p,y=a?p*p*(.61-.1*s):.11*p,b=a?p:p+.98*p*p*(1-p);h.setXYZ(g,h.getX(g)*_-s*y,-b,h.getZ(g)*_-(a?.91:.18)*p*p)}c.computeVertexNormals();const u=new Qt(c,n),f=a?.00425:.00321;u.scale.set(f,1,f),t.add(u);const d=e.reduce((g,x)=>Rn(g.x-l)<Rn(x.x-l)?g:x).top,m=u.position.fromBufferAttribute(o,d);m.x=l,m.z-=a?.0093:.0075,m.y+=.0049,u.scale.y=a?.01245+27e-5*s:.00738+156e-6*r}return(s,r)=>{n.uniforms.open.value=s.jaw,t.visible=s.jaw>.045,t.visible&&(t.matrix.copy(r.m),t.matrixWorldNeedsUpdate=!0)}}function Y3(i,e){const t=new Ar(1,96,60),n=t.attributes.position;for(let u=0;u<n.count;u++){const f=n.getX(u),d=n.getY(u),m=n.getZ(u),g=Un(.21,1,m),x=Sa(-((f/.122)**2)),p=.0021*f*f-.00139*x+.0035*g+93e-5*f;n.setXYZ(u,f*.0299*(1+.11*g),d*.0178+p,.038*m)}t.computeVertexNormals();const o=new Ht({uniforms:{opening:{value:0}},vertexShader:`
   varying vec3 local,n,eye;
   void main(){
    local=position;
    n=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eye=-v.xyz;
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
   varying vec3 local,n,eye;
   uniform float opening;
   float grain(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
   }
   void main(){
    vec3 v=normalize(eye),N=normalize(n);
    vec3 L=normalize(mat3(viewMatrix)*vec3(-.64,.55,.44));
    float sides=1.-smoothstep(.008,.025,abs(local.x));
    float tip=smoothstep(.016,.0349,local.z);
    float top=smoothstep(-.003,.008,local.y);
    float lit=.17+.64*top+.29*max(0.,dot(L,N));
    float a=(.19+.81*tip)*(.31+.69*sides);
    vec2 uv=vec2(local.x,local.y-.4*local.z);
    float speckle=grain(floor(uv*2094.))-.5;
    float streak=grain(floor(uv*vec2(908.,1392.)))-.5;
    float weight=1.-smoothstep(.0003,.0015,length(fwidth(uv)));
    vec3 tint=mix(vec3(.023,.004,.005),vec3(.243,.073,.076),a*lit);
    tint*=.67+.33*smoothstep(-.002,.008,local.y);
    float film=pow(1.-abs(dot(N,v)),3.)*tip*top;
    vec3 w=normalize(N+weight*vec3(.22*streak,.21*speckle,0.));
    float gloss=pow(max(0.,dot(normalize(L+v),w)),42.);
    gloss+=.36*pow(max(0.,dot(w,normalize(v+mat3(viewMatrix)*vec3(.28,.7,.65)))),99.);
    tint=tint*(1.+.18*weight*speckle+.11*weight*streak)+vec3(.17,.142,.143)*(gloss+.31*film)*a*(1.+weight*speckle);
    gl_FragColor=vec4(tint*(.17+.83*opening),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),s=new Qt(t,o);s.matrixAutoUpdate=!1,s.name="Tongue",i.add(s);const r=e.reduce((u,f)=>Rn(u.x)<Rn(f.x)?u:f).base,a=new se,l=new se,c=new rt,h=new xt;return(u,f)=>{const d=u.jaw;if(s.visible=d>.07,!s.visible)return;o.uniforms.opening.value=d,l.fromBufferAttribute(i.geometry.attributes.position,r);const m=Un(.23,.92,d);a.set(.0013*m,-.0049-.0027*m,-.048+.0068*m),c.makeScale(.91+.09*m,d,.97),s.matrix.multiplyMatrices(f.m,c),s.matrix.setPosition(l.add(a.applyMatrix3(h.setFromMatrix4(f.m)))),s.matrixWorldNeedsUpdate=!0}}function $3(i,e){const{pairs:t,segments:n}=e,o=Y3(i,t),s=j3(i,t),r=V3(i,t),a=i.geometry.attributes.position.array,l=new kt,c=[],h=72,u=h+1,f=new Gt(new Float32Array(t.length*u*3),3),d=new Gt(new Float32Array(t.length*u*2),2);for(const{x,id:p}of t)for(let _=0;_<=h;_++)d.setXY(p*u+_,x,_/h);for(let x=0;x<n.length;x+=2)for(let p=0;p<h;p++){const _=n[x]*u+p,y=n[x+1]*u+p;c.push(_,y,y+1,_,y+1,_+1)}l.setAttribute("position",f),l.setAttribute("uv",d),l.setIndex(c);const m=new Ht({side:dn,uniforms:{open:{value:0}},vertexShader:`
   varying vec2 coord;
   varying vec3 wp;
   void main(){
    coord=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,fragmentShader:`
   varying vec2 coord;
   varying vec3 wp;
   uniform float open;
   void main(){
    float x=abs(coord.x),y=coord.y;
    float edge=min(y,1.-y);
    float lower=smoothstep(.36,.67,y);
    float rim=1.-smoothstep(.018,.098,edge);
    float roll=1.-smoothstep(.004,.055,abs(edge-.027));
    float socket=exp(-pow(abs(x-.027)/.0058,2.));
    float incisor=(1.-smoothstep(.016,.021,x))*(.5-.5*cos(1025.*x));
    float gum=exp(-pow(abs(y-.103-.009*socket-.004*incisor)/.056,2.));
    // The light reaching the palate falls off quickly behind the
    // teeth. Warm light reflected up by the tongue fills the lower lip.
    float corner=1.-smoothstep(.017,.048,x);
    float light=smoothstep(.06,.95,open)*(.33+.67*corner);
    vec3 palate=vec3(.119,.038,.034);
    vec3 moist=mix(palate,vec3(.159,.058,.054),lower);
    vec3 color=mix(vec3(.014,.0028,.0037),moist,rim*(.45+.55*roll));
    color+=vec3(.121,.031,.03)*gum*(.66+.23*socket+.16*incisor);
    color+=vec3(.045,.009,.008)*lower*smoothstep(.61,.91,y)*corner;
    vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
    vec3 v=normalize(cameraPosition-wp);
    vec3 l=normalize(vec3(-.69,.68,.25));
    float key=max(0.,dot(n,l)), facing=max(0.,dot(n,v));
    color*=.31+.78*light;
    color*=.45+.42*lower+.27*key+.17*facing;
    float wet=pow(max(0.,dot(n,normalize(l+v))),61.);
    wet+=.34*pow(max(0.,dot(n,normalize(v+vec3(.22,.84,.5)))),75.);
    float fade=1.-smoothstep(.0004,.0016,fwidth(coord.x));
    float fold=sin(coord.x*2188.+2.*sin(coord.x*961.)+y*44.);
    color*=1.+.067*fade*fold;
    color+=vec3(.17,.13,.122)*(wet+.18*pow(1.-min(facing,1.),5.))
          *(.61+.44*light)*(roll+.36*gum)*(.86+.35*fade*fold);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),g=new Qt(l,m);return g.name="Inner lip and tongue",g.frustumCulled=!1,i.add(g),(x,p)=>{const _=p.m.elements;o(x,p),s(x,p),r(x,p),m.uniforms.open.value=x.jaw;for(const{id:y,x:b,top:T,base:w}of t){const A=T*3,R=w*3,S=Un(.061,.013,Rn(b));for(let v=0;v<u;v++){const M=v/h,E=wr(M,1-M),L=Un(.43,.76,M),C=M+(.975-M)*L*Un(1,.9,M),I=Sa(-((b/.023)**2)),U=Un(.019,.226,E),W=ef(wr(1,E/.085)*Math.PI),H=S*(.00126*W-(.004+.046*x.jaw)*U),k=Sa(-(((M-.095)/.05)**2))*Un(.052,.036,Rn(b)),q=Sa(-(((Rn(b)-.027)/.0054)**2)),ee=k*(.0016+.0014*q-27e-5*I*Math.cos(b*1025)),j=.004*Un(.51,.19,x.jaw)*Un(.52,.21,M)*U,Y=-S*j-x.jaw*S*(97e-5*ef(M*Math.PI*2)+.0045*I*L*U+ee);f.setXYZ(y*u+v,a[A]*(1-C)+a[R]*C+_[8]*H+_[4]*Y,a[A+1]*(1-C)+a[R+1]*C+_[9]*H+_[5]*Y,a[A+2]*(1-C)+a[R+2]*C+_[10]*H+_[6]*Y)}}f.needsUpdate=!0}}const Sd=(i,e)=>Math.abs(i)-.218-.174*(e-.648);function Td(i,e,t,n){const o=(r,a,l)=>zi.smoothstep(l,r,a),s=Math.abs(i)-.142-.475*(e-.606)+.003*Math.sin(121*e+27*i);return o(-.031,-.007,s)*(1-o(.006,.022,s))*o(.557,.603,e)*(1-o(.664,.704,e))*o(.65,.703,t)*o(.015,.39,n)*(1-o(.751,.783,t))}function Ed(i,e,t,n,o){const s=(r,a,l)=>zi.smoothstep(l,r,a);return s(-.037,-.011,i)*(1-s(.003,.016,i))*s(.536,.58,e)*(1-s(.646,.71,e))*s(.637,.684,t)*s(-.19,.35,n)*(1-s(.2,.64,o))}function Z3(i,e){const{min:t,max:n,abs:o,ceil:s,floor:r,exp:a}=Math,l=(p,_,y)=>zi.smoothstep(p,_,y),c=new Float32Array(2*e.count),h=384,u=new Float32Array(e.count),f=new Float32Array(e.count),d=e.array,m=new Float32Array(2*h*h).fill(2),g=new Float32Array(2*h*h);for(let p=0;p<e.count;p++)u[p]=(o(e.getX(p))-.23*(e.getZ(p)-.7)-.052)*h/.238,f[p]=(e.getY(p)-.507)*h/.257;const x=i.index.array;for(let p=0;p<x.length;p+=3){const _=x[p],y=x[p+1],b=x[p+2];if(f[_]<-32||d[3*_+2]<.42)continue;const T=d[3*_]<0?h*h:0,w=u[y]-u[_],A=f[y]-f[_],R=u[b]-u[_],S=f[b]-f[_],v=w*S-A*R;if(o(v)<1e-8)continue;const M=n(0,s(t(u[_],u[y],u[b]))),E=t(h-1,r(n(u[_],u[y],u[b]))),L=t(h-1,r(n(f[_],f[y],f[b])));for(let C=n(0,s(t(f[_],f[y],f[b])));C<=L;C++)for(let I=M;I<=E;I++){const U=((I-u[_])*S-(C-f[_])*R)/v,W=(w*(C-f[_])-A*(I-u[_]))/v;if(U<0||W<0||U+W>1)continue;const H=d[3*_+2]*(1-U-W)+d[3*y+2]*U+d[3*b+2]*W,k=T+C*h+I;m[k]=t(m[k],H),g[k]=n(g[k],H)}}for(let p=0;p<e.count;p++){if(u[p]<4||u[p]>h-5||f[p]<4||f[p]>h-5||e.getZ(p)<.55)continue;const _=(d[3*p]<0?h*h:0)+Math.round(f[p])*h+Math.round(u[p]);let y=0,b=0,T=0;for(let R=-4;R<=4;R+=2)for(let S=-4;S<=4;S+=2){const v=_+R*h+S,M=g[v]-m[v];if(M<.001)continue;const E=1/(1+.21*(R*R+S*S));b+=E*l((e.getZ(p)-m[v])/M,.21,.89),y+=E*M,T+=E}if(!T)continue;const w=y/T,A=l(e.getY(p),.531,.582)*l(o(e.getX(p)),.087,.145);c[2*p]=A*b/T*(1-l(w,.057,.105)),c[2*p+1]=A*a(-w*34)}return i.setAttribute("auricle",new Gt(c,2)),c}function K3(i){const{position:e}=i.attributes,t=i.index.array,{abs:n,round:o}=Math,s=new Map,r=new Int32Array(e.count).fill(-1),a=(u,f,d)=>zi.smoothstep(d,u,f);for(let u=0;u<e.count;u++){const f=e.getX(u),d=n(f),m=e.getY(u),g=e.getZ(u);if(d<.065||m<.39||m>.785||g<.45||g>.92)continue;const x=o(f*1e5)+","+o(m*1e5)+","+o(g*1e5),p=s.get(x);if(p){p.clones.push(u),r[u]=p.id;continue}const _=m+.27*(d-.19)-.12*(g-.689),y=a(.462,.527,m)*(1-a(.556,.603,_)),b=a(.125,.177,d)*a(.583,.645,g)*(1-a(.702,.782,g)),T=a(.626,.69,m)*a(.099,.155,d);s.set(x,{id:u,clones:[u],weight:y*b+.37*T,edges:new Set}),r[u]=u}const l=new Map;for(const u of s.values())u.weight>0&&l.set(u.id,u);for(let u=0;u<t.length;u++){const f=l.get(r[t[u]]);if(f)for(let d=0;d<3;d++){const m=r[t[u-u%3+d]];m>=0&&m!==f.id&&f.edges.add(m*3)}}const c=e.array,h=new Float32Array(c.length);for(let u=0;u<34;u++){for(const{id:f,edges:d,weight:m}of l.values()){const g=f*3;let x=0,p=0,_=0;for(const T of d)x+=c[T],p+=c[T+1],_+=c[T+2];const y=.61*m,b=y/d.size;h[g]=(1-y)*c[g]+b*x,h[g+1]=(1-y)*c[g+1]+b*p,h[g+2]=(1-y)*c[g+2]+b*_}for(const{id:f}of l.values()){const d=f*3;c[d]=h[d],c[d+1]=h[d+1],c[d+2]=h[d+2]}}for(const{id:u,clones:f}of l.values())for(const d of f)d!==u&&e.copyAt(d,e,u)}function kl(i,e,t=!1){const n=e.length;let o=0;for(const f of e)o+=f.ring.length;const s=new Int32Array(o),r=new Int32Array(n),a=new Int32Array(n),l=new Int32Array(n),c=new Int32Array(n),h=new Float64Array(n),u=new Float32Array(i.length);e=[...e].sort((f,d)=>(f.ring.length!==6)-(d.ring.length!==6));for(let f=0,d=0;f<n;f++){const m=e[f].ring;s.set(m,d),r[f]=d+=m.length}return f=>{let d=0,m=0;for(let p=0;p<n;p++){const _=e[p];if(!_.mix)continue;const y=p?r[p-1]:0;a[d]=y,r[p]-y===6&&m++,l[d]=_.k,h[d]=_.mix/(r[p]-y),c[d++]=r[p]}if(!d)return;let g=i,x=u;x.set(g);for(let p=0;p<f;p++){for(let y=0;y<m;y++){const b=l[y],T=g[b],w=g[b+1],A=g[b+2],R=a[y],S=s[R],v=s[R+1],M=s[R+2],E=s[R+3],L=s[R+4],C=s[R+5],I=g[S]-T+(g[v]-T)+(g[M]-T)+(g[E]-T)+(g[L]-T)+(g[C]-T),U=g[S+1]-w+(g[v+1]-w)+(g[M+1]-w)+(g[E+1]-w)+(g[L+1]-w)+(g[C+1]-w),W=g[S+2]-A+(g[v+2]-A)+(g[M+2]-A)+(g[E+2]-A)+(g[L+2]-A)+(g[C+2]-A),H=h[y];x[b]=T+(t?Math.fround(I*H):I*H),x[b+1]=w+(t?Math.fround(U*H):U*H),x[b+2]=A+(t?Math.fround(W*H):W*H)}for(let y=m;y<d;y++){const b=l[y],T=g[b],w=g[b+1],A=g[b+2];let R=0,S=0,v=0;for(let E=a[y],L=c[y];E<L;E++){const C=s[E];R+=g[C]-T,S+=g[C+1]-w,v+=g[C+2]-A}const M=h[y];x[b]=T+(t?Math.fround(R*M):R*M),x[b+1]=w+(t?Math.fround(S*M):S*M),x[b+2]=A+(t?Math.fround(v*M):v*M)}const _=g;g=x,x=_}g!==i&&i.set(g)}}const{abs:qi,min:J3}=Math,mt=(i,e,t)=>zi.smoothstep(t,i,e);function Q3(i){const{position:e,bindPoint:t}=i.attributes,n=e.count,o=i.index.array,s=new Map,r=new Int32Array(n),a=[],l=[];for(let _=0;_<n;_++){const y=t.getX(_),b=t.getY(_),T=t.getZ(_);if(b<-.189||b>.576||T<.174||T>.818)continue;const w=[y,b,T].map(A=>Math.round(A*1e5)).join();if(s.has(w))l.push(_*3,3*s.get(w));else{s.set(w,_);const A=mt(.282,.473,T)*(1-mt(.627,.789,T))*mt(.006,.158,b)*(1-mt(.452,.548,b)),R=mt(.477,.639,T)*(1-mt(.737,.795+.022*mt(.028,.099,qi(y)),T))*mt(.045,.122,b)*(1-mt(.271,.425,b)),S=mt(.508,.64,T)*(1-mt(.707,.751,T))*mt(-.041,.018,b)*(1-mt(.082,.226,b))*mt(.058,.12,qi(y)),v=mt(.187,.242,qi(y))*mt(.412,.489,T)*(1-mt(.535,.619,T))*mt(-.159,-.088,b)*(1-mt(-.032,.051,b)),M=mt(.566,.679,T)*(1-mt(.741,.814,T))*mt(-.128,-.06,b)*(1-mt(.057,.152,b));a[_]={k:_*3,mix:0,back:A,front:R,bow:S,arm:v,low:M,x:y,neighbors:new Set}}r[_]=s.get(w)}for(let _=0;_<o.length;_++){const y=o[_],b=o[_%3===2?_-2:_+1],T=r[y]||y,w=r[b]||b;T!==w&&(a[T]?.neighbors.add(w*3),a[w]?.neighbors.add(T*3))}const c=a.filter(_=>_.back+_.front+_.bow+_.low+_.arm>.006&&_.neighbors.size>=3);for(const _ of c)_.ring=Int32Array.from(_.neighbors);const h=e.array,u=a.filter(({k:_,ring:y})=>y&&t.array[_+1]<.154&&t.array[_+2]>.54),f=[],d=[],m=new rt;for(let _=0;_<n;_++){const y=t.getX(_),b=t.getY(_),T=t.getZ(_),w=qi(y),A=mt(.525,.697,T)*(1-mt(.779,.839,T))*mt(-.165,-.008,b)*(1-mt(.217,.292+.16*w,b));A>1e-4&&d.push({k:3*_,weight:A,x:y})}const g=(_,y)=>Math.exp(-((_/y)**2));a.forEach(({k:_,x:y})=>{const b=t.array[_+1],T=t.array[_+2],w=mt(.625,.744,T)*(1-mt(.796,.879,T))*mt(.104,.228,b)*(1-mt(.335,.381,b));if(w<.001)return;const A=Math.hypot(y,T-.589),R=y/A,S=(T-.589)/A,v=b-.25*(.79-T)-.0055*Math.sin(28*y+17*T),M=v-.246-.019*R*R-.021*R,E=v-.156+.045*Math.sin(11*y-.09),L=mt(.047,.154,qi(y)),C=.0071*g(M-.03,.033)-.0081*g(M,.016),I=.0084*g(M+.032,.028)-.0057*g(E,.014),U=w*(.33+.13*Math.sin(39*y)+.57*L);f.push({k:_,side:R,forward:S,rise:U*C,drop:U*I})});const x=kl(h,c,!0),p=kl(h,u,!0);return(_,y)=>{const b=mt(.051,.95,qi(_.yaw)),T=mt(.03,.32,_.pitch),w=_.sleep*_.lie,A=mt(1.06,1.76,qi(_.yaw));for(const E of c){const C=(.27+.94*mt(-.07,.14,E.x*Math.sign(_.yaw)))*b+1.21*w+.17*_.lie+.71*_.stretch+A*.61;E.mix=.58*J3(1,E.arm*.91*_.lie+E.back*C+(E.bow+.78*E.low)*_.stretch+E.front*(.64*b+T*.54+.87*w+.66*A))}x(34);const R=y.m.elements,S=.19+.58*T+.24*w+.19*_.lie-.34*_.chin;for(const{k:E,side:L,forward:C,rise:I,drop:U}of f){const W=zi.clamp(S+L*_.yaw*.71,0,1.24)*(1-.87*mt(.76,1.12,L*_.yaw)),H=I*(.07+.71*W)+U*(.76*W),k=H*L,q=H*C,ee=-.34*H;h[E]+=R[0]*k+R[4]*ee+R[8]*q,h[E+1]+=R[1]*k+R[5]*ee+R[9]*q,h[E+2]+=R[2]*k+R[6]*ee+R[10]*q}const v=mt(.492,.939,_.pitch),M=mt(.79,1.12,qi(_.yaw))*mt(.17,.47,_.pitch);if(v+M>0){const E=m.copy(y.m).invert().elements;for(const{k:L,weight:C,x:I}of d){const U=h[L],W=h[L+1],H=h[L+2],k=E[0]*U+E[4]*W+E[8]*H+E[12],q=E[1]*U+E[5]*W+E[9]*H+E[13],ee=E[2]*U+E[6]*W+E[10]*H+E[14],j=.242+2.16*k*k+.199*(ee-.8)-_.jaw*.026,Y=q-j,le=.5*(Y+Math.sqrt(Y*Y+16e-5)),xe=M*mt(.021,.115,I*Math.sign(_.yaw)),Z=C*le*Math.max(v,xe)*mt(.653,.776,ee)*(1-mt(.143,.214,qi(k)))*(1-mt(.892,1.013,ee));h[L]-=R[4]*Z,h[L+1]-=R[5]*Z,h[L+2]-=R[6]*Z}if(v>0){for(const L of u)L.mix=.54*L.low*v;p(12)}}for(let E=0;E<l.length;E+=2){const L=l[E],C=l[E+1];h[L]=h[C],h[L+1]=h[C+1],h[L+2]=h[C+2]}}}const{max:Qo,min:Ol,exp:la,sqrt:ev}=Math;function Xo(i,e,t){const n=Ol(1,Qo(0,(t-i)/(e-i)));return n*n*(3-2*n)}function tv(i){const{position:e,normal:t,coatSite:n,bindPoint:o}=i.attributes,s=e.array,r=t.array,a=new Float32Array(s.length),l=new Float32Array(s.length),c=[];for(let p=0;p<e.count;p++){const _=o.getY(p),y=o.getZ(p),T=(1-Xo(.17,.33,_)*Xo(.496,.746,y))*(1-Xo(-.12,-.39,_))*(1-Xo(-.395,-.494,y))*(1-Xo(.291,.412,_));n.getX(p)===0&&T>.001&&c.push({k:3*p,compliance:T})}const h=new se,u=new se;let f=null,d=0,m=-10,g=0;function x(p){const _=Qo(.001,Ol(.16,p.time-d));if(d=p.time,!p.contact&&d-m>1.26){h.setScalar(0),u.setScalar(0),f=null;return}const y=p.contact?.current(),b=f?.current(),T=b&&y&&b.distanceToSquared(y)<.09&&f.rest.distanceToSquared(p.contact.rest)<.105;T?h.subVectors(y,b):h.setScalar(0),y?(f||(g=d-_),m=d,T?u.lerp(h.clone().multiplyScalar(.63/_).clampLength(0,1),1-la(-_*23)):u.setScalar(0)):u.multiplyScalar(la(-_*12)),f=p.contact;const w=1/Qo(1e-9,h.lengthSq()),R=(p.contact?.pressure??1)*(1-la(-17*Qo(0,d-g)));for(const{k:S,compliance:v}of c){let M=0,E=0,L=0,C=0;if(y){const W=s[S]-y.x,H=s[S+1]-y.y,k=s[S+2]-y.z,q=Ol(1,Qo(0,-(W*h.x+H*h.y+k*h.z)*w)),ee=W+h.x*q,j=H+h.y*q,Y=k+h.z*q,le=(ee*ee+j*j+Y*Y)*33;if(le<1){const xe=r[S],Z=r[S+1],J=r[S+2],fe=1/ev(xe*xe+Z*Z+J*J+1e-9);C=(1-le)**2*v*R*(1-.47*q);const de=-(u.x*xe+u.y*Z+u.z*J)*fe,N=(.079*le-.025+.031*de)*fe;M=C*(N*xe+.031*u.x),E=C*(N*Z+.031*u.y),L=C*(N*J+.031*u.z)}}const I=C>0?32:16,U=la(-_*I);for(let W=S;W<S+3;W++){const H=W===S?M:W===S+1?E:L,k=a[W]-H,q=l[W]+I*k;a[W]=H+(k+_*q)*U,l[W]=(l[W]-_*I*q)*U,s[W]+=a[W]}}}return{press:x,delta:h,pull:u}}const{min:Ta,max:er,floor:oo,exp:nv}=Math,tf=.003,Mn=67,iv=Mn*Mn,sv=.35,xs=12,nf=Float32Array.from({length:2*xs+1},(i,e)=>nv(-.5*((e-xs)/4.72)**2));function ro(i,e,t){const n=Ta(1,er(0,(t-i)/(e-i)));return n*n*(3-2*n)}function ov(i){const{position:e,bindPoint:t,coatSite:n}=i.attributes,o=e.array,s=i.index.array,r=new rt,a=new Float32Array(o.length),l=new Float32Array(e.count),c=Mn*(Mn+2*xs),h=new Float32Array(c),u=new Float32Array(c),f=new Float32Array(c),d=new Float32Array(c),m=Mn+2*xs,g=new Float32Array(iv);function x(_,y,b,T,w,A,R,S,v){for(let M=A;M<=R;M++){const E=M*m;for(let L=S;L<=v;L++){const C=L*m+M+xs;let I=0,U=0;for(let W=0;W<nf.length;W++){const H=nf[W],k=E+L+W;I+=_[k]*H,U+=y[k]*H}w?b[L*Mn+M]=I/er(.001,U):(b[C]=I,T[C]=U)}}}const p=[];for(const _ of[-1,1]){const y=new Set,b=[],T=[];for(let w=0;w<s.length;w+=3){const A=s[w];if(!(t.getX(A)*_<-.012||t.getX(A)*_>.202||t.getY(A)<.345||t.getY(A)>.538||t.getZ(A)<.744))for(let R=w;R<w+3;R++)y.add(s[R]),b.push(s[R]*3)}for(const w of y){const A=_*t.getX(w),R=t.getY(w),S=n.getX(w)<0?ro(.003,.016,n.getY(w)):1,v=ro(.016,.047,A)*ro(.166,.128,A)*ro(.374,.41,R)*ro(.479,.444,R)*ro(.787,.848,t.getZ(w));v*S>0&&T.push({k:w*3,influence:v*S})}p.push({side:_,ids:Int32Array.from(y,w=>3*w),tri:Int32Array.from(b),move:T})}return _=>{const y=_.m.elements,b=r.copy(_.m).invert().elements;for(const{side:T,ids:w,tri:A,move:R}of p){for(const L of w){const C=o[L],I=o[L+1],U=o[L+2];a[L]=T*(b[0]*C+b[4]*I+b[8]*U+b[12])/tf,a[L+1]=(b[1]*C+b[5]*I+b[9]*U+b[13]-sv)/tf,a[L+2]=b[2]*C+b[6]*I+b[10]*U+b[14]}h.fill(0),u.fill(0),l.fill(0);for(let L=0;L<A.length;L+=3){const C=A[L],I=A[L+1],U=A[L+2],W=a[C],H=a[C+1],k=a[I]-W,q=a[I+1]-H,ee=a[U]-W,j=a[U+1]-H,Y=T*(k*j-ee*q);Y<=0||(l[C/3]+=Y,l[I/3]+=Y,l[U/3]+=Y)}for(const L of w){const C=a[L],I=a[L+1],U=a[L+2],W=oo(C),H=oo(I),k=C-W,q=I-H;if(W<0||H<0||W>=Mn-1||H>=Mn-1)continue;const ee=l[L/3],j=W+H*m+xs,Y=ee*(1-k),le=ee*k,xe=Y*(1-q),Z=le*(1-q),J=Y*q,fe=le*q;h[j]+=xe*U,u[j]+=xe,h[j+1]+=Z*U,u[j+1]+=Z,h[j+m]+=J*U,u[j+m]+=J,h[j+m+1]+=fe*U,u[j+m+1]+=fe}let S=Mn,v=0,M=Mn,E=0;for(const{k:L}of R){const C=oo(a[L]),I=oo(a[L+1]);C<0||I<0||C>=Mn-1||I>=Mn-1||(S=Ta(S,C),v=er(v,C+1),M=Ta(M,I),E=er(E,I+1))}x(h,u,f,d,!1,er(0,M-xs),Ta(Mn-1,E+xs),S,v),x(f,d,g,null,!0,S,v,M,E);for(const{k:L,influence:C}of R){const I=a[L],U=a[L+1],W=oo(I),H=oo(U),k=I-W,q=U-H,ee=W+H*Mn;if(W<0||H<0||W>=Mn-1||H>=Mn-1)continue;const j=(g[ee]*(1-k)+g[ee+1]*k)*(1-q)+(g[ee+Mn]*(1-k)+g[ee+Mn+1]*k)*q,Y=.96*C*(j-a[L+2]);o[L]+=y[8]*Y,o[L+1]+=y[9]*Y,o[L+2]+=y[10]*Y}}}}const{abs:sf,exp:Ad,max:Mr,min:Bl,sign:rv}=Math,xn=(i,e)=>Ad(-((i/e)**2));function rn(i,e,t){const n=Bl(1,Mr(0,(t-i)/(e-i)));return n*n*(3-2*n)}function av(i){const e=i.face={left:0,right:0,scent:0,reach:0,lift:0};let t=-1;return function(o,s){const{motion:r,contact:a}=i,l=a?.rest,c=l?rn(.601,.818,l.z)*rn(.241,.311,l.y)*rn(.546,.403,l.y)*(a.pressure??1):0,h=l?2*rn(-.064,.064,l.x)-1:0,u=Mr(r.inspect,s)*(1-i.sleep);u>.13&&t<0&&(t=i.time),u<.035&&(t=-1);const f=t<0?-2:i.time-t,d=u*(xn(f-.179,.088)+.87*xn(f-.477,.105)+.43*xn(f-.974,.143)),m=i.hunt?.41+.41*i.hunt.wind+.32*i.hunt.stroke:0,g=Mr(m,i.attention*.37+.58*i.alert,.69*u+.36*d),x=i.pleasure*(1-i.annoy),p=.29*rn(.05,.38,i.lick)*rn(.88,.52,i.lick)+.35*x+.55*i.nudge+.42*i.chin+.22*i.blink*(1-i.sleep),_=(y,b,T)=>{e[y]+=(b-e[y])*(1-Ad(-T*o))};_("left",c*(1-h)*.5,c?19:9),_("right",c*(1+h)*.5,c?19:9),_("scent",d,24),_("reach",Bl(1,g)*(1-i.annoy)*(1-i.sleep),g>e.reach?16:6),_("lift",Bl(1,p),11)}}function cv(i){const{position:e,bindPoint:t,coatSite:n}=i.attributes,o=[];for(let r=0;r<t.count;r++){const a=t.getX(r),l=t.getY(r),c=t.getZ(r),h=sf(a);if(l<.268||l>.614||c<.655)continue;const f=(n.getX(r)<0?rn(.003,.022,sf(n.getY(r))):1)*rn(.655,.792,c),d=1-.94*rn(.365,.44,l)*rn(.178,.117,h),m=f*d*xn(l-.397,.06)*xn(h-.125,.056),g=f*xn(l-.529-.05*h,.032)*xn(h-.089,.061),x=xn(l-.382,.013)*xn(h-.018,.014)*rn(.912,.949,c),p=f*d*rn(.001,.035,h)*xn(h-.053,.051)*xn(l-.355-.123*h,.036)*rn(.81,.916,c),_=f*xn(l-.337,.021)*xn(h-.05,.038)*rn(.814,.913,c),y=rn(.818,.924,c)*xn(l-.351-.061*h,.032),b=y*xn(h-.066,.033)*rn(.012,.055,h),T=y*xn(h-.048,.04)*rn(.002,.028,h),w=f*d*xn(h-.141,.063)*xn(l-.372,.046),A=f*rn(.268,.298,l)*rn(.347,.317,l)*rn(.809,.905,c),R=f*rn(.905,.969,c)*rn(.35,.376,l)*rn(.434,.397,l),S=f*xn(l-.474,.052)*xn(h-.171,.038);m+g+x+p+_+S+b+T+w+A+R<.001||o.push({k:3*r,side:rv(a),tip:R,chin:A,corner:b,pad:T,masseter:w,cheek:m,brow:g,nose:x,muzzle:p,lip:_,temple:S})}const s=e.array;return(r,a)=>{const l=a.m.elements,c=r.face,h=r.attention??0,u=c.reach+.091*r.breath-.23*r.sleep,f=c.scent+.35*r.breath+.35*r.jaw;for(const{k:d,side:m,tip:g,chin:x,corner:p,pad:_,masseter:y,cheek:b,brow:T,nose:w,muzzle:A,lip:R,temple:S}of o){const v=m<0?c.left:c.right,M=r.blink*(.32+.53*r.pleasure+.15*(r.soften??0))+.42*v,E=c.lift+.23*M+.063*r.breath,L=Mr(r.alert,h)*(.77+.23*m*r.gazeX)-.38*r.annoy-.23*r.gazeY,C=1-.74*Mr(r.jaw,c.scent)-.61*u,I=.0048*E+.0068*v-9e-4*C+8e-4*m*(1-r.jaw),U=m*((-.0043*u+.004*E-.008*v)*A+.0034*r.jaw*R+(.0023*M-.014*v)*b+.00165*f*w-.0036*M*S+(.0017*C+.0028*E-.0048*v)*y+(.0016*C-.0022*u)*_),W=(.0073*E+.0061*v)*b+.0044*M*S+(.0048*L-.0055*M)*T+(.0067*E+.0023*u+.0033*v+.0026*r.jaw)*A+.0018*f*w+(.0038*E+.0022*v-.002*u)*R+I*p-.001*C*_-8e-4*g+.0047*x,H=(.0033*M+.0014*r.breath-.009*v)*b+(.009*u-.0038*E-.0032*v)*A+.0015*f*w+.0017*M*T-.0024*r.jaw*R+(.0014*C-.007*v)*y+.0012*C*_-.0035*p-.0061*g-.008*x;s[d]+=l[0]*U+l[4]*W+l[8]*H,s[d+1]+=l[1]*U+l[5]*W+l[9]*H,s[d+2]+=l[2]*U+l[6]*W+l[10]*H}}}const{PI:Sr,sin:Ms,cos:Rd,min:lo,max:bi,abs:Ea,sqrt:tr,atan2:lv,hypot:Cd,exp:Zi}=Math,Pd=.248,Ld=.022,Id=.104,Dd=(i=0)=>.202+.146*i,Za=.119,Ud=i=>.00307*(1-An(.14,.944,i)),qo=2*Sr,hv=.061,uv=.052,Fa=Rd(Za),ka=Ms(Za);function An(i,e,t){const n=bi(0,lo(1,(t-i)/(e-i)));return n*n*(3-2*n)}const Yn=(i,e,t)=>i+(e-i)*t,Oa=.8317,wh=.0758,Ba=.4715;function zd(i,e){const t=bi(-.6,i.gazeY),n=bi(i.alert,i.attention??0),o=e<0?i.face?.left:i.face?.right,r=(i.lie??0)*(.073+.052*(1-n))*(1-(i.track??0)*.78)+.082*(1-n)+.046*t+.025*e*i.gazeX+.132*(o??0);return i.blink>.97?1:lo(1,bi(0,r+(1-r)*i.blink*(1+.012*e)))}function Nd(i,e,t,n=0){const o=bi(0,1-i*i),s=Zi(-((i+.857)**2)*54),r=An(.36,.018,e)*(.47-.53*n),l=(.00808+58e-5*t-e*(.00447+22e-5*t)-57e-5*r)*i-.0014*o+96e-5*o*i-.00263*s*(1-e)*tr(o)+48e-5*o*Ms(6.3*i+t),c=1-e*.27*Ea(i)**4,h=An(.41,.97,i),u=(.0306+.00501*r)*o**(.661-.105*h-.158*r)*(1-.083*i-.042*i*i-.03*s+.026*t+.035*h),f=Zi(-((i+.588)**2)*19),d=(.0256+.00197*r*(1-.66*h))*o**(.499+.192*e-.036*r*(1-.77*h))*(1+.082*i-.081*i*i-.135*s-.031*t-.065*f)+48e-5*o*Ms(6.7*i+.4*t),m=-n*o*(1-e)**1.42,g=l+.0038*m-d*(1-e**1.19)*c,x=l+.0067*m+u*(1-e**1.22)*c;return[g,x]}function of(i,e,t,n,o){const{side:s,ca:r,sa:a,bx:l,by:c,bz:h,f:u,roll:f}=i,d=a>=0,m=.0388*r-Ud(e),g=Nd(r,e,s,o)[d?1:0],x=Zi(-((r+.94)**2)*33),p=An(.015,.54,-a)*(1-.69*e),_=Zi(-(((r+.58)/.44)**2)),y=d?18e-5:25e-5*(1+Ms(8.7*r+.52*s))+p*(76e-5+57e-5*_),b=(53e-5+.00235*x+y)*(1-e),T=Yn(m,l,u)-r*b*f,w=An(.72,1,e),A=(d?.00131:93e-5)*a*w*(1-f*f)*(1-u)**4,R=69e-5*a*x*f*f*w*(1-An(.84,1,e)),S=Yn(g,c,u)-a*b*f+A+R,v=T*T+S*S,M=Cd(T-m,S-g),E=tr(bi(1e-6,.0515**2-v))+.0034*bi(0,1-v/.0398**2)**2,L=Yn(.046+6e-4*r,h,u)+.002*a*(1-u),C=d?1:.64,U=.00149+.00244*An(0,.0046,M)+.00112*x,W=E+U-L,H=.5*(W+tr(W*W+24e-6)),k=L+H*(1-An(.45,1,u)),q=An(-.5,.87,r),ee=.009+.0027*q+9e-4*Ms(5.7*r+s),j=Zi(-(((M-ee)/.0056)**2)),Y=C*(.0034*Zi(-(((M-.0046)/.0048)**2))-.00125*j)*(d?1:.34+.36*q),le=d?(.0029+.0036*An(.03,.83,a))*(.38+.62*An(-1,-.23,r))*Ms(Sr*u):.0028*Ms(Sr*u),xe=An(.02,.54,-a),Z=m*m+g*g,J=tr(.0515**2-Z)+.0034*bi(0,1-Z/.0398**2)**2+.00149+.00112*x,fe=u*(1-.75*(1-u)**2),de=Yn(J,h,fe),N=E+.00156-de,F=de+.5*(N+tr(N*N+38e-7)),B=Yn(E+U,F,An(0,.0036,M));let K=Yn(E+U,k,An(0,.015,M));K=Yn(K,B,xe)+(1-An(.43,.92,u))*Y*.51+le+62e-5*a*w*(1-f)*Zi(-M/.009)-(.00242+.00176*x)*f*f;const te=Zi(-(((M-.0036)/.0049)**2)),z=Zi(-(((M-.012-.003*_)/.008)**2));K+=p*(1-f*f)*(.00197+.00154*_)*te;const ce=(.0012+.0027*_)*z*(1-An(.41,.86,u));K-=p*ce*An(91e-5,.0062,K-E),f===1&&(K=Yn(K,E+48e-5,w)),t[n]=s*(wh+Fa*T+ka*K),t[n+1]=Ba+S,t[n+2]=Oa-.0018*s+Fa*K-ka*T}function fv(i){const e=i.attributes.position,t=e.count,n=Array.from(e.array);let o=i.index.array;const s=[],r=[],a=[],l=new Map,c=[];for(let d=0;d<t;d++){const m=[e.getX(d),e.getY(d),e.getZ(d)].map(g=>Math.round(g*1e5)).join();l.has(m)||l.set(m,d),c[d]=l.get(m)}for(const d of[-1,1]){const m=[];for(let S=0;S<t;S++){const v=e.getX(S)*d-wh,M=e.getZ(S)-Oa+.0018*d,E=Fa*v-ka*M,L=e.getY(S)-Ba,C=ka*v+Fa*M,I=E/hv,U=(L-E*.111)/uv;m.push({x:E,y:L,z:C,u:I,v:U,a:(lv(U,I)+qo)%qo,inside:I*I+U*U<1&&e.getZ(S)>.756})}const g=[],x=new Map,p=(S,v)=>{const M=c[S],E=c[v];x.delete(E*t+M)||x.set(M*t+E,M)};for(let S=0;S<o.length;S+=3){const v=o[S],M=o[S+1],E=o[S+2];if(v>=t||M>=t||E>=t||!(m[v].inside||m[M].inside||m[E].inside)){g.push(v,M,E);continue}p(v,M),p(M,E),p(E,v)}const _=Array.from(x.values()).sort((S,v)=>m[S].a-m[v].a);if(_.length<12||new Set(_).size!==_.length)throw Error("Unexpected orbital boundary");a.push(..._);const b=Array.from({length:168},(S,v)=>qo*v/168).filter(S=>_.every(v=>Ea(S-m[v].a)>.006||S===0||S===Sr));b.push(..._.map(S=>m[S].a));for(const S of[...b])S>0&&S!==Sr&&!b.some(v=>Ea(v-(qo-S))<1e-8)&&b.push(qo-S);b.sort((S,v)=>S-v);const T=4,w=21+T,A=[];for(const S of b){let v=_.findIndex(le=>m[le].a>=S);v<0&&(v=0);const M=_[(v+_.length-1)%_.length],E=_[v],L=m[M],C=m[E],I=Rd(S),U=Ms(S),W=L.u*U-L.v*I,H=C.u*U-C.v*I,k=bi(0,lo(1,W/(W-H))),q=Yn(L.x,C.x,k),ee=Yn(L.y,C.y,k),j=Yn(L.z,C.z,k),Y=[];for(let le=0;le<w;le++){const xe=bi(0,le-T)/(w-T),Z=.44*xe+.56*xe*xe,J=bi(0,1-le/T),fe={side:d,ca:I,sa:U,bx:q,by:ee,bz:j,f:Z,roll:J},de=n.length/3;of(fe,0,n,3*de),s.push(fe),Y.push(de);const N=Y[lo(le,T)]*3,F=Cd(n[de*3]-n[N],n[de*3+1]-n[N+1],n[de*3+2]-n[N+2]);r.push(Z-1-J,F+1e-4)}A.push(Y)}const R=(S,v,M)=>d>0?g.push(S,v,M):g.push(S,M,v);for(let S=0;S<A.length;S++){const v=A[S],M=A[(S+1)%A.length];for(let E=0;E<w-1;E++)R(v[E],v[E+1],M[E]),R(v[E+1],M[E+1],M[E])}for(let S=0;S<_.length;S++){const v=_[S],M=_[(S+1)%_.length],E=b.indexOf(m[v].a),C=(b.indexOf(m[M].a)-E+A.length)%A.length,I=w-1;for(let U=0;U<C;U++){const W=A[(E+U)%A.length],H=A[(E+U+1)%A.length];R(W[I],U<C/2?v:M,H[I]),U===Math.ceil(C/2)-1&&R(v,M,H[I])}}o=g}for(const[d,m]of Object.entries(i.attributes)){const g=m.itemSize,x=new Float32Array(n.length/3*g);x.set(d==="position"?n:m.array),i.setAttribute(d,new Gt(x,g))}i.setIndex(o),i.computeVertexNormals();let h,u;const f=[-1,0,1].map(d=>Array.from({length:17},(m,g)=>{const x=new Float32Array(s.length*3);for(let p=0;p<s.length;p++)of(s[p],g/16,x,3*p,d);return x}));return{start:t,paint:d=>{d.set(r,2*t);for(const m of a)d[2*m+1]=.035},pose(d,m){const g=i.attributes.position.array,x=m.m.elements;for(let p of[-1,1]){const _=zd(d,p)*16,y=lo(15,Math.floor(_)),b=_-y,T=lo(1,Ea(d.gazeY)),w=d.gazeY<0?0:2,A=f[1][y],R=f[1][y+1],S=f[w][y],v=f[w][y+1],M=E=>Yn(Yn(A[E],R[E],b),Yn(S[E],v[E],b),T);for(let E=0;E<s.length;E++){if(s[E].side!==p)continue;const L=E*3,C=L+3*t,I=M(L),U=M(L+1),W=M(L+2);g[C]=x[0]*I+x[4]*U+x[8]*W+x[12],g[C+1]=x[1]*I+x[5]*U+x[9]*W+x[13],g[C+2]=x[2]*I+x[6]*U+x[10]*W+x[14]}}h??=cv(i),h(d,m),u??=ov(i),u(m)}}}const{abs:$i,min:cr,max:cn}=Math;function ie(i,e,t){const n=cn(0,cr(1,(t-i)/(e-i)));return n*n*(3-2*n)}const ms=(i,e,t)=>i+(e-i)*t;function dv(i){const[,e,t,n]=i.bones,o=e.pos,s=t.pos,r=n.pos.clone(),a=n.m.elements;r.x+=a[8]*.068,r.z+=a[10]*.068;function l(u,f,d,m){const g=f.x-u.x,x=f.z-u.z,p=1/cn(1e-4,g*g+x*x);return(_,y)=>{const b=_-u.x,T=y-u.z,w=cn(0,cr(1,(b*g+T*x)*p)),A=(b-g*w)**2+(T-x*w)**2,R=cn(0,1-A/(d*d));return-.763+(ms(u.y,f.y,w)+m+.763)*R}}const c=l(s,r,.172,.139);if(!i.fore)return c;const h=l(o,s,.19,.152);return(u,f)=>cn(h(u,f),c(u,f))}function rf(i){const[e,,t]=i.bones;return ie(.448,.216,e.pos.y-t.pos.y)*ie(-.412,-.654,t.pos.y)}function af(i){return ie(.187,.068,$i(i.x))*ie(-.539,-.424,i.y)}function pv(i,e){const{position:t,bindPoint:n,coatSite:o}=i.attributes,s=t.array,r=[],a=[],l=[],c=[],h=[[],[]],u=[[],[]],f=[[],[]],d=[],m=[],g=[[],[]];for(let p=0;p<t.count;p++){const _=n.getX(p),y=n.getY(p),b=n.getZ(p),T=_>0?1:-1,w=3*p,A=$i(_),R=ie(-.491,-.584,y)*ie(.419,.542,b);R&&m.push({k:w,pad:R});const S=ie(.059,-.092,y)*ie(-.586,-.498,y)*ie(.253,.382,b)*ie(.009,.086,A);if(S){const P=(.083-y)/.618,G=.47-.031*ie(.083,-.22,y)+.049*ie(-.22,-.535,y),he=b-G,ge=2*(.51-Math.sqrt((.5-P)**2+.01));f[T>0?1:0].push({k:w,arm:S,u:P,progress:P+.234*(1-P)**2,rounded:ge,depth:he,lateral:_-T*.138})}const v=ie(.143,-.093,y)*ie(-.318,-.215,y)*ie(.303,.517,b)*ie(.744,.601,b),M=ie(.027,-.14,y)*ie(-.312,-.217,y)*ie(.082,.241,b)*ie(.489,.394,b)*ie(.124,.035,A),E=ie(.142,-.011,y)*ie(-.336,-.226,y)*ie(-.041,.146,b)*ie(.452,.318,b)*ie(.004,.074,A);v+E+M>0&&d.push({k:w,side:T,z:b,keel:v,underarm:E,armpit:M,sag:ie(.103,.007,A),center:ie(.198,.018,A)});const L=ie(-.05,.119,y)*ie(.445,.334,y)*ie(.096,.236,b)*ie(.57,.41,b)*ie(.013,.103,A);L&&h[T>0?1:0].push({k:w,blade:L,dorsal:ie(.12,.324,y),offset:b-.46+.42*y});const C=ie(.241,.376,b)*ie(.792,.68,b)*ie(.248,.115,y)*ie(-.583,-.478,y);if(C){const P=ie(.083,.24,A),G=ie(-.026,-.233,y)*ie(-.5,-.295,y)*ie(.024,.098,A),he=ie(-.272,-.395,y)*ie(-.554,-.449,y)*ie(.017,.076,A),ge=ie(-.091,-.244,y)*ie(-.432,-.277,y)*ie(.431,.537,b)*ie(.026,.104,A),Q=ie(.12,.018,$i(b-.371-.15*y))*ie(.182,.031,y)*ie(-.323,-.194,y)*P,Ae=ie(.34,.547,b),Se=ie(.025,.123,A)*ie(.209,.064,y)*ie(-.237,-.11,y),Ie=ie(.507,.616,b)*ie(.231,.057,y)*ie(-.326,-.167,y),Re=Ie*ie(.107,.003,$i(A-.142-.458*y)),we=Ie*ie(.109,.005,$i(A-.202-.148*y)),ue=P*ie(.454,.556,b)*ie(.171,.01,y)*ie(-.399,-.135,y),Fe=Ie*ie(.139,.018,A),Ce=Ae*ie(.238,-.081,y)*ie(-.254,-.137,y)*ie(.228,.042,A),Pe=Ae*ie(.014,.11,y)*ie(.243,.145,y)*ie(.218,.071,A);g[T>0?1:0].push({k:w,sleeve:C,outer:P,elbow:G,tendon:he,extensor:ge,seam:Q,bib:Ce,throat:Pe,shoulder:Se,furrow:Re,shoulderCap:we,outerArm:ue,breast:Fe,front:Ae})}const I=ie(.16,-.097,y)*ie(-.449,-.292,y)*ie(-.472,-.306,b)*ie(.663,.495,b);if(I){const P=ie(-.26,.417,b),G=ie(.008,.114,A),he=ie(.092,.032,A)*ie(.088,-.092,b),ge=ie(.12,.201,A),Q=ie(-.28,-.188,y)*ie(.024,-.104,y);u[T>0?1:0].push({k:w,y,z:b,forward:P,center:G,medial:he,flank:ge,belly:Q,compress:I})}const U=ie(-.173,.026,y)*ie(.296,.135,y)*ie(.36,.655,b),W=ie(.193,.396,y)*ie(.543,.367,y)*ie(-.126,.589,b)*ie(.742,.566,b),H=ie(-.067,-.195,y)*ie(-.272,-.213,y)*ie(.029,-.139,b)*ie(-.263,-.167,b);if(U+W+H>0&&c.push({k:w,tuck:U,scruff:W,groin:H}),y<-.375&&y>-.656&&b<-.27&&b>-.55){const P=ie(-.375,-.449,y)*ie(-.619,-.548,y-.174*(b+.405)),G=cn(0,cr(1,(-.438-y)/.227)),he=b+.466-.052*G*G;a.push({k:w,side:T,blend:P,u:G,depth:he})}if(y<-.464||y>.325||b>.727||b<-.555)continue;const k=ie(.325,.224,y)*ie(-.555,-.455,b)*ie(.727,.59,b)*(1-o.getX(p)),q=k*ie(-.072,.147,y)*ie(.149,-.266,b),ee=k*ie(-.051,.133,y)*ie(-.447,-.232,b)*ie(.13,-.154,b),Y=ie(.047,.138,y)*ie(-.495,-.31,b)*(.048*ie(.051,.301,y)*ie(.149,-.224,b)-.59*(.158*q+.055*ee)),le=ie(.079,.256,y)*ie(-.466,-.276,b)*ie(.067,-.144,b),xe=k*ie(.003,.022,A)*ie(.105,.071,A)*ie(-.325,-.218,y)*ie(-.075,-.168,y)*ie(-.175,-.291,b),Z=k*ie(-.299,-.435,b)*ie(.134,-.06,y)*ie(-.257,-.125,y),J=k*ie(-.21,-.436,b)*ie(.127,-.115,y)*ie(-.394,-.226,y),fe=k*ie(-.297,-.103,y)*ie(.199,.05,y)*ie(.045,-.209,b),de=k*ie(.15,-.133,b)*ie(-.432,-.252,b)*ie(-.235,-.046,y)*ie(.239,.14,y),N=ie(.045,.174,A),F=ie(-.453,-.365,y)*ie(.235,.031,y)*ie(-.064,-.234,b)*ie(.011,.082,A+ie(-.19,-.279,y)*.07);if(F>0){const P=ie(-.192,-.443,y),G=ie(.037,-.21,y)*(1-P),he=N*ie(.12,-.061,y)*ie(-.419,-.248,y)*ie(-.49,-.302,b)*ie(-.115,-.255,b);l.push({k:w,side:T,x:_,y,z:b,leg:F*(1-o.getX(p)),shin:P,knee:G,glute:he})}const B=k*ie(.015,-.098,y)*ie(-.34,-.208,y),K=B*ie(.184,.335,b),te=ie(.141,-.044,y)*ie(-.193,-.105,y)*ie(.354,.489,b)*ie(.768,.61,b),z=ie(.021,-.098,y)*ie(-.319,-.184,y)*ie(.22,.414,b)*ie(.648,.559,b)*ie(.027,.144,A),ce=B*ie(.186,.012,b),ae=k*ie(.041,.225,y)*ie(.04,-.284,b),ye=ie(-.239,-.506,b),oe=k*ie(-.303,-.223,y)*ie(.091,-.114,y)*ie(-.322,-.133,b)*ie(.213,.045,b)*ie(.133,.202,A),X=k*ie(.153,.01,y)*ie(-.365,-.217,y)*ie(-.56,-.329,b)*ie(.143,-.024,b)*ie(.01,.07,A),ne=k*ie(.079,-.07,y)*ie(-.25,-.168,y)*ie(.097,.253,b)*ie(.493,.315,b)*ie(.062,.147,A),pe=k*ie(.114,-.066,y)*ie(-.233,-.156,y)*ie(.319,.492,b)*ie(.741,.618,b)*ie(.042,.147,A),D=k*ie(.115,-.036,y)*ie(-.252,-.089,y)*ie(.437,.633,b);q+J+fe+ce+K+te+z+de+xe+Z+ee+ae+oe+D+X+ne+pe>0&&r.push({k:w,side:T,outer:N,ridge:Y,curve:le,crest:q,roll:fe,flank:ce,bib:te,hollow:z,breast:K,seat:J,barrel:de,medial:xe,rump:Z,loin:ee,cap:ae,fold:oe,apron:D,slope:ye,shelf:pe,axilla:ne,waist:X,bindZ:b})}function x(p){const _=ie(.14,.99,p.stretch);if(_)for(const{k:C,tuck:I,scruff:U,groin:W}of c)s[C+1]+=_*(.107*I+.091*U+.064*W),s[C+2]-=_*(.127*U-.025*I);const y=ie(.014,.42,p.crouch)*ie(.63,.079,p.stretch+p.lie),b=ie(.435,.011,p.lie+p.stretch+p.motion.waking)*(1-y);if(p.walk>.001||b)for(let C=0;C<2;C++){const{foot:I,bones:U,side:W}=e[2*C],H=2*ie(-.34,.35,I.pos.z-U[0].pos.z-.067)-1,k=ie(.109,.008,I.pos.y-I.p.y),q=b*(.48+.23*W*p.motion.weight);for(const{k:ee,blade:j,dorsal:Y,offset:le}of h[C]){const xe=ie(.16,.009,$i(le+.059*H)),Z=j*p.walk;s[ee]+=W*j*(p.walk*(.008+.012*k)+q*.018)*xe,s[ee+1]+=Y*(Z*((.012+.023*k)*xe-.009*(1-k))+j*q*.017*xe),s[ee+2]-=Z*Y*H*.019}}const T=cn(p.walk,ie(.23,1.22,p.motion.gait)*ie(.39,.073,p.sit+p.lie+p.stretch));if(T>.001)for(let C=0;C<2;C++){const I=e[2*C].bones[1].pos,U=e[2*C+1].bones[1].pos,W=ie(.896,.302,I.z-U.z),H=ie(.465,.215,I.z),k=ie(-.167,-.04,U.y)*ie(-.412,-.212,U.z);for(const{k:q,y:ee,z:j,forward:Y,center:le,medial:xe,flank:Z,belly:J,compress:fe}of u[C]){const de=T*fe*cn(xe,.87*W,.94*k*(1-Y),.89*H*Y),N=ms(-.113,ms(U.z+.28,I.z-.439,Y),1-xe),F=ms(.023,ms(U.y+.199,I.y+.22,Y),1-xe);s[q]+=(C?1:-1)*de*le*(.029+.013*xe-.012*Z+.036*Y*(1-Z)),s[q+1]+=de*(ee+.025+.51*F+.043*J*(1-Z)-s[q+1]),s[q+2]+=de*(j+N*.61-s[q+2])}}const w=ie(.145,.264,e[2].bones[2].pos.x-e[0].bones[2].pos.x);if(b)for(let C=0;C<2;C++){const{bones:I,foot:U,side:W}=e[2*C],H=ie(.115,.009,U.pos.y-U.p.y),k=ie(.003,.033,W*(I[1].pos.x-I[2].pos.x)),q=ie(.021,.125,(I[0].pos.z+I[2].pos.z)*.5-I[1].pos.z),ee=2*ie(-.231,.242,U.pos.z-I[0].pos.z-.068)-1,j=ie(.079,.814,p.sit),Y=(1-T)*w,le=ee*T,xe=W*p.motion.weight,Z=1-H;for(const{k:J,sleeve:fe,outer:de,elbow:N,tendon:F,extensor:B,seam:K,bib:te,throat:z,shoulder:ce,furrow:ae,shoulderCap:ye,outerArm:oe,breast:X,front:ne}of g[C]){const pe=fe*b;s[J]+=W*pe*(-Y*(.011+.011*k*H+.013*de)*N+.004*w*F-.026*K-.006*de*ce-(.017-.004*xe)*oe),s[J+1]+=pe*(-te*(.005+.003*j)+.014*X+ce*(.021*Z+.012*ee-.011*H)),s[J+2]+=pe*(ye*(.013+.025*le+.021*Z)-(.032-.008*Z)*ae-.021*X),s[J+2]+=pe*(-.014*te-.006*z+.018*F*(1-ne)+.021*B*q)}}const A=cn(y,.76*ie(.06,.5,p.motion.waking)),R=ie(.08,.65,p.stretch);if(A||R)for(let C=0;C<2;C++){const I=e[2*C].bones,U=I[0].pos,W=I[1].pos,H=I[2].pos,k=H.x-U.x,q=H.y-U.y,ee=H.z-U.z,j=cn(.001,Math.hypot(q,ee)),Y=cn(A,.398*R*ie(.026,.195,ee))*ie(.659,.428,j);if(Y<=0)continue;const le=e[2*C].side*.068*ie(.304,.09,W.z);for(const{k:xe,arm:Z,u:J,progress:fe,rounded:de,depth:N,lateral:F}of f[C]){const B=Z*Y,K=U.x+k*J+(W.x-U.x-.5*k+le)*de+F,te=U.z+ee*fe+(W.z-U.z-.5*ee)*de-1.19*N*q/j,z=U.y+q*fe+(W.y-U.y-.5*q)*de+1.19*N*ee/j;s[xe]+=B*(K-s[xe]),s[xe+1]+=B*(z-s[xe+1]),s[xe+2]+=B*(te-s[xe+2])}}const S=ie(.298,.576,e[2].foot.pos.x-e[0].foot.pos.x),v=cn(af(e[0].bones[2].pos),af(e[2].bones[2].pos)),M=ie(.012,-.149,cr(-e[0].foot.pos.x,e[2].foot.pos.x)),E=(.26+.74*S)*(1-v)*(1-M),L=cn(M,ie(.326,.118,cr(e[0].bones[1].pos.z,e[2].bones[1].pos.z)));if(y||p.sit)for(const{k:C,side:I,z:U,keel:W,underarm:H,armpit:k,sag:q,center:ee}of d){const j=e[I>0?2:0].bones[1].pos,Y=ie(.55,.403,j.z)*ie(.13,.89,p.sit);s[C]-=I*H*y*.007;const le=.031+(.061-.108*q)*E-(.054+.076*S-.082*v)*ee,xe=.027*ee+S*(.041*ee-.021)-.036*E*(1-q);s[C+1]+=y*(.023*H+.068*k*L+le*W),s[C+2]+=y*(xe*W+H*(U*cn(.31,j.z/.479)-s[C+2])),s[C+2]+=H*Y*(j.z-.228-.039*b+.433*U-s[C+2])}}return p=>{x(p);const _=p.sit+p.lie,y=ie(.013,.62,p.motion.waking);if(_+y<.001)return;const b=y*ie(.22,.607,p.motion.reach),T=ie(.14,.98,_),w=ie(.15,.97,p.lie),A=w*ie(.84,.998,p.sleep);if(A)for(const{k:L,pad:C}of m)s[L+1]-=.0012*A*C*ie(-.69,-.62,s[L+1])*ie(.158,.079,$i(s[L]));const R=ie(.59,.996,_),S=R*ie(.11,.88,p.sit),v=S&&[S*rf(e[1]),S*rf(e[3])];for(const{k:L,side:C,x:I,y:U,z:W,leg:H,shin:k,knee:q,glute:ee}of l){const[j,Y,le]=e[C>0?3:1].bones,xe=H*T,Z=j.pos,J=Y.pos,fe=le.pos,de=W+.3+.167*k,N=I-C*.143,F=S*q*ie(-.198,-.32,W),B=F*cn(0,J.z-fe.z-.221),K=Z.x*(1-k-q)+J.x*q-C*.035*F+fe.x*k+N+.009*C*ee,te=Z.y+.662*U+.064+.051*q+.159*de,z=Z.z*(1-q-k)+J.z*q-B+fe.z*k+de-(.084+.053*w)*q;s[L]+=xe*(K-s[L]),s[L+1]+=xe*(ms(te,fe.y+.88*(U+.439),k)-s[L+1]),s[L+2]+=xe*(z-s[L+2])}for(const{k:L,side:C,blend:I,u:U,depth:W}of a){const[,,H,k]=e[C>0?3:1].bones,q=H.pos,ee=k.pos,j=T*I,Y=ms(q.y,ee.y,U)+W*1.08-.008,le=ms(q.z,ee.z,U);s[L+1]+=(Y-s[L+1])*j,s[L+2]+=(le-s[L+2])*j}const M=e.map(dv),E=y*ie(.132,.355,_)*ie(.94,.651,_);for(const{k:L,side:C,outer:I,ridge:U,curve:W,crest:H,roll:k,flank:q,bib:ee,hollow:j,breast:Y,seat:le,barrel:xe,medial:Z,rump:J,loin:fe,cap:de,fold:N,apron:F,slope:B,shelf:K,axilla:te,waist:z,bindZ:ce}of r){const ae=s[L],ye=s[L+1],oe=s[L+2],X=C===1?2:0,ne=e[X+1].bones[1].pos,pe=ie(-.082,.073,oe-ne.z-.56*(ye-ne.y)),D=q*I*T*pe*ie(.247,.082,oe-ne.z),P=T&&q?cn(M[1](ae,oe),M[3](ae,oe)):0,G=(w||y)&&Y?cn(M[0](ae,oe),M[2](ae,oe)):0,he=le*R,ge=e[X+1].bones[2].pos,Q=ie(.045,-.079,oe-ge.z);s[L]+=C*(I*k*T*.031-.018*D+.027*I*he+.023*xe*I*T),s[L]+=T*Z*(C*(.049-.012*w)+.014*p.motion.settle-s[L]),s[L+1]+=.044*D+(.158*T-.031*w)*H-.02*k*R*I-he*(.043+.223*Q),s[L+1]+=S*U,s[L+2]-=S*W*.054,s[L+1]+=fe*(.055*T-.035*w)-R*J*Q*(.145-.061*w),s[L+1]+=de*(.012*T-.012*w-(.048*T+.057*w)*B),s[L+2]-=de*.024*T*(1-B);const Ae=N*R*(.85+.15*p.motion.settle*C);s[L]+=C*Ae*(.038+.042*w),s[L+1]-=Ae*(.074+.083*w);const Se=z*E;s[L+2]+=Se*(ce+.061-s[L+2]),s[L+1]+=Se*ie(-.277,-.427,ce)*.43*(n.array[L+1]+e[X+1].bones[0].pos.y-s[L+1]);const{ahead:Ie=0,lift:Re=0,release:we=0}=e[X].knead,ue=cn(Re,we);s[L+2]+=.65*(w+ue*.22)*te*(ce+.043+.114*Ie-s[L+2]);const Fe=e[X^2].knead.lift||0,Ce=cn(Re,Fe*(1-I));s[L+1]+=Ce*.063*F+.034*Re*K,s[L]-=.009*C*Re*K;const Pe=w*F*I;s[L]-=C*Pe*.023,s[L+2]-=Pe*.024,s[L+1]-=w*(ee*(.144-.08*p.sleep-.018*I)-(.022+.019*p.sleep)*j),s[L+1]+=.044*Pe+.047*b*ee+.048*Ie*K;const qe=G+.014*y+.032*Pe+(.048*Ie+.052*Re)*K;if(s[L+1]+=T*q*cn(0,P+.012*w-s[L+1])+cn(w,y)*Y*cn(0,qe-s[L+1]),s[L+1]-=.038*w*q*ie(-.155,.02,oe)*ie(.255,.013,oe),s[L+1]+=.072*J*T*(1-R),s[L]+=C*.062*w*(1-w)*Z*ie(-.181,-.262,n.array[L+1]),s[L+2]+=.018*D-.037*k*R-.04*he,S&&ce<.062){const $=s[L+1]-ge.y,De=s[L+2]-ge.z,Ne=C*(s[L]-ge.x),Ue=1-o.getX(L/3),Te=S*Ue*ie(.062,-.128,ce)*ie(.052,.194,Ne),_e=ie(-.177,.187,De),Oe=Te*ie(.079,.275,$)*ie(.628,.332,$);s[L+2]+=Oe*_e*.342*(ne.z-ge.z);const Xe=Te*ie(-.087,.115,$)*ie(.446,.124,$);s[L]-=C*Xe*(.019+.061*_e),s[L+1]-=Xe*(.114-.045*_e);const Qe=v[X/2]*Ue*ie(.021,-.154,ce),je=Qe*ie(.15,.21,$i(n.array[L]))*ie(-.449,-.365,ce)*ie(.021,.099,Ne)*ie(.389,.111,$)*ie(-.062,.068,$),Rt=ie(.272,.05,De);s[L]+=C*je*(.021-.046*ie(.092,.154,Ne)),s[L+1]-=je*(.029+.151*Rt),s[L+2]+=je*(.033-.065*Rt);const Ot=Qe*ie(.077,.135,Ne)*ie(.132,.265,$)*ie(.547,.365,$)*ie(.193,.039,$i(s[L+2]-ne.z));s[L]+=C*Ot*.023,s[L+2]+=Ot*.026}}}}const{abs:mv,min:xv,max:Tr,sqrt:Vl}=Math;function Ci(i,e,t){const n=xv(1,Tr(0,(t-i)/(e-i)));return n*n*(3-2*n)}function ha(i,e,t){const n=mv(i),s=.101*(Ci(.143,-.051,t)*Ci(-.363,-.163,t)*Ci(.151,.254,n))*Ci(.016,.233,e)*Ci(.815,.349,e),r=Ci(-.739,-.623,t)*Ci(-.296,-.443,t)*Ci(.262,.075,n),a=.885*Tr(0,e),l=Tr(0,.927*(t+.674)),c=.5*(a+l-Vl((a-l)*(a-l)+.018*a*l));return s-r*c*Ci(.834,.387,e)}function gv(i,e){const{position:t,normal:n,bindPoint:o,coatSite:s}=i.attributes,r=t.array,a=n.array,l=[];for(let c=0;c<t.count;c++)o.getZ(c)<.298&&s.getY(c)<.417&&l.push(c);return(c,h,u)=>{const f=Ci(.634,.997,c.sit);if(!f)return;const d=e.bones;let m=d[7].pos,g=m.x,x=m.y,p=m.z;for(let y=6;y>=0;y--){const{pos:b,m:T}=d[y],w=b.x-g,A=b.y-x,R=b.z-p;g=b.x,x=b.y,p=b.z;const S=A+f*(.014/18-A),v=w*w+R*R,M=Vl(Tr(0,1+(A*A-S*S)/Tr(v,1e-10)));b.set(m.x+M*w,m.y+S,m.z+M*R),T.elements[12]+=b.x-g,T.elements[13]+=b.y-x,T.elements[14]+=b.z-p,m=b}if(!h)return;const _=.001;for(let y=0;y<l.length;y++){const b=l[y],T=b*3,w=b*4,A=r[T],R=r[T+1]+.711,S=r[T+2];if(S>=.143||S<=-.739||R>=.834||R<=0)continue;const v=ha(A,R,S);if(!v)continue;const M=f*(ha(A+_,R,S)-v)/_,E=1+f*(ha(A,R+_,S)-v)/_,L=f*(ha(A,R,S+_)-v)/_;h[w+1]=r[T+1]+=f*v;const C=w+2*u;h[C+1]=M*h[C]+E*h[C+1]+L*h[C+2];const I=a[T+1]/E,U=a[T]-M*I,W=a[T+2]-L*I,H=1/Vl(U*U+I*I+W*W+1e-20);h[w+u]=a[T]=U*H,h[w+u+1]=a[T+1]=I*H,h[w+u+2]=a[T+2]=W*H}}}function vv(i,e){const{position:t,bindPoint:n,coatSite:o}=i.attributes,s=t.array,r=[[],[]],a=[],{min:l,max:c,abs:h,exp:u}=Math;function f(m,g,x){const p=l(1,c(0,(x-m)/(g-m)));return p*p*(3-2*p)}const d=(m,g)=>u(-(m*m)/(g*g));for(let m=0;m<t.count;m++){const g=n.getX(m),x=n.getY(m),p=n.getZ(m),_=h(g),y=f(-.415,-.266,p)*f(.022,-.117,p)*f(.063,.226,x);y&&a.push({k:3*m+1,drop:y*(.037*d(_-.153,.068)-.022*d(_,.117))});const b=f(.065,-.047,p)*f(.206,.078,x)*f(-.598,-.53,x)*(1-o.getX(m));if(!b)continue;const T=f(.103,.21,_),w=f(.172,.049,_),A=d(p+.038,.166)*d(x+.197,.117)*w,R=d(p+.286-.164*x,.143)*d(x+.08,.203)*T,S=d(p+.087-.062*x,.11)*d(x+.019,.205)*T,v=d(p+.179,.142)*d(x+.218,.119)*f(.025,.129,_),M=d(x+.341,.086)*f(-.455,-.284,p),E=d(x+.211,.134)*f(-.314,-.454,p)*f(.081,.14,_),L=d(x+.337,.067)*f(-.39,-.476,p),C=d(x+.427,.067)*f(-.413,-.528,p),I=d(x+.494,.066)*f(-.492,-.418,p),U=d(x+.494,.077)*(_-.143),W=1.34*g*d(g,.069)*f(.002,-.108,x)*f(-.342,-.186,x)*f(-.436,-.354,p)*f(-.116,-.229,p),H=T*d(p+.335,.152)*d(x+.196,.133)*(f(-.271,-.124,x)-.5),k=d(x+.252,.129)*d(p+.443,.082)*d(_-.113,.073)*f(.018,.079,_)*(_-.103),q=d(p+.441,.084)*d(_-.106,.091)*d(x+.214,.117)*(x+.217);r[g>0?1:0].push({k:3*m,limb:b,popliteal:q,crease:H,inward:k,inner:W,belly:A,muscle:R,fold:S,knee:v,shin:M,calf:E,tendon:L,heel:C,ankle:I,shaft:U})}return m=>{const g=f(.385,.941,m.sit),x=f(.46,.994,m.sit+m.lie),p=f(.267,.911,m.lie);if(p)for(const{k:_,drop:y}of a)s[_]-=p*y;for(let _=0;_<2;_++){const{side:y,bones:b}=e[_*2+1],[T,w,A,R]=b,S=f(.059,.246,A.pos.y-R.pos.y),v=f(.089,.004,R.pos.y-R.p.y),M=f(-.1,.219,w.pos.z-T.pos.z),E=T.pos.y-A.pos.y,L=f(.636,.43,E),C=f(.17,.497,E)*(1-x),I=f(.49,.363,E)*f(.267,.063,T.pos.z-A.pos.z)*(1-x),U=C+.54*g,W=p*.111,H=.84*L;for(const{k,limb:q,popliteal:ee,crease:j,inward:Y,inner:le,belly:xe,muscle:Z,fold:J,knee:fe,shin:de,calf:N,tendon:F,heel:B,ankle:K,shaft:te}of r[_]){const z=q*C,ce=q*S,ae=q*U,X=q*g*f(.095,.186,y*s[k])*f(-.61,-.443,s[k+1])*f(-.075,-.336,s[k+1])*f(-.306,-.047,s[k+2])*f(.2,-.053,s[k+2]);s[k]+=z*le+y*(.035*X+ae*(.005*(1+L)*Z-.019*J+.009*fe)+ce*(H*Y+.006*N-.075*te)),s[k+1]+=.38*q*I*ee+.018*X+z*(.027*xe-.023*fe-.014*Z)+ce*(.012*de+.006*B)+q*W*j,s[k+2]+=z*((.041-.015*M)*fe+.006*xe-.008*de)+.072*X+ce*((.015+.006*M)*B-.005*N+.018*F+(.003+.004*v)*K)}}}}function Ye(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}const cf=i=>Ye(.116,.01,i.pos.y-i.p.y);function yv(i,e){const{bindPoint:t,position:n}=i.attributes,o=n.array,s=[],r=[[],[]],a=[[],[]];for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),f=Math.abs(c),d=Ye(.019,.312,u)*Ye(.664,.391,u)*Ye(.06,.315,h)*Ye(.47,.369,h),g=Ye(-.136,.217,h)*Ye(.436,.201,h)*Ye(.117,.431,u)*Ye(.82,.596,u)*Ye(.055,.221,f),x=Ye(.569,.724,u)*Ye(.846,.773,u)*Ye(-.101,.019,h)*Ye(.31,.149,h);d+g+x>.001&&s.push({k:3*l,back:d,capeSide:g,breast:x,side:c<0?-1:1});const p=Ye(.014,.057,f)*Ye(.156,.094,f)*Ye(.321,.444,u)*Ye(.618,.528,u)*Ye(-.097,-.213,h)*Ye(-.512,-.361,h),_=Ye(-.035,.257,u)*Ye(.893,.685,u)*Ye(.406,.173,h)*Ye(-.375,-.163,h);if(_||p){const S=Ye(-.302,-.114,h)*Ye(.214,.055,h),v=Ye(.478,.661,u)*Ye(.202,.008,f),M=f-.12-.206*h,E=Ye(.46,.633,u)*Ye(.124,.009,Math.abs(M))*S,L=Ye(.328,.545,u)*Ye(.085,.199,f)*S,C=Ye(-.105,.126,h)*Ye(.668,.475,u)*Ye(.016,.153,f),I=u+.376*h-.454,U=Ye(.194,.024,f),W=Ye(.108,.221,f)*Ye(.235,.456,u)*Ye(.683,.568,u);a[c>0?1:0].push({k:3*l,slide:p,w:_,x:c,y:h,sternum:v,groove:E,deltoid:L,blade:C,rail:I,h:S,medial:U,lateral:W})}if(h>.11||h<-.478||u<.162||u>.732)continue;const y=Ye(.091,.202,f),b=y*Ye(.064,-.118,h)*Ye(-.35,-.215,h)*Ye(.216,.392,u)*Ye(.674,.546,u),T=Ye(-.072,-.215,h)*Ye(-.435,-.254,h)*Ye(.263,.398,u)*Ye(.579,.469,u),w=Ye(.026,.089,f)*Ye(.166,.109,f)*Ye(-.101,-.188,h)*Ye(-.303,-.239,h)*Ye(.198,.303,u)*Ye(.405,.334,u),A=Ye(.026,.089,f)*Ye(.151,.112,f)*Ye(-.101,-.188,h)*Ye(-.303,-.239,h)*Ye(.198,.303,u)*Ye(.389,.337,u),R=Ye(.05,-.124,h)*Ye(-.3,-.19,h)*Ye(.338,.564,u)*Ye(.732,.604,u);b+T+R+w+A>0&&r[c>0?1:0].push({k:3*l,edge:b,elbow:T,outer:T*y,underarm:w,sling:A,keel:R,center:R*Ye(.133,.012,f)})}return l=>{const c=Ye(.064,.49,l.lie)*Ye(1,.795,l.lie),h=Ye(.034,.599,l.crouch)*Ye(.65,.058,l.lie+l.stretch),u=Ye(.775,.127,l.lie)*Ye(.453,.042,l.stretch+l.motion.waking);if(u+c+h<=0)return;const f=Ye(.16,.98,l.sit)*u;if(f)for(const{k:d,back:m,capeSide:g,breast:x,side:p}of s){const _=p*l.motion.seatLoad,y=.019*m+.011*g;o[d]-=p*f*g*(.016-.002*_),o[d+1]-=f*(y+.006*x+.011*g*_),o[d+2]+=f*(.038*m+.019*x+.013*g)}for(let d=0;d<2;d++){const{side:m,foot:g,bones:x}=e[2*d],p=cf(g),_=p-cf(e[2-2*d].foot),y=Ye(.67,.362,x[0].pos.distanceTo(x[2].pos)),b=Ye(.039,.127,m*(x[1].pos.x-x[2].pos.x)),T=h*(.29+.71*y);if(u){const w=x[0].pos,A=x[1].pos,R=x[2].pos,S=e[2-2*d].bones[0].pos,v=2*Ye(-.298,.298,.86*(w.z-S.z)+.35*(R.z-w.z)+.42*(A.z-w.z+.14))-1,M=Ye(-.012,.092,A.y-R.y-.16)*p,E=Ye(.59,.31,w.y-R.y)*Ye(.176,.29,w.z-A.z),L=m*_*(.035-.012*l.walk),C=Ye(.029,.771,l.crouch+.66*c),I=C*Ye(.367,.152,A.y-R.y)*Ye(.108,.258,R.z-A.z);for(const{k:U,slide:W,w:H,x:k,y:q,sternum:ee,groove:j,deltoid:Y,blade:le,rail:xe,h:Z,medial:J,lateral:fe}of a[d]){const de=u*I*W*(Ye(-.205,-.381,q)-.06);o[U]-=m*.004*de,o[U+1]-=.043*de,o[U+2]+=.053*de;const N=H*u,F=E*fe,B=le*Ye(.163,.005,Math.abs(xe-.071*v)),K=.053*v-.012*_,te=C*(.021+.021*M);o[U]+=N*(L*(.53+.47*J)+m*(.018*F+B*(.018+.012*p)-.009*j-.014*Y*C)),o[U+1]+=N*(-L*k*.76+B*(.035*M+.015*p)+Y*(.043*v-.017*_)*(1-F)+F*.053*(2*Ye(-.168,.136,q)-1)+ee*(te*Z-.013*C)),o[U+2]+=N*(K*(.68*le+Y)*(1-F)-(.056*C+.019)*ee*Z-(.026+.024*C+.013*_)*j+.021*C*Y)}}for(const{k:w,edge:A,elbow:R,outer:S,underarm:v,sling:M,keel:E,center:L}of r[d]){const C=Ye(.39,.539,o[w+2]),I=Ye(.21,.94,l.sit)*u*M;o[w+2]-=I*(.038+.028*Math.abs(l.motion.seatLoad)+.016*l.motion.offerChin),o[w]-=m*.019*I,o[w]-=m*(c*(.022*A+.008*S-.013*_*E)+T*(.031*A+.007*b*S)),o[w+1]+=c*((.056+.013*(1-p))*A+.05*E-.072*L)+T*(.021*A+.011*S)+.026*E*h,o[w+2]+=c*(-.017*v+.007*L+.033*S*(1-C)-.032*C*(E+.41*A))+T*((.026*R+.018*S)*(1-C)-.016*C*A)}}}}function _v(i,e,t,n,o,s,r){const a=[],l=(T,w)=>a.push([T.pos,w]);l(e,.207),l(o,.245),l(n,.244),l(t,.241);for(const T of s)l(T.bones[1],T.fore?.093:.138),l(T.bones[2],.058),l(T.foot,.084);for(let T=4;T<r.bones.length;T+=3)l(r.bones[T],.068);const{position:c,normal:h}=i.attributes,u=c.count,f=new Gt(new Float32Array(u),1).setUsage(k0);i.setAttribute("skyAccess",f);const d=c.array,m=h.array,g=new Map,x=i.attributes.bindPoint.array;for(let T=0;T<u;T++){const w=T*3,A=[0,1,2].map(R=>Math.floor(x[w+R]*7)).join();g.has(A)||g.set(A,[]),g.get(A).push(T)}const p=new Int32Array(u),_=new Int32Array(g.size);let y=0,b=0;for(const T of g.values())p.set(T,b),_[y++]=b+=T.length;return T=>{const w=f.array;w.fill(0);for(let A=0,R=0;A<_.length;A++){const S=_[A];let v=1/0,M=1/0,E=1/0,L=-1/0,C=-1/0,I=-1/0;for(let U=R;U<S;U++){const W=p[U]*3,H=d[W],k=d[W+1],q=d[W+2];v=Math.min(v,H),M=Math.min(M,k),E=Math.min(E,q),L=Math.max(L,H),C=Math.max(C,k),I=Math.max(I,q)}for(let U=0;U<a.length;U++){const W=a[U],{x:H,y:k,z:q}=W[0],ee=W[1],j=ee*ee,Y=j*14,le=ee*.35,xe=Math.max(0,v-H,H-L),Z=Math.max(0,M-k,k-C),J=Math.max(0,E-q,q-I);if(!(xe*xe+Z*Z+J*J>=Y))for(let fe=R;fe<S;fe++){const de=p[fe],N=de*3,F=H-d[N],B=k-d[N+1],K=q-d[N+2],te=F*F+B*B+K*K;if(te>=Y)continue;const z=m[N]*F+m[N+1]*B+m[N+2]*K+le;if(z<=0)continue;const ce=Math.max(te,.66*j),ae=Math.max(0,Math.min(1,j/ce)-1/14);w[de]+=ae*Math.min(1,z/Math.sqrt(ce))}}R=S}for(let A=0;A<u;A++)T[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function ji(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function bv(i){let e,t;return({age:n=5,build:o=0})=>{if(!o&&n===5)return i;if(t?.age===n&&t.build===o)return e;t={age:n,build:o},e??=new Float32Array(i.length);const s=ji(2.3,.5,n),r=ji(7,14,n);for(let a=0;a<i.length;a+=3){const l=i[a],c=i[a+1],h=i[a+2],u=ji(-.55,-.34,h)*ji(.715,.398,h)*ji(-.39,-.123,c)*ji(.457,.247,c),f=ji(.479,.132,Math.abs(h+.041)),d=ji(.293,.055,c),m=ji(.072,-.229,c)*f,g=(.148+.148*f)*o-.051*r+.031*s;e[a]=l*(1+u*g*(.76+.24*d)),e[a+1]=c+u*(.026*o*(1-d)-m*(.079*o+.036*r+.019*s)),e[a+2]=h}return e}}function Dn(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function wv({phase:i,u:e,rise:t,span:n,lip:o=.5}){const s=e+(i==="load"?-1:i==="land"?1:0),r=(S,v,M,E)=>Dn(S,v,s)*Dn(E,M,s),a=Dn(-.6,1.5,t),l=.72+.28*Dn(.7,3,Math.hypot(n,t)),c=r(-1,-.45,1.15,2),h=r(-1,-.42,-.42,0)*l,u=r(-.36,.025,.11,.5)*a,f=r(-.24,.2,.43,.92),d=r(.02,.31,.55,.96)*(1-a),m=r(.48,.86,1,1.42),g=r(1,1.34,1.34,2)*(1.1-.24*a)*l,x=r(1.13,1.51,1.51,2)*l,p=r(.21,.56,.71,1.28),_=r(0,.2,.23,.56),y=-.211*h+.032*u+(.033+.037*a)*_+.11*p+.075*d+.109*m-.174*x,b=-.163*h+.217*u+.099*f-.132*d-.017*m-.147*g,T=.052*h-.035*u+.06*p+.056*g,w=Math.atan2(y-b,.946),A=-.106*h+.036*f+.043*g,R=.236*(y-b)**2+.041*p;return{focus:c,hipY:y,chestY:b,pitch:w,arch:T,hipZ:A+R,chestZ:A-R,gaze:-.245*u+.35*d+.24*m+.126*g+.26*(1-a)*h,headY:b-.054*h-.042*d+.068*g,headZ:A-R+.082*f+.084*d+.043*m,tail:.17-.43*u-.35*f+.42*d+.48*m+.29*g+.5*Dn(-2.2,-3.45,t)*r(.17,.51,.99,1.52),curl:.66*h+.39*u-.48*m-.62*g,pad(S,v){const M=v>0?.048:0;if(S){const C=a*Dn(.57,.31,o-.88/n),I=r(-.34+M,.04,.34+.16*a,.86+M),U=r(-.2+.4*C,.28+.24*C,.61,.952+M),W=r(-.33+M,-.045,.01+.13*C,.32+.12*C);return{y:(.229+.175*a)*I+.043*W,z:(.328+v*.032)*U+.05*W,roll:.55*W-.164*U}}const E=r(.21+M,.57,.74,1.27+M);return{y:.225*r(0,.185,.48,1.27+M)+.118*E,z:-.25*_+.17*E,roll:.65*_+.31*E}}}}function Mv(i){const{u:e,intensity:t}=i.defense,n=Dn(0,.12,e)*Dn(.91,.41,e)*(.45+.55*t),o=Dn(.47,.025,i.sit+i.lie+i.walk+i.stretch+i.motion.waking+i.crouch),s=Dn(0,.22,e)*Dn(.98,.48,e)*o,r=Dn(.5,.84,t),a=Dn(.09,.36,e)*Dn(.87,.47,e)*o*r,l=Dn(.03,.16,e)*Dn(.32,.16,e)*o*r,c=s*(.68+.32*t)*(1-.83*r),h=-.99*a,u=.067*c-.077*l-.045*a,f=-.078*a-.041*l,d=u-.946*Math.sin(h)-.051*c,m=f+.946*(Math.cos(h)-1)-.059*c;return{focus:n,brace:s,fold:.76*n,hipY:u,chestY:d,hipZ:f,chestZ:m,pitch:h,arch:.21*c+.06*a,hipPitch:-.24*c-.59*a,chestPitch:.24*c-1.04*a,headY:d-.113*c+.027*a+.029*n,headZ:m-.046*c-.125*a-.019*n,gaze:.12+.19*a,tail:.94-.74*a,curl:-.76,pad(g,x){if(g)return{y:d*a+(.196+.042*x)*a+.93*a*(1-a),z:m+.355*a+.059*x*a+.059*c+.041*l,roll:.42*a}}}}const{min:ua,max:ao,sqrt:fa,sin:lf,cos:hf,abs:Aa}=Math,jo=2.53;function E_(i,e,t,n){const o=i.brain.s,s=o.pos,r=[hf(o.heading),lf(o.heading)];for(const l of n)l.x0-s.x>jo||s.x-l.x1>jo||l.z0-s.z>jo||s.z-l.z1>jo||l.height<=(o.elevation||0)+.08||r.push(l.x0-s.x,l.z0-s.z,l.x1-s.x,l.z1-s.z,(l.height??20)-(o.elevation||0),0);function a(l,c,h){const u=l.x-s.x,f=l.z-s.z;u*u+f*f<(jo+c)**2&&r.push(u,f,u,f,h,c)}o.elevation||a(t,.54,1.35);for(const l of e){if(l===i||Aa(l.brain.s.elevation-o.elevation)>1.55)continue;const{pos:c,heading:h}=l.brain.s;if(Aa(c.x-s.x)>3.73||Aa(c.z-s.z)>3.73)continue;const u=.4*lf(h),f=.4*hf(h);a({x:c.x-u,z:c.z-f},.42,1.24),a({x:c.x+u,z:c.z+f},.43,1.44)}return r.length>2?r:null}function Sv(i,e,t,n){const o=i.tailBounds,s=o[0],r=o[1],a=s*e.x+r*e.z,l=s*e.z-r*e.x;let c=s*t.x+r*t.z,h=s*t.z-r*t.x,u=!1;for(let f=2;f<o.length;f+=6){if(e.y+.727>o[f+4]+.1)continue;const d=a-ua(o[f+2],ao(o[f],a)),m=l-ua(o[f+3],ao(o[f+1],l)),g=o[f+5]+.098,x=d*d+m*m;if(x>=(g+.31)**2||x<1e-10)continue;const p=fa(x),_=d/p,y=m/p,b=ao(0,p-g),T=-(c*_+h*y),w=ua(b/n,fa(b/.31));if(T<=w)continue;const A=h*_-c*y,R=fa(ao(0,1-w*w)),S=(1-i.sit)*ao(0,1-3*Aa(A)),v=ua(R,t.y+S*(T-w)),M=(A<0?-1:1)*fa(ao(0,R*R-v*v));c=-_*w-y*M,h=-y*w+_*M,t.y=v,u=!0}u&&(t.x=c*s-h*r,t.z=h*s+c*r)}const{min:Tv,max:Ev}=Math;function Fd(i,e){const t=i.attributes.position.count,n=i.attributes.position.array;let o=i.index.array;const s=Array.from(n),r=[];for(let c=0;c<2;c++){let d=function(g,x){const p=g*3,_=x*3;if(!e(s,p,_,c))return 0;const y=Tv(g,x)*f+Ev(g,x);if(u.has(y))return u.get(y);const b=s.length/3;u.set(y,b),r.push(g,x);for(let T=0;T<3;T++)s.push(.5*(s[p+T]+s[_+T]));return b},m=function(g,x,p,_,y){y?h.push(g,_,p,_,y,p,_,x,y):h.push(g,_,p,_,x,p)};const h=[],u=new Map,f=s.length/3;for(let g=0;g<o.length;g+=3){const x=o[g],p=o[g+1],_=o[g+2],y=d(x,p),b=d(p,_),T=d(_,x);y&&b&&T?h.push(x,y,T,y,p,b,T,b,_,y,b,T):y&&!T?m(x,p,_,y,b):b&&!y?m(p,_,x,b,T):T&&!b?m(_,x,p,T,y):h.push(x,p,_)}o=h}const a=s.length/3;function l(c,h){for(let u=0;u<r.length;u+=2){const f=h*r[u],d=h*r[u+1],m=(t+u/2)*h;for(let g=0;g<h;g++)c[m+g]=.5*(c[f+g]+c[d+g])}}for(const[c,h]of Object.entries(i.attributes)){const u=h.itemSize,f=new Float32Array(a*u);f.set(h.array),l(f,u),i.setAttribute(c,new St(f,u))}return i.setIndex(o),c=>{const h=new Uint8Array(a);return h.set(c),l(h,1),h}}const{abs:es,exp:Av,min:kd,max:Hl}=Math;function xi(i,e,t){const n=kd(1,Hl(0,(t-i)/(e-i)));return n*n*(3-2*n)}const Od=i=>i-(i>0?.537:-.405);function Rv(i,e,t,n){const o=.5*(i[e+1]+i[t+1]);if(o>-.584||Od(.5*(i[e+2]+i[t+2]))<.022||es(i[e]-i[t])<.004&&es(i[e+1]-i[t+1])<.009&&es(i[e+2]-i[t+2])<.009)return!1;if(n){const s=es(.5*(i[e]+i[t]));if(o<-.707||es(s-(i[e+2]>0?.136:.145))>.054||es(i[e]-i[t])<.0048)return!1}return!0}function Cv(i){const e=Fd(i,Rv),{position:t,normal:n}=i.attributes,o=[[],[],[],[]];for(let a=0;a<t.count;a++){const l=t.getX(a),c=t.getY(a),h=t.getZ(a),u=Od(h),f=h>0,d=Math.sign(l),m=xi(.009,.072,u)*xi(-.581,-.644,c);if(!m)continue;const g=xi(.028,.094,u),x=(es(l)-(f?.136:.145)+.0025*g)/(.0285+.009*g),p=x-kd(1,Hl(-1,Math.round(x))),_=Av(-36*p*p),y=(1-_)*xi(2.06,1.53,es(x)),b=xi(1.51,.68,es(x+.09)),T=.9-.12*x,w=xi(-.661,-.617,c)*xi(.102,.06,u),A=xi(-.69,-.628,c),R=xi(-.672,-.709,c),S={i:a,weight:m,crease:_,dome:y,top:A,bias:T,x:d*(x-.096*Math.sin(2*Math.PI*x)),y:(.003*y*T-.007*_-.009*g)*A+.003*R*_+.003*y*w,z:(.005*y*T+.011*b-.006*_)*(.34+.66*g),tilt:-d*p*_*4.4,curl:(.72+b*.28)*g,roll:g*(.5*b-.21*x)};o[(l>0?2:0)+(f?0:1)].push(S)}function s(a){const l=e(a);for(const c of o)for(const h of c)l[h.i]*=1-.47*h.crease*h.weight;return l}function r(a,l,c,h){const u=t.array,f=n.array;for(let d=0;d<4;d++){const m=l[d],g=m.foot,x=g.m.elements,p=xi(.067,.002,g.pos.y-g.p.y),_=a.motion.paws[d].extend*p,y=p*(1-p)*4,b=p*(m.fore?1-a.lie*.51:1-.58*(a.sit+a.lie)),T=m.fore?a.motion.seatLoad*m.side*a.sit*p:0,w=.0022*b+.008*_-.004*(1-p)+.0024*T,A=m.fore?a.lie*xi(-.17,-.62,m.side*x[8])*(1-a.sleep):0,R=.38*A*m.side,S=Math.cos(R)-1,v=Math.sin(R),{reach:M,press:E,curl:L}=m.knead;for(const C of o[d]){const I=C.i,U=I*3,W=I*4,H=C.weight,k=A*C.top*(.018*C.dome-.004*C.crease),q=H*C.x*(w+.003*A+.008*M+.004*E-.004*L),ee=H*(C.y+k-.011*(1-p)*C.curl-.006*b-.0021*T+.002*_*C.dome-.013*y*C.roll+(.013*M-.018*L)*C.curl-.006*E),j=H*(C.z-.008*(1-p)*C.curl+.005*_*C.dome+(.019*M+.009*E-.026*L)*C.curl*C.bias),Y=u[U]-g.pos.x,le=u[U+2]-g.pos.z;c[W]=u[U]+=x[0]*q+x[4]*ee+x[8]*j+H*(S*Y+v*le),c[W+1]=u[U+1]=Hl(-.714,u[U+1]+x[1]*q+x[5]*ee+x[9]*j),c[W+2]=u[U+2]+=x[2]*q+x[6]*ee+x[10]*j+H*(S*le-v*Y);const xe=C.tilt*H,Z=f[U]+x[0]*xe+H*(S*f[U]+v*f[U+2]),J=f[U+1]+x[1]*xe,fe=f[U+2]+x[2]*xe+H*(S*f[U+2]-v*f[U]),de=1/Math.sqrt(Z*Z+J*J+fe*fe+1e-14);c[W+h]=f[U]=Z*de,c[W+h+1]=f[U+1]=J*de,c[W+h+2]=f[U+2]=fe*de}}}return{toeOcclusion:s,articulate:r}}const{abs:fn,exp:Pv,max:Lv,min:Iv,sign:Dv}=Math;function re(i,e,t){const n=Lv(0,Iv(1,(t-i)/(e-i)));return n*n*(3-2*n)}const me=(i,e)=>Pv(-((i/e)**2));function Uv(i,e,t){const n=fn(i),o=me(n-.018,.013)*me(e-.39,.01),s=.378+.009*re(.004,.022,n),r=me(e-s,.009)*me(n,.033),a=me(e-.387-.23*n,.0064)*me(n-.02,.018),l=e-.379-.496*(n-.014)+.003*me(n-.014,.003),c=me(n-.015,.0063)*me(e-.38,.0054),h=me(l,.0019)*re(.009,.014,n)*re(.032,.021,n),u=me(n,.0019+.001*re(.35,.396,e))*me(e-.364,.028),f=me(e-.413,.019)*me(i,.041),d=me(e-.382,.013)*me(n,.014),m=me(e-.371,.007)*me(n-.014,.007),g=.976-.018*(i/.032)**2+.0042*r+.0032*a+.0013*o-.0026*u+.0059*d-.0041*m,x=re(.037,.025,n)*re(.352,.374,e)*re(.417,.397,e);return t+(g-t)*x-.0075*f-.007*c-.0039*h}function zv(i){for(let e=0;e<i.count;e++){const t=i.getX(e),n=i.getY(e),o=i.getZ(e);if(n<.22||o<.42)continue;const s=fn(t),r=Dv(t),a=re(.076,.18,s)*re(.488,.71,o),l=me(n-.414+.21*(o-.795),.057),c=me(n-.503,.071)*me(o-.761,.126),h=me(n-.364,.068)*me(o-.728,.103),u=me(n-.328,.046)*me(o-.708,.103),f=me(n-.544,.043)*me(o-.715,.094),d=a*(.014*l+.016*c+.015*h-.003*u+.001*f),m=me(s-.075,.074)*me(n-.522-.045*s,.034)*re(.704,.84,o),g=me(s,.041)*me(n-.481,.047)*re(.787,.854,o),x=me(s,.029)*me(n-.441,.031)*re(.814,.917,o),p=me(s-.052,.033)*me(n-.366,.029)*re(.86,.923,o),_=me(n-.401+.19*(s-.082),.017)*me(s-.093,.045)*re(.784,.881,o),y=me(n-.31,.032)*re(.108,.034,s)*re(.79,.91,o),b=me(n-.333+.117*s,.008)*me(s-.045,.047)*re(.86,.916,o),T=re(.572,.726,n)*re(.084,.148,s),w=me(s-.199,.038)*re(.633,.712,n),A=me(o-.755,.083)*me(n-.58,.084)*re(.13,.18,s),R=me(s-.087,.035)*me(n-.366,.042)*re(.784,.875,o),S=me(n-.327,.08)*me(o-.763,.116)*re(.082,.193,s);let v=t+r*(.009*R-.006*S-.004*a*l+d+.003*m+(-.002+.002*r)*T-.003*A),M=n+.002*S+.004*a*l+.003*m+.006*p+.005*y+(-.008+.003*r)*T+.002*w,E=o+.004*m-.006*g-.008*x+.001*p-.006*_-.005*y-.0021*b;if(E+=.012*R-.006*p+.0028*y+.011*a*l*re(.671,.817,o)+.011*T,M>.506&&s>.083){const at=re(.518,.624,M)*re(.087,.155,s),_t=M-.592+.47*(s-.209)-.003*r,wt=me(s-.214-.07*(M-.616),.014),gn=me(s-.188-.21*(M-.625),.039),Jt=me(_t,.0057)-.62*me(_t+.009,.0054),Tn=re(.647,.693,E)*re(.82,.741,E),En=me(M-.581,.038)*re(.17,.209,s),Xn=s-.148-.54*(M-.599),fi=me(Xn+.009,.013)*me(E-.747,.04);v+=r*(at*(.16*(s-.196)+.006*wt-.006*fi)-.004*En*Jt),E+=Tn*re(.516,.565,M)*(.007*Jt*wt-.011*gn*me(M-.595,.036)+.007*fi+.0028*wt+.004*me(Xn-.025,.006)*me(M-.65,.037)),M+=.005*at-.009*En+.002*r*wt*at}const L=re(.105,.193,s)*re(.53,.702,o)*re(.894,.815,o);v+=r*L*(-.012*me(n-.432,.054)+.003*me(n-.365,.048)),E-=.006*me(n-.431,.034)*me(s-.166,.047)*re(.748,.814,o);const C=re(.356,.293,n)*re(.783,.875,o);if(E-=.011*C,M+=.005*C,E-=.005*me(n-.553,.068)*re(.149,.051,s)*re(.744,.856,o),o>.914&&s<.066&&n>.32&&n<.44&&(E=Uv(v,M,E)),n<.445&&o>.766){const at=Math.hypot(v*1.09,E-.789),_t=.157+.016*me(n-.367,.033)-.019*me(n-.321,.021),gn=1+.85*(re(.033,.081,s)*re(.144,.102,s)*re(.79,.881,o)*re(.327,.351,n)*re(.424,.373,n))*(_t/at-1);v*=gn,E=.789+(E-.789)*gn;const Jt=_i(s),Tn=me(M-Jt,.005)*re(.086,.049,s)*re(.872,.925,o),En=me(v,.004)*me(M-.355,.017)*re(.909,.947,o);E-=.003*Tn+.0027*En,E+=.002*me(s-.026,.021)*me(M-.348,.012)*re(.907,.944,o),M+=.0028*me(M-.319,.018)*re(.099,.031,s)*re(.841,.914,o)}const I=re(.813,.944,E),U=I*re(.052,.024,s)*re(.348,.384,M)*re(.451,.413,M),W=me(M-.316,.03)*re(.108,.031,s)*re(.783,.907,E),H=me(M-.36,.041)*me(s-.061,.032)*re(.806,.894,E);E+=.011*W-I*(.004+.009*re(.331,.377,M))+.004*H,v=v*(1-.099*U)+r*.004*H;const k=me(M-.273,.055)*re(.581,.708,E)*re(.911,.81,E),q=re(.751,.848,E)*re(.12,.05,s)*me(M-.299,.025);M-=.001*k+.005*q,E+=.006*q+.004*k,v+=.007*r*k*re(.038,.139,s);const ee=re(.062,.168,s)*re(.573,.748,o)*me(n-.356,.072);v-=r*.003*ee,E-=.004*ee*re(.68,.824,o);const j=me(s-.033,.026)*me(n-.366,.026)*re(.886,.932,o);if(E+=.002*j,M+=.006*me(M-.336,.026)*me(s-.073,.046)*re(.831,.921,E),E>.733&&M>.304&&M<.45){const at=Math.atan2(fn(v),E-.762),_t=re(.315,.536,at)*re(1.59,1.235,at)*re(.304,.344,M)*re(.45,.4,M)*re(.737,.824,E),wt=re(.245,1.17,at),gn=me(M-.368,.038),Jt=.16+.022*gn-.011*re(.35,.321,M),Tn=.15+.042*re(.326,.466,M),En=Jt*(1-wt)+Tn*wt+.002*me(at-.61,.23)*gn,Xn=Math.hypot(v,E-.762),fi=.955*_t*(En/Xn-1);v+=fi*v,E+=fi*(E-.762)}const Y=re(.024,.087,s)*re(.174,.118,s)*me(M-.324,.035)*re(.745,.873,E);M-=.005*Y,E+=.006*Y;const le=re(.792,.966,E)*re(.122,.045,s);E+=le*(.005*me(M-.305,.032)-.0038*me(M-.396,.038)),M-=.0036*me(M-.389,.038)*le,v+=r*(.006*me(M-.369,.043)*me(E-.791,.058)-.004*me(M-.495,.06)*me(E-.747,.081))*re(.088,.176,s),E+=.0055*me(M-.377,.053)*me(s-.125,.041)*re(.744,.831,E);const xe=re(.672,.746,M)*re(.12,.183,s),Z=.221+.11*(M-.715);v+=r*(.303*(Z-fn(v))-.003)*xe,M+=xe*(.006-.003*r+.006*me(s-.215,.024)),E-=xe*(.006+.28*(E-.75));const J=re(.21,.266,n)*re(.353,.29,M)*re(.634,.801,E)*re(.923,.844,E),fe=me(M-.269-.15*s,.04)*J;E-=.012*fe,v-=.008*r*fe*re(.017,.144,s);const de=me(M-.311,.032)*re(.795,.881,E)*re(.139,.054,s);M-=.0035*de,E+=.0024*de,v+=r*.005*de*re(.023,.067,s);const N=me(s-.048,.036)*me(M-.36,.026)*re(.85,.928,E),F=me(s-.09,.04)*me(M-.381,.03)*re(.82,.905,E);E+=.0078*N-.0086*F,M+=.0026*N,v+=r*.003*N;const B=me(M-.405,.051)*re(.087,.184,s)*re(.625,.796,E);v+=r*.004*B;const K=re(.789,.855,E)*re(.411,.457,M)*re(.599,.548,M),z=.887-.37*(M-.48)+.005*me(M-.463,.03)+.009*me(M-.545,.034)-.009*(s/.071)**2;E+=(z-E)*K*re(.065,.021,s)*.78;const ce=re(.127,.188,s)*re(.533,.654,E)*re(.831,.69,E),ae=me(M-.327+.15*(E-.728),.034);v+=r*ce*(.005*me(M-.39,.05)-.009*ae);const ye=re(.215,.284,n)*re(.357,.302,n)*re(.658,.797,E)*re(.92,.843,E);M-=.0038*ye,E-=.003*ye*me(M-.263,.033);const oe=re(.893,.954,E)*me(M-.387,.019)*me(v,.035);if(E+=.0135*oe,E-=.0031*me(M-.358,.013)*re(.887,.947,E)*re(.085,.02,s),M>.513&&s>.095){const at=fn(v),_t=M-.615,wt=re(.562,.605,E)*re(.83,.747,E)*re(.513,.572,M)*re(.735,.698,M),gn=wt*re(.109,.156,at)*re(.245,.224,at),Jt=.217+.124*_t+.005*me(_t+.011,.009),Tn=M-.594+.54*(at-.193)-.002*r-.002*Math.sin(76*at),En=me(Tn,.0064)*re(.143,.188,at),Xn=me(Tn+.011,.0045)*re(.169,.197,at),fi=at-.167-.302*_t+.006*Math.sin(71*_t+1.5*r),Pr=me(fi,.0067)*re(.58,.627,M)*re(.68,.639,M),Ja=me(fi-.66*(M-.623),.0057)*me(M-.646,.029),Hs=me(at-.186-.15*_t,.027)*me(M-.581,.016);E+=gn*(.0091*En-.0042*Xn-.0068*Hs+.0058*Pr+.0039*Ja),E+=wt*re(.178,.214,at)*(.008*me(at-Jt,.0068)-.004*me(at-Jt+.009,.006)),v+=r*wt*re(.115,.202,at)*(.005*re(.638,.71,M)-.004*me(Tn+.009,.011))}if(E>.784&&M>.291&&M<.441){const at=Math.atan2(fn(v),E-.767),_t=re(.039,.42,at)*re(1.28,.71,at),wt=re(.797,.878,E)*re(.291,.32,M)*re(.441,.399,M),gn=M-.362+.004*Math.sin(at*6.5),Jt=Math.hypot((at-.244)/.488,gn/.034),Tn=.0028*me(Jt,1.06)-.0022*me(Jt-1.12,.45),En=.0017*me(M-.338-.019*re(.46,.76,at),.008),Xn=(Tn-En)*wt*_t;v+=r*Math.sin(at)*Xn,E+=Math.cos(at)*Xn}const X=re(.107,.185,s)*re(.533,.703,E)*re(.91,.836,E),ne=me(M-.368+.115*(E-.729),.082),pe=me(M-.502,.058);v+=r*X*(.008*pe-.003*ne),M+=.0037*ne*X;const D=re(.603,.718,E)*re(.904,.829,E)*re(.148,.066,s);M+=.0058*D*re(.539,.607,M)*me(v,.068),E+=.0045*re(.815,.888,E)*me(M-.448,.03)*me(s-.026,.034);const P=re(.528,.636,M)*re(.07,.149,s)*re(.53,.644,E),G=re(.63,.708,M),he=me(M-.665,.052),ge=me(M-.602,.038),Q=fn(v)-.183-.255*(M-.61),Ae=me(Q,.037)*me(M-.619+.19*Q,.044),Se=me(Q-.048,.014),Ie=me(Q+.034,.013)*me(M-.638,.051),Re=me(M-.606+.49*Q-.004*r,.008)*me(Q-.005,.035),we=re(.541,.618,M)*re(.598,.661,E),ue=(.0049-.002*r)*G+.0097*he*Math.tanh((s-.192)/.044);v+=r*P*(ue-.004*ge-.0027*Se+.0042*Ie),E+=P*(.003*G-.009*he*re(.192,.238,s))+we*(.008*Ie+.011*Se-.021*Ae+.009*Re),M+=P*(.002*G+.0048*he*re(.166,.213,s)-.0042*ge),M-=P*(.003+.005*r)*G;const Fe=re(.617,.701,M)*re(.206,.146,s);M+=.014*Fe*P,v-=r*.008*P*G*re(.192,.251,s),M+=.006*re(.511,.614,M)*me(s-.092,.054)*me(E-.692,.083);const Ce=fn(v),Pe=re(.83,.923,E),qe=M-_i(Ce),$=me(qe-.023,.021)*re(-.001,.009,qe)*re(.394,.375,M),De=.0024*me(Ce-.041,.036)-.0053*me(Ce,.017)-.0034*me(Ce-.08,.035),Ne=re(.001,-.024,qe)*re(.254,.305,M)*re(.12,.035,Ce);E+=Pe*($*De-.0081*Ne),v+=r*Pe*$*(.0028*me(Ce-.037,.016)-.0031*me(Ce-.089,.018)),M+=Pe*$*.0058*me(Ce-.075,.021);const Ue=re(.687,.787,E)*re(.952,.876,E)*me(Ce-.135,.058);v+=r*.0098*Ue*me(M-.342,.054),E+=.009*Ue*me(M-.375,.069),E+=Pe*me(Ce,.034)*(.0048*me(M-.372,.012)-.0053*me(M-.403,.015));const Te=me(M-.554+.063*(Ce-.071),.059)*re(.671,.811,E);E+=Te*(.0042*me(Ce-.077,.064)-.001*me(Ce,.037)),E+=re(.753,.878,E)*re(.065,.02,Ce)*(.0092*me(M-.481,.04)+.0043*me(M-.423,.022));const _e=re(.718,.829,E)*re(.983,.913,E)*re(.143,.052,Ce);M-=.004*_e*me(M-.294,.041),E+=.006*me(M-.313,.042)*re(.763,.909,E)*re(.117,.048,Ce);const Oe=re(.056,.129,Ce)*re(.578,.736,E),Xe=me(M-.339+.072*(E-.764),.052);M-=.009*Xe*Oe,E+=.009*Xe*Oe*re(.65,.782,E)*re(.934,.83,E);const Qe=re(.215,.289,M)*re(.369,.317,M)*re(.658,.808,E);M+=Qe*(.002+.0015*me(Ce,.089)),E+=Qe*(.0025*me(E-.823,.048)-.0041*re(.85,.921,E));const nt=re(.014,.053,Ce)*re(.124,.065,Ce)*re(.818,.913,E),je=me(M-.357-.075*Ce,.028)*nt;v+=r*.005*je,E-=.0067*je,E-=.0046*me(M-.354,.024)*re(.896,.943,E)*re(.012,.033,Ce);const Rt=M-.304-.139*Ce,hn=re(.7,.826,E)*re(.921,.847,E)*re(.214,.271,M),Ot=re(.331,.305,M)*re(.146,.042,Ce),Nt=me(E-.916,.043)*me(M-.307,.024);M+=hn*(.011*me(Rt+.028,.052)+.005*me(Rt-.006,.041)),E-=hn*.012*me(Rt+.046,.067),M-=Ot*Nt*.0039,E+=Ot*Nt*.0031,v-=r*re(.09,.187,Ce)*me(E-.768,.099)*me(M-.354,.058)*.011;const ft=re(.124,.207,Ce)*me(E-.682,.074),Lt=M+.28*(Ce-.189)+.002*r;v-=r*ft*(.023*me(Lt-.513,.057)+.004*me(Lt-.55,.049)),v+=r*ft*.003*me(Lt-.576,.018);const nn=re(.112,.17,Ce)*re(.612,.682,E)*re(.812,.708,E);E+=nn*(.024*me(Lt-.538,.047)+.011*me(Ce-.158,.037)*me(Lt-.57,.035));const un=re(.128,.193,Ce)*re(.59,.689,E)*re(.796,.717,E);E+=un*(.012*me(Lt-.558,.022)-.014*me(Lt-.59,.025)),M-=.009*un*me(Lt-.558,.065)*re(.157,.217,Ce);const en=re(.569,.757,M)*re(.112,.215,Ce);if(v-=r*.012*en,M+=.009*en,E>.907&&M>.322&&M<.435){const at=fn(v)*1.106,_t=re(.91,.953,E)*re(.423,.405,M)*re(.347,.364,M),wt=M-.3794-.32*(at-.014)+36e-5*r,gn=me(at-.015,.0053)*me(wt,.00385),Jt=me(at-.019,.0103),Tn=me(wt-.005,.0037)-.52*me(wt,.00175);E+=_t*(.0029*Jt*Tn-.0056*gn+.0019*me(wt+.0047,.0026)*me(at-.013,.0065)),E-=_t*.0011*me(at,.0017)*me(M-.376,.014);const En=M-_i(fn(v)),Xn=re(.9,.928,E)*re(.078,.03,at)*re(.36,.35,M);E+=Xn*(.0018*me(En-.006,.0048)-.0019*me(En,.003))}const Tt=re(.089,.19,fn(v))*re(.513,.693,E),Fn=me(M-.379+.077*(E-.738),.069);v-=r*Tt*(.014*Fn+.003*me(M-.457,.04)),M+=Tt*.006*me(M-.338,.046);const ni=re(.78,.904,E)*re(.031,.062,fn(v)),lt=M-.365+.083*(fn(v)-.065);E+=ni*(.0023*me(lt,.03)*me(fn(v)-.062,.04)-.0024*me(lt-.038,.019)*me(fn(v)-.081,.044)),M-=.0045*re(.328,.298,M)*re(.782,.903,E)*re(.1,.056,fn(v));const Ut=fn(v),Ct=E-.734,kn=Math.atan2(Ut,Ct),ui=re(.366,.421,M),ii=re(.39,.879,kn)*re(2.71,1.94,kn),V=re(.302,.352,M)*re(.457+.048*ii,.398+.029*ii,M)*re(.049,.125,Ut)*re(.561,.674,E),be=.192+.0032*ui-.051*re(.419,.29,M)+.0052*me(M-.367,.036)*re(.456,.421,M),Ee=.197-.029*ui-.027*re(.363,.297,M),Me=Math.hypot(Ut/be,Ct/Ee),ve=.85*V*(1/Math.max(.5,Me)-1);v*=1+ve,E+=Ct*ve;const Le=M-.401-.28*(Ut-.115)-.007*r,ze=1-re(.398,.435,M)*re(.182,.146,Ut),ke=re(.013,.099,Ut)*re(.224,.182,Ut)*re(.61,.78,E)*ze,Ge=me(Le,.029),Je=me(Le+.051,.032),et=me(Le+.093,.049),tt=re(.05,.189,Ut);v+=r*ke*tt*(.0046*Ge-.0039*Je-.003*et),E+=ke*(.005*Ge-.004*Je-.002*et)*(1-.73*tt);const st=re(.105,.171,Ut)*re(.604,.721,E)*re(.838,.784,E),vt=M-.414+.133*(E-.774);v+=r*st*(.0071*me(vt,.052)-.005*me(vt-.082,.049));const Pt=re(.815,.892,E)*re(.411,.436,M)*re(.547,.493,M);E+=Pt*.0078*me(Ut,.023)*re(.029,.014,Ut);const $t=re(.541,.649,M)*re(.083,.156,fn(v)),zt=re(.671,.736,M)*re(.105,.173,Ut),ot=fn(v)-.179-.36*(M-.619),qt=M-.586+.24*ot-.003*r,Be=me(ot,.029)*me(qt-.004,.024),pt=me(ot-.049,.018),Ft=me(qt,.0063)*pt,Bt=me(qt+.0094,.0084)*pt,Sn=re(.517,.554,M)*re(.569,.674,E),Et=$t*(.134+.019*r);v+=r*(Et*(.689-E)+.014*$t-.074*zt*(Ut-.209)+Sn*(.008*Bt-.007*Ft)),E+=Et*ot+Sn*(.017*Bt-.012*Ft-.012*Be),M+=$t*(.006+.001*r)-.016*zt*re(.219,.135,Ut)+.003*Bt;const Zt=me(fn(v)-.122,.056);M-=re(.601,.682,M)*re(.06,.119,fn(v))*(.006+.024*Zt),v+=r*.01*zt,i.setXYZ(e,v,M,E)}}function Nv(i){return Fd(i,(e,t,n)=>{const o=(e[t+1]+e[n+1])*.5;if(o<.28||o>.425&&o<.538)return!1;const s=Math.abs(e[t]+e[n])*.5,r=(e[t+2]+e[n+2])*.5,a=o>.538&&s>.104&&r>.6,l=o<.425&&s<.104&&r>.867;return(a||l)&&Math.hypot(e[t]-e[n],e[t+1]-e[n+1],e[t+2]-e[n+2])>(a?.0048:s<.047?.0014:.003)})}function Fv(i,e){const{position:t,normal:n,bindPoint:o}=i.attributes,s=o.array,r=t.count,a=i.index.array,l=new Int32Array(r),c=new Map,h=new Set,u=[],f=[];for(let N=0;N<r;N++){const F=N*3;if(i.attributes.coatSite.getX(N)<0){l[N]=F;continue}const B=Math.round(s[F]*1e5)+","+Math.round(s[F+1]*1e5)+","+Math.round(s[F+2]*1e5);c.has(B)||c.set(B,F),l[N]=c.get(B)}const d=Int32Array.from(a,N=>l[N]);for(let N=0;N<d.length;N++){const F=d[N],B=d[N%3===2?N-2:N+1],K=Math.min(F,B)*r*3+Math.max(F,B);if(h.has(K)||F===B)continue;h.add(K);const te=Math.hypot(s[F]-s[B],s[F+1]-s[B+1],s[F+2]-s[B+2]);u.push(F,B),f.push(te*1.27+6e-4)}const m=new Int32Array(u),g=new Float32Array(f),x=new Float32Array(r*3),p=new Float32Array(r*3);for(let N=0;N<g.length;N++){const F=(g[N]-6e-4)/1.27;x[m[2*N]]+=F,x[m[2*N+1]]+=F}function _(N){p.fill(0);for(let F=0;F<m.length;F+=2){const B=m[F],K=m[F+1],te=N[B]-N[K],z=N[B+1]-N[K+1],ce=N[B+2]-N[K+2],ae=Math.sqrt(te*te+z*z+ce*ce);p[B]+=ae,p[K]+=ae}}function y(){w.fill(0);for(let N=0;N<m.length;N+=2){const F=m[N],B=m[N+1];w[F]+=p[B],w[B]+=p[F]}}function b(N){_(N);for(let F=0;F<E.length;F++){const B=E[F];p[B]=v(.037,.285,1-p[B]/Math.max(.001,x[B]))}y();for(let F=0;F<E.length;F++){const B=E[F];p[B]=.4*p[B]+.6*w[B]/Math.max(1,A[B])}}const T=new Float32Array(r*3),w=new Float32Array(r*3),A=new Float32Array(r*3),R=new Float32Array(r),S=new Float32Array(r);for(const N of m)A[N]++;function v(N,F,B){const K=Math.max(0,Math.min(1,(B-N)/(F-N)));return K*K*(3-2*K)}for(let N=0;N<r;N++){const F=Math.abs(s[3*N]),B=s[3*N+1],K=s[3*N+2],te=v(-.19,-.53,B),z=v(.52,.74,K)*v(.13,.32,B),ce=v(-.485,-.566,K-.042*v(.005,.142,B))*v(.118,.07,F),ae=v(.904,.77,K)*v(.55,.43,B)*v(.118,.184,F),ye=v(.02,.5,K)*v(-.41,.01,B),oe=v(-.53,-.26,K)*v(.48,.07,K),X=v(-.29,-.01,K)*v(.37,.09,K),ne=(.024+.021*oe-.019*X-.012*ye)*(1-te)+.005*te,pe=v(-.343,-.463,K)*v(-.52,-.486,K)*v(-.292,-.104,B)*v(.176,.071,B),D=Math.exp(-(((F-.113)/.097)**2+((B+.021)/.156)**2)),P=Math.exp(-((F/.043)**2));R[N]=pe*(.033*D-.02*P)+((ne*(1-z)+.007*ae*z)*(1-ce)+.004*ce)*v(-.719,-.64,B),S[N]=.91*v(.236,.111,B)*v(-.156,-.022,B)*v(-.556,-.516,K)*v(-.399,-.483,K)*v(.171,.091,F)*v(.001,.045,s[3*N]),R[N]*=1-v(.472,.558,B)*v(.51,.651,K)}const M=[];for(let N=0;N<r;N++)l[N]===3*N&&M.push(N*3);const E=new Int32Array(M);function L(){for(let N=0;N<3;N++){w.fill(0);for(let F=0;F<m.length;F+=2){const B=m[F],K=m[F+1];w[B]+=T[K],w[B+1]+=T[K+1],w[B+2]+=T[K+2],w[K]+=T[B],w[K+1]+=T[B+1],w[K+2]+=T[B+2]}for(let F=0;F<E.length;F++){const B=E[F],K=A[B]*.68,te=w[B]+K*T[B],z=w[B+1]+K*T[B+1],ce=w[B+2]+K*T[B+2],ae=1/Math.sqrt(te*te+z*z+ce*ce+1e-20);T[B]=te*ae,T[B+1]=z*ae,T[B+2]=ce*ae}}}const C=[],I=new Map;for(const N of E){const F=s[N+1],B=s[N+2];if(F<-.707||F>.506||B<-.738||B>.771)continue;const K=v(-.63,-.543,F)*v(.24,.086,F),te=K*v(.122,.325,B)*v(.716,.632,B),z=v(.103,.184,Math.abs(s[N]))*v(-.279,-.103,F)*v(.26,.132,F)*v(-.182,-.012,B)*v(.431,.254,B),ce=K*v(.073,-.094,B)*v(-.536,-.44,B)+.106*v(-.738,-.642,B)*v(-.493,-.57,B),ae=v(.156,.264,F)*v(.506,.417,F)*v(.191,.39,B)*v(.693,.589,B),ye=v(-.063,.028,F)*v(.284,.174,F)*v(.427,.597,B)*v(.771,.709,B),oe=K*v(-.557,-.425,B)*v(.718,.624,B)*v(-.521,-.347,F),X=v(-.483,-.61,F)*v(-.707,-.657,F)*(B>.09?v(.54,.473,B):v(-.401,-.472,B));if(te+ce+ae+ye+oe+X+z>0){const ne=[];I.set(N,ne);const pe=te*v(-.074,-.184,F)*v(-.392,-.254,F)*v(.654,.502,B),D={k:N,ribs:z,fore:te,rear:ce,nape:ae,collar:ye,moving:oe,cuff:X,elbow:pe,ring:ne,mix:0};C.push(D)}}for(let N=0;N<m.length;N+=2){const F=m[N],B=m[N+1];I.get(F)?.push(B),I.get(B)?.push(F)}const U=kl(t.array,C),W=[],H=[];for(const{k:N,cuff:F}of C){const B=Math.abs(s[N]),K=s[N+1],te=s[N+2],z=s[N]>0?1:-1;if(te>.09){const ce=v(.291,.409,te)*v(-.246,-.368,K)*v(-.634,-.578,K),ae=v(-.252,-.323,K)*v(-.432,-.341,K)*v(.409,.531,te),ye=v(.103,.211,B)*v(.312,.478,te)*v(.717,.568,te)*v(.149,-.035,K)*v(-.251,-.124,K),oe=v(.026,.126,B)*v(.278,.187,B)*v(.469,.626,te)*v(.763,.693,te),X=v(.147,-.021,K)*v(-.234,-.104,K),ne=v(.077,.203,B),pe=v(-.17,-.256,K),D=v(-.46,-.32,K),P=v(.26,.433,te),G=v(.237,.362,te),he=v(.53,.396,te),ge=v(-.034,-.152,K),Q=v(-.292,-.218,K);(F||ce||ae||ye||oe*X||ne*pe*D*P||G*he*ge*Q)&&W.push({k:N,x:B,side:z,cuff:F,wrist:ce,fold:ae,drape:ye,roll:oe,hinge:X,crook:ne,arm:pe,pit:D,tip:P,chest:G,back:he,upper:ge,lower:Q,elbow:v(-.531,-.373,K),lean:.057-.018*v(.522,.614,te),reach:v(.52,.373,te),taper:v(-.336,-.505,K)})}else{const ce=(1-i.attributes.coatSite.getX(N/3))*v(-.235,-.408,te)*v(-.27,-.103,K)*v(.113,-.006,K),ae=v(-.001,-.16,te)*v(-.56,-.461,te)*v(.044,.175,B),ye=v(-.331,-.162,K)*v(.077,-.042,K),oe=v(-.092,-.152,te)*v(-.309,-.217,te)*v(-.34,-.244,K)*v(-.066,-.134,K),X=v(.051,.117,B)*v(.18,.128,B)*v(-.413,-.49,te),ne=v(.006,.049,B)*v(.139,.077,B)*v(-.082,-.267,te)*v(-.529,-.44,te),pe=v(-.173,-.259,K)*v(-.424,-.343,K);(F||ce||ae||oe||X||ne*pe)&&H.push({k:N,x:B,side:z,cuff:F,seat:ce,skirt:ae,glute:ye,lap:oe,hollow:X,inner:ne,shin:pe,edge:v(.25,.139,B),leg:v(-.391,-.244,K),knee:2*v(-.243,-.146,K)-1,rim:v(-.328,-.159,te),hip:v(-.13,-.016,K)})}}function k(N,F){const B=v(.054,.582,F.lie+.74*F.stretch),K=Q=>v(.523,.391,Q.bones[0].pos.y-Q.bones[2].pos.y),te=Math.max(v(.054,.566,F.lie+F.sit),K(e[1]),K(e[3])),z=v(.59,.996,F.lie+F.sit),ce=v(.19,.96,F.stretch),ae=v(.3,.96,F.sleep),ye=v(.008,.956,F.walk),oe=v(.24,.76,F.sit)*(1-v(.895,.998,F.sit)),X=v(.21,.78,F.crouch)*Math.max(K(e[0]),K(e[2])),ne=ye+v(.003,.218,F.motion.bow)+.687*oe+X,pe=1-v(.016,.56,F.lie+F.stretch+F.motion.waking),D=pe*v(.057,.615,F.sit),P=B||te||ne;for(const Q of C){const Ae=Q.fore*B+Q.rear*te+Q.nape*ce+Q.collar*ae+Q.moving*ne+Q.ribs*D+.58*Q.cuff*z+Q.elbow*pe;Q.mix=P||Q.elbow?.66*Math.min(1,Ae):0}if(U(16),!B&&!te)return;const G=v(.26,1,F.lie),he=v(.71,.995,F.lie)*(1-v(.024,.623,F.sleep))*(1-v(.006,.47,F.knead)),ge=.024*G+.141*ce*(1-ce);if(ge||ae)for(const Q of W){const{k:Ae,side:Se,x:Ie}=Q,Re=v(-.457,-.665,N[Ae+1]),we=Q.cuff*G;N[Ae+1]-=we*v(-.578,-.666,N[Ae+1])*.038,N[Ae]+=Se*we*(Ie-.14)*.099;const ue=v(-.552,-.662,N[Ae+1]);N[Ae+1]-=ge*Q.fold;const Fe=G*Q.drape,Ce=Se===F.motion.restSide;N[Ae]+=Se*Fe*(Ce?.001:.022),N[Ae+1]-=Fe*(Ce?.015:Q.lean),Ce&&he&&(N[Ae+1]-=.031*he*Q.roll*Q.hinge);const Pe=G*Q.crook*Q.arm*Q.pit*Q.tip;N[Ae]-=Se*Pe*(Ce?.006:.008),N[Ae+2]+=Pe*.015*Q.reach,N[Ae+1]-=Pe*.012,N[Ae+1]-=.013*ae*Q.chest*Q.back*Q.upper*Q.lower,N[Ae+1]-=Re*(Q.wrist*G*(.033*ue+.026*Q.elbow)),N[Ae]+=Se*Q.wrist*G*(Ie-.138)*.26*Q.taper}for(const Q of H){const{k:Ae,side:Se,x:Ie,skirt:Re}=Q;if(z||G||ae){const ue=v(-.457,-.665,N[Ae+1]),Fe=Q.cuff*z;N[Ae+1]-=Fe*v(-.578,-.666,N[Ae+1])*.045,N[Ae]+=Se*Fe*(Ie-.14)*.099;const Ce=e[Se>0?3:1].bones[2].pos,Pe=v(.011,-.097,N[Ae+2]-Ce.z);N[Ae+1]-=ue*(Q.seat*z*Pe*Q.edge*(.078-.038*G));const qe=v(-.268,-.548,N[Ae+1])*Q.leg,$=v(.008,.074,Se*(N[Ae]-Ce.x)),De=v(-.82,.68,Se*F.motion.settle),Ne=v(.085,.151,Se*(N[Ae]-Ce.x));N[Ae]+=(.016*G+.009*ae)*Se*Q.glute*Re*$*Q.rim,N[Ae+1]-=qe*z*Re*((.031+.039*De)*G*$+(.021+.061*G)*Ne);const Ue=v(.276,.377,Se*N[Ae])*v(-.469,-.636,N[Ae+1]);N[Ae]-=Se*G*Ue*Re*.021}N[Ae+2]+=(.011*ae+.004*G)*Q.lap*Q.knee,N[Ae+2]+=G*Q.hollow*Q.hip*.019;const we=v(.32,.85,Se*F.motion.settle);N[Ae]+=Se*te*(.036*(1-z)+z*(.012+.018*G+.022*we))*Q.shin*Q.inner}}const q=32,ee=new Uint8Array(Math.ceil(g.length/q)),j=Array.from({length:r},()=>[]);for(let N=0;N<m.length;N++){const F=j[m[N]/3],B=Math.floor(N/(2*q));(!F.length||F[F.length-1]!==B)&&F.push(B)}const Y=new Int32Array(r*3),le=new Int32Array(m.length);for(let N=0,F=0;N<r;N++)Y[N*3]=F,le.set(j[N],F),Y[N*3+1]=F+=j[N].length;function xe(N){ee.fill(1);for(let F=0;F<6;F++){const B=F%2?-1:1;for(let K=B>0?0:ee.length-1;K>=0&&K<ee.length;K+=B){if(!ee[K])continue;ee[K]=0;const te=K*q,z=Math.min(g.length,te+q);for(let ce=B>0?te:z-1;ce>=te&&ce<z;ce+=B){const ae=m[ce*2],ye=m[ce*2+1],oe=N[ae]-N[ye],X=N[ae+1]-N[ye+1],ne=N[ae+2]-N[ye+2],pe=oe*oe+X*X+ne*ne,D=g[ce];if(pe<=D*D)continue;const P=.49*(1-D/Math.sqrt(pe));N[ae]-=oe*P,N[ae+1]-=X*P,N[ae+2]-=ne*P,N[ye]+=oe*P,N[ye+1]+=X*P,N[ye+2]+=ne*P;for(let G=Y[ae],he=Y[ae+1];G<he;G++)ee[le[G]]=1;for(let G=Y[ye],he=Y[ye+1];G<he;G++)ee[le[G]]=1}}}}function Z(N){T.fill(0);for(let F=0;F<d.length;F+=3){const B=d[F],K=d[F+1],te=d[F+2],z=N[K]-N[B],ce=N[K+1]-N[B+1],ae=N[K+2]-N[B+2],ye=N[te]-N[B],oe=N[te+1]-N[B+1],X=N[te+2]-N[B+2],ne=ce*X-ae*oe,pe=ae*ye-z*X,D=z*oe-ce*ye;T[B]+=ne,T[B+1]+=pe,T[B+2]+=D,T[K]+=ne,T[K+1]+=pe,T[K+2]+=D,T[te]+=ne,T[te+1]+=pe,T[te+2]+=D}}function J(){for(let N=0;N<E.length;N++){const F=E[N],B=T[F],K=T[F+1],te=T[F+2],z=1/Math.sqrt(B*B+K*K+te*te+1e-20);T[F]=B*z,T[F+1]=K*z,T[F+2]=te*z}}function fe(N,F){const B=v(.06,.51,F.sit+F.lie);for(let K=0;K<E.length;K++){const te=E[K],z=R[te/3]*(1-B*S[te/3])*(1-.53*p[te]*v(.208,.015,s[te+1]));N[te]+=T[te]*z,N[te+1]=Math.max(-.714,N[te+1]+T[te+1]*z),N[te+2]+=T[te+2]*z}}function de(N,F,B,K){for(let te=0;te<r;te++){const z=te*3,ce=l[te],ae=te*4;B[ae]=N[z]=N[ce],B[ae+1]=N[z+1]=N[ce+1],B[ae+2]=N[z+2]=N[ce+2],B[ae+K+3]=p[ce],B[ae+K]=F[z]=T[ce],B[ae+K+1]=F[z+1]=T[ce+1],B[ae+K+2]=F[z+2]=T[ce+2]}}return function(F,B,K,te){const z=t.array;xe(z),k(z,te),K(),b(z),Z(z),J(),L(),fe(z,te),de(z,n.array,F,B)}}function kv(i){const e=i.attributes.position,t=i.index.array,n=new Map,o=[],s=new Map,r=[];for(let l=0;l<e.count;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=[c,h,u].map(d=>Math.round(d*1e5)).join("/");if(!n.has(f)){n.set(f,l);const d=Math.hypot((c-.109)/.042,(h-.356)/.044,(u-.912)/.057);d<1&&(s.set(l,new Set),r.push([l,.59*Math.min(1,(1-d)*3.3)]))}o.push(n.get(f))}for(let l=0;l<t.length;l+=3)for(let c=0;c<3;c++){const h=o[t[l+c]],u=o[t[l+(c+1)%3]];s.get(h)?.add(u),s.get(u)?.add(h)}for(let l=0;l<26;l++){const c=e.array.slice();for(const[h,u]of r){const f=s.get(h);for(let d=0;d<3;d++){let m=0;for(const g of f)m+=c[3*g+d];e.array[3*h+d]+=u*(m/f.size-c[3*h+d])}}}for(let l=0;l<o.length;l++)s.has(o[l])&&e.copyAt(l,e,o[l]);const a=(l,c,h)=>{let u=Math.max(0,Math.min(1,(h-l)/(c-l)));return u*u*(3-2*u)};for(let l=0;l<e.count;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=Math.abs(c);if(h<-.12&&u>-.56){const ee=u>.1,j=a(-.12,-.32,h)*a(-.632,-.544,h)*a(.016,.071,f)*a(.09,.21,Math.abs(u-.08)),Y=ee?.432+.055*a(-.182,-.491,h):-.282-.177*a(-.2,-.44,h),le=c-Math.sign(c)*(ee?.138:.143),Z=a(.085,.008,Math.abs(h-(ee?-.514:-.435))),J=a(-.28,-.42,h)*a(-.614,-.551,h),fe=a(-.213,-.294,h)*a(-.385,-.309,h),de=a(-.504,-.568,h)*a(-.654,-.582,h),N=.095+.084*J-.047*Z-.058*fe+.076*de,B=a(.012,-.05,u-Y)*(ee?.007*fe-.004*J:.014*Z-.009*J),K=a(.016,-.052,u-Y)*de;e.setXYZ(l,c-N*le*j,h+.004*K,u-((N-.015)*(u-Y)+B)*j+.005*K)}if(u<.495||h<.17)continue;const d=a(.495,.702,u)*a(.17,.295,h),m=a(.445,.31,h)*a(.028,.139,f),g=a(.894,.948,u)*a(.31,.373,h)*a(.53,.404,h),x=a(.51,.588,h)*a(.657,.577,h)*a(.163,.05,f)*a(.65,.81,u),p=a(.53,.687,h)*a(.07,.14,f),_=a(.351,.281,h)*a(.734,.894,u),y=a(.285,.411,h)*a(.475,.41,h)*a(.121,.192,f),b=a(.861,.918,u)*a(.46,.33,h),T=a(.092,.191,f)*a(.434,.324,h),w=a(.808,.921,u)*a(.106,.019,f)*a(.504,.413,h)*a(.338,.399,h),A=a(.424,.346,h)*a(.728,.903,u),R=f-.174-.21*(h-.611),S=.717+.605*(h-.615)-.41*R,M=a(-.044,-.001,u-S)*a(.091,.039,u-S)*a(.531,.59,h)*a(.717,.668,h)*a(.106,.157,f),E=Math.exp(-((R/.046)**2)),L=Math.exp(-(((R-.045+.12*(h-.613))/.012)**2)),C=h-.594+.24*R,I=Math.exp(-((C/.011)**2))+.6*Math.exp(-(((C-.03-.55*R)/.009)**2)),U=Math.exp(-(((R+.03-.16*(h-.61))/.009)**2)),W=Math.exp(-(((R-.005)/.026)**2+((C-.014)/.012)**2)),H=a(.071,.036,f)*a(.894,.929,u)*Math.exp(-(((h-.331+.118*f)/.005)**2)),k=Math.exp(-(((f-.046)/.035)**2+((h-.356-.17*f)/.022)**2))*a(.88,.924,u),q=M*(-.021*E+.015*L+.012*I+.015*U-.009*W)+.006*k-.0048*H;e.setXYZ(l,c*(1+d*(-.077*m-.091*T+.025*y+.034*p-.145*g)),h+.009*_+.017*p+.003*x+.004*g+.003*A,u+.007*g+.013*b-.001*_+.012*x-.012*p+.005*w+q)}zv(e),K3(i)}const $e=(i=0,e=0,t=0)=>new se(i,e,t),{sin:He,cos:dt,PI:$n,abs:Ze,max:Ve,min:ht,exp:vn,sqrt:lr,hypot:Kn}=Math,Ns=$n*2,sn=i=>Ve(0,ht(1,i)),it=(i,e,t)=>i+(e-i)*t;function O(i,e,t){let n=sn((t-i)/(e-i));return n*n*(3-2*n)}const Bd=-.711,uf=$e(1),vi=(i,e)=>i.applyAxisAngle($e(0,1),e),ti=(i=0,e=0,t=0)=>new Si().setFromEuler(new wi(i,e,t,"YXZ")),To=(i,e,t)=>i.clone().lerp(e,t),Ov=(i,e)=>new Si().setFromUnitVectors(i.clone().normalize(),e.clone().normalize()),fo=.113,gi=18;function Ki(i){const e=new rt,t=i.clone();return{p:i,m:e,pos:t,set(n,o=ti(),s=$e(1,1,1)){t.copy(n),e.compose(n,o,s);const r=e.elements;for(let a=0;a<3;a++)r[a+12]-=r[a]*i.x+r[a+4]*i.y+r[a+8]*i.z},link(n,o,s){const r=s.p.clone().sub(i),a=o.clone().sub(n),l=Ov(r,a);this.set(n,l);const c=r.clone().normalize(),h=a.length()/r.length()-1,u=c.clone().applyQuaternion(l).multiplyScalar(h),f=new rt().set(u.x*c.x,u.x*c.y,u.x*c.z,-u.x*c.dot(i),u.y*c.x,u.y*c.y,u.y*c.z,-u.y*c.dot(i),u.z*c.x,u.z*c.y,u.z*c.z,-u.z*c.dot(i),0,0,0,0);for(let d=0;d<16;d++)e.elements[d]+=f.elements[d]}}}function Bv(i,e,t,n,o,s){const c=.587/i.lounge,h=dt(i.lounge),u=He(i.lounge),f={c:h,s:u,dx:c*(1-h)+-.206*u,dz:.381-c*u- -.206*h},d={};function m(_){if(_<=-.206)return f;const y=(.381-_)/c;return d.c=dt(y),d.s=He(y),d.dx=c*(1-d.c)+_*d.s,d.dz=.381-c*d.s-_*d.c,d}const g=i.lounge*(.017+.023*i.tuckIn),x=(_,y)=>i.unweight*O(-.361,-.105,_)*O(.241,.067,_)*O(-.319,-.604,y)-g*O(-.458,-.165,_)*O(.372,.078,_)*O(-.561,-.074,y);function p(_){for(const R of e){const S=R.pos,v=R.m.elements,M=t.bones.includes(R)?-.206-1:S.z;if(M>=.381)continue;const{c:E,s:L,dx:C,dz:I}=m(M),U=x(M,S.y);S.set(E*S.x-L*S.z+C,S.y+U,L*S.x+E*S.z+I);for(let W=0;W<16;W+=4){const H=v[W],k=v[W+2];v[W]=H*E-k*L,v[W+2]=H*L+k*E}v[12]+=C,v[13]+=U,v[14]+=I}if(!_)return;const{position:y,normal:b,coatSite:T}=n.attributes,w=y.array,A=b.array;for(let R=0;R<y.count;R++){const S=R*3,v=R*4,M=w[S],E=w[S+2],L=T.array[R*2]>0?-.206-1:E;if(L>=.381)continue;const{c:C,s:I,dx:U,dz:W}=m(L);o[v]=w[S]=C*M-I*E+U,o[v+1]=w[S+1]+=x(L,w[S+1]),o[v+2]=w[S+2]=I*M+C*E+W;const H=1-M/c*O(-.206,-.206+.117,L)*O(.381,.381-.117,L),k=A[S],q=A[S+2]/H,ee=v+2*s;o[ee+3]=1-H,o[v+s]=A[S]=C*k-I*q,o[v+s+2]=A[S+2]=I*k+C*q;const j=o[ee],Y=o[ee+2]*H;o[ee]=C*j-I*Y,o[ee+2]=I*j+C*Y}}return{pelvis:f,apply:p}}function Vv(){const i=new xh([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([d,m])=>$e(0,m,d))),e=Array.from({length:gi+1},(d,m)=>Ki(i.getPointAt(m/gi))),t=e.map((d,m)=>i.getTangentAt(m/gi)),n=()=>({value:0,velocity:0}),o=e.map(()=>({bend:n(),turn:n(),wrap:n()}));function s(d,m,g,x){u&&(d.value=m);const p=d.value-m,_=d.velocity+g*p,y=vn(-g*x);return d.value=m+(p+_*x)*y,d.velocity=(d.velocity-_*g*x)*y,d.value}function r(d,m,g,x,p){let _=1/0,y=0;for(let T=0;T<gi;T++){const w=e[T].p,A=e[T+1].p,R=A.clone().sub(w),S=sn(d.clone().sub(w).dot(R)/R.lengthSq()),v=To(w,A,S),M=d.distanceToSquared(v);M<_&&(y=T+S,_=M)}x[2*p]=g,x[2*p+1]=y/gi;const b=ht(gi-1,Math.floor(y));return m(e[b],g*(1-y+b)),m(e[b+1],g*(y-b)),To(t[b],t[b+1],y-b)}const a=n(),l=n(),c=n();let h=0,u=!0;function f(d,m,g,x,p){const{sit:_,lie:y,sleep:b,walk:T,alert:w,pleasure:A,annoy:R,lift:S,yawRate:v,tailFlick:M}=m;h+=g*(1.55+1.45*T+1.9*R);const E=sn(_+y),L=A*.32+S*.38,C=.26+T*.073+L+w*.087-.39*m.crouch+.11*m.motion.arch+.214*m.motion.carry+(m.meet?.tail||0),I=it(sn(C),.427,m.motion.raise)*(1-E),U=O(.08,.814,m.crouch),W=3.345+.159*dt(.71*h),H=m.hunt?m.hunt.wind+.26*m.hunt.load-.38*m.hunt.stroke:0,k=Ve(-1.87,ht(1.87,v)),q=s(a,k,10.31,g),ee=Ze(q)*.53,j=m.toy&&m.hunt,Y=j?j.kind?m.strikeSide:Math.sign(j.line||0):0,le=s(l,-(Y||0)*(.38+.48*sn(H)),4.94,g),xe=s(c,O(.078,.74,Ze(M))*E*(1-b),13.5,g),Z=Ns*(m.motion.cycle-.28);let J=e[0].p.clone().applyMatrix4(d.m);const fe=$e(1),de=$e();for(let N=0;N<=gi;N++){const F=N/gi,B=o[N],K=O(.6-.14*m.motion.raise,1,F),te=1/(.022+.413*F*F*(1+.27*m.motion.waking)),z=it(E,s(B.wrap,E,te,g),.86),ce=Ve(0,z-E),ae=1-z,ye=O(.015,.221,E-z)*O(.411,.908,F),oe=.14*He(.93*h-F*3.7)+.071*dt(.47*h-F*4.5),X=.16*dt(6.77*F+.35)-.113+.36*O(.73,1,F),ne=-.32+I*1.98+(.56-I*.8)*dt(5*F)-K*(.24+I*1.34)+(1-O(.37,.83,I))*X+oe*F+.27*T*(1-.74*K),pe=.68+.061*m.crouch+.076*He(.86*h-1.7*F),D=.022+.245*T+.57*I-pe*He(W*F)+.133*K+.45*oe*F,P=(.157*_-.365)*(1-O(.158,.424,F))-.154+.11*K-.46*_*(1-O(.045,.285,F));let G=it(it(ne,D,U),P,z)+(.1+.14*R)*He(h-F*4)*F*(1-.8*E);G-=(1.27-.37*m.motion.waking)*ce*(.46+He($n*F));const he=.21+m.motion.carry+.63*He(h*.65-F*2)*(.32+F*.61);let ge=it(he*(1-.42*U)*(1-.47*ee),.098+O(.035,.537+.023*_,F)*3.161+.312*K+.12*m.motion.settle*O(.45,.89,F)+.105*K*dt(.739*h)*(1-b),z);x&&(ge-=m.motion.lounge*O(.095,.755,F)*(.4+.42*K)),ge+=m.motion.shimmy*.29*(1-F),ge+=.17*He(h*1.3-F*3)*F*(1-.95*E)+K*(M*(1-.8*b)+.22*He(h*2-F*5)*(1-b)*(1-.68*E)),G+=K*(.12*He(h*1.8)*(1-b)+.26*M)+R*.25*He(h*3-5*F),ge-=.13*ce*He($n*F);const Q=dt(Z+.69-.92*F),Ae=ae*T*(1-.76*U);ge+=ae*F*(.217+.287*F)*(k*.63+q*.37)*(1-.51*U)-.137*Ae*Q,ge+=ae*U*le*(.11+.607*He(2.39*F)),G+=ae*U*le*le*.37*K,G+=.25*Ae*(dt(4.88*F+.19*He(.7*h))-.142*Q),G+=ae*U*H*(.59*K-.127*He($n*F)),G+=ae*(.36*m.motion.coil*K-.18*m.motion.burst*He($n*F)+.25*m.motion.brake*(1-F));const Se=m.motion.raise*(1-E)*sn(1-1.11*ce),Ie=sn(Se+1.374*(F-.48)*Se*(1-Se)),Re=1.035+2.62*O(.014,.995,F)+.12*He(h-.7*F);G=it(G,Re,Ie),G-=1.48*K*ce*He($n*m.motion.raise)*(1-E),ge=it(ge,.19*m.motion.lead+.22*He(h-1.81*F)+.14*M,Ie),ge+=m.motion.lead*.39*He($n*Se)*F,p&&(G=it(G,p.tail+(.325+p.curl)*F*F,p.focus),ge*=1-.86*p.focus);const we=1-O(.008,.213,F);G-=we*(.87*Ve(0,G-.31)+.19*ht(0,G+.28)),ge*=1-.72*we*(1-E),G+=.547*ye+.344*K*xe;const ue=25-15*F,Fe=s(B.bend,G,ue,g),Ce=O(.061,.48,E-z)*O(.12,.58,F),Pe=s(B.turn,ge,ue*(1-.35*Ce),g);de.set(He(Pe)*dt(Fe),He(Fe),-dt(Pe)*dt(Fe));const qe=N<2?.056:.084,$=Bd+.069-.014*F-.004*E,De=O(.63,.99,E)*O(.235,.45,F);if(de.y=it(de.y,ht(de.y,Ve(-.5,($-J.y)/qe+.006)),De*(1-.92*K*xe)*(1-.977*ye)),F>.314&&J.z>-.667&&J.y<d.pos.y+.27){const Te=O(-.08,.35,J.z),_e=O(.073,-.324,J.z),Oe=.319-.061*Te+E*(.034+.052*_e-.016*Te)+.029*m.motion.settle,Xe=Math.sign(J.x||1),Qe=O(-.667,-.555,J.z),nt=ht(.77,(Oe-Ze(J.x))/qe);de.x+=Xe*Qe*Ve(0,nt-Xe*de.x)}if(de.normalize(),x&&F>.625){const{c:Te,s:_e,dx:Oe,dz:Xe}=x,Qe=Oe+Te*J.x-_e*J.z,nt=Xe+_e*J.x+Te*J.z,je=Te*de.x-_e*de.z,Rt=_e*de.x+Te*de.z,hn=(.34-Qe)/qe;let Ot=hn;for(let ft=1;ft<gi-N;ft++)Ot=Ve(Ot,hn/(1+ft)-.093*ft);const Nt=Ot-je;if(nt>-.03&&Nt>-.16&&Rt>-.56){const ft=O(.08,.336,_e)*O(-.03,.17,nt)*O(-.56,.11,Rt),Lt=Kn(je,Rt),nn=Nt>.16?Nt:(Nt+.16)**2/.64,un=Math.asin(Ve(-1,ht(.72,(je+nn)/Ve(.001,Lt)))),en=it(Math.atan2(je,Rt),un,ft);de.x=Lt*(He(en)*Te+dt(en)*_e),de.z=Lt*(dt(en)*Te-He(en)*_e)}}if(J.y<$+.352){let Te=($-J.y)/qe;for(let Xe=1;Xe<=ht(6,gi-N);Xe++){const Qe=.01344*Xe*(Xe+1)*.5;Te=Ve(Te,($-.014*Xe/gi-J.y-Qe)/(qe+.084*Xe))}const _e=.29*(1-O(.57,.96,E)),Oe=_e-Ze(de.y-Te);if(Oe>0&&(Te=Ve(Te,de.y)+Oe*Oe/(4*_e)),de.y<Te){de.y=ht(1,Te);const Xe=lr((1-de.y*de.y)/Ve(1e-5,de.x**2+de.z**2));de.x*=Xe,de.z*=Xe}}if(_>.72&&N>=7){const Te=O(.72,.992,_);de.y=it(de.y,Ve(-.54,ht(.54,($-J.y)/qe)),Te);const _e=lr((1-de.y*de.y)/Ve(1e-10,de.x**2+de.z**2));de.x*=_e,de.z*=_e}m.tailBounds&&Sv(m,J,de,qe),fe.addScaledVector(de,-fe.dot(de)).normalize();const Ne=new rt().makeBasis(uf,uf.clone().cross(t[N]),t[N].clone().negate()),Ue=new rt().makeBasis(fe,fe.clone().cross(de),de.clone().negate());e[N].set(J,new Si().setFromRotationMatrix(Ue.multiply(Ne.transpose()))),J.addScaledVector(de,qe)}u=!1}return{weight:r,update:f,bones:e}}const Hv=4.008,Gv=.537+fo,Gl=.048,ff=.252,hr=i=>O(.298,.987,i.sit);function df(i,e){const t=i*(e?.138:.143),n=(e?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([k,q])=>Ki($e(t,q,k))),[o,s,r,a]=n,l={reach:0,press:0,curl:0,release:0},c=a.p.clone(),h=a.p.clone(),u=a.p.clone(),f=$e(),d=$e(),m=$e(),g=$e();let x=0,p=!1,_=1,y=1,b=0,T=0,w=0,A=!1,R=!1,S=0,v=0,M=0,E=0,L=0,C=0,I=0;const U=k=>Math.atan2(He(k),dt(k));function W(k,q,ee){const j=O(e?-.145:-.093,e?-.298:-.3,k.y),Y=O(e?-.463:-.328,e?-.582:-.49,k.y),le=O(-.558,-.646,k.y-.24*(k.z-(e?.537:-.405)));q(o,ee*(1-j)),q(s,ee*(j-Y)),q(r,ee*(Y-le)),q(a,ee*le)}function H(k,q,ee,j,Y,le){const xe=k.padLimit??4.008,Z=e?fo:-fo,{walk:J,lie:fe,sit:de,stretch:N,step:F,heading:B,pos:K}=k;le&&(R=A=!1,_=y=1,E=0,x=e&&k.mode==="sit"&&de>.8?1:0);const{cycle:te,cadence:z}=k.motion,ce=(i===1?0:.5)+(e?.23:0),ae=(te-ce+2)%1,ye=(e?.611:.599)-.041*k.motion.pivot-.024*O(.7,1.7,Ze(F));let oe=0;const X=a.p.clone();X.z+=Z;const ne=k.motion,pe=ne.paws[(i>0?2:0)+(e?0:1)],D=i===ne.restSide?.465:0,P=D&&x?.088*x*O(.451,.652,fe)*O(.936,.652,fe):0,G=e?ht(1,fe+(ne.wristFold??ne.waking)+P):fe+de,he=pe.fromRest||0,ge=O(D+.044,D+.485,G),Q=it(ge,1,he),Ae=O(D,D+.529,G),Se=e?(1-he)*ge*(1-pe.extend)+(pe.remaining||0):Q,Ie=e&&i===ne.restSide?Se:0;X.z+=i*(e?.026:-.029)*(1-Q)*(e?1-pe.extend:1),X.z+=pe.z+(e?Se*.298-.209*Ie:Q*.454),e&&(X.x-=ne.restSide*(.024*Se+.061*Ie));const Re=O(.014,.687,k.sleep),we=Ie*Re,ue=e?Se-Ie:0;X.z+=.158*we+.042*(Ie-we)-.032*ue,X.x-=i*(.024*ue+.026*we),X.y+=Ie*.029*He($n*Re),X.x+=i*pe.extend*(e?.027:0),X.y+=pe.lift,X.x+=i*(e?.032*Se:.031*Q),X.y+=(e?.077*(1-he):.061)*He($n*Ae);const Fe=pe.knead,Ce=Fe?.ahead||0;if(e){const Be=i===ne.restSide,pt=k.mode==="nap"||k.mode==="lie",Ft=j.foot.pos.y-j.foot.p.y<.001,Bt=!pe.lift&&!pe.extend&&a.pos.y-a.p.y<.001,Sn=k.mode==="sit"&&de>(Be?.385:.667)&&Ft&&Bt;if(Q===1&&!he?x=k.mode==="sit"?1:0:Sn||x&&(pt||k.mode==="sit")?x=ht(1,x+ee/.176):!pt&&k.mode!=="sit"&&de<(Be?.771:.992)&&(x=Ve(0,x-ee/.173)),x){const Et=O(.087,.913,x)*(1-Q);X.z-=(.205+(Be?.027:-.019))*Et,X.x-=i*(Be?.015:.004)*Et,X.y+=.062*He($n*O(0,1,x))*(1-Q)}Object.assign(l,Fe),X.x+=i*(.043*Ie-.019*ue)*Ce,X.y+=.064*Fe.lift-.004*l.press,X.z+=(.113+.104*Ie)*Ce}const Pe=Be=>vi(Be,B).add(K),qe=Be=>(Be.x=Ve(-xe,ht(xe,Be.x)),Be.z=Ve(-xe,ht(xe,Be.z)),Be),$=!k.leap&&!x&&ne.gait>0&&Ae<.017&&ne.reach<.018&&pe.lift<1e-4;if(le&&$){const Be=ye*.5-ht(ae,ye);X.z+=Ve(-.44,ht(.44,F*Be/Ve(1,z)))}if(!$||!R){X.x=Ve(.061,ht(.446,X.x*i))*i;const Be=dt(B),pt=He(B),Ft=(Sn,Et)=>Ze(Et)<.001?2:(xe-Math.sign(Et)*Sn)/Ze(Et),Bt=X.z>=0?1:-1;X.z=Bt*ht(Ze(X.z),Ft(K.x+Be*X.x,Bt*pt),Ft(K.z-pt*X.x,Bt*Be))}if(R&&!$&&(m.copy(A?g:c).sub(K),vi(m,-B).sub(X),E=U(L-B),p=e&&ne.gatherPads,_=ne.gatherPads&&!e&&i===ne.lead?-1.16:0),!$)c.copy(Pe(X.clone())),L=B,R=!1,A=!1;else if(!R){const Be=Pe(X.clone());(le||c.distanceToSquared(Be)>.008||c.y>a.p.y+.001)&&(c.copy(qe(Be)),L=B),c.y=a.p.y,R=!0}const De=vi(c.clone().sub(K),-B),Ue=i*De.x<-.016||i*De.x>.385||De.z<a.p.z+Z-.393||Ze(U(B-L))>.485?.505:ye,Te=!e&&k.mode==="walk"&&G>=.019;if($&&ae>.48&&(A||!Te&&ae>=Ue&&(le||ae<.777)&&ne.gait>.395)){const Be=!A;Be&&(A=!0,S=le?Ue:Ve(Ue,ae-ee*z),h.copy(c),C=L),oe=sn((ae-S)/(1-S)),Be||k.mode==="play"||k.mode==="stretch"?w=k.targetStep:w+=Ve(-ee*26,ht(ee*26,k.targetStep-w));const pt=O(.33,1.25,Ze(w)),Ft=(1-ae+.485*ye)/it(z,Ve(1.34,k.pace),pt),Bt=O(.14,1.68,Ze(k.yawRate))*(1-pt*.53),Sn=it(F,w,.68-.48*ne.turnOut),Et=Math.sign(ne.bearing)*ht(.69,Ze(ne.bearing)*1.06,Ft*.82*Ve(Ze(k.yawRate),1.28)),Zt=it(Ve(-.68,ht(.68,k.yawRate*ht(Ft,.52-.27*pt))),Et,ne.turnOut),at=Sn*Ft;f.copy(a.p),f.z+=Z+i*(e?.026:-.029)*(1-J),f.x*=1-.155*J+.66*Bt+(e?.166*ne.turnOut:0),f.z-=i*Math.sign(k.yawRate)*Bt*(e?.126:.095),vi(f,B+Zt).add(K),f.x+=at*He(B+Zt*.5),f.z+=at*dt(B+Zt*.5);const _t=Be?1:O(.81,.32,oe)*(1-vn(-24*ee)),wt=vi(f.clone().sub(j.planted),-B-Zt),gn=O(e?.498:.385,e?.253:.155,Ze(wt.z));if(wt.x+=i*ht(.11+.31*O(1.67,.68,Ze(k.yawRate)),Ve(0,.182-i*wt.x))*gn,u.lerp(vi(wt,B+Zt).add(j.planted),_t),e&&k.toy){const zo=k.toy.x-u.x,Ch=k.toy.z-u.z,tc=He(B+Zt),nc=dt(B+Zt),Ph=zo*tc+Ch*nc,Lh=Ve(0,.29-Ph)*O(.402,.204,Ze(zo*nc-Ch*tc))*O(-.45,-.17,Ph);u.x-=tc*Lh,u.z-=nc*Lh}const Jt=j.planted,Tn=u.x-Jt.x,En=u.z-Jt.z,Xn=lr(Tn*Tn+En*En),fi=e?.244:.226;if(Xn<fi){const zo=fi/Ve(1e-4,Xn)-1;u.x+=Tn*zo,u.z+=En*zo}qe(u),I+=U(B+Zt-I)*_t;const Pr=h.distanceTo(u)+.073*Ze(U(I-C)),Ja=ht(e?.124:.103,.022+Pr*.118)+.024*Bt+.038*ne.burst;v=it(v,Ja*O(.001,.008,Pr),_t);const Hs=O(.037,.957,oe),Ah=Hs+.22*Hs*(1-Hs)*(1-2*Hs);c.lerpVectors(h,u,Ah);const Do=u.x-h.x,Uo=u.z-h.z,Qa=Jt.x-h.x,ec=Jt.z-h.z,Lr=sn((Qa*Do+ec*Uo)/Ve(1e-5,Do*Do+Uo*Uo)),Rh=(Qa-Lr*Do)**2+(ec-Lr*Uo)**2,$d=i*((Lr*Do-Qa)*dt(B)-(Lr*Uo-ec)*He(B)),Zd=ht(.224,Ve(0,.227-$d))*O(.109,.049,Rh);M=it(M,Zd,_t),v=Ve(v,.16*O(.061,.017,Rh)),L=C+U(I-C)*Ah}else A&&(c.copy(u),L=I,A=!1),oe=0;const _e=He($n*oe)*(1.19-.42*oe),Oe=_e*O(.02,.113,v),Xe=O(.009,.103,_e*v),Qe=Oe*O(.848,.447,oe),nt=O(.604,.795,oe)*O(.97,.828,oe)*O(.035,.089,v),je=$?vi(c.clone().sub(K),-B):X;if(!$&&_<1&&(p&&k.mode==="stretch"?_=pe.extend:_=ht(1,_+ee/.173),je.addScaledVector(m,1-O(.041,.946,_)),!p||k.mode!=="stretch")){const Be=ne.gatherPads?.041*O(.002,.043,m.length()):.046*O(.011,.086,m.length());je.y+=Be*He($n*Ve(0,_))*O(.118,.014,m.y)}if(je.y+=_e*v,je.x+=i*.018*_e*O(.007,.04,_e*v),_e){const Be=e?ht(.218,Ve(0,.157-i*je.x))*O(.15,.68,k.crouch):0,pt=ht(Ve(M,Be),Ve(0,.339-i*je.x));je.x+=i*pt*_e*_e*(1.82-.82*_e)*O(.006,.06,v)}const Rt=$?U(L-B):E*(1-O(0,1,_));if(e&&k.toy&&oe>0){const Be=vi(k.toy.clone().sub(c),-B),pt=Kn(Be.x,Be.z),Ft=Ve(0,.225-pt)*O(.001,.014,_e*v)/Ve(.001,pt);je.x-=Be.x*Ft,je.z-=Be.z*Ft}$&&A&&Pe(g.copy(je));const hn=e&&k.toy&&i===k.strikeSide&&(k.swat||k.pawLift);if(hn)je.y=it(je.y,a.p.y,k.swat)+k.pawLift,je.x=it(je.x,k.reachX,k.swat),je.z=it(je.z,k.reachZ,k.swat),d.copy(je),b=k.pawLift,T=k.swat,y=k.swat>.012||k.pawLift>.004?0:1;else if(y<1){y=ht(1,y+ee/.19);const Be=.047*He($n*y)*O(.035,.23,je.distanceTo(d));je.lerp(d,1-O(0,1,y)),je.y+=Be}const Ot=e&&(i===k.meet?.paw?.side?k.meet.paw:k.meet?.brace);if(Ot){const{weight:Be,x:pt,y:Ft,z:Bt}=Ot;je.x=it(je.x,pt,Be),je.y=it(je.y,Ft-.727,Be),je.z=it(je.z,Bt,Be)}const Nt=Y?.pad?.(e,i);Nt&&(je.y+=Nt.y,je.z+=Nt.z),e&&(ne.frontPads??=[$e(),$e()],Pe(ne.frontPads[i>0?1:0].copy(je)));const ft=hn?1:1-O(0,1,y),Lt=ft*b,nn=O(.15,1.21,k.crouch)*(1-sn(fe+N+ne.waking)),un=e?O(.8,.05,J+fe+N+nn+ne.waking):0,en=je.z-a.p.z-Z,Tt=o.p.clone().applyMatrix4(q.m);Tt.x+=(je.x-t)*.31*J*(e?1-.81*nn:1);const Fn=O(.001,.119,ae)*O(.336,.153,ae),ni=O(.29,.521,ae)*O(.773,.553,ae);if(Tt.y+=J*((e?.024:.021)*dt(Ns*(ae-.35))-.021-.028*Fn+.021*ni),Tt.z+=J*(en*(e?.412:.22)+.026*He(Ns*(ae+.154))),Tt.x+=i*(e?.014*fe:.011*(fe+de)+.023*ne.burst*O(.31,.093,en)),e){const Be=hr(k),pt=i*Be*ne.seatLoad;Tt.y-=Be*(Gl+.0135+.011*ne.offerChin)+.008*pt,Tt.x-=.021*Be*ne.seatLoad,Tt.z-=.022*Be*ne.offerChin-.009*pt,Tt.y+=pe.lift*.22+i*.025*ne.shift+.35*Lt,Tt.z+=.056*pe.extend+.049*ft*T+.042*Qe,Tt.y+=.031*Oe+.028*Fe.lift-.012*l.release-.017*l.press,Tt.z+=.04*Ce}else Tt.z-=.058*pe.extend;const lt=je.clone(),Ut=it(sn(fe+de),Q,.51),Ct=He($n*Q),kn=e?0:O(.02,.632,G)*(1-Q),ui=e?0:O(.926,.428,G)*O(.077,.757,Q);e?lt.x+=i*(.011*Se+.089*Ie-.008*we):lt.x+=.028*ne.settle+i*(.045*Ct-.008*(fe+de));const ii=(e?.612*Xe*Qe-.088*nt:Xe*Oe*(.847-1.09*oe))+(Nt?.roll??0)+(Ot?.flex??0),Wn=ii*.619,V=sn(fe+N+.69*ne.waking);lt.z+=e?it(-.049*dt(Wn)+.115*He(Wn),-.153,V):it(-.08,-.258,Ut)-.048*fe-.078*J*_e,lt.y+=e?it(.124*dt(Wn)+.049*He(Wn),.015,V):it(.25,-.005,Ut);const be=J*(ni-.45*Fn);if(e)lt.x+=i*(.031*(Ie-we)+.023*ue),lt.z+=.009*be-.021*nn*Qe,lt.z+=.052*Ie-.043*we-.073*pe.lift-.28*Lt,lt.y-=.023*nn+.21*Lt,lt.x+=i*(.012*nn+(.16-.21*O(.112,.317,i*je.x))*Lt-.008*un),lt.y+=.007*Se-.007*we-.009*ue,lt.y-=.018*N+.022*fe,lt.z-=(.011+.045*Ie)*Ce,lt.x+=i*(.017-.069*Ie)*Ce,lt.y+=.026*l.curl-.003*l.release-.024*Fe.lift;else{const Be=hr(k);lt.x+=i*.024*Be,lt.z+=.008*Be+.072*kn-.036*ui,lt.y+=.061*ui+.003*kn,lt.z+=.139*pe.extend+.053*be+.024*Oe,lt.y-=.022*pe.extend+.021*Fn*J+.025*Oe}const Ee=e?J*O(.018,-.15,i*je.x)*O(.003,.069,_e*v):0;let Me=0;if(J>.025){const Be=vi(j.planted.clone().sub(K),-B),pt=je.z-Be.z,Ft=O(.199,-.009,i*(je.x-Be.x))*O(.418,.244,Ze(pt))*O(.025,.46,J);Me=Ft*(O(-.158,.158,pt)*2-1),e?(lt.x+=i*(.043*Ft+.071*Ee+.097*nn*O(.027,-.143,i*je.x)),lt.z+=.039*Me):(lt.x+=i*(.061*Ft+.089*O(.067,-.131,i*je.x)*O(.025,.48,J)),lt.z+=.045*Me)}if(Y&&e){const Be=O(.628,.428,lt.distanceTo(Tt))*(Y.brace??Y.focus);Tt.y+=.131*Be,Tt.x+=i*.061*Be}const ve=e?.367:.297,Le=e?.356:.363,ze=lt.clone().sub(Tt),ke=Ve(1e-4,ze.length()),Ge=sn((ve*ve-Le*Le+ke*ke)/(2*ke*ke)),Je=ve*ve-Ge*Ge*ke*ke,et=lr(.5*(Je+lr(Je*Je+16e-6))),tt=$e(0,ze.z,-ze.y).normalize();if(tt.z<0&&tt.negate(),e){const Be=O(.17,.051,i*lt.x),pt=J*O(.242,.478,en)*O(.228,.083,i*je.x),Ft=(.091+.097*O(.07,-.093,i*lt.x)+.33*pt)*nn+(.39+1.27*Be)*Lt;tt.applyAxisAngle(ze.clone().normalize(),i*Ft)}const st=To(Tt,lt,Ge).addScaledVector(tt,et*(e?-1:1));st.x+=i*(.019*un+.03*Ee);const vt=sn(fe+(e?N+.68*ne.waking:de)),Pt=e?$e(t*(1.2+.159*fe),-.611+.063*N,.276+.253*N+.2*N*pe.z-.043*Ie+.052*we):$e(t*1.17+.047*ne.settle,-.322-.119*fe+.017*ne.settle*i,-.031+.088*de);if(!e){const Be=hr(k),pt=.58+.42*i*ne.restSide;Pt.x+=i*(.036+.031*pt)*Be,Pt.z+=(.083+.015*pt)*Be,Pt.y-=(.028+.015*pt)*Be}if(Pt.z+=Z+.034*ue+.017*(Ie-we),e){const Be=O(.11,.86,N)*O(.06,.58,en);Pt.lerp(To(Tt,lt,.487).add($e(0,-.021,0)),Be)}if(J>.001){const Be=O(.112,-.077,i*je.x);st.x+=i*Be*(e?.108:.079)*O(.011,.35,J),st.z+=.041*Me}e&&(Pt.z+=.069*Ce,Pt.y+=.022*Fe.lift);const $t=e?O(.371,.748,ne.waking)*O(.001,.339,pe.extend):0,zt=Ve(he,$t)*O(.026,.288,ne.reach);if(st.lerp(Pt,vt*(1-.34*kn)*(1-zt)),st.y=Ve(st.y,-.61),kn){const Be=st.distanceTo(lt);st.lerp(lt,.86*kn*Ve(0,1-Le/Be))}if(e&&vt<1&&(J||nn||ft)){const Be=st.distanceTo(lt),pt=st.distanceTo(Tt),Ft=je.z-st.z,Bt=Math.atan2(Ft,st.y-je.y),Sn=Math.atan2(je.z-lt.z,lt.y-je.y),Et=O(.015,.27,J+nn+ft)*(1-vt),Zt=O(.107,.312,Ft)*Et*(.43+.19*O(.06,.29,en)),at=Sn+Zt*Ve(0,ht(1.32,Bt)-Sn),_t=Kn(lt.z-je.z,lt.y-je.y);lt.y=je.y+_t*dt(at),lt.z=je.z-_t*He(at),Zt&&(st.sub(lt).setLength(Be).add(lt),st.sub(Tt).setLength(pt).add(Tt))}e||(st.x+=i*.031*Ct),o.link(Tt,st,s),s.link(st,lt,r),r.link(lt,je,a);const ot=1-Ce,qt=.137*l.release-.074*l.reach+.019*l.press;a.set(je,ti(ii+pe.flex+.16*Ie*ot+1.06*Lt-.119*we+qt,Rt+i*(.05+vt*.09)-ne.restSide*(1.06*Ie-.197*we-.3*ue)*ot,i*(.27*Ie-.09*we-.169*ue)*ot))}return{bones:n,weight:W,solve:H,side:i,fore:e,foot:a,planted:c,knead:l}}function A_(i){const e=i.geometry,t=Nv(e);kv(e);const n=X3(e),o=fv(e),s=e.attributes.position.count,{articulate:r,toeOcclusion:a}=Cv(e),l=X=>{const ne=new Uint8Array(s).fill(246);return ne.set(t(X)),a(ne)},c=e.attributes.position,h=e.attributes.normal,u=c.clone(),f=h.clone(),d=c.count,m=bv(u.array),g=$e(),x=Ki($e(0,.04,-.31)),p=Ki($e(0,.04,.04)),_=Ki($e(0,.04,.41)),y=Ki($e(0,.24,.586)),b=Ki($e(0,.417,.692)),T=[-1,1].map(X=>Ki($e(.193*X,.613,.73))),w=[-1,1].map(X=>Ki($e(.152*X,.686,.72))),A=[-1,1].flatMap(X=>[df(X,!0),df(X,!1)]),R=Vv(),S=[x,p,_,y,b,...T,...w,...R.bones,...A.flatMap(X=>X.bones)],v=new Uint8Array(d*8),M=new Float32Array(d*8),E=new Uint8Array(d),L=new Float32Array(d*3),C=$e(),I=new Float32Array(d*2);for(let X=0;X<d;X++){const ne=C.fromBufferAttribute(u,X),{x:pe,y:D,z:P}=ne,G=Ze(pe),he=(Nt,ft)=>{if(ft<1e-6)return;const Lt=X*8+E[X]++;if(E[X]>8)throw Error("too many skeletal influences");v[Lt]=S.indexOf(Nt),M[Lt]=ft};let ge=O(-.44,-.556,P)*O(.098,.056,G);D<-.22&&G>.06&&(ge=0),P<-.558&&(ge=1),ge*=Ve(O(.046,.115,D),O(-.478,-.513,P));const Q=ge?R.weight(ne,he,ge,I,X):null;let Ae=O(.12,-.265,D)*O(.065,.295,Ze(P-.054))*O(.015,.13,G+O(-.25,-.36,D)*.095);D<-.36&&(Ae=1),Ae>0&&A[(pe>0?2:0)+(P>.08?0:1)].weight(ne,he,Ae*(1-ge));const Se=(1-ge)*(1-Ae),Ie=O(.547,.76,P)*O(.44,.311,D),Re=O(.273-.094*Ie,.416+.014*Ie,D+.64*(P-.611)),we=O(.043,.281,D+.67*(P-.585)),ue=O(.51,.594,D+.23*(G-.126))*O(.068,.136,G),Fe=O(.02,.39,P),Ce=O(.041,-.307,P),Pe=O(.521,.695,D+.103*(G-.161))*O(.056,.217,G-.14*(D-.616))*O(.834,.739,P-.6*(D-.605)),qe=O(.635,.734,D-.13*(G-.187)),$=Re*Se*Pe;he(T[pe>0?1:0],$*(1-qe)),he(w[pe>0?1:0],$*qe),he(b,(1-Pe)*Re*Se),he(y,we*(1-Re)*Se);const De=(1-we)*(1-Re)*Se;he(_,Fe*De),he(x,Ce*De),he(p,(1-Fe-Ce)*De);const Ne=O(.55,.83,P)*O(.16,.36,D),Ue=O(.24,.63,P)*O(.46,.12,D),Te=$e(pe*.32,-.34-.53*O(.25,-.15,D),-1);Te.lerp($e(.21*pe,-1,-.24),Ue),Te.lerp($e(0,-1,.04),Ae),Te.lerp($e(0,-.37,1),O(-.558,-.678,D));const _e=$e(pe*5.4,(D-.43)*6.8,-.36).normalize(),Oe=O(.41,.53,D);_e.lerp($e(pe*3.8,Oe*1.23-.28,-.63),O(.39,.5,D));const Xe=O(1.98,.96,Kn((G-.086)/.043,(D-.468-.19*(G-.086))/.03))*O(.77,.858,P);_e.lerp($e(Math.sign(pe)*.86,it(-.47,.44,O(.43,.5,D)),-.55),Xe);const Qe=O(.837,.915,P)*O(.313,.35,D)*O(.412,.376,D);if(Qe){const Nt=O(.003,.053,G),ft=O(.34,.383,D+.003*He(414*pe));_e.lerp($e(Math.sign(pe)*(.42+.55*Nt),-.71+.46*Nt+.41*ft,-.48),Qe)}const nt=O(.061,.134,G)*O(.323,.399,D)*O(.47,.419,D)*O(.71,.817,P);_e.lerp($e(Math.sign(pe)*.88,.045+1.23*(G-.086),-.89),nt),Te.lerp(_e,Ne);const je=G-.19-.19*(D-.617);Te.lerp($e((.16-je*6)*Math.sign(pe),.9,-.24),ue);const Rt=Sd(pe,D),hn=Ed(Rt,D,P,f.getZ(X),Math.sign(pe)*f.getX(X)),Ot=He(103*(D+.39*Rt)+.47*He(pe*113+26*D));if(Te.lerp($e(-Math.sign(pe)*.95,.054+.287*Ot,.49+.12*Ot),O(.08,.61,hn)),ue){const Nt=Td(pe,D,P,f.getZ(X));Te.lerp($e(.89*Math.sign(pe),-.286+.135*Ot,.104),O(.024,.58,Nt))}if(P<-.423&&P>-.5){const Nt=O(.087,.021,Kn(pe,D-.017));Te.lerp($e(pe+.22*(D-.017),D-.017-.22*pe,-.003).normalize(),Nt)}Q&&Te.lerp(Q,ge),Te.normalize().toArray(L,3*X)}e.setAttribute("bindPoint",u),o.paint(I),e.setAttribute("coatSite",new Gt(I,2));const U=vv(e,A),W=Fv(e,A),H=pv(e,A),k=yv(e,A),q=q3(u,n),ee=$3(i,n),j=.0068,Y=new rt().makeTranslation(0,j,0),le={m:new rt},xe=[];for(let X=0;X<d;X++){const ne=Ze(u.getX(X)),pe=u.getY(X),D=u.getZ(X),P=O(.451,.399,pe)*O(.161,.068,ne),G=O(.237,.298,pe)*O(.731,.897,D),he=I[2*X]<0?O(.011,.025,I[2*X+1]):1,ge=O(.887,.949,D)*O(.053,.022,ne),Q=O(.349,.397,pe)*O(.445,.404,pe),Ae=O(.342,.36,pe)*O(.382,.362,pe)*O(.018,.006,ne),Se=P*G*he*(j+.0028*O(.325,.301,pe)+ge*(.0036*Q-.0037*Ae));Se>0&&xe.push({k:3*X,amount:Se})}const Z=tv(e),J=Q3(e),fe=gv(e,R),de=_v(e,b,x,p,_,A,R),N=512,F=Math.ceil(d/N),B=N*F*4,K=new Float32Array(B*4),te=new Ni(K,N,F*4,Gn,Pn);function z(X,ne){const pe=c.array,D=h.array,P=m(X),G=f.array,he=.172*Ve(0,X.jaw);for(let ge=0;ge<d;ge++){let Q=0,Ae=0,Se=0,Ie=0,Re=0,we=0,ue=0,Fe=0,Ce=0,Pe=0,qe=0,$=0;for(let Oe=ge*8,Xe=Oe+E[ge];Oe<Xe;Oe++){const Qe=S[v[Oe]].m.elements,nt=M[Oe];Q+=Qe[0]*nt,Ae+=Qe[1]*nt,Se+=Qe[2]*nt,Ie+=Qe[4]*nt,Re+=Qe[5]*nt,we+=Qe[6]*nt,ue+=Qe[8]*nt,Fe+=Qe[9]*nt,Ce+=Qe[10]*nt,Pe+=Qe[12]*nt,qe+=Qe[13]*nt,$+=Qe[14]*nt}const De=ge*3,Ne=ge*4;let Ue=P[De],Te=P[De+1],_e=P[De+2];if(q[ge]){const Oe=he*q[ge],Xe=Te-.369,Qe=_e-.766;Te=.369+Xe*dt(Oe)-Qe*He(Oe),_e=.766+Qe*dt(Oe)+Xe*He(Oe)}pe[De]=Ue*Q+Te*Ie+_e*ue+Pe,pe[De+1]=Ve(Bd-.006,Ue*Ae+Te*Re+_e*Fe+qe),pe[De+2]=Ue*Se+Te*we+_e*Ce+$,Ue=G[De],Te=G[De+1],_e=G[De+2],D[De]=Ue*Q+Te*Ie+_e*ue,D[De+1]=Ue*Ae+Te*Re+_e*Fe,D[De+2]=Ue*Se+Te*we+_e*Ce,Ue=L[De],Te=L[De+1],_e=L[De+2],K[Ne+2*B]=Ue*Q+Te*Ie+_e*ue,K[Ne+2*B+1]=Ue*Ae+Te*Re+_e*Fe,K[Ne+2*B+2]=Ue*Se+Te*we+_e*Ce,K[Ne+2*B+3]=0}H(X),U(X),k(X),Z.press(X),W(K,B,()=>{J(X,b),o.pose(X,b);const ge=b.m.elements;for(const{k:Q,amount:Ae}of xe)pe[Q]+=ge[4]*Ae,pe[Q+1]+=ge[5]*Ae,pe[Q+2]+=ge[6]*Ae},X),le.m.multiplyMatrices(b.m,Y),ee(X,le),r(X,A,K,B),fe(X,K,B),ne?.apply(!0),de(K),c.needsUpdate=h.needsUpdate=te.needsUpdate=!0}e.boundingSphere=new Ei($e(),2.9);const ce=$e();let ae;function ye(X,ne,pe=!0){const{time:D,sit:P,lie:G,sleep:he,walk:ge,stretch:Q,phase:Ae,breath:Se,lift:Ie}=X,Re=X.resident&&ae!==void 0&&(D-ae>ne+.05||D<ae||ce.distanceToSquared(X.pos)>.25);if(Re)for(const Me of A)vi(Me.planted.copy(Me.foot.p),X.heading).add(X.pos);ae=D,ce.copy(X.pos);const we=X.leap?wv(X.leap):X.defense?Mv(X):X.meet?.body;g.setScalar(1.05+.114*O(2.3,.5,X.age??5));const ue=X.motion,Fe=Ae*Ns,Ce=ge*He(Fe)*.031,Pe=Ns*(ue.cycle-.52),qe=Ns*(ue.cycle-.28),$=ge*(1-.45*O(1.4,2.7,ue.cadence)),De=$*dt(Pe),Ne=$*dt(qe),Ue=Ve(-1,ht(1,X.yawRate*.475))*ge,Te=$*He(Pe-.52),_e=.032*ue.weight+.034*ue.offset+(X.meet?.tilt||0),Oe=ue.inspect*(.87+.13*He(D*14)),Xe=ue.listen*(1-.57*ge),Qe=.088*(1-G)*(1-Q)*(1-ue.waking),nt=Se*.012,je=ue.shimmy,Rt=.086*ue.drive-.058*ue.draw+.063*ue.burst-.033*ue.coil+(X.meet?.thrust||0),hn=.045*ue.drive+.021*ue.draw+.033*ue.coil+.091*ue.brake,Ot=.045*ue.burst-.074*ue.coil-.012*ue.brake,Nt=ue.restSide*hr(X);x.set($e(-.01*Nt+.067*je+.034*Ne-.04*ue.shift+.052*ue.settle-_e*.52,.04+Qe*(1-P)+.194*ue.raise-.078*ue.trail-.532*P-.54*G-.113*X.crouch-.017*ue.draw+Ot+.018*$*dt(2*qe)+Ie*.115+(we?.hipY??0),-.31-fo+P*.201+.076*G-.036*ue.raise-.089*ue.trail+.038*ue.follow-.026*ue.burst-.029*ue.coil+.042*ue.brake+(we?.hipZ??0)),ti((we?.hipPitch??we?.pitch??0)+.49*ue.raise-.23*ue.trail-P*.49+Ie*.116,-Ce*1.5-.085*ue.settle-.096*je-.019*Nt,.014*Nt+.092*ue.settle-.92*_e-.126*je));const ft=hr(X),Lt=ft*O(.48,1.63,Ze(X.yaw)),nn=Lt*Math.sign(X.yaw),un=ue.seatLoad*ft,en=ue.offerChin*ft,Tt=.082*un+.023*ue.pressSide*ft,Fn=.018*ft+.054*en+.027*Ze(un),ni=.04+Qe+(Gl-.019)*ft+nt-.453*G-.036*he*G-.297*ue.waking-.379*Q-.023*ue.brace+.024*ue.arch-.086*Oe*(1-.24*ft)-.179*X.crouch+.014*$*dt(2*Pe),lt=.41+fo-ff*ft-.049*P-.001*G-.092*Q-.024*ue.brace+.075*ue.forward+.049*Oe;_.set($e(.039*De-.009*je+.055*ue.shift+_e+.019*Xe+.04*Ue+.017*ue.rollIn+.029*ue.leanOn+Tt+.029*nn,ni+(we?.chestY??0)-hn+.015*ue.advance+.012*en-.023*Ze(un),lt+(we?.chestZ??0)+Rt+.029*ue.advance+Fn),ti((we?.chestPitch??we?.pitch??0)+.057*ue.drive-.068*en-P*.38-.077*ft+Q*.66-.12*ue.arch,Ce*1.4-.094*ue.rollIn+.112*Xe+.095*Ue+.033*je+.171*un+.142*nn,X.lean*.074-.153*un-.059*ue.rollIn-.082*ue.shift-_e+.071*ue.settle-.049*ue.leanOn-.078*Ue+.061*Te),$e(1+Se*.025,1+nt,1));const Ut=To(x.pos,_.pos,.48);Ut.y+=we?.arch??0,Ut.y+=.066*P+.078*ue.arch-.067*ue.raise+.047*G+.036*Ie+.045*X.crouch,Ut.y+=.055*ue.coil-.061*ue.burst+.069*ue.brake,Ut.z-=.019*P+.014*ft,Ut.y-=.032*ft,Ut.x-=.049*ue.settle+.031*un+.011*Nt,Ut.y+=.012*ft,Ut.z-=.013*ft,p.set(Ut,ti((we?.pitch??0)-.6*P+.08*ft+.73*Q-.16*ue.trail+.103*Ie,.062*nn,0),$e(1+nt+.104*P+.051*ft+.104*G,1+nt+.082*P+.047*ft+.187*G,1.26-.205*P-.073*G));const Ct=$e(.53*Ce+.086*Ue+X.lean*.087+.058*ue.shift+_e+.069*Xe,.417+Qe+.041*P-.564*G-.362*ue.waking-.598*ue.bow-.145*Oe+.036*Ze(ue.interest)+.036*ue.arch-.263*he-.23*X.crouch+nt*.79-.024*ge+.022*ge*He(2*Fe)+X.chin*.055+X.nudge*.023,.692+fo-.102*P+.047*G+.078*ue.waking+.118*ue.reach-.205*ue.bow+.071*ue.forward+.056*Oe-.045*Ze(Xe)+.031*he+.042*X.crouch+X.nudge*.043),kn=ft-Lt;Ct.y+=(Gl+.028)*ft-(.045-.022*ue.interest)*kn,Ct.z-=ft*(ff+.046)-.042*kn,Ct.x+=.009*ue.leanOn+.86*Tt+.075*nn,Ct.z-=.13*Lt;const ui=O(.052,.475,X.pitch)*Lt;Ct.x+=.06*ui*Math.sign(X.yaw),Ct.y+=.024*Lt+.065*ui,Ct.y-=.014*Ze(un),Ct.z+=.86*Fn,Ct.z+=.014*ue.advance,Ct.y-=.63*hn+.009*ue.follow,Ct.z+=.78*Rt+.024*ue.follow;const ii=(X.drawBack||0)*(1-ue.drive*.31)*(1-G);Ct.z-=.065*ii,Ct.y-=.021*ii;const Wn=ti(X.pitch-X.chin*.19+.24*he+.027*Q+.039*ge*He(Fe*2-.48),X.yaw,-X.lean*.24+X.roll-.136*ue.tilt);we&&(Ct.y+=we.headY,Ct.z+=we.headZ,Wn.slerp(ti(we.gaze),we.focus));const V=O(.42,.993,he)*G;if(Ct.x+=.021*ue.restSide*V,Ct.y-=(.009+.757*nt)*V,Ct.z-=.023*V,X.meet?.head){const{head:Me,yaw:ve,pitch:Le}=X.meet,ze=ti(Le,ve,Me.roll),ke=$e(Me.lateral,Me.up,Me.forward).multiply(g).applyQuaternion(ze);Ct.lerp($e(Me.x,Me.y-.727,Me.z).sub(ke),Me.weight),Wn.slerp(ze,Me.weight)}b.set(Ct,Wn,g),G&&(ue.muzzle??=$e(),vi(ue.muzzle.set(0,.344+j,.849).applyMatrix4(b.m),X.heading).add(X.pos),ue.muzzle.y+=i.parent?.position.y??.727);const be=ti(X.pitch*.35+.24*he+.58*Q-.18*P,X.yaw*.41+.092*nn,-X.lean*.11+.39*X.roll);we&&be.slerp(ti(.61*we.pitch+.39*we.gaze),we.focus),y.set(To(_.pos,Ct,.54),be);for(let Me=0;Me<2;Me++){const ve=T[Me],Le=w[Me],ze=Me?1:-1,ke=X.ears[Me],{swivel:Ge,fold:Je,bend:et}=typeof ke=="number"?{swivel:.81*ke,fold:ke,bend:0}:ke,tt=Wn.clone().multiply(ti(-.068*Ge-.198*Je,ze*Ge,ze*(.12*Ge-.61*Je)));we?.fold&&tt.multiply(ti(-.236*we.fold,ze*.61*we.fold,-ze*.56*we.fold)),ve.set(ve.p.clone().applyMatrix4(b.m),tt,g),Le.set(Le.p.clone().applyMatrix4(ve.m),tt.multiply(ti(-et*.88-.068*Je,0,-ze*(et+.131*Je))),g)}for(const[Me,ve]of A.entries())ve.solve(X,ve.fore?_:x,ne,A[Me^2],we,Re);const Ee=G&&ue.lounge?Bv(ue,S,R,e,K,B):null;R.update(x,X,ne,Ee?.pelvis,we),pe?z(X,Ee):(fe(X),Ee?.apply(!1))}function oe(X){const{a:ne,b:pe,c:D}=X.face,P=i.worldToLocal(X.point.clone()),G=$e();ai.getBarycoord(P,$e().fromBufferAttribute(c,ne),$e().fromBufferAttribute(c,pe),$e().fromBufferAttribute(c,D),G);const he=Q=>$e().fromBufferAttribute(Q,ne).multiplyScalar(G.x).addScaledVector($e().fromBufferAttribute(Q,pe),G.y).addScaledVector($e().fromBufferAttribute(Q,D),G.z),ge=G.x*I[2*ne]+G.y*I[2*pe]+G.z*I[2*D];return{point:P,rest:he(u),tail:ge>.5,current:()=>he(c),normal:()=>he(h).normalize()}}return{surface:e,brush:Z,lips:n,toeOcclusion:l,texture:te,rows:F,pose:ye,legs:A,tail:R,head:b,hip:x,chest:_,bindHit:oe,rest:u,normal:f,strand:L}}function R_(i){const{index:e,attributes:t,boundingSphere:n}=i.geometry,o=t.position,s=144,r=[],a=new Int32Array(o.count);for(let m=0;m<e.count;m+=s){const g=Math.min(m+s,e.count),x=[];for(let p=m;p<g;p++){const _=e.getX(p);a[_]!==m+1&&(a[_]=m+1,x.push(_))}r.push({start:m,vertices:x,box:new Ti})}const l=new kt().setIndex(e);l.attributes=t,l.boundingSphere=n;const c=new Qt(l,i.material),h=new Ao,u=new rt,f=new se;let d=-1;return m=>{if(!m.layers.test(i.layers))return;if(d!==o.version){for(const{vertices:p,box:_}of r){_.makeEmpty();for(let y=0;y<p.length;y++)_.expandByPoint(f.fromBufferAttribute(o,p[y]));_.expandByScalar(1e-8)}d=o.version}c.matrixWorld.copy(i.matrixWorld),c.material=i.material,h.copy(m.ray).applyMatrix4(u.copy(i.matrixWorld).invert());const g=[];for(const{start:p,box:_}of r)h.intersectsBox(_)&&(l.setDrawRange(p,s),c.raycast(m,g));if(!g.length)return;const x=g.sort((p,_)=>p.distance-_.distance)[0];return x.object=i,x}}const Wv=10.1,Wl=11*.3048/.27,Ji=i=>(i-406)/25,Qi=i=>(i-1698)/25,Xv=.019,qv=[[Ji(371),Qi(1707),11.32,14.64,14340547,"border"],[Ji(955),Qi(1115),12.12,10.95],[Ji(966),Qi(1412),8.22,8.75,15005422],[Ji(954),Qi(2104),12.02,10.2],[Ji(921),Qi(1809),6.52,7.61,14805482],[Ji(331),Qi(594),8.12,10.4,7434092,"mesh"],[Ji(541),Qi(647),2.79,7.63,12893360,"border"]];function C_(i,e,t){let n=t;for(const[o,s,r,a]of qv){const l=Math.max(0,Math.abs(i-o)-r*.5),c=Math.max(0,Math.abs(e-s)-a*.5),h=t*t-l*l-c*c;h>0&&(n=Math.max(n,Xv+Math.sqrt(h)))}return n}const da=(i,e,t,n)=>({x0:Ji(i),x1:Ji(t),z0:Qi(e),z1:Qi(n)});function jv(i,e){if(i==="frost")return{low:3.42,top:10.14};const t=i==="entry"?0:i==="counter"?3.52:i==="clerestory"?7.23:i==="window"||i==="arch"?1.11:.07,n=["arch","entry","french"].includes(i)?Wl-.28:10.95;return{low:t,top:n}}function P_(){const i=[],e=[],t=[],n=[],o=[];function s(u,...f){e.push({name:u,...da(...f)})}s("Office",193,425,473,756),s("Entry",473,538,620,756),s("Kitchen",193,756,620,1160),s("Dining room",193,1160,620,1444),s("Living room",193,1444,620,1969),s("Garage",620,396,1125,959),s("Bathroom",620,1182,784,1567),s("Bedroom",620,959,1125,1266),s("Kids’ room",784,1266,1125,1567),s("Hall",620,1567,930,1670),s("Kids’ room",930,1567,1125,1670),s("Laundry",620,1670,784,1852),s("Playroom",784,1670,1125,1969),s("Master bedroom",620,1852,784,1969),s("Master bedroom",620,1969,1125,2327),s("Master bathroom",620,2327,899,2576),s("Toilet",899,2327,1027,2421),s("Closet",899,2421,1125,2576),s("Closet",1027,2327,1125,2421);function r(u,f,d,m,g,x){let p=d;function _(y,b,T){if(b<=y)return;const A={...u?da(f-5,y,f+5,b):da(y,f-5,b,f+5),vertical:u,outer:g,kind:T,height:Wl};T!=="door"&&i.push(A),T!=="wall"&&t.push(A)}for(const[y,b,T="door"]of x)_(p,y,"wall"),_(y,b,T),p=b;_(p,m,"wall")}const a=(u,f,d,m=[],g=!1)=>r(!1,u,f,d,g,m),l=(u,f,d,m=[],g=!1)=>r(!0,u,f,d,g,m);a(425,188,478,[[267,403,"arch"]],!0),l(473,425,756,[[550,731]]),a(538,473,620,[[484,609,"entry"]],!0),a(756,193,473),l(344,756,821),l(473,756,821),l(193,425,1969,[[985,1085,"counter"],[1198,1394,"window"]],!0),a(1444,193,620,[[245,596]]),a(1969,188,620,[[232,489,"french"],[507,601,"french"]],!0),a(396,615,1130,[[673,1072,"overhead"]],!0),l(620,396,959,[[759,851]]),a(959,620,1125),l(717,959,1060,[[969,1051]]),a(1060,620,784),l(620,1060,1567),a(1182,620,784),l(784,1060,1567,[[1090,1172]]),a(1266,784,1125),a(1567,620,930,[[680,765],[807,897]]),l(930,1567,1670),a(1670,620,1125,[[676,766],[807,897]]),l(620,1670,1969,[[1865,1955]]),l(784,1670,1969),a(1852,620,784),a(1969,620,1125,[[640,725]]),l(620,1969,2576,[[2114,2270,"window"],[2421,2552,"frost"]],!0),a(2327,620,1125,[[742,835]]),l(899,2327,2576,[[2336,2415],[2430,2512]]),l(1027,2327,2421),a(2421,899,1027),a(2576,615,1130,[],!0),l(1125,396,2576,[[595,730,"clerestory"],[1010,1108,"window"],[1320,1470,"window"],[1744,1884,"window"]],!0);function c(u,f,d,m,g,x,p=0){const _={kind:u,...da(f,d,m,g),height:x,turn:p};n.push(_),o.push(_)}c("desk",242,455,432,523,2.85),c("officeSeat",280,574,345,639,3.75,2),c("tree",201,704,242,745,6.8),c("officeLamp",202,669,224,692,5.94),c("entryBench",577,621,614,733,1.71,-1),c("pantry",350,763,467,821,Wl),c("kitchen",199,762,260,1148,3.42,1),c("sink",260,1087,471,1148,3.42,2),c("island",346,907,449,990,3.47),c("dinner",263,1248,397,1324,2.9);for(const u of[299,361])c("chair",u-24,1202,u+24,1248,3.1),u===299&&c("chair",u-24,1324,u+24,1373,3.1,2);return c("chair",215,1262,263,1311,3.1,1),c("chair",397,1262,445,1311,3.1,-1),c("console",578,1227,614,1340,3.1,-1),c("sofa",409,1569,495,1761,3.08,-1),c("chaise",320,1761,495,1849,3.08,-1),c("table",412,1503,479,1569,1.08),c("tower",201,1481,265,1548,5.46,1),c("floorLamp",207,1556,233,1582,6.25),c("media",199,1614,245,1812,2.35,1),c("christmasTree",270,1880,348,1957,10.85),c("rack",629,426,684,724,7.15,1),c("worktop",757,883,1081,952,3.52,2),c("rack",1064,449,1117,561,7.16,-1),c("bed",879,1058,1043,1258,2.34,2),c("stand",822,1212,872,1256,2.38,2),c("stand",1050,1212,1100,1256,2.38,2),c("tree",1055,971,1117,1027,6.42),c("wardrobe",628,1067,679,1175,8.91,1),c("kidBed",908,1274,1026,1476,2.1),c("stand",1032,1274,1083,1325,2.15),c("shelf",791,1302,839,1442,4.2,1),c("tower",1045,1488,1118,1560,5.9,-1),c("shower",627,1190,778,1283,8),c("vanity",627,1360,680,1498,3.29,1),c("wc",627,1294,697,1343,3,1),c("laundry",627,1765,776,1846,4.03,2),c("tower",1040,1879,1114,1951,6.51,-1),c("lowShelf",790,1747,838,1841,3.15,1),c("tent",1021,1759,1114,1852,5.53,1),c("basket",862,1902,916,1958,1.63),c("bed",861,1979,1047,2191,2.44),c("stand",804,1979,855,2022,2.34),c("stand",1053,1979,1104,2022,2.34),c("dresser",887,2276,1013,2317,2.87,2),c("tree",1043,2255,1110,2313,7.56),c("suiteDesk",628,2125,680,2260,2.85,1),c("suiteChair",702,2155,748,2201,3.65,-1),c("tower",627,2267,697,2320,6.11,1),c("ladder",845,2302,882,2321,6.8,2),c("rainShower",626,2333,721,2570,9.4,1),c("doubleVanity",722,2516,891,2570,3.37,2),c("wc",955,2350,1020,2398,3,-1),c("wardrobe",906,2527,1068,2569,9,2),c("wardrobe",1068,2335,1117,2569,9,-1),{walls:i,openings:t,obstacles:n,rooms:e,roomAt:(u,f)=>e.find(d=>u>=d.x0&&u<=d.x1&&f>=d.z0&&f<=d.z1)??null,furnishings:o}}function L_(i){const e=new dh(i,i,as);return e.minFilter=e.magFilter=It,e.compareFunction=sh,new ln(i,i,{depthTexture:e,minFilter:Xt,magFilter:Xt})}function I_(i){const{sun:e,walls:t}=i,n=i.openings.filter(h=>h.kind==="door"),o=t.filter(h=>h.outer&&h.kind!=="overhead"&&h.kind!=="wall").map(h=>{const{low:u,top:f}=jv(h.kind,h.vertical?h.z1-h.z0:h.x1-h.x0),d=h.vertical?h.z1-h.z0:h.x1-h.x0;return{w:h,low:u,top:f,area:d*(f-u),x:(h.x0+h.x1)*.5,z:(h.z0+h.z1)*.5}}),s=e.position.clone().sub(e.target.position).normalize(),r={sunDepth:{value:null},sunMatrix:{value:e.shadow.matrix},litRoom:{value:0},key:{value:s}};function a(h,u,f){const d=u-h.x,m=f-h.z;for(const g of t){const x=g.vertical?((g.x0+g.x1)*.5-h.x)/d:((g.z0+g.z1)*.5-h.z)/m;if(!(x>0&&x<1-1e-6))continue;const p=g.vertical?h.z+m*x:h.x+d*x;if(g.vertical?p>=g.z0&&p<=g.z1:p>=g.x0&&p<=g.x1)return!1}return!0}function l(h,u,f){const d=h.vertical?f.x:f.z,m=(h.vertical?(h.x0+h.x1)*.5-u.x:(h.z0+h.z1)*.5-u.z)/d;if(!(m>0))return-1;const g=h.vertical?u.z+m*f.z:u.x+m*f.x;return(h.vertical?g>h.z0&&g<h.z1:g>h.x0&&g<h.x1)?m:-1}function c(){const h=new se(0,1,0),u=new se,f=new se,d={value:0},m={...r,skyAxis:{value:h},skyWeight:d};let g=-1/0,x=0;function p(_,y){if(y-g<.033&&y>=g)return x;const b=g>y?1:1-Math.exp(-12*(y-g));g=y;let T=0,w=0;u.set(0,1e-4,0);for(const{w:A,low:R,top:S,area:v,x:M,z:E}of o){f.set(M-_.x,(R+S)*.5-_.y,E-_.z);const L=f.length();if(L>31)continue;const C=Math.abs(A.vertical?f.x:f.z)/L;if(C<.02)continue;const I=l(A,_,s);if(I>0){const W=_.y+I*s.y;W>R&&W<S&&a(_,_.x+I*s.x,_.z+I*s.z)&&!n.some(H=>{const k=l(H,_,s);return k>0&&k<I&&_.y+k*s.y>Wv})&&(w=1)}if(!a(_,M,E))continue;const U=C*v/(L*L+.24*v);T+=U,u.addScaledVector(f,U/L)}return h.lerp(u.normalize(),b).normalize(),d.value+=(Math.min(1.15,T*.69)-d.value)*b,x+=(w-x)*b,x}return{uniforms:m,update:p}}return{uniforms:r,daylight:c,refresh(){r.sunDepth.value=e.shadow.map?.depthTexture,r.litRoom.value=+!!r.sunDepth.value}}}const Vd=`
uniform vec3 key,skyAxis;
uniform float skyWeight;
uniform sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform float litRoom;
float sunlight(vec3 wp){
 vec4 c=sunMatrix*vec4(wp,1.);
 if(litRoom<.5||min(c.x,c.y)<0.||max(c.x,c.y)>1.)return .34;
 return texture(sunDepth,vec3(c.xy,c.z-.00083));
}
`,Bn=768;function Yv(i,e,t){const n=new hi,o=new lh,s=new We(t.z/-t.x,t.y/-t.x),r=new Map,a=new Ti;for(const g of e){if(!g.castShadow||g.material.transparent)continue;g.updateWorldMatrix(!0,!1);const x=g.geometry;if(x.boundingBox||x.computeBoundingBox(),a.copy(x.boundingBox).applyMatrix4(g.matrixWorld),a.min.x>-4.05||a.max.y<.1)continue;const p=g.material.alphaTest>0?g.material.map:null;r.has(p)||r.set(p,new Ht({uniforms:{slope:{value:s},mask:{value:p}},side:dn,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
     uniform vec2 slope;
     varying vec3 surface;
     void main(){
      vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
      vec2 pane=wp.zy+(wp.x+7.96)*slope;
      surface=vec3(uv,wp.x);
      gl_Position=vec4((pane-vec2(0.,5.))*.2,0.,1.);
     }`,fragmentShader:`
     uniform sampler2D mask;
     varying vec3 surface;
     void main(){
      if(surface.z> -4.05)discard;
      ${p?"if(texture2D(mask,surface.xy).a<.42)discard;":""}
      gl_FragColor=vec4(0.,0.,0.,1.);
     }`}));const _=new Qt(x,r.get(p));_.matrix.copy(g.matrixWorld),_.matrixAutoUpdate=!1,_.frustumCulled=!1,n.add(_)}const l=new ln(Bn,Bn,{depthBuffer:!1}),c=new Uint8Array(Bn*Bn*4),h=i.getRenderTarget();n.background=new ut(16777215);try{i.setRenderTarget(l),i.render(n,o),i.readRenderTargetPixels(l,0,0,Bn,Bn,c)}finally{i.setRenderTarget(h),l.dispose();for(const g of r.values())g.dispose()}const u=new Uint8Array(Bn*Bn),f=new Uint8Array(u.length);for(let g=0;g<u.length;g++)u[g]=c[g*4];const d=(g,x,p)=>{for(let _=0;_<Bn;_++){let y=0;const b=_*Bn;for(let T=-p;T<Bn;T++)y+=g[b+Math.min(Bn-1,T+p)],T>p&&(y-=g[b+T-p-1]),T>=0&&(x[_+T*Bn]=Math.round(y/(p+1+Math.min(T,p))))}};for(const g of[7,8,8])d(u,f,g),d(f,u,g+3);const m=new Ni(u,Bn,Bn,Os);return m.minFilter=m.magFilter=It,m.needsUpdate=!0,m}function pf(i,e,t){const{width:n,height:o,data:s}=i.image,r=Math.min(n-1.001,Math.max(0,n*e-.5)),a=Math.min(o-1.001,Math.max(0,o*t-.5)),l=Math.floor(a)*n+Math.floor(r),c=h=>zi.lerp(s[h],s[h+1],r%1);return zi.lerp(c(l),c(l+n),a%1)/255}function $v(i,e){const t=i.windowMap.value;if(!t)return 1;const n=e.z-(e.x+7.96)*2.21/8,o=e.y+(e.x+7.96)*6.26/8,s=(n+5)*.1,r=o*.1,a=i.canopyShift.value,l=pf(i.canopyMap.value,s+.1*a.x*(.92+.13*n),r+.1*a.y*(.92+.13*o));return pf(t,s,r)*(1-.94*l)}function D_(i,e,t,n){const o=new ln(512,512,{type:pn,generateMipmaps:!0,minFilter:zn,magFilter:It}),s=new Mi(-7,7,7,-7,.01,3);return s.position.y=2,s.up.set(0,0,-1),s.lookAt(0,0,0),s.layers.set(7),i.traverse(r=>{(r.isLight||r.material===e||r.material===t)&&r.layers.enable(7)}),{texture:o.texture,update(r){const a=r.getRenderTarget();try{n.update(r),r.setRenderTarget(o),r.render(i,s)}finally{r.setRenderTarget(a)}}}}const Zv=`
 uniform sampler2D floorMap;
 vec3 reflectedFloor(vec3 point,vec3 n){
  float height=clamp(point.y-.014,.005,2.);
  vec2 uv=vec2(point.x,-point.z)/14.+.5;
  vec2 along=vec2(n.x,-n.z)*height/14.;
  vec2 across=vec2(-along.y,along.x);
  float tilt=smoothstep(-.94,.62,n.y);
  float radius=log2(1.+height*512./14.);
  float lobe=mix(.29,1.58,tilt);
  vec2 near=uv+.58*lobe*along;
  vec2 mid=uv+1.47*lobe*along;
  vec2 far=uv+3.87*lobe*along;
  vec3 bed=textureLod(floorMap,uv,radius-.51).rgb;
  vec3 closeLobe=textureLod(floorMap,near+.54*across,radius-.66).rgb
                +textureLod(floorMap,near-.54*across,radius-.66).rgb;
  vec3 middle=textureLod(floorMap,mid+1.13*across,radius+.23).rgb
             +textureLod(floorMap,mid-1.13*across,radius+.23).rgb;
  vec3 outer=textureLod(floorMap,far+2.07*across,radius+1.79).rgb
            +textureLod(floorMap,far-2.07*across,radius+1.79).rgb;
  float low=smoothstep(-.76,.03,n.y);
  vec3 light=mix(.45*bed+.185*closeLobe+.09*middle,
                 .16*closeLobe+.186*middle+.154*outer,low);
  return light*(.5-.5*n.y);
 }
`,Ra=64,pa=384;function Kv(i,e=!0){const t=()=>new ln(Ra,Ra,{depthBuffer:!1,type:pn,minFilter:It,magFilter:It});let n=t(),o=t();const s={lastRoom:{value:n.texture},thisRoom:{value:o.texture},exposureStep:{value:1}},r=new hi,a=new Mi(-1,1,1,-1,.1,2),l=new se,c=[];for(let g=0;g<pa;g++){const x=1-(g+.5)*2/pa,p=Math.sqrt(1-x*x),_=g*2.39996323;c.push(Math.cos(_)*p,x,Math.sin(_)*p,0)}const h=new Ni(new Float32Array(c),pa,1,Gn,Pn);h.needsUpdate=!0;const u=new Ht({defines:e?{SUNROOM:1}:{},uniforms:{room:{value:i},at:{value:l},rays:{value:h}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${Ra-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${pa};i++){
     vec3 ray=texelFetch(rays,ivec2(i,0),0).xyz;
     float weight=max(0.,dot(ray,n));
     if(weight<=0.)continue;
     vec3 light=textureLod(room,ray,4.19).rgb;
     // The sunroom replaces its one window with a local light.
     // In the house the probe includes all of the real openings.
     float window=0.;
     #ifdef SUNROOM
     vec3 hit=at+ray*((-7.96-at.x)/min(-.001,ray.x));
     float edge=min(4.43-abs(hit.z),3.56-abs(hit.y-4.84));
     window=smoothstep(-.49,.47,edge)*step(ray.x,0.);
     // Estimate how much of the opening is obscured by the plants,
     // drapery and mullions. Its apparent size varies along the coat.
     float transmission=smoothstep(.14,.84,dot(light,vec3(.2126,.7152,.0722)));
     sky+=weight*window*transmission;
     glass+=weight*window;
     #endif
     // Replace floor directions with the near-field estimate in
     // reflectedFloor. Keep a little wall/leg color near the horizon.
     float ground=1.-smoothstep(-.48,-.084,ray.y);
     sum+=weight*clamp(light,0.,2.5)*(1.-.71*window)*(1.-.87*ground);
     total+=weight;
    }
    // A few samples of partly open sky stabilize grazing directions.
    gl_FragColor=vec4(sum/total,(sky+5.)/(glass+6.));
   }`}),f=new Qt(new Co(2,2),u);f.frustumCulled=!1,r.add(f);let d=-1,m=!1;return{uniforms:s,update(g,x,p){if(p){const _=g.getRenderTarget(),y=n;n=o,o=y,l.copy(p);try{g.setRenderTarget(o),g.render(r,a)}finally{g.setRenderTarget(_)}s.lastRoom.value=n.texture,s.thisRoom.value=o.texture,d>=0&&(m=!0),d=x}s.exposureStep.value=m?zi.smoothstep(x-d,0,.386):1}}}const Hd=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${Ra}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,Xl=Zv+Hd+`
// Integrate the cosine-weighted solid angle of the window locally.
// The feet are closer to the sill and the rump may face the glass
// from the other end of a beam, even between eye probe updates.
float lightPatch(vec3 d,vec3 n){
 float r2=dot(d,d);
 float y=dot(n,d);
 // A panel vanishes gradually as its edge crosses the horizon.
 float x=max(0.,1.-abs(y));
 return (max(0.,y)+.25*x*x)/(r2*r2);
}
float openWindow(vec3 point,vec3 n,float transmission){
 vec3 c=vec3(-7.96,4.84,0.)-point;
 // Two Gaussian nodes per axis over an 8.86 by 7.12 opening.
 // Each patch contributes one quarter of the area divided by pi.
 vec3 a=vec3(0.,2.055,2.558),b=vec3(0.,2.055,-2.558);
 float sum=lightPatch(c-a,n)+lightPatch(c+a,n)+lightPatch(c-b,n)+lightPatch(c+b,n);
 return max(0.,-c.x)*5.02*sum*(.74+.26*transmission);
}
// A fraction of the light reflects at the cuticle before it reaches
// the pigment. Pull the broad reflection toward the fiber cone, then
// sample the room along this direction, including in the shade.
vec3 coatSheen(vec3 point,vec3 n,vec3 v,vec3 tangent){
 float f=clamp(dot(v,n),0.,1.);
 vec3 r=2.*f*n-v;
 r-=.55*tangent*dot(tangent,r+v);
 vec3 direction=normalize(r+.68*n)*mat3(viewMatrix);
 vec4 field=irradiance(direction);
 float opening=openWindow(point,direction,field.w);
 vec3 room=field.rgb*vec3(1.,1.086,1.17)+vec3(.81,.964,1.16)*opening;
 float radial=dot(tangent,v);
 float fresnel=.044+.109*pow(1.-f,3.);
 return room*(fresnel*(1.-.74*radial*radial));
}
vec3 bouncedLight(vec3 point,vec3 normal,vec3 dye,float sky,float visible){
 vec4 field=irradiance(normal);
 vec3 diffuse=field.rgb;
 // Retain the color of the rug and the cooler, softer light high on
 // the wall while adapting to the predominantly warm furnishings.
 // Below the horizon the bright piece of floor reflected into the
 // probe lies in the cat's own shadow directly under the body.
 vec3 indirect=diffuse*vec3(1.05,1.157,1.215)*(.735+.31*sky);
 vec3 rug=reflectedFloor(point,normal);
 // A nearby pale floor fills a downturned cheek. Its warmth
 // changes as the sun crosses the rug, even with a shaded muzzle.
 float low=1.-smoothstep(-.53,.44,normal.y);
 float closeFloor=1.-smoothstep(.026,.47,point.y);
 vec3 returnColor=mix(vec3(.697,.771,.874),vec3(.938,.955,1.019),low);
 indirect+=rug*mix(returnColor,vec3(1.556,1.32,1.095),closeFloor);
 indirect+=vec3(.017,.015,.016)+vec3(.076,.088,.106)*sky*sky;
 float opening=openWindow(point,normal,field.w);
 // The broad window is a directional source, independent of the
 // much warmer floor. A hidden corner receives the latter first.
 indirect*=.607+.081*sky;
 // At a low angle the light scattered back out through the
 // wool includes the warm underside as well as the skylight.
 vec3 glass=mix(vec3(1.15,1.39,1.69),vec3(1.242,1.34,1.46),closeFloor);
 indirect+=glass*opening*(.088+.912*visible)*1.683/(1.+.812*opening);
 float upright=smoothstep(-.67,.51,normal.y);
 indirect+=vec3(.021,.022,.024)*upright;
 return indirect*(1.+dye*(.284+.044*(1.-sky)));
}
`,tn=192,Gd=tn/16;function Jv(i,e){const t=new Uint8Array(tn*tn*tn*4),n=new Uint8Array(tn*tn*tn),o=[],s=new se(8,.25,8),r=e.clone().normalize(),a=new se,l=a.clone(),c=a.clone(),h=a.clone();for(const m of i){const{material:g,geometry:x}=m;if(!m.castShadow||g.transparent)continue;m.updateWorldMatrix(!0,!1);const p=x.attributes.position,_=x.index?.array,y=g.vertexColors&&x.attributes.color,b=g.color.clone();g.name.includes("leaves")?b.setRGB(.07,.16,.034):g.name.includes("pot")?b.setRGB(.24,.088,.04):g.name.includes("sofa")||g.name.includes("chair")?b.setRGB(.135,.078,.042):g.name.includes("table")?b.setRGB(.27,.125,.055):g.map&&b.multiply(new ut().fromArray(g.userData.meanAlbedo??[.29,.19,.123]));const T=g.alphaTest>0?86:255,w=(A,R)=>A.fromBufferAttribute(p,_?_[R]:R).applyMatrix4(m.matrixWorld).add(s).multiplyScalar(Gd);for(let A=0,R=_?.length??p.count;A<R;A+=3){w(a,A),w(l,A+1),w(c,A+2),l.sub(a),c.sub(a);const S=h.crossVectors(l,c).normalize().dot(r),v=Math.round(255*(g.side===dn?Math.abs(S):Math.max(0,S))),M=_?_[A]:A,E=T*Math.min(.92,b.r*(y?y.getX(M):1)),L=T*Math.min(.92,b.g*(y?y.getY(M):1)),C=T*Math.min(.92,b.b*(y?y.getZ(M):1)),I=Math.max(1,Math.ceil(1.4*l.length())),U=Math.max(1,Math.ceil(1.4*c.length()));for(let W=0;W<=I;W++){const H=W/I,k=a.x+H*l.x,q=a.y+H*l.y,ee=a.z+H*l.z;for(let j=0;j<=(1-H)*U;j++){const Y=j/U,le=Math.floor(k+c.x*Y),xe=Math.floor(q+c.y*Y),Z=Math.floor(ee+c.z*Y);if(le<0||le>=tn||xe<0||xe>=tn||Z<0||Z>=tn)continue;const J=4*(le+tn*(xe+tn*Z));if(!t[J+3])o.push(J);else if(n[J>>2]>v)continue;n[J>>2]=v,t[J]=E,t[J+1]=L,t[J+2]=C,t[J+3]=T}}}}const u=r.y/-r.x,f=r.z/-r.x;for(const m of o){const g=m/4%tn,x=Math.floor(m/(4*tn))%tn,p=Math.floor(m/(4*tn*tn));let _=n[m>>2]/255;for(let y=2;_>.03&&y<=g;y++){const b=Math.round(x+u*y),T=Math.round(p+f*y);if(b>=tn||T<0||T>=tn){_=0;break}const w=t[4*(g-y+tn*(b+tn*T))+3];_*=1-w/255}t[m]*=.22+.78*_,t[m+1]*=.22+.68*_,t[m+2]*=.22+.59*_}const d=new ah(t,tn,tn,tn);return d.minFilter=zn,d.magFilter=It,d.generateMipmaps=!0,d.needsUpdate=!0,d}function Qv(){const e=document.createElement("canvas");e.width=e.height=768;const t=e.getContext("2d");let n=9314;const o=()=>(n=Math.imul(n,48271)>>>0)/4294967296;t.scale(768/10,768/10),t.translate(5,0),t.strokeStyle=t.fillStyle="white",t.lineCap="round";function s(u,f,d,m,g){const x=u+m*Math.cos(d),p=f+m*Math.sin(d);if(t.lineWidth=.035*m+.006*g,t.beginPath(),t.moveTo(u,f),t.quadraticCurveTo((u+x)*.5,(f+p)*.5+.091*m,x,p),t.stroke(),g<2)for(let _=0;_<11;_++){const y=o()*2*Math.PI,b=.047+.083*o(),T=.356*Math.sqrt(o());t.beginPath(),t.ellipse(x+T*Math.cos(y),p+T*Math.sin(y),b,b*(.3+.36*o()),y,0,2*Math.PI),t.fill()}g&&(s(x,p,d+.13+.51*o(),m*(.55+.22*o()),g-1),s(x,p,d-.12-.62*o(),m*(.58+.17*o()),g-1))}s(-5.11,4.08,.69,1.58,5),s(-5.12,7.39,.22,1.21,4),s(5.23,3.16,2.41,1.86,5),s(3.51,10.21,-2.18,1.38,5);const r=t.getImageData(0,0,768,768).data,a=new Uint8Array(768*768),l=new Uint8Array(a.length);for(let u=0;u<a.length;u++)a[u]=r[u*4+3];function c(u,f,d){for(let m=0;m<768;m++){const g=m*768;let x=0;for(let p=-d;p<768;p++)x+=u[g+Math.min(p+d,767)],p>d&&(x-=u[g+p-d-1]),p>=0&&(f[m+768*p]=x/(d+1+Math.min(d,p)))}}for(const u of[4,4,5])c(a,l,u),c(l,a,u);const h=new Ni(a,768,768,Os);return h.minFilter=h.magFilter=It,h.needsUpdate=!0,h}const Cr=`
 uniform highp sampler2D canopyMap,windowMap;
 uniform float windowReady;
 uniform vec2 canopyShift;
 vec2 aperturePoint(vec3 point){
  return point.zy+(point.x+7.96)*vec2(-2.21,6.26)/8.;
 }
 float leavesAt(vec2 pane){
  vec2 uv=(pane+vec2(5.,0.)+canopyShift*(.92+.13*pane.xy))*.1;
  return 1.-.94*textureLod(canopyMap,uv,0.).r;
 }
 float windowSun(vec3 point){
  vec2 pane=aperturePoint(point);
  vec2 uv=(pane+vec2(5.,0.))*.1;
  float glass=textureLod(windowMap,uv,0.).r;
  return mix(1.,glass,windowReady)*leavesAt(pane);
 }
`,ey=Cr+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${tn}.,max(0.,log2(radius)-1.54));
   float amount=min(.98/max(.001,cell.a),.286*radius+.22);
   light+=(1.-light.a)*amount*cell;
   radius*=1.89;
  }
  return light;
 }
 // Integrate the projected area of the four quarters of the window.
 float windowQuarter(vec3 p,vec3 n,vec2 offset){
  vec3 delta=vec3(-7.91,4.88+offset.x,offset.y)-p;
  float d=dot(delta,delta);
  return max(0.,dot(delta,n))*max(0.,-delta.x)*17./((d+7.)*(d+7.));
 }
 vec4 bounceRoom(vec3 p,vec3 n){
  vec3 coord=(p+vec3(8.,.25,8.))*${Gd}.+n*1.1;
  vec3 t=normalize(cross(n,abs(n.y)>.95?vec3(1,0,0):vec3(0,1,0)));
  vec3 b=cross(n,t);
  vec4 r=gatherRoom(coord,n)*.2;
  r+=gatherRoom(coord,.712*n+.702*t)*.2;
  r+=gatherRoom(coord,.712*n-.702*t)*.2;
  r+=gatherRoom(coord,.712*n+.702*b)*.2;
  r+=gatherRoom(coord,.712*n-.702*b)*.2;
  float sky=windowQuarter(p,n,vec2(1.82,2.2))+windowQuarter(p,n,vec2(1.82,-2.2))
           +windowQuarter(p,n,vec2(-1.82,2.2))+windowQuarter(p,n,vec2(-1.82,-2.2));
  float visible=clamp(1.-r.a,0.,1.);
  vec3 window=vec3(.41,.459,.506)*sky*(.18+.82*visible);
  vec3 bounce=r.rgb*(.38+.41*visible);
  // Diffuse return from the large floor patch struck by the window.
  // Only a fraction of the emitter can be seen above a nearby sill.
  vec3 sunpool=vec3(1.,.025,.92)-p;
  float floorBounce=max(0.,dot(sunpool,n))/sqrt(4.+dot(sunpool,sunpool));
  bounce+=vec3(.127,.097,.073)*floorBounce*(.25+.75*visible);
  return vec4(window+bounce,visible);
 }
`;function U_(i,e,t){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:Qv()},canopyShift:{value:new We}},o=new ah(new Uint8Array(4),1,1,1);o.needsUpdate=!0;const s=[],r=new Set,a={value:o},l=c=>{c.traverse(h=>{if(!h.isMesh||!h.material.isMeshStandardMaterial)return;s.push(h);const u=h.material;if(r.has(u))return;r.add(u);const f=u.onBeforeCompile,d=u.customProgramCacheKey();u.customProgramCacheKey=()=>d+"-room",u.onBeforeCompile=function(m,g){f.call(this,m,g),m.uniforms.daylight=a,Object.assign(m.uniforms,n),m.vertexShader=`varying vec3 chamber;
`+m.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),m.fragmentShader=ey+m.fragmentShader.replace("#include <aomap_fragment>",`
     #include <aomap_fragment>
     vec3 facing=normalize(nonPerturbedNormal*mat3(viewMatrix));
     vec4 gi=bounceRoom(chamber,facing);
     float access=.22+.78*gi.a;
     reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*access+gi.rgb*material.diffuseColor;
     reflectedLight.indirectSpecular*=access;
     float tree=leavesAt(aperturePoint(chamber));
     reflectedLight.directDiffuse*=(.84+.16*access)*mix(.045,1.,tree);
     reflectedLight.directSpecular*=tree;
     #ifdef GROUND_RECEIVER
      vec2 floorLight=rugLight(chamber);
      reflectedLight.indirectDiffuse*=floorLight.y;
      reflectedLight.indirectSpecular*=floorLight.y;
      reflectedLight.directDiffuse*=floorLight.x;
      reflectedLight.directSpecular*=floorLight.x;
     #endif
    `)}})};for(const c of i.children)l(c);return{register:l,uniforms:n,bake(){a.value=Jv(s,e.position),o.dispose(),n.windowMap.value=Yv(t,s,e.position),n.windowReady.value=1},wind(c){n.canopyShift.value.set(.98+.041*Math.sin(.46*c)+.018*Math.sin(1.27*c),-.32+.027*Math.sin(c*.63+.24))}}}function ty(i,e){const t=new Wf(384,{type:pn,generateMipmaps:!0,minFilter:zn}),n=Kv(t.texture),o=new Hf(.032,36,t);let s=-1,r=-1;const a=new se(100,100,100),l=new se;return{tex:t.texture,uniforms:n.uniforms,capture(c,h,u){n.update(c,h.time),l.set(0,.474,.83).applyMatrix4(u);const f=e.children.length;if(s>=0&&h.time-s<.45||r===f&&h.time>2.2&&l.distanceToSquared(a)<.57)return;o.position.copy(l);const d=i.visible,m=c.shadowMap.autoUpdate;try{i.visible=!1,c.shadowMap.autoUpdate=!1,o.update(c,e)}finally{i.visible=d,c.shadowMap.autoUpdate=m}n.update(c,h.time,l),s=h.time,r=f,a.copy(l)}}}const ny=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,iy=Hd+`
uniform float side,blink,dilation;
uniform vec3 gaze,irisTone;
uniform sampler2D irisTex;
uniform samplerCube room;
uniform mat3 orient;

centroid varying vec3 at,worldPoint;
uniform highp sampler2D rimTex;
uniform float nasalShift;
vec2 rims(float u){
 float x=(clamp(u,-1.,1.)+1.)*128.;
 int ix=min(255,int(x));
 return mix(texelFetch(rimTex,ivec2(ix,0),0).rg,texelFetch(rimTex,ivec2(ix+1,0),0).rg,x-float(ix));
}
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float sq(float x){return x*x;}
// Broken folds on the iris. Generate threads on a direction vector so
// there is no seam across the pupil. Filter at the local pixel footprint.
float bundle(vec2 v,float frequency){
 float x=v.x*frequency+17.33*v.y;
 float y=v.y*frequency-13.59*v.x;
 float pixel=max(fwidth(x),fwidth(y));
 return sin(x+.74*sin(.81*y))*(.6+.4*sin(y))*(1.-smoothstep(.83,3.8,pixel));
}
// Trace a reflection past the upper and lower folds in corneal space.
// The two eyes see different portions of the room. At a grazing angle
// the silhouette of the nearer margin travels across the reflected sky.
float seenPastLids(vec3 origin,vec3 path){
 float clear=1.;
 for(int j=1;j<=10;j++){
  float t=float(j)*(.00068+.000314*float(j));
  vec3 h=origin+t*path;
  vec2 rim=rims((h.x+nasalShift)/.0388);
  float inner=h.y-rim.x;
  float above=rim.y-h.y;
  float open=min(.0388-abs(h.x+nasalShift),min(inner,above));
  // The first half millimetre is wet. The fur starts back from it,
  // catching the longer rays through the reflection of the brow.
  float bump=dot(h.xy,h.xy);
  float globe=sqrt(max(.0001,sq(.0515)-bump))+.0034*sq(max(0.,1.-bump/sq(.0398)));
  float fur=smoothstep(.0,.007,-open);
  float guard=.00054*sin(1143.*h.x+side)+.00027*sin(2158.*h.x+361.*h.y);
  float overhang=.00166+fur*(.0046+.0027*smoothstep(.0,.012,h.y)+guard);
  float clearance=h.z-globe-overhang;
  float w=.0013+.22*t;
  float hit=(1.-smoothstep(-w,w,clearance))*(1.-smoothstep(-w,w,open));
  clear=min(clear,1.-hit);
 }
 return clear;
}
// Solve for the entry point on the tear film for daylight reaching
// this particular location on the iris. Follow the transmitted ray
// back out, then test the path against the two moving lid margins.
float chamberLight(vec3 samplePoint,vec3 source,float softness,out vec3 entry){
 vec3 normal=normalize(samplePoint),q=samplePoint;
 for(int i=0;i<4;i++){
  vec3 toward=-refract(-source,normal,.747);
  float b=dot(samplePoint,toward);
  float swell=max(0.,1.-dot(q.xy,q.xy)/sq(.0398));
  float outer=.0515+.0034*swell*swell;
  float travel=sqrt(max(.0,b*b+outer*outer-dot(samplePoint,samplePoint)))-b;
  q=samplePoint+toward*travel;
  normal=normalize(q+vec3(.425*swell*q.xy,0.));
 }
 entry=q;
 vec2 lid=rims((q.x+nasalShift)/.0388);
 float approach=dot(normal,source);
 float edge=min(.0386-abs(q.x+nasalShift),min(q.y-lid.x,lid.y-q.y-.0021));
 return smoothstep(-softness,softness,edge)*smoothstep(.02,.046,q.z)
      *smoothstep(-.13,.58,approach)*(.58+.5*max(0.,approach));
}
void main(){
 vec2 xy=at.xy;
 float dome=max(0.,1.-dot(xy,xy)/sq(.0398));
 float r=sqrt(max(.000001,sq(.0515)-dot(xy,xy)));
 vec3 n=normalize(vec3(xy*(1./r+8.59*dome),1.));
 if(at.z<.012)n=normalize(at);
 vec3 V=normalize(transpose(orient)*(cameraPosition-worldPoint));
 #ifdef HOUSE
 vec3 light=key;
 #else
 vec3 light=normalize(vec3(-8.,6.26,-2.21));
 #endif
 vec3 localLight=transpose(orient)*light;
 float sunny=smoothstep(-.36,.68,localLight.z);
 // Snell refraction. Rotate both the ray and contact point into the
 // optical axis, preserving the distance between pupil and cornea.
 vec3 ray=refract(-V,n,.747);
 vec3 p=at;
 // The corneal apex is temporal to the visual axis. Optical
 // centering is set in the mirrored globe, independent of the
 // extra inward rotation needed to follow a nearby subject.
 mat2 yaw=turn(side*gaze.x-${Za-Id}-gaze.z);
 mat2 pitch=turn(-gaze.y);
 p.xz=yaw*p.xz;ray.xz=yaw*ray.xz;
 p.yz=pitch*p.yz;ray.yz=pitch*ray.yz;
 float t=0.;
 vec2 q=p.xy;
 for(int i=0;i<4;i++){
  float z=.03835-3.85*min(.00165,dot(q,q));
  t=max(0.,(p.z-z)/max(.11,-ray.z));
  q=p.xy+ray.xy*t;
 }
 // Transform the iris surface back out of gaze space. Incident
 // illumination stays fixed relative to the room as the eyes track.
 vec3 iris=p+ray*t;
 iris.yz=transpose(pitch)*iris.yz;
 iris.xz=transpose(yaw)*iris.xz;
 #ifdef HOUSE
 vec3 windowDir=transpose(orient)*skyAxis;
 #else
 vec3 windowDir=normalize(transpose(orient)*(vec3(-7.96,4.76,.13)-worldPoint));
 #endif
 // The window subtends a wide angle from the rug. Follow several
 // parts through the dome, retaining the soft transition cast by
 // the upper lid when only the lower panes are still visible.
 #ifdef HOUSE
 vec3 u=transpose(orient)*normalize(vec3(skyAxis.z+.0001,0.,-skyAxis.x))*.34;
 #else
 vec3 u=transpose(orient)*vec3(0.,0.,.34);
 #endif
 vec3 v=transpose(orient)*vec3(0.,.27,0.);
 vec3 q0,entry;
 float sky=.28*chamberLight(iris,windowDir,.0062,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir+u+v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir-u+v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir+u-v),.0047,q0);
 sky+=.18*chamberLight(iris,normalize(windowDir-u-v),.0047,q0);
 #ifdef HOUSE
 sky*=.25+.72*skyWeight;
 float beam=chamberLight(iris,localLight,.0021,entry)*sunlight(worldPoint);
 #else
 float beam=chamberLight(iris,localLight,.0021,entry)*windowSun(worldPoint);
 #endif
 // A curved entrance concentrates parallel sunlight. Project
 // each small patch on the cornea into the source plane and
 // compare its area to the patch illuminated inside the eye.
 float flux=abs(dot(cross(dFdx(entry),dFdy(entry)),localLight));
 float areaInside=length(cross(dFdx(iris),dFdy(iris)));
 float caustic=clamp(flux/max(1.e-12,areaInside),.23,2.93);
 beam*=mix(1.,caustic,.66);
 float radius=length(q);
 vec2 dir=q/max(.000001,radius);
 // A constricted feline pupil has a longer tapered slit. Small
 // asymmetries in the constrictor persist as the pupil opens.
 // With less daylight the entrance becomes rounder as well as
 // wider. Leave a band of iris below the pupil in a raised gaze.
 vec2 opening=vec2(.00149+.0215*dilation,.0151+.0114*dilation);
 vec2 shape=abs(dir)/opening;
 float power=1.413+1.024*dilation;
 float radial=pow(max(.1,pow(shape.x,power)+pow(shape.y,power)),-1./power);
 float irisCoord=clamp((radius-radial)/max(.0001,.0396-radial),0.,1.);
 vec2 st=vec2(dir.x*side,dir.y);
 // Two layers at different depths. The underlying amber flecks are
 // displaced slightly relative to the blue-green collagen above them.
 vec2 irisUV=.5+st*vec2(1.,-1.)*(.115+.361*irisCoord);
 vec3 body=texture2D(irisTex,irisUV).rgb;
 vec3 fibers=texture2D(irisTex,.5+turn(side*.63)*(irisUV-.5)*.96+ray.xy*.026).rgb;
 float d=dot(body,vec3(.27,.63,.1));
 float strands=dot(fibers,vec3(.29,.61,.1));
 float yellow=smoothstep(.0,.34,body.r-body.g+.11*strands);
 // Long radial fibers give way to short branching crypts toward
 // the pupil. They shear gently as the pupillary sphincter contracts.
 vec2 area=turn(.048*irisCoord+.17*(strands-.4)+side*.58)*st;
 vec2 spokes=turn(.13*d+.036*irisCoord)*st;
 float warm=bundle(spokes,31.);
 float rays=.66*bundle(area,73.)+.48*bundle(spokes,150.);
 vec3 tint=mix(vec3(.243,.295,.244),vec3(.314,.297,.192),yellow);
 tint=mix(vec3(.158,.144,.101),tint,smoothstep(.045,.42,irisCoord+.056*warm));
 tint*=1.+(.151*warm+.316*rays)*smoothstep(-.1,.27,irisCoord);
 tint*=.48+.69*smoothstep(.032,.65,d)+.27*strands;
 tint*=.89+.18*smoothstep(.012,.076,abs(d-strands));
 // The pupil opens into a dark chamber. A scalloped pigmented edge
 // gives way to the narrower collarette just inside the stroma.
 // Uneven pigment density in the pupillary ruff. Use continuous
 // directions so there is no polar seam when the globe turns.
 float radialThreads=texture2D(irisTex,.5+st*vec2(.266,-.266)).g;
 float eccentricity=.00041*dir.x*dir.y+.00013*side*dir.y;
 float border=radius-radial+.00083*(radialThreads-.34)+eccentricity+.00018*warm;
 float blur=max(.00056,.77*fwidth(border));
 float pupil=smoothstep(-blur,blur,border);
 float innerFiber=smoothstep(.0,.0016,border)*(1.-smoothstep(.003,.011,border));
 tint*=.52+.48*smoothstep(.0001,.0031,border);
 tint*=1.+innerFiber*(radialThreads-.41)*.94;
 tint+=vec3(.017,.023,.01)*smoothstep(.4,.68,d)*smoothstep(.14,.58,irisCoord);
 float crest=irisCoord-.158+.073*strands+.024*warm+.017*rays;
 tint*=1.-.34*exp(-sq(crest*34.));
 tint+=vec3(.043,.032,.016)*exp(-sq((crest-.046)*22.))*smoothstep(.12,.62,radialThreads);
 tint*=1.-.79*smoothstep(.0296,.0384,radius);
 float forward=dot(-dir,normalize(localLight.xy+vec2(.001,.55)));
 tint*=mix(vec3(.81,.836,.78),vec3(1.018,1.019,.993),sunny);
 tint*=.74+.54*smoothstep(-.63,1.,forward);
 vec2 bounds=rims((xy.x+nasalShift)/.0388);
 float upper=bounds.y-xy.y,lower=xy.y-bounds.x;
 // The orbital roof shelters the iris, especially in a sidelong
 // glance. Diffuse scattering keeps the inner lower arc milky.
 // The upper rim screens a band of the dome from the sky. The
 // clumped roots on its outer edge break up this soft shadow.
 float fringe=.00046*sin(821.*xy.x+side)+.00028*sin(2531.*xy.x);
 float eave=upper+.049*xy.x+fringe;
 float lidShade=.173+.82*smoothstep(-.001,.026,eave);
 lidShade*=.72+.28*smoothstep(.0005,.0067,eave);
 float lightIn=(.433+.327*sky+.442*beam)*lidShade*(.18+.82*smoothstep(-.001,.0076,lower));
 // The broad patch of opposite wall visible through the lower
 // opening still illuminates the iris in the shadow of the brow.
 // Follow three incoming directions through the cornea. Reuse the
 // convolved room probe so the fill falls off in a dark corner.
 #ifdef HOUSE
 vec3 towardWall=normalize(vec3(-skyAxis.x,.28,-skyAxis.z));
 #else
 vec3 towardWall=normalize(vec3(7.8,2.07,.49)-worldPoint);
 #endif
 vec3 opposite=transpose(orient)*towardWall;
 vec3 forwardRay=normalize(opposite+vec3(0.,-.32,.9));
 vec3 inRoom=irradiance(orient*forwardRay).rgb*vec3(1.02,1.138,1.23);
 float bounced=.48*chamberLight(iris,forwardRay,.007,q0)
             +.28*chamberLight(iris,normalize(forwardRay+vec3(.56,.14,0.)),.007,q0)
             +.24*chamberLight(iris,normalize(forwardRay+vec3(-.55,-.21,0.)),.007,q0);
 float screened=smoothstep(.0003,.010,upper)*smoothstep(-.0005,.006,lower);
 float reflected=screened*bounced*(1.32-.66*sky)*(.82+.38*smoothstep(-.012,.009,xy.y));
 vec3 diffuse=lightIn+inRoom*reflected;
 diffuse*=vec3(1.,1.02,.967)/(1.+.21*beam+.075*sky);
 // A darkening of the limbus under the iris root. Its thickness
 // changes with perspective, independently of the opening.
 float limbus=smoothstep(.030,.0395,radius+.00063*warm);
 float limbalShade=1.-.49*limbus;
 lightIn*=limbalShade;
 // Very little light returns from the pupil. Resolve the oblique
 // shadow of the projecting iris lip on the chamber wall behind it.
 vec2 fall=q+ray.xy*.0064;
 float spill=exp(-sq(length(fall/opening)*1.36));
 vec3 chamber=vec3(.0023,.0026,.0024)+vec3(.0036,.0047,.0034)*spill;
 float lipShade=exp(-sq((border+.00051)/.00167));
 chamber*=1.-.73*lipShade;
 // A dim honey-colored line returns from the far side of the lip.
 float returnArc=smoothstep(-.12,.91,dot(dir,-normalize(localLight.xy+vec2(.01,.87))));
 chamber+=vec3(.012,.009,.005)*lipShade*returnArc*radialThreads;
 // Focus of the refracted light on the wall opposite the source.
 vec2 inward=normalize(localLight.xy+vec2(.01,.87));
 float crescent=pow(max(0.,dot(-dir,inward)),2.4);
 float focus=exp(-sq((irisCoord-.58+.09*crescent+.05*warm)*3.7));
 tint+=vec3(.055,.061,.038)*crescent*focus*(.46+.44*sky+.56*beam)*(.61+strands);
 // Scatter in the front of the iris brightens the lower quadrant
 // opposite the brow. The falloff tracks the pupil as she looks around.
 tint+=vec3(.015,.024,.017)*smoothstep(.08,.44,irisCoord)
            *(1.-smoothstep(.63,.92,irisCoord))*max(0.,-dir.y);
 // A glancing strip of subsurface light where the colored edge
 // disappears under the lower lid, broken up by the last iris fibers.
 float borderGlow=exp(-sq((lower-.0047)/.0026))*smoothstep(-.036,-.019,xy.x);
 tint+=vec3(.034,.043,.026)*borderGlow*(.49+sky+beam)*(.74+.58*strands);
 vec3 color=mix(chamber*lightIn,tint*irisTone*diffuse*limbalShade,pupil);
 color=mix(color,vec3(.051,.041,.033)*lightIn,smoothstep(.0365,.042,radius));
 // The fold at the tear duct lies above the iris. Its translucent
 // edge moves along the inner dome on a blink. At glancing angles
 // the fold occludes a little more of the recessed iris.
 float cover=.0051*smoothstep(.57,.978,blink);
 vec2 onFold=xy+V.xy*(.00073/max(.37,dot(n,V)));
 float margin=onFold.x+nasalShift+.34*onFold.y+.0008*sin(119.*onFold.y+.24*side)+.00518
            +.00039*sin(315.*onFold.y)-cover;
 float duct=1.-smoothstep(-.0346,-.0288,margin);
 float poolSide=smoothstep(-.036,-.03,margin);
 float red=.5+.5*sin(626.*onFold.y+sin(971.*onFold.x));
 float wetEdge=exp(-sq((margin+.03123)/.00061))*(1.-smoothstep(.001,.011,xy.y));
 vec3 tissue=mix(vec3(.092,.048,.039),vec3(.122,.094,.091),poolSide);
 tissue*=.98+.13*red;
 color=mix(color,tissue*(.37+.72*lightIn)*(.51+.49*smoothstep(0.,.0038,lower)),duct);
 color+=vec3(.079,.075,.076)*wetEdge*lightIn;
 vec3 R=normalize(orient*reflect(-V,n));
 float facing=clamp(dot(n,V),0.,1.);
 float fresnel=.0241+.86*pow(1.-facing,4.26);
 float viewSky=smoothstep(-.23,.56,R.y);
 #ifdef HOUSE
 // Resolve bright openings in the wet surface. The weaker return
 // below the horizon spreads across the lower cornea. Keep it well
 // below the brightness of the iris, even opposite a white sofa.
 vec3 curtain=skyAxis;
 vec3 roomRay=textureLod(room,R,1.16).rgb;
 vec3 low=textureLod(room,R,3.72).rgb;
 float luminous=smoothstep(.65,2.45,dot(roomRay,vec3(.213,.715,.072)));
 vec3 radiance=mix(low,roomRay,.27+.68*luminous)*(.29+.88*viewSky);
 radiance*=vec3(.79,.89,1.)/(1.+.076*radiance);
 float windowSide=max(0.,dot(R,skyAxis));
 float glass=skyWeight*windowSide*windowSide*smoothstep(-.047,.24,R.y);
 radiance+=roomRay*(glass*(.68+3.63*luminous));
 radiance+=vec3(.41,.52,.67)*glass;
 float highlight=pow(clamp(dot(R,light),0.,1.),1605.);
 radiance+=vec3(55.,49.,38.)*highlight*sunlight(worldPoint);
 #else
 vec3 radiance=textureLod(room,R,1.46).rgb;
 // Protect the room highlights while preserving the dim reflected floor.
 radiance=radiance/(1.+.052*radiance);
 // The bright upper wall occupies a narrow band on the dome. The
 // furnishings and reflected floor remain legible below that band.
 float backRoom=smoothstep(-.61,.44,R.x);
 radiance*=(1.01+3.31*viewSky)*(.98+.52*backRoom);
 // Outside is much brighter than the indirect interior. Gate that
 // exposure by the real opening, retaining the garden in each pane.
 vec3 atWindow=worldPoint+R*((-7.96-worldPoint.x)/min(-.001,R.x));
 float outside=(1.-smoothstep(4.14,4.55,abs(atWindow.z)))*
               (1.-smoothstep(3.42,3.85,abs(atWindow.y-4.86)))*step(R.x,0.);
 radiance+=outside*(vec3(.645,.81,.92)+sqrt(max(vec3(0.),radiance))*1.191);
 // A large soft light reflected off the ceiling has a hot center.
 float skylight=clamp(dot(R,normalize(vec3(.25,.69,.78))),0.,1.);
 radiance+=vec3(.93,1.04,1.15)*(1.73*pow(skylight,14.)+8.*pow(skylight,1176.));
 // A narrow fold in the sunlit curtain has a much higher radiance
 // than the rest of the room. Reflect its elongated contour on the dome.
 vec3 curtain=normalize(vec3(-6.25,5.38,6.8)-worldPoint);
 vec3 edge=normalize(cross(curtain,vec3(0.,1.,0.)));
 vec2 patchUV=vec2(dot(R,edge),dot(R,cross(edge,curtain)));
 patchUV.x+=.16*patchUV.y;
 vec2 folds=abs(patchUV/vec2(.038,.081));
 float catchlight=exp(-dot(folds,folds));
 float fold=exp(-sq((patchUV.x-.073)/.018)-sq((patchUV.y+.013)/.064));
 radiance+=vec3(.93,1.,1.09)*(41.*catchlight+21.*fold)*max(0.,dot(R,curtain));
 float key=pow(clamp(dot(R,light),0.,1.),1760.);
 radiance+=vec3(54.,48.,36.)*key*windowSun(worldPoint);
 // Broad daylight on the reveal of the opposite wall. This
 // return can be seen even with the window behind the ears.
 vec3 reveal=normalize(vec3(7.72,5.82,1.07)-worldPoint);
 vec3 paneX=normalize(cross(reveal,vec3(0.,1.,0.)));
 vec2 falloff=vec2(dot(R,paneX),dot(R,cross(paneX,reveal)));
 float reflectionBand=exp(-sq(falloff.x/.312)-sq(falloff.y/.183));
 float glint=exp(-sq((falloff.x+.073)/.053)-sq((falloff.y-.028)/.048));
 radiance+=vec3(.99,.927,.853)*(reflectionBand*1.23+glint*15.94)*max(0.,dot(R,reveal));
 radiance+=vec3(.24,.35,.46)*viewSky;
 #endif
 // The foreground ends of her own coat interrupt the ceiling
 // reflection. Seen obliquely, the reflected edge is softer.
 float visible=smoothstep(-.00032,.0035,min(upper,lower));
 // The reflection of an upper lid occludes the dome at shallow angles.
 vec3 localRay=transpose(orient)*R;
 float horizon=smoothstep(-.0021,.0106,eave-.0056*max(0.,localRay.y));
 float wall=seenPastLids(at,localRay)*(.166+.834*horizon);
 wall*=.24+.76*smoothstep(-.001,.0041,lower+.0036*min(0.,localRay.y));
 radiance=mix(vec3(.132,.093,.079),radiance,.025+.975*wall);
 // Cool diffuse skylight extends over the crest of the eye, while
 // the dimmer wall remains reflected below it.
 radiance+=wall*viewSky*vec3(.19,.261,.35)*smoothstep(-.028,.011,xy.y);
 float domeEdge=pow(1.-facing,1.72);
 radiance+=vec3(.413,.542,.636)*domeEdge*(.44+viewSky);
 radiance+=vec3(.27,.22,.18)*(1.-smoothstep(-.01,.004,R.y))*.23;
 // The fluid turns up to meet the moving lid. Measure distance
 // across the lid rather than along image Y, then project its slope
 // onto the globe. A strip of ceiling or sky rolls across the tear
 // as the head turns. Meniscus height varies between the puncta.
 const float dx=.000305;
 vec2 slope=(rims((xy.x+nasalShift+dx)/.0388)-rims((xy.x+nasalShift-dx)/.0388))/(2.*dx);
 vec3 toward=normalize(vec3(-slope.x,1.,0.));
 vec3 across=normalize(toward-n*dot(n,toward));
 float ripple=.000243*sin(387.*xy.x-.69*side)+.000063*sin(1037.*xy.x);
 float height=.00293+.00162*duct+.00066*sin(179.*xy.x-.39*side)+.00028*sin(723.*xy.x+side);
 float span=max(0.,lower*toward.y-.00066+ripple);
 float water=1.-smoothstep(.0003,height+.00085,span);
 float tilt=1.62*exp(-1.86*span/height);
 vec3 meniscus=normalize(n+tilt*across);
 vec3 path=orient*reflect(-V,meniscus);
 vec3 insideLight=textureLod(room,path,2.06).rgb;
 #ifdef HOUSE
 float sheen=pow(max(0.,dot(path,skyAxis)),36.);
 float beamSheen=pow(max(0.,dot(path,light)),183.)*sunlight(worldPoint);
 vec3 layer=insideLight*.14+vec3(.86,.92,1.)*(.04+.72*skyWeight*sheen+beamSheen);
 #else
 float shine=pow(max(0.,dot(path,normalize(vec3(.01,.87,.48)))),21.);
 float bar=pow(max(0.,dot(path,normalize(vec3(-.87,.41,.21)))),38.);
 float thin=pow(max(0.,dot(path,curtain)),68.);
 float daylight=.017+.073*smoothstep(-.34,.89,path.y);
 vec3 layer=insideLight*.168+vec3(.84,.917,.97)*(daylight+.36*shine+1.35*bar+.84*thin);
 // The wet lash line is a second refracting surface with its
 // own orientation. A few bright points appear and travel where
 // a narrow slice of sky is visible over the adjacent cheek.
 float beamSheen=pow(max(0.,dot(path,normalize(vec3(-.61,.74,.24)))),194.);
 layer+=vec3(.79,.9,.97)*beamSheen*.73;
 #endif
 float lidBounce=(.24+.17*poolSide)*water*(1.-blink);
 color=mix(color,vec3(.14,.108,.083)*(.32+.7*lightIn),lidBounce);
 float broken=.6+.29*sin(xy.x*223.+.37*sin(xy.x*711.))+.11*sin(1440.*xy.x);
 vec3 film=radiance*fresnel*visible;
 film+=layer*water*(.136+.819*broken)*(1.-blink)*smoothstep(.00003,.00054,span);
 float thread=exp(-sq((upper/sqrt(1.+sq(slope.y))-.001-.00014*sin(264.*xy.x))/.00041));
 film+=vec3(.092,.096,.11)*thread*(.25+.7*broken)*wall;
 float tear=exp(-sq((margin+.0316)/.0012)-sq((span-.00138)/.00076));
 film+=vec3(.309,.325,.34)*tear*smoothstep(0.,.004,upper);
 gl_FragColor=vec4(color*(1.-fresnel)+film,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function z_(i,e,t,n,o,s,r=[1,1,1]){const a=new Ar(.0515,192,144),l=a.attributes.position;for(let x=0;x<l.count;x++){if(l.getZ(x)<=0)continue;const p=Math.max(0,1-(l.getX(x)**2+l.getY(x)**2)/.0398**2);l.setZ(x,l.getZ(x)+.0034*p*p)}a.computeVertexNormals();const c=o??ty(i.parent,t),h=[-1,1].map(x=>{const p=new Ni(new Float32Array(514),257,1,Eo,Pn);p.minFilter=p.magFilter=Xt;const _={...s?.uniforms??n,...c.uniforms,rimTex:{value:p},side:{value:x},nasalShift:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new se},orient:{value:new xt},irisTone:{value:new se(...r)},irisTex:{value:e},room:{value:c.tex}},y=new Ht({uniforms:_,vertexShader:ny,defines:s?{HOUSE:1}:{},fragmentShader:(s?Vd:Cr)+iy}),b=new Qt(a,y);return b.name="Cornea and anterior chamber",b.position.set(wh*x,Ba,Oa-.0018*x),b.rotation.y=x*Za,b.scale.x=x,b.updateMatrix(),i.add(b),{side:x,ball:b,u:_}}),u=new rt,f=new se,d=new se;let m=0;function g(x,p,_){c.capture(_,x,p);const y=Math.max(0,Math.min(.1,x.time-m));f.setFromMatrixColumn(p,2).normalize();const b=Math.max(0,s?f.dot(s.uniforms.key.value):-.78*f.x+.618*f.y-.19*f.z);d.set(0,Ba,Oa+.051).applyMatrix4(p);const T=s?s.update(d,x.time):$v(n,d),w=Math.max(.23*x.alert,.157*(x.attention??0))+.12*(x.hunt?.load||0),A=Math.max(0,s?s.uniforms.skyWeight.value*f.dot(s.uniforms.skyAxis.value):-.893*f.x+.447*f.y),R=.31*A+(.23+.46*T)*b,S=.418*R/(R+.366),v=Math.min(.9,.491+w*(1-.25*A)+.028*x.pleasure-S+.01*x.breath);for(const{u:M,side:E,ball:L}of h){u.multiplyMatrices(p,L.matrix),f.setFromMatrixColumn(u,2),M.orient.value.setFromMatrix4(u).multiplyScalar(1/f.length());const C=v<M.dilation.value?5.9:2.7;M.dilation.value+=(v-M.dilation.value)*(1-Math.exp(-y*C)),M.blink.value=zd(x,E),M.nasalShift.value=Ud(M.blink.value);const I=M.rimTex.value;for(let U=0;U<=256;U++){const[W,H]=Nd(U/128-1,M.blink.value,E,x.gazeY);I.image.data[U*2]=W,I.image.data[U*2+1]=H}I.needsUpdate=!0,M.gaze.value.set(x.gazeX*Pd,x.gazeY*Dd(x.track)-Ld,x.vergence??0)}m=x.time}return Object.assign(g,{room:c.uniforms})}function sy(i,e,t,n){const o=e.geometry,s=1536,r=new ln(s,s,{type:pn,format:Eo,minFilter:zn,magFilter:It,generateMipmaps:!0}),a=new Mi(-1.88,1.88,1.88,-1.88,.1,5.3),l=new hi;l.background=new ut(16777215);const c=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function h(S,v){const M=new Ht({uniforms:t,vertexShader:v,fragmentShader:c,side:dn,toneMapped:!1}),E=new Qt(S,M);return E.frustumCulled=!1,l.add(E),E}const u="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";h(i.geometry,u);const f=i.getObjectByName("Tongue curl"),d=h(f.geometry,u);d.matrixAutoUpdate=!1;const m=new ja;for(const[S,v]of Object.entries(o.attributes))m.setAttribute(S,v);m.setIndex(o.index),m.instanceCount=Math.min(368e3,o.instanceCount);const x=(S=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${S};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");h(m,x);const p=new rt,_=new Qt(new Co(2,2),new Ht({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:dn}));_.name="Groom shadow",_.frustumCulled=!1,_.castShadow=!0,_.customDepthMaterial=new Ht({uniforms:{front:{value:r.texture},fromLight:{value:p}},vertexShader:`
   uniform mat4 fromLight;
   varying vec2 st;
   varying float scale;
   void main(){
    mat4 toRoom=projectionMatrix*modelViewMatrix*fromLight;
    st=uv;scale=.5*toRoom[2].z;
    gl_Position=toRoom*vec4(position.xy,0.,1.);
   }`,fragmentShader:`
   #include <packing>
   uniform sampler2D front;
   varying vec2 st;
   varying float scale;
   void main(){
    ivec2 dim=textureSize(front,0);
    ivec2 ij=ivec2(st*vec2(dim));
    float first=1.,second=1.,third=1.;
    // Use the third arrival. Unlike a single nearest sample this
    // ignores a lone guard hair crossing the open air in front of
    // a leg, but still resolves the denser tips behind it.
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     float q=texelFetch(front,clamp(ij+ivec2(i,j),ivec2(0),dim-1),0).r;
     third=min(third,max(second,q));
     second=min(second,max(first,q));
     first=min(first,q);
    }
    if(third>=1.)discard;
    float d=gl_FragCoord.z+third*scale;
    gl_FragDepth=d;
    gl_FragColor=packDepthToRGBA(d);
   }`}),i.add(_);const y=new ln(s,s,{depthBuffer:!1,type:pn,format:Gn,magFilter:It,minFilter:zn,generateMipmaps:!0}),b=new hi;b.background=new ut(0);const T=new Ht({uniforms:t,side:dn,depthWrite:!1,depthTest:!1,blending:Ga,blendEquation:gs,blendSrc:Fs,blendDst:Fs,transparent:!0,toneMapped:!1,vertexShader:x,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});T.forceSinglePass=!0;const w=new Qt(m,T);w.frustumCulled=!1,b.add(w),t.deepMap={value:y.texture};const A=new rt,R=new rt;return t.opticalMap={value:r.texture},t.lightSpace={value:R},S=>{d.visible=f.visible,d.visible&&(d.matrix.copy(f.matrix),d.matrixWorldNeedsUpdate=!0),A.copy(i.parent.matrix).invert(),a.position.copy(t.sun.value).transformDirection(A).multiplyScalar(2.7),a.lookAt(0,0,0),a.updateMatrixWorld(),R.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),p.copy(R).invert();const v=S.getRenderTarget();try{S.setRenderTarget(r),S.render(l,a),S.setRenderTarget(y),S.render(b,a)}finally{S.setRenderTarget(v)}}}const Mh=`
uniform sampler2D opticalMap,deepMap;
uniform mat4 lightSpace;
float visibility(vec2 moments,float z){
 float d=max(0.,z-moments.x);
 float variance=max(.000055,moments.y-moments.x*moments.x);
 return variance/(variance+d*d);
}
float sunTransmission(vec3 samplePoint){
 vec3 p=(lightSpace*vec4(samplePoint,1.)).xyz;
 vec2 uv=p.xy*.5+.5;
 vec2 nearMoments=textureLod(opticalMap,uv,1.21).xy;
 vec4 density=textureLod(deepMap,uv,1.21);
 float distanceIntoCoat=max(0.,(p.z-nearMoments.x)*2.6-.0014);
 vec4 amount=clamp((distanceIntoCoat-vec4(0.,.0074,.026,.059))/vec4(.0074,.0186,.033,.082),0.,1.);
 float coverage=dot(amount,vec4(density.x,density.yzw-density.xyz));
 float transmission=exp(-.33*max(0.,coverage));
 vec2 softMoments=textureLod(opticalMap,uv,3.55).xy;
 return .71*transmission*visibility(nearMoments,p.z-.003)+.29*visibility(softMoments,p.z-.0027);
}
`,Ri=()=>new se;function oy(i,e){const t=Ri(),n=Ri(),o=Ri(),s=Ri(),r=Ri(),a=Ri(),l=[Ri(),Ri(),Ri()],c=Ri().set(0,1,0);let h=0,u=1,f=0;const d=i.legs.filter(p=>p.fore),m=[.066,.066,.099];function g(p,_){const y=i.head.m.elements;t.set(y[1],y[5],y[9]),u=t.length(),t.multiplyScalar(1/u),h=(y[13]+.706)/u,f=2;for(let b=0;b<2;b++){const T=d[b].foot;l[b].copy(T.p).add(n.set(0,-.004,.031)).applyMatrix4(T.m).applyMatrix4(_)}if(p.toy){const b=l[f++];b.copy(p.toy).sub(p.pos).applyAxisAngle(c,-p.heading),b.y-=.727,b.applyMatrix4(_)}}function x(p,_,y,b){a.fromBufferAttribute(p,y);const T=b*e;let w=a.dot(t)+h<T?1:0;for(let A=0;A<f;A++)l[A].distanceToSquared(a)<(T+m[A])**2&&(w|=2<<A);if(w)for(let A=0;A<9;A++){let R=12e-6,S=0;for(let E=1;E<=e;E++){if(n.fromBufferAttribute(p,y+2*E),w&1){const L=-(n.dot(t)+h);L>R&&(s.copy(t),R=L,S=E)}for(let L=0;L<f;L++){if(!(w&2<<L))continue;o.subVectors(n,l[L]);const C=m[L]/u-o.length();C>R&&(s.copy(o).normalize(),R=C,S=E)}}if(!S)break;let v=0;for(let E=0;E<S;E++){const L=(E+.5)/S;r.fromBufferAttribute(_,y+2*E),v+=b*L*(2-L)*Math.max(.055,1-r.dot(s)**2)}const M=Math.min(.69,R*1.005/v);n.copy(a);for(let E=0;E<=e;E++){const L=y+2*E,C=Math.min(1,(E+.5)/S);r.fromBufferAttribute(_,L).addScaledVector(s,M*C*(2-C)).normalize();for(let I=L;I<L+2;I++)p.setXYZ(I,n.x,n.y,n.z),_.setXYZ(I,r.x,r.y,r.z);n.addScaledVector(r,b)}}}return{prepare:g,bend:x}}const Ka=[];for(const i of[-1,1])for(let e=0;e<4;e++)for(let t=0;t<4;t++){const n=e*4+t+.23*i,o=.03+.0138*t+.0034*(e%2)+.0029*Math.sin(15*n),s=.343+.009*e+.0028*Math.cos(9*n)+(.11+.037*e)*(o-.049)-2.7*(o-.051)**2;Ka.push({x:i*o,y:s,row:e,k:t,side:i})}function ry(){const t=new Uint8Array(131072);for(const{x:o,y:s,k:r,row:a}of Ka){const l=(o+.128)*2e3,c=(s-.28)*2e3,h=4.9+.48*r+.85*Math.sin(a*13+r+.13*o);for(let u=Math.floor(c)-17;u<=c+17;u++)for(let f=Math.floor(l)-17;f<=l+17;f++){const d=((f+.5-l)**2+.81*(u+.5-c)**2)/(h*h);t[u*512+f]=Math.max(t[u*512+f],Math.round(177*Math.exp(-d)+76*Math.exp(-d*.34)))}}const n=new Ni(t,512,256,Os);return n.magFilter=n.minFilter=It,n.needsUpdate=!0,n}function ay(i,e,t,n,o){if(t<.884||e<.321||e>.405||Math.abs(i)>.117)return 1;let s=0,r=0,a=0;for(const l of Ka){const c=(i-l.x)*l.side;if(c<-.015||c>.022)continue;const h=e-l.y-(.12+.038*l.row)*c;if(Math.abs(h)>.015)continue;const u=.0039+42e-5*l.k,f=(c/u)**2+(h/.0036)**2,d=Math.exp(-f*1.33),m=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),g=Math.exp(-(((c-.003)/.009)**2+(h/.0043)**2));s+=h*195*g,r+=d,a+=m}return n[o]+=.59*Math.sign(i)*s,n[o+2]+=.43*a-.81*r,1-.72*r+.16*a}function cy(i){const e=new Qt(i.surface,new ys({side:dn})),t=new Km($e(),$e(0,0,-1)),n=$e(),o=i.surface.attributes.position;return(s,r)=>{t.ray.origin.set(s,r,1.1);const a=s+","+r;let l=i.follicles?.get(a);l||(l=t.intersectObject(e,!1)[0],i.follicles?.set(a,{face:l.face,barycoord:l.barycoord}));const{a:c,b:h,c:u}=l.face,f=l.barycoord;return(d,m)=>d.fromBufferAttribute(o,c).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(o,h),f.y).addScaledVector(n.fromBufferAttribute(o,u),f.z).applyMatrix4(m)}}function N_(i,e,t={}){const n=[],o=[],s=[],r=cy(e),a=41,l=oy(e,a),c=[-1,1].flatMap(w=>[0,1,2,3].map(A=>({side:w,k:A,row:4,x:w*(.063+.012*A+.006*dt(A*4.53+w)),y:.528+.006*A+.006*He(7*A+w)})));for(const{side:w,k:A,row:R,x:S,y:v}of[...Ka,...c]){const M=R===4,E=R*4+A,L=He(E*39.35+w),C=dt(73*E+.57*w),I=dt(45.67*E+1.03*w+.27*L),U=M?.099+.019*A+.022*C:(.193+.037*A+.033*L+.034*I)*((w<0?[3,8,13]:[1,7,12]).includes(E)?.61:1),W=M?.37+.28*C:.443-.096*A+.142*C+.062*L,H=M?1.16-.135*A+.16*I:-.321+.187*R+.09*L+.083*C,k=M?.46+.16*C:.29+.128*L+.058*A,q=M?.212+.121*L:.748+.248*C+.193*I+.099*(3-R),ee=o.length/4;n.push({side:w,anchor:r(S,v),length:U,f:ee,brow:M,azimuth:W,elevation:H,sweep:k,droop:q,a:L,b:C,c:I});const j=E===7?.28:(M?.511:.69)+.17*L+.061*I,Y=(M?.412:.69+.059*A)+.13*C+.069*I;for(let le=0;le<=a;le++){const xe=le/a;for(let J of[-1,1])o.push(J,xe,j*(.32+.68*O(.014,.147,xe)),Y*(.65+.35*O(0,.075,xe)));const Z=ee+le*2;le<a&&s.push(Z,Z+1,Z+2,Z+2,Z+1,Z+3)}}const h=new kt;h.setIndex(s);const u=new Gt(new Float32Array(o.length/4*3),3),f=u.clone();h.setAttribute("position",u),h.setAttribute("axis",f),h.setAttribute("widthColor",new St(o,4));const d=Object.assign(t,{skull:{value:e.head.m},height:{value:1}}),m=new Ht({side:dn,transparent:!0,depthWrite:!0,uniforms:d,defines:t.skyAxis?{HOUSE:1}:{},vertexShader:(t.skyAxis?Vd:Mh+Cr)+`
 attribute vec3 axis;
 attribute vec4 widthColor;
 varying float coord,strength;
 varying vec3 tint;
 uniform float height;
 uniform mat4 skull;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   vec3 n=normalize(cross(v.xyz,mat3(modelViewMatrix)*axis));
   float pixel=-2.*v.z/(height*projectionMatrix[1][1]);
   float radius=.000373*widthColor.w*pow(1.-widthColor.y,.67);
   vec3 T=normalize(mat3(modelMatrix)*axis);
   #ifndef HOUSE
   vec3 key=normalize(vec3(-8.,6.26,-2.21));
   #endif
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vec3 toEye=normalize(cameraPosition-world);
   // Trace along the actual shaft. A hair passing in front of the pad
   // can emerge from the shadow of the face into a shaft of sunlight.
   float sky=smoothstep(.007,.146,world.y);
   #ifdef HOUSE
   float exposure=sunlight(world);
   vec3 soft=skyAxis;
   #else
   vec3 local=(skull*vec4(position,1.)).xyz;
   float exposure=sunTransmission(local)*windowSun(world);
   vec3 soft=normalize(vec3(-7.96,4.76,.13)-world);
   #endif
   float satin=exp(-13.*pow(abs(dot(T,normalize(toEye+soft))+.081),2.));
   float sheen=sqrt(max(0.,1.-pow(abs(dot(T,soft)),2.)));
   float glint=pow(max(0.,1.-abs(dot(T,normalize(key+toEye))-.065)),9.);
   v.xyz+=n*widthColor.x*(radius+pixel);
   coord=widthColor.x;strength=radius/pixel;
   vec3 reflected=vec3(.36,.322,.285)*(.67+.33*sky);
   reflected+=vec3(.74,.848,1.)*(.219*sheen+.32*satin)*(.51+.49*sky);
   float through=pow(max(0.,dot(key,-toEye)),3.);
   vec3 lit=vec3(.923,.788,.613)*exposure*(.55+.32*(1.-abs(dot(key,T)))+1.18*glint+1.04*through);
   tint=widthColor.z*(reflected+lit);
   gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 varying float coord,strength;
 varying vec3 tint;
 void main(){
   float d=abs(coord)*(strength+1.);
   float a=(1.-smoothstep(max(0.,strength-.68),strength+.88,d))*min(1.,strength*1.9);
   if(a<.011)discard;
   gl_FragColor=vec4(tint,.92*a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});m.forceSinglePass=!0;const g=new Qt(h,m);g.frustumCulled=!1,g.renderOrder=5,i.add(g);const x=new We,p=new rt,_=$e();let y=0,b=0,T=-1;return(w,A)=>{p.copy(e.head.m).invert(),l.prepare(w,p);const R=T<0?1:w.time-T;y+=(w.yaw-y)*(1-vn(-R*15)),b+=(w.pitch-b)*(1-vn(-R*17)),T=w.time,m.uniforms.height.value=A.getDrawingBufferSize(x).y;for(const{side:S,anchor:v,length:M,f:E,brow:L,azimuth:C,elevation:I,sweep:U,droop:W,a:H,b:k,c:q}of n){v(_,p);const ee=S<0?w.face.left:w.face.right,j=.363*w.face.reach-.19*w.sleep+.063*w.face.lift-.18*w.annoy+.028*w.breath+.076*w.face.scent,Y=(L?.22:1)*(j-.48*ee+.11*w.swat),le=.064*w.chin-.082*w.sleep+.027*He(w.time*2+H*.4)*w.walk+.12*ee,xe=M/a;let Z=_.x,J=_.y,fe=_.z-.0012;for(let de=0;de<=a;de++){const N=de/a,F=N*N,B=(.012*k+.032*F)*He(N*(6.17+2.91*H)+q*4.7),K=C+Y-U*(.77*N+.23*F)+B-S*.34*Math.tanh((y-w.yaw)*2.54)*F,te=I+le-W*(.35*N+.65*F)+.63*B+.26*Math.tanh((b-w.pitch)*2.61)*F,z=S*dt(te)*dt(K),ce=He(te),ae=dt(te)*He(K);for(let ye=0;ye<2;ye++)u.setXYZ(E+2*de+ye,Z,J,fe),f.setXYZ(E+2*de+ye,z,ce,ae);Z+=xe*z,J+=xe*ce,fe+=xe*ae}L||l.bend(u,f,E,xe)}u.needsUpdate=f.needsUpdate=!0}}function ly(i){const{rest:e,texture:t,rows:n}=i,o=t.image.data,s=n*512*4,{min:r,max:a,floor:l,sqrt:c}=Math,h=[],u=[];for(let A=0;A<e.count;A++){const R=e.getY(A),S=e.getZ(A);S<-.536||(R<-.352&&h.push(4*A),R>-.293&&R<.143&&S<.751&&u.push(4*A))}const f=new Float32Array(4*e.count),d=32,m=d*d,g=new Int32Array(d*m),x=new Int32Array(g.length),p=new Float32Array(h.length*6),_=new Int32Array(h.length),y=16*(m+d+1),b=1/Math.sqrt(183);let T=!1;function w(A){const R=r(1,1.51*a(A.lie,A.sit,A.stretch*.63));if(T&&f.fill(0),T=R>.001,!!T){g.fill(0);for(let S=0;S<h.length;S++){const v=h[S],M=y+l(9*o[v])+d*l(9*o[v+1])+m*l(9*o[v+2]);_[S]=M,g[M]+=6}for(let S=0,v=0;S<g.length;S++)v+=g[S],g[S]=x[S]=v;for(let S=0;S<h.length;S++){const v=h[S],M=g[_[S]]-=6;p[M]=o[v],p[M+1]=o[v+1],p[M+2]=o[v+2],p[M+3]=o[v+s],p[M+4]=o[v+s+1],p[M+5]=o[v+s+2]}for(const S of u){if(o[S+1]>-.14)continue;const v=S+s,M=v+s,E=o[v],L=o[v+1],C=o[v+2],I=o[M],U=o[M+1],W=o[M+2],H=.044-.016*a(0,-e.getY(S/4)*3),k=.645*H-H*(E*I+L*U+C*W),q=o[S]+k*E+H*I,ee=o[S+1]+k*L+H*U,j=o[S+2]+k*C+H*W;let Y=0,le=0,xe=0,Z=1e-4,J=0,fe=0;const de=l(9*(q+b)),N=l(9*(ee+b))*d,F=l(9*(j+b))*m;for(let z=l(9*(q-b));z<=de;z++)for(let ce=l(9*(ee-b))*d;ce<=N;ce+=d)for(let ae=l(9*(j-b))*m;ae<=F;ae+=m){const ye=y+z+ce+ae;for(let oe=g[ye],X=x[ye];oe<X;oe+=6){const ne=q-p[oe],pe=ee-p[oe+1],D=j-p[oe+2],P=1-183*(ne*ne+pe*pe+D*D);if(P<=0)continue;const G=p[oe+3],he=p[oe+4],ge=p[oe+5],Q=.66-.69*(E*G+L*he+C*ge),Ae=ne*G+pe*he+D*ge,Se=1.06+18*Ae;if(Q<=0||Se<=0)continue;const Ie=P*P*r(1,Q,Se);Y+=G*Ie,le+=he*Ie,xe+=ge*Ie,Z+=Ie,fe+=Ae*Ie,J=a(J,Ie)}}if(J===0)continue;const B=r(0,E*Y+L*le+C*xe),K=r(1,a(0,(.023-fe/Z)*22)),te=.306*R*K*K*(3-2*K)*J/a(.48*Z,c(Y*Y+le*le+xe*xe));Y-=.84*B*E,le-=.84*B*L,xe-=.84*B*C,f[S]=Y*te,f[S+1]=le*te,f[S+2]=xe*te}}}return{force:f,update:w}}const ql=.023,Va=96,jl=8,Yl=12,mf=`
 const float cell=${ql};
 const vec3 box=vec3(${Va}.,${Va*2}.,${jl*Yl}.);
 const vec2 tiles=vec2(${jl}.,${Yl}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function hy(i,e,t,n,o,s){const r=new ln(Va*jl,Va*2*Yl,{type:pn,depthBuffer:!1,minFilter:It,magFilter:It}),a=new ln(512,t.rows.value,{type:pn,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new hi,c=new hi,h=new Mi(-1,1,1,-1,.01,1),u=new kt,f=new kt;for(const y in e.attributes)u.setAttribute(y,e.attributes[y]);for(const y of["position","normal"])f.setAttribute(y,i.geometry.attributes[y]);const d=Math.floor(u.attributes.position.count/7);u.setIndex(new Gt(Uint32Array.from({length:d},(y,b)=>b*7),1));const m={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const y of[0,1]){const b=new Ts(u,new Ht({...m,transparent:!0,blending:Ga,blendSrc:Fs,blendDst:Fs,uniforms:{...t,worldFromBody:{value:s.matrix},next:{value:y},mass:{value:o/(d*ql*ql)}},vertexShader:mf+`
    uniform mat4 worldFromBody;
    uniform float next,mass;
    attribute float rate;
    varying vec4 source;
   `+n.replace("float u=position.y;","float u=.69+.25*gene.x;")+`
    vec3 q=layer(h);
    float slice=floor(q.z-.5)+next;
    vec2 uv=coord(q.xy/box.xy,slice);
    gl_Position=vec4(uv*2.-1.,0.,1.);
    gl_PointSize=4.;
    vec3 bound=min(q,box-q);
    float edge=smoothstep(2.,5.,min(bound.x,min(bound.y,bound.z)));
    float w=mass*rate*edge*max(0.,1.-abs(q.z-.5-slice));
    vec3 P=(worldFromBody*vec4(h,1.)).xyz;
    vec3 N=normalize(mat3(worldFromBody)*n);
    vec3 dye=texelFetch(coatAtlas,ivec2(gl_VertexID%2048,gl_VertexID/2048),0).rgb;
    float free=sampleTriangle(hemisphere,0).w;
    vec3 diffuse=bouncedLight(P,N,dye,.5+.5*N.y,1.);
    float incidence=clamp(dot(N,normalize(sun)),0.,1.);
    float key=windowSun(P)*sunTransmission(h)*incidence;
    vec3 light=diffuse*mix(.22,1.,free*origin.w)+vec3(1.35,1.13,.89)*key;
    source=w*vec4(light*dye*smoothstep(-.755,-.621,h.y),1.);
   }`,fragmentShader:`
    varying vec4 source;
    void main(){
     vec2 r=gl_PointCoord*2.-1.;
     float k=max(0.,1.-dot(r,r));
     gl_FragColor=.23873*k*k*source;
    }`}));b.frustumCulled=!1,l.add(b)}const g=38,x=Array.from({length:g},(y,b)=>{const T=1-2*(b+.5)/g,w=Math.sqrt(1-T*T),A=b*2.399963+.171;return new se(w*Math.cos(A),T,w*Math.sin(A))}),p=new Ts(f,new Ht({...m,uniforms:{field:{value:r.texture},dirs:{value:x},worldFromBody:{value:s.matrix}},vertexShader:mf+`
   uniform vec3 dirs[${g}];
   uniform highp sampler2D field;
   uniform mat4 worldFromBody;
   varying vec4 returned;
   vec4 sampleLight(vec3 q){
    vec2 base=clamp(q.xy,vec2(.5),box.xy-.5)/box.xy;
    float k=clamp(q.z-.5,0.,box.z-1.001);
    vec4 a=textureLod(field,coord(base,floor(k)),0.);
    vec4 b=textureLod(field,coord(base,floor(k)+1.),0.);
    return mix(a,b,fract(k));
   }
   // The throat and the inside of the legs can face the window
   // while seeing little of it. Measure the sky that actually reaches
   // the surface through the rest of the coat. The sub-centimeter
   // contact shadows inside each tuft use the finer density atlas.
   float windowView(vec3 p,vec3 n,vec3 q){
    vec3 pane=vec3(-7.96,4.84,0.)-(worldFromBody*vec4(p,1.)).xyz;
    float light=.05,weight=.05;
    for(int i=-1;i<=1;i++)for(int k=-1;k<=1;k++){
     vec3 d=pane+vec3(0.,float(i)*2.58,float(k)*3.06);
     float w=1./dot(d,d);
     vec3 toward=normalize(d*mat3(worldFromBody));
     float facing=dot(toward,n);
     if(facing<-.04)continue;
     float gain=(facing+.04)*w*75.;
     float depth=0.;
     for(int j=0;j<12;j++){
      float t=float(j);
      float r=2.21+t*(1.36+.205*t);
      depth+=sampleLight(q+r*toward.xzy).a*(1.36+.41*t);
     }
     light+=gain*exp(-1.19*depth);
     weight+=gain;
    }
    return light/weight;
   }
   void main(){
    vec3 n=normalize(normal);
    vec3 q=layer(position+n*.029);
    vec4 sum=vec4(0.);
    float total=.001;
    // Fixed directions in model space. The cosine weight vanishes
    // smoothly as a direction falls behind the horizon of a vertex.
    for(int i=0;i<${g};i++){
     float weight=dot(n,dirs[i]);
     if(weight<=0.)continue;
     vec3 ray=dirs[i].xzy;
     float open=1.;
     for(int j=0;j<8;j++){
      float t=float(j);
      float travel=1.32+t*(.957+.134*t);
      vec4 s=sampleLight(q+travel*ray);
      float tau=1.23*(.957+.268*t)*s.w;
      float opacity=1.-exp(-tau);
      float visible=weight*open*opacity;
      sum+=vec4(s.rgb/max(.001,s.w),1.)*visible;
      open*=1.-opacity;
     }
     total+=weight;
    }
    returned=vec4(sum.rgb/total,windowView(position,n,q));
    vec2 id=vec2(gl_VertexID%512,gl_VertexID/512);
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${a.height}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));p.frustumCulled=!1,c.add(p),t.coatBounce={value:a.texture};const _=new ut;return y=>{const b=y.getRenderTarget(),T=y.getClearAlpha();y.getClearColor(_);try{y.setClearColor(0,0),y.setRenderTarget(r),y.render(l,h),y.setRenderTarget(a),y.render(c,h)}finally{y.setClearColor(_,T),y.setRenderTarget(b)}}}const Ha=224,$l=.0089,Zl=16,Wd=`
 const vec3 cells=vec3(${Ha}.,${Ha*2}.,${Zl**2}.);
 const float pitch=${$l};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,uy=Wd+`
 uniform highp sampler2D densityMap;
 float matter(vec3 at){
  vec3 q=voxel(at);
  // Border cells are kept clear between adjacent horizontal slices.
  vec2 base=clamp(q.xy,vec2(.5),cells.xy-.5)/cells.xy;
  float w=clamp(q.z-.5,0.,254.999);
  float lower=floor(w);
  vec2 uv=(tile(lower)+base)/16.;
  vec2 next=(tile(lower+1.)+base)/16.;
  return mix(textureLod(densityMap,uv,0.).r,textureLod(densityMap,next,0.).r,fract(w));
 }
`;function fy(i,e,t,n,o,s){const r=new ln(Ha*Zl,Ha*Zl*2,{format:Os,type:pn,depthBuffer:!1,minFilter:It,magFilter:It}),a=new ln(2048,Math.ceil(e.instanceCount/2048),{depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new Mi(-1,1,1,-1,0,1),c=n.slice(0,n.indexOf(" vec4 view=")),h=new kt;for(const x of["home","tri","bc","gene","lock","part","swath","rate"]){const p=e.attributes[x];p.stride=p.itemSize,h.setAttribute(x,new Er(p,p.stride,0,p.normalized))}h.setAttribute("position",h.getAttribute("home"));const u=(x,p)=>{const _=new hi;_.background=new ut(0);for(const y of x){const b=new Ts(h,new Ht({...p,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...p.uniforms,zSlice:{value:y}}}));b.frustumCulled=!1,_.add(b)}return _},f={...t,toRoom:{value:s.matrix},mass:{value:o/($l*$l*e.instanceCount)}},d=u([0,1],{uniforms:f,transparent:!0,blending:Ga,blendSrc:Fs,blendDst:Fs,vertexShader:Wd+`
   uniform float mass,zSlice;
   varying float amount;
   attribute float rate;
  `+c.replace("float u=position.y;","float u=.014+.98*fract(gene.x*41.631);")+`
   vec3 loc=voxel(h);
   float j=floor(loc.z-.5)+zSlice;
   vec2 a=loc.xy/cells.xy;
   vec2 xy=(tile(j)+a)/16.;
   gl_Position=vec4(xy*2.-1.,0.,1.);
   gl_PointSize=4.;
   vec3 edgeDistance=min(loc,cells-loc);
   float fade=smoothstep(2.,5.,min(min(edgeDistance.x,edgeDistance.y),edgeDistance.z));
   float fraction=max(0.,1.-abs(loc.z-.5-j));
   amount=mass*rate*fade*fraction*clamp(length0/.044,0.,1.46)*(.75+.57*(1.-u));
  }`,fragmentShader:`
   varying float amount;
   void main(){
    vec2 d=gl_PointCoord*2.-1.;
    float center=max(0.,1.-dot(d,d));
    gl_FragColor=vec4(.23873*center*center*amount,0.,0.,1.);
   }`}),m=u([0],{uniforms:{...f,densityMap:{value:r.texture}},vertexShader:uy+`
   uniform mat4 toRoom;
   varying vec4 illumination;
  `+c.replace("float u=position.y;","float u=.84;").replace(" vec4 origin=readPoint(0);",`
   if(gene.y<=.008){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    illumination=vec4(1.);
    return;
   }
   vec4 origin=readPoint(0);`)+`
   ivec2 pixel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
   gl_Position=vec4((vec2(pixel)+.5)/vec2(2048.,${a.height}.)*2.-1.,0.,1.);
   gl_PointSize=1.;
   vec3 outward=n*pitch;
   vec3 skyRay=normalize(n+.78*(vec3(-.81,.57,.11)*mat3(toRoom)))*pitch;
   float density=matter(h+.46*outward);
   float near=matter(h+1.51*outward)+matter(h+2.83*outward);
   float far=matter(h+4.29*outward)+matter(h+6.28*outward);
   float side=matter(h+1.76*skyRay)+matter(h+3.42*skyRay);
   float bed=matter(mix(p,h,.5)+outward*.26);
   float tau=density+.63*near+.75*far+.73*side;
   // Resolve shadowing between individual locks along the actual
   // sunlight ray. Start just above the shaft, then span the mantle.
   // The deeper, longer paths stay in the light-space opacity map.
   vec3 keyRay=normalize(sun*mat3(toRoom))*pitch;
   float ray=.63*matter(h+.54*keyRay)+matter(h+1.49*keyRay);
   ray+=1.33*matter(h+2.81*keyRay)+1.67*matter(h+4.45*keyRay);
   ray+=2.*matter(h+6.58*keyRay);
   illumination=exp(-vec4(1.65*tau,2.19*bed,3.1*side,2.84*ray));
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});t.coatVolume={value:a.texture};const g=hy(i,h,t,c,o,s);return(x,p)=>{const _=x.getRenderTarget();try{(p<0||p===1)&&(x.setRenderTarget(r),x.render(d,l),x.setRenderTarget(a),x.render(m,l)),(p<0||p===3)&&g(x)}finally{x.setRenderTarget(_)}}}function dy(i){const{home:e}=i.attributes,t=i.instanceCount,n=new Uint32Array(1<<19),o=new Float32Array(t),s=new Uint32Array(t);for(let c=0;c<t;c++){const h=Math.floor((e.getX(c)+.5)*64)&63,u=Math.floor((e.getY(c)+1)*32)&63,f=Math.floor((e.getZ(c)+2)*32)&127;s[c]=u<<13|f<<6|h}const r=(c,h)=>{n.fill(0);for(let u=c;u<h;u++)n[s[u]]++;for(let u=0,f=c;u<n.length;u++){const d=n[u];n[u]=f,f+=d}for(let u=c;u<h;u++)o[n[s[u]]++]=u},a=Math.min(t,368e3);r(0,a),r(a,t);const l=new Float32Array(t*4);for(const c of Object.values(i.attributes)){if(!c.isInstancedBufferAttribute)continue;const{array:h,itemSize:u}=c;for(let f=0,d=0;f<t;f++){let m=o[f]*u;for(let g=0;g<u;g++)l[d++]=h[m++]}h.set(l.subarray(0,t*u))}i.setAttribute("rank",new Hn(o,1))}const py="vec3(.147,.053,.049)",Sh=`
${W3}
uniform sampler2D maskTex,follicles;
uniform float jaw;
const vec3 ivory=vec3(.94,.925,.894);
const vec3 smoke=vec3(.114,.106,.101);
// A single pattern in follicle space covers the bridge, moving lids
// and temples. No eye photograph or separately projected socket patch.
float grain(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec4 a=vec4(i.x,i.x+1.,i.x,i.x+1.);
 vec4 b=vec4(i.y,i.y,i.y+1.,i.y+1.);
 vec4 h=fract(a*.1031+b*.11369);
 h=fract((h+19.19)*h*(h+3.71)*43.3);
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
float coatPatch(vec2 pos,vec2 center,vec2 scale,float angle,float wiggle){
 vec2 q=pos-center;
 vec2 uv=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q/scale;
 return 1.-smoothstep(.946,1.058,length(uv)+wiggle);
}
// Register the hairline, temples and whisker pads on one rest-space
// chart. Treat the margin as a boundary. Extend the adjacent fur into
// the fold so a closing blink never samples any iris or eyelid pigment.
vec3 faceHair(vec3 coat,vec3 p,float combed){
 float x=abs(p.x), y=p.y;
 float temple=smoothstep(.093,.195,x);
 float region=smoothstep(.692,.835,p.z+.047*temple)*
              smoothstep(.274,.346,y)*(1.-smoothstep(.574,.633,y));
 if(region<=0.)return coat;
 float inner=1.-smoothstep(.028,.096,x);
 float bridge=smoothstep(.386,.48,y)*inner;
 float cheek=smoothstep(.076,.149,x);
 float sweep=.007*cheek*smoothstep(.39,.446,y);
 float orbit=smoothstep(.403,.452,y)*(1.-smoothstep(.495,.56,y));
 vec2 uv=vec2(632.+p.x*(2220.+141.*cheek-143.*bridge+96.*orbit),636.-(y-.473+.0045*orbit+sweep)*2515.);
 uv.y+=39.*(1.-smoothstep(.318,.407,y));
 uv.y+=.75*sin(p.x*247.);
 vec2 q=uv-vec2(p.x<0.?426.:838.,637.);
 q.y+=sign(p.x)*q.x*.19;
 // Pull samples out past the curve of the waterline. This correction
 // fades over the cheek, leaving connected, never circular boundaries.
 float r=length(q/vec2(94.,68.));
 vec2 offset=q*max(0.,1.15/max(.01,r)-1.);
 offset.y-=sign(p.x)*offset.x*.19;
 uv+=offset;
 uv/=1254.;
 vec3 pale=textureLod(maskTex,uv,0.).rgb;
 vec3 mean=textureLod(maskTex,uv,3.35).rgb;
 vec3 pigment=vec3(.96,1.015,1.057)*pale;
 float white=smoothstep(.27,.69,mean.g);
 vec3 follicle=(pale-mean)/(mean+.092);
 vec3 dye=pigment*(.81+.24*white)+.042*white;
 dye*=1.+clamp(.84*follicle,vec3(-.29),vec3(.39));
 // Protect the thin skin of the nose, the lip and the waterline.
 float nose=(1.-smoothstep(.027,.058,x))*(1.-smoothstep(.394,.425,y));
 float allowed=mix(.493,.315,white);
 // Short hairs carry a little rust down the valley alongside
 // the bridge. The pale ridge between them continues to the nose.
 float furrow=x-.046-.253*(y-.461)-.0018*sign(p.x)-.0021*(combed-.47);
 float slope=smoothstep(.394,.432,y)*(1.-smoothstep(.459,.489,y));
 float duct=exp(-pow(abs(furrow)/.0108,2.))*slope;
 float innerBrow=exp(-pow(abs(furrow-.006)/.023,2.)-pow(abs(y-.457)/.033,2.));
 float diffuseEdge=smoothstep(.364,.431,y)*(1.-smoothstep(.466,.527,y));
 float crest=exp(-pow(abs(x-.006)/.021,2.))*diffuseEdge;
 // The exposed pink inner corners in the color study are bare tissue,
 // not dyed guard hairs. Let the moving waterline supply that color.
 float lacrimal=exp(-pow(abs(x-.052)/.024,2.)-pow(abs(y-.447)/.037,2.));
 dye=mix(dye,coat,.91*lacrimal);
 follicle*=1.-lacrimal;
 float crease=exp(-pow(abs(y-.447-.19*(x-.086))/.012,2.));
 float blaze=1.-smoothstep(.035,.078,x);
 blaze*=smoothstep(.413,.49,y);
 float strength=clamp(allowed+.13*combed+.072*crease,0.,.87)*(1.-.63*blaze);
 vec3 result=mix(coat,dye,region*strength*(1.-nose)*(1.-.78*temple));
 result*=1.-vec3(.216,.298,.302)*duct*region*(.57+.5*combed);
 result*=1.+region*(vec3(.083,.071,.067)*crest-vec3(.143,.155,.147)*innerBrow);
 result*=1.+clamp(.36*follicle,vec3(-.18),vec3(.13))*region*(1.-nose);
 return result;
}
// The color through the parting lips varies linearly with the
// square root of the open fraction. Cache the remaining weight
// after the closed-mouth tint, separately from the fixed pigment.
const vec3 lipInterior=${py};
float partWeight=0.;
vec3 pigment(vec2 site,vec3 p,float shell){
 float ax=abs(p.x);
 float arc=abs(site.y);
 // Irregular boundaries only. Never bake crossed waves into a solid coat.
 float jag=.046*sin(p.x*79.+p.z*51.+p.y*26.+1.5*cos(29.*p.x-39.*p.y))+.026*sin(p.y*197.-p.z*209.);
 vec3 white=ivory;
 // The saddle is offset to one side. Use height around the ribcage
 // instead of planar projection so the edge turns down the flank.
 float wrap=atan(p.x,p.y-.04)*.237;
 vec2 back=vec2(wrap,p.z);
 float shoulder=coatPatch(back,vec2(-.027,.309),vec2(.073,.058),.21,jag);
 float saddle=coatPatch(back,vec2(-.108,-.094),vec2(.198,.149),-.14,jag);
 float rump=coatPatch(back,vec2(.323,-.355),vec2(.063,.097),.51,1.02*jag);
 float base=coatPatch(back,vec2(-.149,-.437),vec2(.181,.134),.22,jag);
 // Fade out angular projection at the axis where its azimuth is undefined.
 // A tongue of white comes up between the oval on the outside of
 // the thigh and the grey over the tail. Carry the white down on
 // the same side of the tail root, even when Maddie sits.
 float cutBack=smoothstep(.045,.132,p.x+.044*jag);
 float seat=smoothstep(.032,.11,p.y+.008*jag)*(1.-smoothstep(-.458,-.368,p.z));
 seat*=1.-cutBack;
 float axisFade=smoothstep(.04,.144,length(vec2(p.x,p.y-.04)));
 float saddleBase=base*axisFade;
 float field=max(max(shoulder,saddle),max(rump*axisFade,max(saddleBase,seat)));
 field*=smoothstep(-.15,.056,p.y);
 // Soft pewter ticking follows the short guard hairs on top
 // and becomes coarser as it trails away from the saddle.
 vec2 grainDir=vec2(wrap+.181*p.z+.16*p.y,p.z-.37*p.y);
 float ashLock=grain(grainDir*vec2(96.,24.));
 float ticking=grain(grainDir*vec2(341.,49.)+.77*ashLock);
 float fleck=grain(grainDir*vec2(843.,119.));
 vec3 gray=smoke*(.56+.41*ashLock+.36*ticking+.17*fleck+.39*jag);
 gray+=vec3(.107,.108,.102)*smoothstep(.46,1.,fleck)*ticking;
 gray*=.99+.144*cos(61.*p.z+1.7*sin(22.*p.x+10.*p.y));
 vec3 coat=mix(white,gray,field);
 if(site.x>.0){
   float t=site.y;
   float phase=t*47.+.68*sin(21.*t)+7.9*p.x+3.9*jag;
   phase+=.35*grain(vec2(p.z+p.y,p.x)*98.)+.74*sin(t*16.+p.y*19.);
   float ring=smoothstep(-.83,.84,cos(phase));
   float charcoal=max(ring,smoothstep(.86,.944,t));
   vec3 tail=mix(vec3(.209,.194,.181),vec3(.063,.058,.055),charcoal);
   coat=mix(coat,tail*(.94+.83*jag),site.x);
 }
 // A small recessed whorl below the tail, following the moving skin.
 if(p.z<-.426&&p.z>-.496&&ax<.07&&site.x<.1){
   vec2 q=vec2(p.x,(p.y-.017)*1.36);
   float theta=atan(q.y,q.x+.00001);
   float r=length(q);
   float t=r+.0015*sin(7.*theta+r*139.)+.0008*sin(11.*theta-r*193.);
   vec3 fold=mix(vec3(.184,.104,.082),vec3(.645,.411,.367),smoothstep(.002,.014,t));
   coat=mix(fold,coat,smoothstep(.012,.024,t));
 }
 if(p.z<.435||p.y<.19)return coat;
 // Cap to the nape with an uneven white point up the forehead. A
 // separate flare on either side reaches just past the outer canthus.
 float y=p.y+.037*jag;
 float threshold=.431+.016*smoothstep(.132,.209,ax);
 // The cap ends in a low soft oval at each temple and swings
 // back up behind the cheek rather than following a horizontal seam.
 threshold+=.039*smoothstep(.144,.204,ax)*smoothstep(.637,.746,p.z);
 threshold-=.023*exp(-pow(abs(ax-.133)*28.,2.)-pow(abs(p.z-.786)*19.,2.));
 threshold-=.069*(1.-smoothstep(.525,.67,p.z));
 threshold+=.034*smoothstep(.551,.772,p.z)*(1.-smoothstep(.018,.1,ax));
 threshold-=.018*(1.-smoothstep(.51,.691,p.z));
 // Carry the temple back to the root of the ear. A faint narrowing
 // below the ear separates the cheek point from the dark nape.
 float hook=smoothstep(.53,.639,p.z)*(1.-smoothstep(.7,.79,p.z));
 threshold-=hook*smoothstep(.102,.199,ax)*(.021+.004*sign(p.x));
 float cap=smoothstep(threshold-.007,threshold+.007,y)*smoothstep(.437,.485,p.z);
 float bridge=abs(p.x+.004+.003*sin(57.*p.y));
 float blaze=.567-.103*smoothstep(.009,.075,bridge)-.025*smoothstep(.032,.062,bridge);
 blaze+=.012*sin(p.x*229.)+.005*cos(370.*p.x);
 cap*=1.-(1.-smoothstep(blaze-.008,blaze+.008,y))*smoothstep(.764,.84,p.z);
 // Low-contrast strands of darker gray sweep back from the blaze.
 float hairline=abs(p.x+.003)+.021*sin(21.*p.z-3.4*p.x)+.019*(p.z-.7);
 float striation=smoothstep(.018,.052,abs(hairline-.068));
 // Broken narrow graphite wisps lying along the grain of the crown.
 float fiber=p.x+.017*sin(17.*p.z+9.*p.x)+.002*sin(70.*p.z+29.*p.x);
 striation+=.26*sin(fiber*135.+.8*sin(fiber*99.))+.18*sin(fiber*193.-.22);
 vec3 hat=vec3(.134,.127,.116)*(.66+.375*striation);
 coat=mix(coat,hat,cap);
 if(p.z<.63)return coat;
 // Sample only the muzzle, the top of the crown and the ear leather
 // from the color reference. Both halves of a blink carry the same
 // asymmetric coat boundary as the rest of the face.
 float ear=smoothstep(.524,.621,p.y)*smoothstep(.097,.154,ax);
 float nose=1.-smoothstep(.394,.47,p.y);
 float u=632.+p.x*mix(2240.+297.*nose,2430.,ear);
 float v=636.-(p.y-.473)*mix(2630.,2470.,nose);
 v+=nose*(1.-smoothstep(.361,.397,p.y))*23.;
 v-=max(0.,.364-p.y)*235.;
 v=mix(v,450.-(p.y-.55)*2390.,ear);
 vec3 tex=textureLod(maskTex,vec2(u,v)/1254.,0.).rgb;
 float axis=p.x+.0065*sin(27.*p.y+.55)+.0017*sin(98.*p.y);
 float swept=axis*(1.+1.61*(p.y-.495));
 vec2 fieldUV=vec2(swept,p.y+.25*ax+.13*p.z);
 float wisp=grain(fieldUV*vec2(256.,63.))-.5;
 float part=grain(fieldUV*vec2(585.,89.))-.5;
 float side=p.x>0.?1.:-1.;
 // The blaze has a short center fork and falls into the tear ducts.
 float crownEdge=.567-.131*smoothstep(.023,.096,abs(swept+.002));
 // White blaze splits into two tufts, the longer just off center.
 crownEdge+=.016*exp(-pow(abs(swept+.018)/.008,2.))-.022*exp(-pow(abs(swept+.006)/.005,2.));
 crownEdge+=.008*grain(vec2(swept*191.,y*46.));
 crownEdge+=(.006*sin(236.*swept+.95)+.004*cos(405.*swept)+.031*wisp+.034*part)
            *(1.-smoothstep(.016,.063,ax));
 // The cool shadow under her temple ends in a rounded, trailing
 // tuft rather than converging with the cap at a single point.
 float sweep=.464-.026*smoothstep(.053,.116,ax)-.025*smoothstep(.109,.159,ax);
 // Only a few of the silver hairs extend into the lower outside
 // corner. They follow the oblique plane of the cheekbone.
 sweep-=.012*exp(-pow(abs(ax-.134+.004*side)/.023,2.));
 // Only the cheekward edge of the mask descends. A crescent
 // of fine white down runs back from that tuft beneath the ear.
 sweep+=.054*(1.-smoothstep(.765,.869,p.z))*smoothstep(.088,.153,ax);
 sweep+=.051*smoothstep(.144,.197,ax)-.001*side+.0024*sin(85.*ax+side);
 sweep+=.013*(grain(vec2(p.z+ax,y)*157.)-.5)+.014*part;
 // Ash-colored wisps trail out of the eye corner almost horizontally.
 float point=abs(y-.475+.55*(ax-.116)-.008*part);
 float stripe=smoothstep(.087,.121,ax)*(1.-smoothstep(.146,.176,ax));
 stripe*=1.-smoothstep(.002,.021,point);
 float brow=smoothstep(crownEdge-.018,crownEdge+.019,y);
 float flare=smoothstep(sweep-.021,sweep+.014,y);
 float ash=max(brow*flare,.8*stripe);
 ash*=.94+.06*smoothstep(.051,.095,ax);
 // Lighter ticking where the silver guard hairs meet the ivory coat.
 float silver=1.-smoothstep(.0,.021,abs(y-sweep));
 ash*=1.-.19*silver;
 vec3 roof=mix(vec3(.204,.165,.131),hat,.84*smoothstep(.419,.571,y));
 float combed=grain(vec2(swept+.028*p.z,.34*y-p.z*.09)*vec2(105.,98.));
 float parting=grain(fieldUV*vec2(162.,24.)+.46*wisp);
 float roofComb=smoothstep(.491,.567,y)*(1.-smoothstep(.605,.665,y));
 roof*=.78+.47*wisp+.27*part+.37*combed-.21*stripe+.53*(parting-.5)*roofComb;
 float warm=grain(fieldUV*vec2(36.,67.));
 roof+=vec3(.063,.05,.042)*warm;
 // A broad veil of pale agouti hairs across the temples ends
 // before the dark tips at the bottom of the cheek markings.
 float templeLight=smoothstep(.074,.144,ax)*smoothstep(.394,.489,y);
 roof+=vec3(.099,.099,.093)*templeLight*(.75+.48*part+.63*combed);
 // Borrow only the pigment variation at the hairline from the
 // color reference. Stop high above the moving lid surfaces.
 float hairlineMap=smoothstep(.512,.555,y)*(1.-smoothstep(.587,.63,y));
 hairlineMap*=(1.-smoothstep(.091,.147,ax))*smoothstep(.746,.835,p.z);
 roof*=1.+hairlineMap*(clamp(tex.g*4.2,.52,1.57)-1.);
 vec3 blazeHair=ivory*(1.012+.064*wisp+.049*part);
 vec3 dye=mix(blazeHair,roof,ash);
 float face=smoothstep(.706,.812,p.z)*(1.-smoothstep(.578,.641,p.y));
 face*=1.-smoothstep(.179,.22,ax);
 coat=mix(coat,dye,face);
 tex*=vec3(.997,1.028,1.054);
 tex+=smoothstep(.28,.85,min(tex.r,tex.g))*(ivory-tex)*.43;
 float snout=smoothstep(.86,.914,p.z)*(1.-smoothstep(.402,.43,p.y));
 snout*=1.-smoothstep(.085,.127,ax);
 coat=mix(coat,tex,snout*(.55+.45*smoothstep(.39,.428,p.y)));
 // Trace the two sides of the cartilage in rest space. The warm flush
 // deep in the ear gives way to a narrow folded ivory rim and the
 // velvety silver reverse. Fine branching vessels show through the skin.
 float outer=ax-.224-.15*(p.y-.648);
 float inner=ax-.128-.423*(p.y-.599);
 float taper=1.-smoothstep(-.011,.016,outer+.004*wisp);
 float inside=shell*taper*smoothstep(-.021,.019,inner);
 float stem=inner-.02+.006*sin(85.*p.y+3.*side)+.002*wisp;
 float vein1=exp(-pow(abs(stem)/.0016,2.));
 float vein2=exp(-pow(abs(stem-.56*(p.y-.642))/.0009,2.))*smoothstep(.628,.669,p.y);
 float flush=smoothstep(.559,.69,p.y);
 // The branching cartilage is paler than the deeper skin of
 // the cup. Fine capillaries follow the rim, thinning at the tip.
 float earY=p.y-.615;
 float stemX=ax-.167-.302*earY+.006*sin(71.*earY+1.5*side);
 float vessel=stemX-.018+.009*sin(68.*earY)+.001*wisp;
 float capillary=exp(-pow(abs(vessel)/.00119,2.));
 float branch=exp(-pow(abs(vessel+.58*(earY-.052))/.00071,2.));
 capillary+=branch*smoothstep(.042,.057,earY);
 float pale=clamp(.29+.35*warm+.22*wisp+.14*part,0.,1.);
 vec3 cartilage=mix(vec3(.416,.202,.197),vec3(.664,.427,.386),pale);
 cartilage*=1.-vec3(.043,.191,.182)*max(max(vein1,vein2),capillary)*flush;
 cartilage+=vec3(.066,.092,.111)*exp(-pow(abs(stemX)/.007,2.));
 // Pale curved folds just above the pocket shade the canal below.
 float ridgeY=y-.606+.61*(ax-.18)-.002*side+.002*wisp;
 float folds=exp(-pow(abs(ridgeY)/.006,2.))+.52*exp(-pow(abs(ridgeY-.025)/.005,2.));
 float hollow=length(vec2((ax-.178)/.033,(y-.582+.37*(ax-.178))/.023));
 cartilage*=.339+.65*smoothstep(.17,1.49,hollow)+.27*folds;
 float lining=smoothstep(.542,.607,p.y)*smoothstep(.609,.71,p.z);
 float notch=y-.59+.27*(ax-.187)-.003*side+.0019*part;
 float jawFold=exp(-pow(abs(notch)/.006,2.)-pow(abs(ax-.215)/.025,2.));
 float crest=exp(-pow(abs(notch+.012)/.007,2.)-pow(abs(ax-.214)/.027,2.));
 cartilage*=1.-.52*jawFold+.31*crest;
 // Cartilage rims turn toward the window. The lining deep inside
 // the ear lies in the shadow of the two crossing front folds.
 float canal=length(vec2((ax-.178-.004*side)/.033,(y-.606+.54*(ax-.183))/.019));
 float arcLight=exp(-pow(abs(y-.625+.61*(ax-.178)+.004*wisp)/.0068,2.));
 cartilage*=.61+.39*smoothstep(.05,1.38,canal)+.26*arcLight;
 float helix=exp(-pow(abs(outer+.003*wisp)/.016,2.));
 float frill=exp(-pow(abs(inner-.009+.006*wisp)/.021,2.));
 float edge=clamp(max(helix,frill)*lining,0.,1.);
 coat=mix(coat,cartilage*vec3(.943,1.013,1.139),.948*inside);
 coat=mix(coat,vec3(.611,.492,.407),edge*(.54-.26*pale));
 coat+=vec3(.077,.064,.052)*ear*shell*(1.-inside);
 // Follow the side of the skull from the outer eye to the dark nape.
 // A peak of white rises in front of the ear. A warmer ash point
 // continues under it, a little farther on Maddie's right.
 float run=.622*(ax-.1)+.706*(.868-p.z);
 float sideFlow=y+.37*run;
 vec2 streak=vec2(run+.27*y,sideFlow);
 float fringe=grain(streak*vec2(42.,212.))-.5;
 float tips=grain(streak*vec2(132.,507.))-.5;
 float profile=run+.0037*side+.004*wisp+.059*(y-.436);
 // Her cheek patch has a rounded end behind the eye. Lay the lower
 // margin out in the direction of the short hairs, so it turns up
 // under the ear without forming a square corner in three-quarter view.
 // Let the low tuft follow an ellipse in the curved cheek surface.
 // Round off its underside before it turns back toward the ear.
 float bridgeY=.462-.02*smoothstep(.015,.067,profile)
               +.070*smoothstep(.069,.159,profile)-.074*smoothstep(.185,.256,profile);
 float wingU=(profile-.077+.004*side)/.052;
 float wingY=.466-.055*sqrt(max(.0,1.-wingU*wingU));
 float wingWeight=1.-smoothstep(.84,1.086,abs(wingU));
 float edgeY=mix(bridgeY,min(bridgeY,wingY),wingWeight);
 float lightFold=exp(-pow(abs(profile-.127)/.038,2.)-pow(abs(y-.49)/.037,2.));
 edgeY+=.002*sin(89.*profile+2.*side)+.007*lightFold;
 edgeY+=.0019*side+.012*fringe+.009*tips+.012*part+.0017*sin(123.*profile);
 edgeY+=.004*exp(-pow(abs(profile-.039+.015*side)/.018,2.));
 // Under her ear a ribbon of white undercoat divides the
 // softer ash on the temple from a smaller dark tuft below.
 float ribbon=exp(-pow(abs(profile-.103)/.047,2.));
 float ribbonY=y+.343*run-.487-.003*fringe+.004*part;
 edgeY+=.004*ribbon+.005*smoothstep(.064,.135,profile);
 edgeY+=ribbon*(.012*fringe+.008*tips);
 float ink=smoothstep(edgeY-.007,edgeY+.013,y);
 ink*=1.-ribbon*.133*exp(-pow(abs(ribbonY)/.012,2.));
 float sepia=1.-smoothstep(.428,.516,y);
 vec3 ashPoint=mix(hat,roof*(.89+.34*combed),sepia);
 ashPoint*=.923+.54*fringe+.41*tips+.3*wisp+.16*combed;
 ashPoint+=vec3(.186,.164,.137)*lightFold*(.52+.71*combed+.43*part);
 float stroke=exp(-pow(abs((y+.49*run)-.492-.008*fringe)/.012,2.));
 ashPoint+=vec3(.085,.073,.057)*stroke;
 float curl=smoothstep(.086,.119,ax)*smoothstep(.606,.671,p.z)*(1.-smoothstep(.511,.58,y));
 coat=mix(coat,mix(ivory,ashPoint,ink),curl*.961);
 // Short white guard hairs over the paired whisker pads.
 float plump=exp(-pow(abs(ax-.05)/.033,2.)-pow(abs(y-.367)/.021,2.));
 coat=mix(coat,ivory,.62*plump*smoothstep(.852,.928,p.z));
 float leather=smoothstep(.919,.963,p.z)*smoothstep(.318,.355,y)*(1.-smoothstep(.391,.404,y));
 coat+=vec3(.061,.032,.042)*leather*smoothstep(.015,.21,coat.r);
 float mouth=smoothstep(.875,.932,p.z)*(1.-smoothstep(.302,.383,y));
 coat+=vec3(.254,.233,.21)*mouth*smoothstep(.021,.216,coat.g);
 float lipY=lipAt(ax);
 float lip=exp(-pow(abs(y-lipY+.00025)/.0046,2.))*(1.-smoothstep(.018,.056,ax));
 coat=mix(coat,vec3(.641,.335,.324),lip*smoothstep(.871,.92,p.z)*.53);

 if(p.z>.864&&ax<.117&&p.y>.286&&p.y<.414){
   float pad=smoothstep(.865,.916,p.z)*smoothstep(.333,.349,y)*(1.-smoothstep(.373,.41,y));
   coat=mix(coat,ivory*(.94+.19*combed),.47*pad);
   float hair=textureLod(follicles,(p.xy-vec2(-.128,.28))/vec2(.256,.128),0.).r;
   coat*=1.-vec3(.424,.487,.468)*hair;
 }
 float seam=abs(p.y-lipY);
 float gap=(1.-smoothstep(.00153,.0049,seam))*smoothstep(.881,.922,p.z)
           *(1.-smoothstep(.017,.049,ax));
 coat=faceHair(coat,p,combed);
 // The dark seam sits between very short down on the whisker pads.
 // Keep this on the moving surface, clear of the mottled cheek dye.
 float cleft=smoothstep(lipY-.004,lipY+.002,p.y)
             *(1.-smoothstep(.357,.368,p.y))*smoothstep(.882,.924,p.z);
 float groove=abs(p.x+.00036*sin(241.*p.y));
 coat*=1.-vec3(.234,.36,.331)*cleft*(1.-smoothstep(.001,.008,groove));
 coat=mix(coat,vec3(.123,.046,.039),.86*cleft*(1.-smoothstep(.00056,.00317,groove)));
 partWeight=.32*gap/(1.-.56*gap);
 coat=mix(coat,lipInterior,gap*(.389+.486*sqrt(jaw)));
 // The lower lip turns forward under the two whisker pads.
 float lowerEdge=smoothstep(.0003,.0029,lipY-y)*(1.-smoothstep(.0031,.009,lipY-y));
 float tender=lowerEdge*(1.-smoothstep(.009,.038,ax))*smoothstep(.883,.914,p.z);
 coat=mix(coat,vec3(.566,.237,.234),tender*(.295+.079*combed));
 // Only the bare waterline and sparse down next to it change at
 // the free edge. Distance is measured along the actual skin in 3D.
 if(site.x<0.){
   float corner=1.-smoothstep(.047,.064,ax);
   float upper=smoothstep(-.006,.006,y-.4715-.118*(ax-.083));
   float pooled=.5+.5*sin(158.*ax+.7*sign(p.x)+.39*wisp);
   float margin=.00052+.00102*upper+.00136*corner+.00067*part+.00034*wisp;
   vec3 flesh=mix(vec3(.058,.036,.026),vec3(.194,.095,.074),corner);
   flesh+=vec3(.107,.065,.051)*pooled*(1.-upper);
   // From the lower punctum the skin turns down and outward.
   // Broken dark roots continue partway into the short down.
   float low=1.-upper;
   float inner=exp(-pow(abs(ax-.061)/.021,2.));
   float channel=low*(.55+.45*inner)*smoothstep(.039,.052,ax);
   float grainAtRim=grain(vec2(755.*p.x+193.*y,169.*p.z));
   margin+=channel*(.00179+.00124*inner+.001*grainAtRim);
   float wet=1.-smoothstep(.00032,.00083,arc);
   float inside=clamp(-site.x-1.,0.,1.);
   vec3 skin=mix(flesh,vec3(.097,.071,.06),wet*.47);
   skin=mix(skin,mix(vec3(.084,.042,.033),vec3(.176,.078,.056),corner),inside);
   skin+=vec3(.08,.046,.033)*low*(.3+.68*pooled);
   skin=mix(skin,vec3(.027,.013,.01),channel*(.71+.19*grainAtRim));
   float tips=1.-smoothstep(.0014,.0082+.005*inner,arc+.003*(grainAtRim-.5));
   coat*=1.-channel*tips*vec3(.67,.704,.701);
   coat*=1.-corner*low*(1.-smoothstep(.002,.017,arc))*vec3(.27,.33,.35);
   float down=smoothstep(.0009,.0098,arc);
   vec3 lid=mix(skin,coat*(.638+.362*down),smoothstep(.00041,margin+.0018,arc));
   coat=mix(coat,lid,smoothstep(.0,.31,-site.x));
 }
 return coat;
}`;function my(i,e,t){const o=Math.ceil(e.instanceCount/2048),s=new ln(2048,o,{type:pn,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),r=new ja;r.setAttribute("position",new St([0,0,0],3)),r.setAttribute("home",e.getAttribute("home")),r.setAttribute("st",e.getAttribute("st")),r.setAttribute("auricle",e.getAttribute("auricle")),r.instanceCount=e.instanceCount;const a=new Ht({uniforms:{maskTex:t.maskTex,follicles:t.follicles,jaw:{value:0},size:{value:new We(2048,o)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:Sh+`
   attribute vec3 home;
   attribute vec2 st,auricle;
   uniform vec2 size;
   varying vec4 dye;
   void main(){
    ivec2 texel=ivec2(gl_InstanceID%2048,gl_InstanceID/2048);
    gl_Position=vec4((vec2(texel)+.5)*2./size-1.,0.,1.);
    gl_PointSize=1.;
    vec3 base=pigment(st,home,auricle.x);
    // Mouth and ear never share a root. Use opposite signs to
    // store their responses in the same half-float channel.
    dye=vec4(base,auricle.y-partWeight);
   }`,fragmentShader:`
   varying vec4 dye;
   void main(){gl_FragColor=dye;}`}),l=new hi,c=new Mi,h=new Ts(r,a);h.frustumCulled=!1,l.add(h),t.coatAtlas={value:s.texture};let u=!1;return i.domElement.addEventListener("webglcontextrestored",()=>{u=!1}),()=>{if(u)return;const f=i.getRenderTarget();try{i.setRenderTarget(s),i.render(l,c),u=!0}finally{i.setRenderTarget(f)}}}function xy(i){const{rest:e,normal:t}=i;let n=7439637;const o=()=>(n=Math.imul(n,16807)>>>0)/4294967296,s=Array.from({length:128},()=>[]);function r(a,l,c,h,u,f,d){let m=1/0,g=-1;for(let E=0;E<e.count;E++){const L=e.getX(E)-a,C=e.getY(E)-l,I=e.getZ(E)-c,U=L*L+C*C+I*I;U<m&&t.getX(E)*a+t.getY(E)*l>.08&&(m=U,g=E)}if(g<0||m>.009)return;a=e.getX(g),l=e.getY(g),c=e.getZ(g);const x=t.getX(g),p=t.getY(g),_=t.getZ(g),y=-h*p-_,b=-x*y,T=-h-p*y,w=-1-_*y,A=1/Math.hypot(b,T,w),R=(p*w-_*T)*A,S=(_*b-x*w)*A,v=(x*T-p*b)*A,M=(o()-.5)*.66-Math.sign(a)*.344;for(let E=0;E<u;E++){const L=(E-(u-1)*.5)*f,C=L*.038,I=.052*f*(o()-.5)+L*.014,U=c+C*w*A+I*v,W=(.0074+.0061*o())*f,H=f*(.058+.063*o()),k=(o()-.5)*10,q={x:a+C*b*A+I*R,y:l+C*T*A+I*S,z:U,ax:b*A,ay:T*A,az:w*A,bx:R,by:S,bz:v,angle:M+L*.092+.36*(o()-.5),curve:k,span:H,width:W,level:d*(.62+.56*o()),phase:o()*6.283,fork:(E+u)%3},ee=a<0?0:64;for(let j=0;j<64;j++){const Y=j*.02-.51-U;Math.abs(Y)<H*1.21+.018&&s[ee+j].push(q)}}}for(const a of[-1,1])r(.146*a,.177,.374+.032*a,.38,5,1.08,.81),r(.201*a,.104,.294-.027*a,.53,4,.9,.84),r(.23*a,.013,.241+.025*a,.87,3,.8,.97),r(.156*a,.184,.146+.025*a,.42,3,.83,.64),r(.209*a,.092,.011+.019*a,.74,4,1.13,.83),r(.211*a,-.017,.097-.021*a,1.06,4,.96,.86),r(.216*a,-.112,-.032+.03*a,.64,3,.81,.76),r(.19*a,.148,-.087-.013*a,.41,2,.85,.59),r(.216*a,.026,-.184+.011*a,.28,4,.95,1.03),r(.207*a,-.105,-.23+.034*a,.97,4,.77,.79),r(.183*a,.136,.531-.01*a,1.36,3,1.13,.81),r(.202*a,.033,.466+.028*a,1.74,4,.91,.73),r(.119*a,.205,.245+.042*a,.24,4,1.03,1.08),r(.143*a,.196,.018-.013*a,.27,3,1.24,.912),r(.205*a,.092,.177+.04*a,.83,5,1.3,.96),r(.205*a,.043,-.112-.034*a,.44,4,1.39,.9),r(.202*a,-.077,.183-.03*a,1.17,5,1.09,.864),r(.203*a,.058,-.286+.025*a,.63,3,1.18,.81),r(.182*a,.117,.415-.034*a,.91,3,1.17,.84);return function(l,c,h,u){if(l.z<-.395||l.z>.69||l.y<-.245||l.y>.309||Math.abs(l.x)<.046)return;const f=s[(l.x<0?0:64)+Math.floor((l.z+.52)*50)];let d=0,m=0,g=0;for(const x of f){const p=l.x-x.x,_=l.y-x.y,y=l.z-x.z,b=(p*p+_*_+y*y)/(x.span*x.span);if(b>1)continue;const T=p*x.bx+_*x.by+y*x.bz,w=p*x.ax+_*x.ay+y*x.az+T*(x.angle+x.curve*T);if(Math.abs(w)>4*x.width)continue;const A=x.phase+87*T,R=(w+.78*c)/x.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),S=x.level*(1-b)**1.47*(.83+.32*Math.sin(T*138-x.phase)),v=R+(x.fork===1?1:-1)*(4.8*T/x.span+.32*x.fork),M=S*Math.exp(-R*R),E=S*Math.exp(-.62*(R+1.62)**2),L=x.fork?S*Math.exp(-v*v):0;d+=.9*E-.92*M-.4*L,m+=2.19*R*M-.35*E+v*L,g+=M*Math.sin(A)+.39*E*Math.cos(A)+.67*L}h[u]=Math.max(-1,Math.min(1,d)),h[u+1]=Math.max(-1,Math.min(1,m)),h[u+2]=Math.max(-1,Math.min(1,g))}}function gy(i){const e=xy(i),t=i.strand,n=i.normal.array,o=new Float32Array(65536*4);let s=85997;for(let T=0;T<o.length;T++)s=Math.imul(1664525,s)+1013904223>>>0,o[T]=s/4294967296-.5;let r=0,a=0,l=0,c=0,h=0,u=0;function f(T,w,A){const R=Math.floor(T),S=Math.floor(w),v=Math.floor(A);let M=5,E=5,L=0;for(let I=0;I<8;I++){const U=R+(I&1),W=S+(I>>1&1),H=v+(I>>2),k=(U*29287+W*8017+H*22067&65535)*4,q=U-T+o[k]*.81,ee=W-w+o[k+1]*.81,j=H-A+o[k+2]*.81,Y=q*q+ee*ee+j*j;Y<M?(E=M,M=Y,L=k,c=q*r+ee*a+j*l):Y<E&&(E=Y)}const C=Math.min(1,Math.sqrt(E)-Math.sqrt(M));h=.95*o[L+3]+.91*C-.29,u=o[L+1]+o[L]*.37}const d=[];function m(T,w,A,R,S,v,M,E,L,C,I=0){const U=1/Math.hypot(R,S,v),W=d.length*9+256;d.push({x:T,y:w,z:A,dx:R*U,dy:S*U,dz:v*U,span:M*.917,depth:E,w:L*.91,curve:C,bank:I,seed:6*o[W],hinge:o[W+2]*.052})}m(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),m(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),m(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),m(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),m(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),m(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),m(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const T of[-1,1]){const w=T;m(.156*w,.217+.023*w,.676,.29*w,-1,-.41,.105,.77,.012,2.18,.21),m(.174*w,.173-.019*w,.662,.21*w,-1,-.63,.104,.7,.011,1.28,-.22),m(.186*w,.146-.016*w,.638,.14*w,-1,-.82,.086,.57,.009,-1.13,.13),m(.216*w,.168,.433,.11*w,-.59,-1,.166,.83,.012,1.4),m(.212*w,.126+.02*w,.395,.23*w,-.59,-1,.094,.69,.009,2.7),m(.222*w,.055,.345-.012*w,.13*w,-.24,-1,.124,.63,.013,-.51),m(.232*w,-.02,.386,.11*w,-.12,-1,.106,.72,.011,-1.06),m(.217*w,.183,.236+.019*w,-.24*w,-.78,-1,.146,.52,.016,1.8),m(.209*w,.138,.201,-.33*w,-.69,-1,.098,.5,.011,1.86),m(.187*w,.207,.083,.09*w,-.91,-1,.112,.47,.01,-1.21),m(.211*w,.046,.175+.03*w,.12*w,-.51,-1,.101,.48,.015,-1.32),m(.2*w,-.019,.13,.28*w,-.54,-1,.128,.56,.011,-2.52),m(.196*w,-.043,.066+.021*w,.16*w,-.67,-1,.113,.48,.009,-.91),m(.182*w,-.084,-.048,.19*w,-.39,-1,.152,.78,.014,-2.05,.12),m(.203*w,-.021,-.125,.71*w,-.25,-1,.167,.92,.014,-2.37,.18),m(.219*w,.064,-.184,.17*w,-.47,-1,.096,.68,.009,-1.14),m(.216*w,-.07,-.229,-.11*w,-1,-.29,.106,.49,.012,1.39),m(.2*w,-.173,-.25,-.11*w,-1,-.51,.089,.61,.01,-1.2),m(.24*w,-.096,.487,.26*w,-1,-.05,.105,.7,.011,1.97),m(.215*w,-.155,.423,.21*w,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const R=T===1?0:311,S=R+A*7,v=.077+o[S]*.377,M=.175+o[S+1]*.932,E=w*(.222-.59*v*v);m(E,v,M,o[S+2]*.63,-.56+o[S+3],-1,.056+.057*o[S+4],.39+.38*o[S+5],.008+.005*o[S+6],5*o[S+7])}}const g=Array.from({length:96},()=>[]);for(const T of d)for(let w=0;w<48;w++){const A=w*.03-.52;A>T.z+T.span||A+.03<T.z-T.span||(T.x+T.span>0&&g[w].push(T),T.x-T.span<0&&g[w+48].push(T))}const x=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function p(T,w,A,R){let S=0,v=0;const M=Math.min(1,(A.y-.516)/.068),E=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*R,L=A.z-.41*(A.y-.612);for(const[C,I,U,W,H]of x){const k=(L-I)/U;if(Math.abs(k)>=1)continue;const q=(E-C-W*(L-I))/.0045;if(Math.abs(q)>3.8)continue;const ee=(.93+.24*Math.sin(147*C))*M*H*(1-k*k)**1.36,j=Math.exp(-q*q);S+=ee*(.48*Math.exp(-((q-1.41)**2)*.76)-j),v-=ee*1.63*q*j}T[w]=Math.max(-.84,Math.min(.78,S)),T[w+1]=.19*S,T[w+2]=Math.max(-.88,Math.min(.88,v))}const _=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function y(T,w,A,R){const S=Math.sign(A.x),v=.79*Math.abs(A.x)+.68*(.918-A.z),M=A.y-.002*S+.001*Math.sin(119*v-38*A.y+S)+.64*R;let E=0,L=0;for(const[C,I,U,W,H]of _){const k=v-C,q=k/U;if(Math.abs(q)>=1)continue;const ee=(M-I-W*k-1.24*k*k+.0014*Math.cos(84*v+I*271+S))/.0048;if(Math.abs(ee)>4)continue;const j=.274*H*(1-q*q)**1.23*(.77+.28*Math.sin(63*k+230*I+S)),Y=Math.exp(-.92*ee*ee);E+=j*(.86*Math.exp(-.6*(ee-1.33)**2)-.93*Y),L+=j*ee*Y*2.4}T[w]=E,T[w+1]=-.24*E,T[w+2]=S*L}function b(T,w,A,R){const{x:S,y:v,z:M}=A;if(v>.516&&Math.abs(S)<.129&&M>.474&&M<.933)return p(T,w,A,R);if(v>.273&&v<.47&&Math.abs(S)>.029&&M>.709)return y(T,w,A,R);if(v<-.325||v>.321||M<-.432||M>.801)return;let E=0,L=0,C=0;for(const I of g[Math.floor((M+.52)/.03)+(S>=0?0:48)]){const U=S-I.x,W=v-I.y,H=M-I.z,k=U*U+W*W+H*H;if(k>=I.span*I.span)continue;const q=U*I.dx+W*I.dy+H*I.dz,ee=U*r+W*a+H*l,j=q+I.curve*ee*ee+I.bank*ee+R;if(Math.abs(j)>I.w*4.8)continue;const Y=I.seed+ee*71,le=.37*Math.sin(Y)+.214*Math.sin(181*ee+Y)+.21*Math.sin(39*ee-Y*.34),xe=j/I.w+le;if(Math.abs(xe)>4.2)continue;const Z=I.depth*(1-k/(I.span*I.span))**1.36*(.82+.23*Math.sin(126*ee-I.seed)),J=xe+(ee-I.hinge)*(3.6+I.seed*1.38)/I.span-1.1;if(Math.abs(J)<3.8){const F=Z*Math.exp(-J*J*.82);E-=.53*F,C+=J*F}const fe=Z*Math.exp(-xe*xe*.94),de=Z*Math.exp(-((xe-1.58)**2)*.5);E+=.73*de-1.07*fe;const N=1.87*xe*Z*Math.exp(-.71*xe*xe);L+=N,C+=N*(I.dx*r+I.dy*a+I.dz*l)}T[w]=Math.min(.94,Math.max(-1,E)),T[w+1]=Math.min(.93,Math.max(-.93,L)),T[w+2]=Math.min(.68,Math.max(-.68,C))}return function(w,A,R,S,v,M,E,L){let C=0,I=0,U=0,W=0,H=0,k=0;for(let z=0;z<3;z++){const ce=S[A+z]*3,ae=v[A+z];W+=n[ce]*ae,H+=n[ce+1]*ae,k+=n[ce+2]*ae,C+=t[ce]*ae,I+=t[ce+1]*ae,U+=t[ce+2]*ae}const q=H*U-k*I,ee=k*C-W*U,j=W*I-H*C,Y=1/Math.sqrt(.019+q*q+ee*ee+j*j);r=q*Y,a=ee*Y,l=j*Y;const le=R.x+.011*Math.sin(21*R.z+15*R.y),xe=R.y+.008*Math.cos(31*R.x-16*R.z),Z=R.z+.018*Math.sin(17*R.y+21*R.x+4.7*R.z),J=Math.max(0,Math.min(1,(.042-M)/.029));f(22*le+72,24*xe+61,Z*18.1);const fe=u,de=h,N=c;f(78*le,92*xe,65*Z);const F=c,B=u,K=h;f(183*le,209*xe,Z*154),w[A]=(.293*N+.207*F)*(1-J)+(.206*F+.152*c)*J,w[A+1]=(.84*fe+.48*B)*(1-J)+(.66*B+.56*u)*J,w[A+2]=(.32*de+.7*K+.41*h)*(1-J)+(.39*K+.62*h)*J;const te=.004*fe+.0032*B+.0015*u;b(E,A,R,te),e(R,te,L,A)}}function vy(i,e,t){const r=new ln(3072,3072,{format:Eo,type:pn,generateMipmaps:!0,minFilter:zn,magFilter:It}),a=new ln(512,t,{depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new Mi(-1,1,1,-1,.1,5),c=new hi,h=new hi,u=[],f=[],d=[];for(let p=0;p<16;p++){const _=1-(p+.5)*2/16,y=Math.sqrt(1-_*_),b=p*2.399963+.71,T=new se(Math.cos(b)*y,_,Math.sin(b)*y),w=new Mi(-1.83,1.83,1.83,-1.83,.15,4.85);w.position.copy(T).multiplyScalar(2.5),w.lookAt(0,0,0),w.updateMatrixWorld();const A=new rt().multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);f.push(A),d.push(T),u.push(w)}const m=new Qt(i.geometry,new Ht({side:dn,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));m.frustumCulled=!1,c.add(m);const g=new kt;g.setAttribute("position",i.geometry.attributes.position),g.setAttribute("normal",i.geometry.attributes.normal);const x=new Ts(g,new Ht({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:r.texture},views:{value:f},dirs:{value:d}},vertexShader:`
   uniform sampler2D depthAtlas;
   uniform mat4 views[16];
   uniform vec3 dirs[16];
   varying vec4 access;
   float occluder(vec2 uv,float z,float lod,float bias){
    vec2 m=textureLod(depthAtlas,uv,lod).xy;
    float delta=max(0.,z-m.x-bias);
    float v=max(.000014,m.y-m.x*m.x);
    return delta*delta/(v+delta*delta);
   }
   void main(){
    vec3 N=normalize(normal);
    float den=.0001;
    vec4 blocked=vec4(0.);
    for(int i=0;i<16;i++){
     float c=max(0.,dot(N,dirs[i]));
     if(c<.045)continue;
     den+=c;
     vec3 p=(views[i]*vec4(position,1.)).xyz;
     vec2 uv=(vec2(i%4,i/4)+.5+.5*p.xy)*.25;
     float bias=.0011+.00165/max(c,.21);
     float fine=occluder(uv,p.z,.58,bias);
     float wide=occluder(uv,p.z,2.12,1.48*bias);
     blocked+=c*vec4(dirs[i],1.)*(.64*fine+.36*wide);
    }
    access=vec4(.5-.5*blocked.xyz/den,1.-blocked.w/den);
    vec2 id=vec2(gl_VertexID%512,gl_VertexID/512);
    gl_Position=vec4(2.*(id+.5)/vec2(512.,${t}.)-1.,0.,1.);
    gl_PointSize=1.;
   }`,fragmentShader:`
   varying vec4 access;
   void main(){gl_FragColor=access;}`}));return x.frustumCulled=!1,h.add(x),e.hemisphere={value:a.texture},p=>{const _=p.getRenderTarget(),y=p.autoClear,b=p.getClearColor(new ut),T=p.getClearAlpha();try{p.autoClear=!1,r.viewport.set(0,0,4*768,4*768),p.setRenderTarget(r),p.setClearColor(16777215,1),p.clear();for(let w=0;w<16;w++)r.texture.generateMipmaps=w===15,r.viewport.set(w%4*768,Math.floor(w/4)*768,768,768),p.setRenderTarget(r),p.render(c,u[w]);p.setRenderTarget(a),p.clear(),p.render(h,l)}finally{p.setRenderTarget(_),p.setClearColor(b,T),p.autoClear=y}}}const Xd=1.155;function yy(i,e){const t=.398-.005*(i/.029)**2-.0021*Math.exp(-((i/.006)**2)),n=Math.min(1,Math.max(0,(i+.002)/.03)),o=.362+.02*n*n*(3-2*n);return Math.min(e-o,t-e,.0318-i-.39*Math.abs(.39-e))}const _y=`
float sqr(float a){return a*a;}
float bell(float x,float sigma){return exp(-sqr(x/sigma));}
vec2 leatherCell(vec2 p){
 vec2 cell=p*vec2(698.,781.);
 vec2 origin=floor(cell),f=fract(cell);
 float d0=4.,d1=4.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 tile=vec2(float(i),float(j));
  vec2 id=origin+tile;
  vec3 r=fract(id.xyx*vec3(.1031,.1271,.0989));
  r+=dot(r,r.yzx+33.33);
  vec2 point=fract((r.xx+r.yz)*r.zy);
  float d=length(tile+.17+.66*point-f);
  d1=min(d1,max(d0,d));d0=min(d0,d);
 }
 float groove=smoothstep(.0,.185,d1-d0);
 return vec2(groove,(1.-.69*d0)*groove);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light,vec3 pigmentTint){
 float x=${Xd}*abs(p.x),y=p.y;
 float top=.398-.005*sqr(x/.029)-.0021*bell(x,.006);
 float V=y-.362-.020*smoothstep(-.002,.028,x);
 float edge=min(min(V,top-y),.0318-x-.39*abs(.39-y));
 float rim=smoothstep(.385,.399,y);
 float fleck=.00087*(grain(p.xy*319.)-.5)+.00148*(grain(p.xy*120.)-.48);
 float wet=smoothstep(-.0027-.001*rim,.0022+.0016*rim,edge+fleck);
 float t=smoothstep(.366,.399,y);
 float lateral=smoothstep(.016,.034,x);
 float v=y-.3794-.32*(x-.014)+.00036*sign(p.x);
 float slit=v-.206*(x-.016)+.00041*bell(x-.014,.003);
 float hollow=bell(x-.0143,.00525)*bell(v,.00352);
 float nostril=bell(x-.0149,.0063)*bell(v,.0044);
 float flare=bell(slit,.00143)*smoothstep(.009,.014,x)*(1.-smoothstep(.023,.032,x));
 float dark=max(1.34*hollow+.26*nostril,flare);
 float bridge=bell(x,.0015)*(1.-smoothstep(.377,.392,y));
 // The center and underside are taupe. Blood warms the thinner wings.
 vec3 skin=mix(vec3(.154,.067,.062),vec3(.185,.126,.123),.62*t+.25*lateral);
 // Small pigment islands in the thin skin above the nostril wings.
 float stipple=grain(p.xy*108.+p.z*16.)+.42*grain(p.xy*273.);
 skin*=1.-.31*bridge-.49*smoothstep(.843,1.18,stipple);
 skin+=vec3(.026,.012,.007)*bell(x-.014,.014)*bell(y-.392,.009);
 float front=smoothstep(.372,.39,y)*(1.-smoothstep(.015,.027,x));
 skin+=front*vec3(.021,.012,.011);
 // The translucent upper skin fades out before the first hairs.
 skin+=rim*vec3(.055,.024,.021)*(.71+.54*stipple);
 skin*=1.-.34*bell(v,.0027)*smoothstep(.012,.023,x);
 skin+=vec3(.042,.032,.021)*bell(v-.005,.0022)*bell(x-.014,.011);
 float fringe=1.-smoothstep(-.002,.0049,edge+.0016*(stipple-.74));
 float pigment=.42*fringe*(.67+.33*lateral)+.183*bell(y-.369,.005);
 skin*=1.-vec3(.78,1.,.95)*pigment;
 float w=1.-smoothstep(.00042,.00142,length(fwidth(p.xy)));
 vec2 relief=leatherCell(p.xy+.14*p.z);
 skin*=.91+.16*grain(p.xy*217.)+.23*w*(relief.x-.67);
 skin=mix(skin*pigmentTint,vec3(.005,.0019,.0016),smoothstep(.033,.98,dark));
 // Orient tiny rounded facets on the moist surface. Fade them out before
 // they become subpixel to keep the tip steady while breathing.
 vec3 dpx=dFdx(worldPoint),dpy=dFdy(worldPoint);
 vec3 s=cross(dpy,N),r=cross(N,dpx);
 float area=dot(dpx,s);
 vec3 bump=sign(area)*(dFdx(relief.y)*s+dFdy(relief.y)*r);
 vec3 n=normalize(max(1e-11,abs(area))*N-.000195*w*bump);
 vec3 view=normalize(cameraPosition-worldPoint);
 vec3 halfWay=normalize(view+normalize(vec3(-.62,.65,.39)));
 float gleam=.115*pow(max(0.,dot(n,halfWay)),65.);
 gleam+=.042*pow(max(0.,dot(n,normalize(view+vec3(.14,.76,.63)))),41.);
 gleam+=.183*bell(x-.014,.007)*bell(v-.004,.0023)*pow(max(0.,dot(n,halfWay)),18.);
 float scattering=.07+.16*bell(y-.38,.006)*bell(x-.017,.012);
 vec3 warmth=vec3(1.,.645,.557)*scattering;
 skin=skin*(.81*light+.197+warmth)+gleam*(1.-smoothstep(.08,.95,dark));
 skin+=vec3(.022,.008,.006)*bell(y-.376,.006)*bell(x-.01,.006);
 return mix(color,skin,wet);
}
vec3 planum(vec3 p,vec3 N,vec3 worldPoint,vec3 color,vec3 light){
 return planum(p,N,worldPoint,color,light,vec3(1.));
}
`,by=` vec3 comb=guide-n*dot(n,guide);
 // Along the scapular spine the ruff cascades over the outside of
 // the shoulder. The blades can slide up under the skin independently.
 // Follow the posed contour toward the elbow, even where the rotation
 // of the neck and upper leg would send adjacent roots in opposite ways.
 float cape=smoothstep(.287,.459,home.z)*(1.-smoothstep(.602,.759,home.z))
           *smoothstep(-.134,.049,home.y)*(1.-smoothstep(.223,.341,home.y))
           *smoothstep(.074,.159,abs(home.x));
 vec3 fall=vec3(0.,-1.,-.32);
 vec3 ventral=fall-n*dot(n,fall);
 comb=mix(comb,ventral,cape*.73);
 vec3 across=normalize(cross(n,comb)+vec3(.00001));
 float seed=gene.x, guard=gene.w, length0=gene.y;
 float u=position.y;
 float down=1.-step(0.,guard);
 float top=max(0.,guard);
 // A compact radial bed with long, aligned, curved cover hairs above it.
 // Tangential displacement is bounded at the shoulder and the ear whorl.
 // Neighboring locks share a curve. The longest guard hairs carry a
 // little extra lift, especially at the ruff and along the tail.
 float shorter=smoothstep(.012,.289,flow.w);
 float longer=smoothstep(.041,.304,-flow.w);
 float bunched=mix(skin.w,1.,shorter*.74)*(1.-.93*longer);
 float collar=smoothstep(.395,.64,home.z);
 float crush=mix(foldState.x,foldState.y+foldState.z*clamp(home.x*4.,-1.,1.),collar);
 float throatCoat=smoothstep(.53,.7,home.z)*smoothstep(.068,.18,home.y);
 // Short waves collect at the base of the neck and where the skin
 // doubles over the thigh. The coat lies closer on the long rib cage.
 float bodyZone=smoothstep(-.48,-.303,home.z)*(1.-smoothstep(.226,.395,home.y));
 float flanks=smoothstep(.027,.207,abs(home.x));
 float elbow=smoothstep(.12,.49,home.z)*smoothstep(-.284,.104,home.y);
 float sideWaist=1.-smoothstep(-.217,.018,home.z);
 float ripples=mix(.36,1.,max(elbow,sideWaist))*(.42+.58*flanks);
 float relief=clamp(ripples+.69*bunched,.09,1.);
 float pressure=clamp(.59+1.16*crush+1.24*bunched,.22,2.16);
 pressure*=mix(1.,.59+.71*relief,bodyZone);
 // Relax the vertical brush in an extended throat. Partings open
 // mainly where the live mesh shortens between jaw and sternum.
 float bib=throatCoat*(1.-smoothstep(.256,.329,home.y));
 // The first layer turns back under the jaw. As the neck foreshortens,
 // lift the next bank over it. Let the folds disappear under tension.
 float collarLoad=clamp(.169+.49*crush+.69*bunched,.062,1.1)*bib;
 pressure=mix(pressure,.136+1.54*collarLoad,bib);
 float fan=smoothstep(.739,.852,home.z)*smoothstep(.287,.325,home.y)*(1.-smoothstep(.41,.48,home.y));
 pressure=mix(pressure,1.08+.48*bunched,fan);
 if(home.y>.51)pressure=clamp(.81+.52*crush+.54*bunched,.48,1.52);
 pressure*=1.-.49*longer;
 vec3 fold=part*pressure*(1.-.51*down);
 // Compression pushes cover hairs up on the near bank of a
 // crease, laying the far bank down. Skin strain survives transitions.
 float gather=clamp(.27+1.31*foldState.x+1.26*bunched,.14,1.42);
 float rib=bodyZone*(1.-collar)*flanks;
 float bunch=rib*clamp(.053+.53*foldState.x+.324*bunched+.496*shorter-.461*longer,0.,1.);
 float tuckEdge=(1.-smoothstep(-.193,.014,home.z))*(1.-smoothstep(-.019,.143,home.y));
 bunch*=1.-.51*tuckEdge;
 gather*=1.-.66*longer;
 vec3 crease=swath*min(1.46,gather+.31*bunch)*(1.-.62*down);
 // The guard tips overlap on the inside of the bend. On the
 // outside, lay the roots in the direction of the stretch.
 float wrinkle=bunch*clamp(.4*part.x+.88*swath.x,-1.,1.);
 float ridgeTip=max(0.,wrinkle);
 float draw=max(0.,-wrinkle);
 fold+=crease*vec3(.88,.74,.89);
 float furrow=clamp(part.x,-.91,.87)*collarLoad*(1.-.76*down);
 length0*=1.+.158*furrow;
 fold*=1.-.73*cape;
 float ridge=clamp(fold.x,-1.15,1.21);
 // A gathered lock tilts onto its own low bank. Change the end
 // height as a group so the neighboring tips form a soft step.
 length0*=1.+(.104+.129*bunch)*clamp(crease.x,-1.,1.);
 float sweep=mix(.82,.62,down)-.114*ridge-.095*bunched+.31*fold.y;
 sweep+=.158*longer+.211*ridgeTip-.182*draw;
 float tuft=lock.y;
 float silk=smoothstep(.007,.054,length0)*(1.-smoothstep(.325,.54,home.y));
 // Keep fine wisps on the crown, where the main groom lies almost flat.
 float crown=smoothstep(.502,.574,home.y)*(1.-smoothstep(.086,.16,abs(home.x)))
           *smoothstep(.56,.717,home.z);
 silk*=mix(1.,.57+.27*relief+.22*bunched,bodyZone);
 silk+=.54*crown;
 // Very short fur picks up small, coherent variations in the cheek
 // and brow without lengthening the coat or interrupting a blink.
 float fine=smoothstep(.712,.829,home.z)*smoothstep(.27,.359,home.y);
 silk+=.62*fine;
 float loft=mix(.656,.772,down)+.092*top+tuft*.042*silk+lock.z*.101*silk;
 loft+=.163*furrow+.212*ridge+.14*bunched+.129*max(0.,crease.x)+.217*ridgeTip-.079*draw-.063*longer;
 float wave=.21*crease.z+.21*furrow*lock.y+.286*fold.z+lock.x*(.39+.63*silk)+.062*lock.y;
 wave*=1.-.33*max(shorter,longer);
 // Hair inside the ear grows out normal to the rolled cartilage,
 // curling toward the mouth of the cup before the free end.
 float pennant=smoothstep(.548,.601,home.y)*smoothstep(.116,.154,abs(home.x))
               *smoothstep(.019,.051,length0)*(1.-smoothstep(.745,.779,home.z));
 loft=mix(loft,.594+.104*down+.074*top+.073*lock.z,.77*cape);
 wave*=1.-.58*cape;
 loft+=pennant*(.13+.11*(2.*seed-1.));
 sweep+=pennant*(.11+.07*top);
 float hook=lock.z*.143*silk;
 float press=min(.68,length(bend)*.94);
 vec3 drag=bend-n*dot(n,bend);
 float lift=max(0.,-dot(drag,comb));
 // A stroke against the grain props up the guard hairs and opens a
 // shallow part, while a stroke with it turns a smooth face to the light.
 float brushed=smoothstep(.0,.83,response.w)*smoothstep(.012,.048,length0);
 float rake=brushed*smoothstep(.02,.57,lift);
 float laid=brushed*smoothstep(.05,.51,dot(drag,comb));
 float split=dot(drag,across);
 vec3 rolled=across*split*.53+comb*dot(drag,comb)*.27;
`,Th=`
 vec3 curve=comb*sweep+across*(gene.z+silk*.132*tuft*(1.-u)+wave*u)+drag*(.66+.49*u)+rolled*brushed*u;
 loft+=lift*.26+hook*(1.-u)+rake*(.39+.18*lock.z)-.071*laid;
 // Bend a guard over the guide, the undercoat curling back slightly
 // toward the skin. Match the shading tangent to the actual curve.
 float ripple=seed*2.-1.;
 vec3 arc=(across*(.042*tuft+.027*ripple)+n*(.027*lock.z+.019*top))*silk;
 vec3 tangent=curve*(.68+.64*u)+n*(loft-.44*u-.42*press)+arc*(4.-8.*u);
 tangent+=across*(wave-.132*silk*tuft)*u*(.68+.32*u);
 vec3 dir=curve*(.68+.32*u)+n*(loft-.22*u-.42*press);
 vec3 h=p+length0*(dir*u+n*(.03-.035*u)+arc*(4.*u*(1.-u)));
 h.y=max(-.714,h.y);
 vec4 view=modelViewMatrix*vec4(h,1.);
 vec3 strand=mat3(modelViewMatrix)*tangent;
`,Eh=_d+Sh+Mh+Cr+Xl+`
attribute vec3 home;
attribute vec3 tri,bc;
attribute vec2 st;
attribute vec4 gene;
uniform sampler2D frames,hemisphere,coatAtlas,coatVolume,coatBounce;
uniform int rows;
uniform vec3 sun;
attribute float ao,rank;
attribute vec3 lock;
attribute vec3 part,swath;
uniform vec3 foldState;
uniform float screenHeight,visibleRoots;
centroid varying vec3 tint;

vec4 sampleTriangle(sampler2D field,int line){
 ivec3 id=ivec3(tri);
 ivec3 x=id%512;
 ivec3 y=id/512+ivec3(line*rows);
 return texelFetch(field,ivec2(x.x,y.x),0)*bc.x
    +texelFetch(field,ivec2(x.y,y.y),0)*bc.y
    +texelFetch(field,ivec2(x.z,y.z),0)*bc.z;
}
vec4 readPoint(int line){return sampleTriangle(frames,line);}
void main(){
 vec4 origin=readPoint(0);
 vec3 p=origin.xyz;
 vec4 skin=readPoint(1);
 vec3 n=normalize(skin.xyz);
 vec4 flow=readPoint(2);
 vec3 guide=normalize(flow.xyz+vec3(.0001));
 vec4 response=readPoint(3);
 vec3 bend=response.xyz*(.79+.21*smoothstep(.01,.057,gene.y)+.17*max(0.,gene.w));
${by}`,xf=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,wy=`
 vec3 toEye=normalize(-view.xyz);
 vec3 norm=normalize(normalMatrix*(n+.093*curve+(.33+.17*brushed)*drag+brushed*rolled
   +across*(.156*tuft+.37*lock.x)*silk+comb*(.237*lock.y*silk+.45*ridge-.38*fold.y)));
 vec3 l=mat3(viewMatrix)*normalize(sun);
 float lit=dot(norm,l);
 float key=pow(max(0.,(lit+.068)/1.068),1.93);
 float sky=clamp(dot(norm,mat3(viewMatrix)*vec3(0,1,0))*.5+.5,0.,1.);
 float edge=pow(1.-clamp(dot(norm,toEye),0.,1.),3.);
 vec3 axis=normalize(strand);
 float scatter=sqrt(max(0.,1.-pow(abs(dot(axis,l)),2.)));
 float sheen=pow(max(0.,1.-abs(dot(axis,normalize(l+toEye))-.11)),9.);
 float seeLight=sunTransmission(h);
 float exposed=mix(.17,1.,seeLight);
 float wrap=key*exposed;
 float grazing=pow(max(0.,1.-abs(lit)),2.);
 float through=max(0.,dot(l,-toEye));
 // Light still reaches the *top* of a cylinder resting on the rug.
 // Ground occlusion only builds up within a few centimetres of contact.
 float ground=mix(.206,1.,smoothstep(-.743,-.567,h.y));
 float lifted=smoothstep(-.72,-.66,h.y)*smoothstep(-.12,.58,2.*sky-1.);
 ground=mix(ground,1.,lifted*.76);
 float occlusion=mix(.105,1.,ao);
 vec4 openSky=sampleTriangle(hemisphere,0);
 vec3 bent=mat3(modelMatrix)*(openSky.xyz*2.-1.);
 float freeTip=.18*u*mix(.58,1.,top);
 float crowd=1.-openSky.w;
 float access=origin.w*(1.-(.86-freeTip)*crowd);
 vec4 coat=texelFetch(coatAtlas,ivec2(gl_InstanceID%2048,gl_InstanceID/2048),0);
 vec3 albedo=mix(coat.rgb,lipInterior,max(0.,-coat.a)*sqrt(jaw));
 // Tufted white guard hairs grow across the lower ear opening.
 float tuftBase=smoothstep(.517,.567,home.y)*smoothstep(.11,.143,abs(home.x))
               *smoothstep(.641,.699,home.z)*smoothstep(.014,.037,length0);
 albedo=mix(albedo,ivory,tuftBase*(.175+.29*seed+.167*u));
 // Colored bounce off the rug, cooler diffuse sky and a warm broad
 // key. The tips can transmit light even when the root is occluded.
 vec3 horizon=normalize(norm*mat3(viewMatrix)+bent*.89);
 vec3 wp=(modelMatrix*vec4(h,1.)).xyz;
 vec4 recycled=sampleTriangle(coatBounce,0);
 float visibility=mix(recycled.w,1.,.13*u+.09*top);
 vec3 ambient=bouncedLight(wp,horizon,albedo,sky,visibility);
 // Pale fibers redirect broad window illumination toward the eye.
 // The sheen breaks over each lock as its tangent turns away.
 vec3 windowDir=normalize(mat3(viewMatrix)*(vec3(-7.96,4.84,0.)-wp));
 float longitudinal=dot(axis,normalize(windowDir+toEye));
 float reflectivity=exp(-18.*pow(abs(longitudinal+.101),2.));
 float softness=exp(-6.*pow(abs(longitudinal-.24),2.));
 float rim=pow(1.-clamp(dot(toEye,norm),0.,1.),2.);
 float grazingSky=max(0.,.32+.68*dot(norm,windowDir));
 vec3 pearl=vec3(.71,.82,.97)*grazingSky*(.21+.52*top+.38*u)*visibility;
 ambient+=pearl*(.115*reflectivity+.119*softness+.31*rim);
 // Down-facing fiber bundles see a small angle of bright rug
 // through their neighbors. Keep the local roll of the ribs in
 // the diffuse return, even as the direct beam crosses the body.
 float falloff=mix(.53,1.,smoothstep(.22,.8,sky));
 // The guard hairs shelter the down that faces the rug. Use the
 // unperturbed skin orientation for this broad roll, so the shading
 // stays continuous through parted locks and under a moving hand.
 float up=dot(normalMatrix*n,mat3(viewMatrix)*vec3(0.,1.,0.));
 float wool=bodyZone*(1.-smoothstep(.42,.67,home.z));
 ambient*=access*mix(1.,falloff*(.805+.23*smoothstep(-.31,.79,up)),wool);
 // Matte scattering by fine pale hairs in the banded tail.
 ambient+=max(0.,st.x)*(.44+.56*openSky.w)*vec3(.044,.043,.045);

 vec3 sunColor=vec3(1.,.837,.65);
 vec3 direct=sunColor*1.94*wrap*(.41+.59*scatter)*(.39+.61*access);
 // The key crosses the frame of the actual divided window.
 float daylight=windowSun(wp);
 direct*=daylight;
 direct*=mix(1.,.472+.58*smoothstep(-.508,.567,up),wool);
 exposed*=daylight;
 wrap*=daylight;
 // The surface reflection and broader internally reflected lobe have
 // different longitudinal shifts and depend on the actual hair tangent.
 float ti=asin(clamp(dot(axis,l),-.999,.999));
 float tr=asin(clamp(dot(axis,toEye),-.999,.999));
 float halfAngle=.5*(ti+tr);
 float primary=exp(-29.*(halfAngle+.093)*(halfAngle+.093));
 float secondary=exp(-12.*(halfAngle-.15)*(halfAngle-.15));
 float gloss=exposed*max(0.,lit+.13)*(.017+.063*top+.017*seed);
 direct+=sunColor*gloss*(primary+.51*secondary);

 float root=mix(.513,1.22,u)-.078*down;
 float underJaw=smoothstep(.26,.55,home.z)*(1.-smoothstep(.634,.829,home.z))
              *smoothstep(-.12,.164,home.y)*(1.-smoothstep(.207,.37,home.y));
 float throat=1.-smoothstep(.101,.235,abs(home.x));
 occlusion*=1.-underJaw*(.058+.06*throat);
 // Softer ears transmit warm light through their thin pinnae.
 float pinna=smoothstep(.542,.663,home.y)*smoothstep(.083,.147,abs(home.x));
 float lightEar=clamp(-lit*.96+through*.73,0.,1.);
 ambient+=pinna*vec3(.079,.074,.073);
 // Transmission follows the measured thickness as the ear turns.
 vec3 scatterEar=vec3(1.12,.493,.319)*max(0.,-lit)*daylight;
 scatterEar+=vec3(.188,.106,.092)*lightEar;
 scatterEar+=vec3(.153,.113,.108)*(.73+.71*sky);
 ambient+=max(0.,coat.a)*scatterEar*(.27+.83*access);
 ambient*=1.-.061*underJaw*throat;
 // Multiple scattering from the ivory undercoat softens the dark
 // troughs between clumps. Preserve the silver markings in the same light.
 float snow=smoothstep(.42,.882,min(albedo.g,albedo.r));
 float body=1.-smoothstep(.643,.856,home.z);
 ambient+=vec3(.081,.085,.093)*snow*body*access*(.12+.88*sky*sky);
 // Broad diffuse fill below the cheek, including the side in shadow.
 float muzzle=smoothstep(.702,.869,home.z)*(1.-smoothstep(.412,.492,home.y));
 // The white guard hairs are thin here. Across the muzzle the
 // surface normal turns through a large angle within a few mm.
 // Let the front of each pad shadow its underside, retaining the
 // secondary light from the rug in the hollow below it.
 float shortFace=smoothstep(.679,.843,home.z)*(1.-smoothstep(.475,.553,home.y));
 float rollLight=clamp(.5+.5*dot(normalize(normalMatrix*n),windowDir),0.,1.);
 float whitePad=shortFace*snow;
 ambient*=1.-whitePad*(.33-.16*rollLight)*(.26+.74*daylight);
 ambient+=vec3(.056,.048,.042)*muzzle*albedo*access;
 // Warm light carried through the fine white fur on either side of
 // the jaw. A shallow neck fold still screens the underside.
 float jawline=smoothstep(.22,.317,home.y)*(1.-smoothstep(.352,.43,home.y));
 ambient+=vec3(.034,.029,.025)*jawline*smoothstep(.682,.813,home.z)*snow*access;

 // Attenuation in the actual moving fleece. A short ray from the
 // center of the shaft sees the dense bed of fine down. A ray starting
 // above the tip can still meet neighboring locks, cheeks or folded legs.
 vec4 volume=texelFetch(coatVolume,ivec2(gl_InstanceID%2048,gl_InstanceID/2048),0);
 float medium=smoothstep(.008,.034,length0);
 float escape=mix(volume.y,volume.x,smoothstep(.02,.91,u));
 float multiple=mix(.16,.43,snow);
 float cover=1.-mix(multiple,1.,escape);
 ambient*=1.+medium*(.191-1.07*cover);
 ambient+=medium*snow*vec3(.046,.032,.022)*cover*access;
 // The long white cover hairs carry diffuse light around the form
 // into the shadow of the jaw. Couple it to light entering the upper
 // side of the lock, so the exposed tips keep their color and the
 // undersides still fall away close to the floor.
 float openBed=smoothstep(.12,.78,openSky.w)*mix(.38,1.,sky);
 float haloFill=(.019+.056*medium+.061*underJaw+.017*muzzle)*snow;
 ambient+=vec3(1.,.973,.927)*haloFill*openBed*access*(.58+.51*top+.33*u)
          *(1.-.64*wrap)*(.46+.54*ao);
 // Light arriving from a neighboring patch, including the rolled
 // chest under the chin and the indentation behind a folded paw.
 float transfer=1.-.89*smoothstep(.49,.995,access);
 ambient+=recycled.rgb*transfer*(.89-.15*wrap)*(.71+.29*u);
 // Direct light meets a shorter path at an exposed guard hair
 // than on the low side of a lock. Light scattered back out of the
 // pale fibers is softer, warmer and less directional than the key.
 float sunlight=mix(volume.y*volume.a,volume.a,smoothstep(.12,.87,u));
 float veiled=1.-sunlight;
 float transmit=.91*sunlight+.09*volume.z;
 vec3 diffuseReturn=sunColor*vec3(.49,.408,.339)*wrap*access;
 vec3 carried=diffuseReturn*(.22+.78*snow)*veiled;
 direct=mix(direct, direct*(.47+.69*transmit)+carried,medium);
 float variation=.788+.393*seed+.158*top+silk*(.129*tuft+.184*lock.z);
 // Root-to-tip tint changes across a bundle. Pale guard hairs over
 // darker roots pick out the curl even where the coat itself is white.
 albedo=mix(albedo,vec3(.72,.682,.627),.078*top*u*u);
 float flash=max(0.,dot(l,toEye));
 float reverberation=.16*max(0.,1.-abs(dot(norm,l)))*scatter;
 direct+=sunColor*exposed*reverberation*(.26+.57*top)*(1.-flash);
 // Trace soft valleys in the coat where neighboring locks part.
 float valley=smoothstep(.08,.64,-lock.z+.23*lock.x);
 variation*=1.-.234*valley*silk;
 float trough=.76*draw+.78*max(0.,-crease.x)+.76*max(0.,-furrow);
 // Light reaches the high edge of a part, but it has to travel
 // through many fibers to find the down in the hollow.
 // Keep some of the pale diffuse return in the valleys. Only
 // the direct component sees the full shadow of a raised bank.
 // Direct illumination of the short velvet has less wrap than
 // the deeper pale coat on the chest.
 direct*=mix(1.,.29+.49*max(0.,lit),whitePad);
 ambient*=exp(-.15*trough-.033*abs(crease.y));
 direct*=exp(-.57*trough-.073*abs(crease.y));
 variation*=1.+rake*(.21+.24*lock.z)+laid*(.137-.087*valley);
 variation*=1.-.18*brushed*(1.-u);
 float raised=clamp(part.x*pressure*(1.-.51*down)+.34*crease.x,-1.,1.);
 variation*=1.+.24*max(0.,raised)+(.51-.136*shorter)*min(0.,raised);
 // The down remains just visible across a part. It catches more of
 // the warm light from the floor than the raised, sky-facing hairs.
 ambient*=mix(vec3(1.),vec3(1.,.956,.916),clamp(-ridge,0.,1.));
 tint=albedo*(ambient+direct)*root*max(.21,variation)*ground*occlusion*(1.-.245*press);
 tint+=sunColor*wrap*u*(.008+sheen*.062)*ao;
 // Two internal reflections glint across the surface of silver fur
 // in shade even when the direct sun is on the other side of the head.
 tint+=pearl*(.052*reflectivity+.014*softness+.11*rim)*access*u*ground*(1.-medium*cover);
 tint+=coatSheen(wp,norm,toEye,axis)*access*ground*(.23+.91*u)*(1.-medium*cover);
 float halo=(.064+through*1.13+.19*grazing)*edge*exposed;
 tint+=sunColor*halo*u*(.48+.64*top)*ao;
 tint+=sqrt(max(albedo,vec3(0.)))*vec3(.25,.154,.09)*grazing*through*exposed*u;
 if(licking&&home.z>.851&&abs(home.x)<.113)tint*=lipContact(wp);
`,My=`
uniform highp sampler2D tone0,tone1,tone2,tone3;
uniform highp usampler2D knots0,knots1,knots2,knots3;
uniform int endRoot;
centroid varying vec3 tint;
void main(){
 int index=gl_InstanceID*256+gl_VertexID/7;
 ivec2 id=ivec2(index%2048,index/2048);
 float u=position.y;
 uvec4 knot=u<.2?texelFetch(knots0,id,0):u<.5?texelFetch(knots1,id,0):
      u<.91?texelFetch(knots2,id,0):texelFetch(knots3,id,0);
 if(index>=endRoot||knot.z==0u){
  gl_Position=vec4(2.,2.,2.,1.);
  tint=vec3(0.);
  return;
 }
 vec3 center=uintBitsToFloat(knot.xyz);
 vec2 xy=unpackHalf2x16(knot.w)*(1./1024.);
 vec3 side=vec3(xy,-dot(center.xy,xy)/center.z);
 gl_Position=projectionMatrix*vec4(center+side*position.x,1.);
 tint=u<.2?texelFetch(tone0,id,0).rgb:u<.5?texelFetch(tone1,id,0).rgb:
      u<.91?texelFetch(tone2,id,0).rgb:texelFetch(tone3,id,0).rgb;
}
`;function Sy(i){const e=new ja,t=new Float32Array(256*21),n=new Uint16Array(256*15);for(let o=0;o<256;o++){t.set(i.attributes.position.array,21*o);for(let s=0;s<15;s++)n[15*o+s]=o*7+i.index.getX(s)}return e.setAttribute("position",new Gt(t,3)),e.setIndex(new Gt(n,1)),e.instanceCount=Math.ceil(i.instanceCount/256),e}const Ty=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+Eh.replace("vec3 p=origin.xyz;",`
 vec3 p=origin.xyz;
 vec3 eye=(modelViewMatrix*vec4(p,1.)).xyz;
 vec4 clip=projectionMatrix*vec4(eye,1.);
 float extent=gene.y*2.8+.012;
 vec2 bound=vec2(projectionMatrix[0][0],projectionMatrix[1][1])+1.+abs(vec2(projectionMatrix[2].xy));
 bool hidden=any(greaterThan(abs(clip.xy),vec2(clip.w)+extent*bound));
 vec2 uv=.5+.5*clip.xy/clip.w;
 float front=textureLod(envelope,uv,0.).a;
 if(clip.w>front+extent+.122&&front>.01&&!hidden){
  vec2 step1=bound*extent*.5/max(.05,clip.w-extent);
  vec2 step2=step1*vec2(-1.,1.);
  vec4 z=vec4(textureLod(envelope,uv+step1,0.).a,textureLod(envelope,uv-step1,0.).a,
              textureLod(envelope,uv+step2,0.).a,textureLod(envelope,uv-step2,0.).a);
  hidden=all(lessThan(z,vec4(clip.w-extent-.122)))&&all(greaterThan(z,vec4(.01)));
 }
 if(hidden||gene.y<=.000065||rank>=visibleRoots){
  // Every attachment must be overwritten, even if this follicle
  // has just left the view. A clipped draw would leave its old tips.
  ivec2 row=ivec2(gl_VertexID%2048,gl_VertexID/2048);
  gl_Position=vec4((vec2(row)+.5)*2./vec2(textureExtent)-1.,0.,1.);
  gl_PointSize=1.;
  for(int j=0;j<4;j++)knots[j]=uvec4(0u);
  return;
 }
 `).replace("float u=position.y;","float u;").replace("centroid varying vec3 tint;","vec3 tint;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${Th}
  ${xf.slice(0,xf.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function Ey(i,e,t,n){const o=Math.ceil(e.instanceCount/2048),s=new ln(2048,o,{type:pn,count:4,depthBuffer:!1,minFilter:Xt,magFilter:Xt});t.envelope={value:null};const r=new kt;for(const b of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const T=e.getAttribute(b);T.stride=T.itemSize,r.setAttribute(b,new Er(T,T.stride,0,T.normalized))}r.setAttribute("position",r.getAttribute("home"));const a=`
 varying vec3 tones[4];
 `+Eh.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${Th}
  ${wy.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${o}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,l=new Ht({uniforms:t,vertexShader:a,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
  varying vec3 tones[4];
  layout(location=1) out vec4 first;
  layout(location=2) out vec4 second;
  layout(location=3) out vec4 third;
  void main(){
   gl_FragColor=vec4(tones[0],1.);
   first=vec4(tones[1],1.);
   second=vec4(tones[2],1.);
   third=vec4(tones[3],1.);
  }
 `}),c=new ln(2048,o,{type:as,format:Xa,count:4,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),h=new kt;for(const[b,T]of Object.entries(r.attributes))h.setAttribute(b,T);const u=new Ts(h,new Ht({uniforms:t,vertexShader:Ty.replaceAll("textureExtent","2048.,"+o+"."),glslVersion:Ll,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));u.frustumCulled=!1,u.matrixAutoUpdate=!1;const f=new hi;f.add(u);for(let b=0;b<4;b++)t["knots"+b]={value:c.textures[b]};t.endRoot={value:e.instanceCount};const d=4,m=new Uint32Array(e.instanceCount);let g=0;const x=[];for(let b=0;b<d;b++){x.push(g);for(let T=b;T<m.length;T+=d)m[g++]=T}x.push(g),r.setIndex(new Gt(m,1));const p=new Ts(r,l);p.matrixAutoUpdate=!1,p.frustumCulled=!1;const _=new hi;_.add(p);for(let b=0;b<4;b++)t["tone"+b]={value:s.textures[b]};let y=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{y=-1}),(b,T)=>{i.updateWorldMatrix(!0,!1),p.matrix.copy(i.matrixWorld),p.matrixWorldNeedsUpdate=!0;const w=n.getRenderTarget(),A=n.autoClear;y<0||T>.25?r.setDrawRange(0,e.instanceCount):r.setDrawRange(x[y],x[y+1]-x[y]),y=(y+1)%d;try{u.matrix.copy(p.matrix),u.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(c),n.render(f,b),n.setRenderTarget(s),n.render(_,b)}finally{n.autoClear=A,n.setRenderTarget(w)}}}const Ay=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Ry(i){return()=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),i=(i^i>>>16)>>>0,i/4294967296)}function Cy(i,e,t,n){const{rest:o}=e,s=Z3(i.geometry,o);t=e.toeOcclusion?.(t)??t;for(let C=0;C<o.count;C++){const I=O(.734,.815,o.getZ(C))*O(.277,.379,o.getY(C));t[C]=Math.round(it(t[C],246,Ve(I,.91*s[2*C])))}i.geometry.setAttribute("rootAO",new _p(t,1,!0));const r=gy(e),a=Ry(63121471),l=i.geometry,c=l.index.array,h=l.attributes.coatSite.array,u=new ja,f=new Float32Array(2*n),d=new Float32Array(3*n),m=new Float32Array(n),g=new Float32Array(3*n),x=new Float32Array(3*n),p=new Float32Array(n*3),_=new Float32Array(3*n),y=new Float32Array(3*n),b=new Float32Array(2*n),T=new Float32Array(4*n),w=$e(),A=$e(),R=$e(),S=$e();let v=0;const M=new Float32Array(c.length/3),E=M.slice(),L=new Float32Array(n);for(let C=0;C<c.length;C+=3){w.fromBufferAttribute(o,c[C]),A.fromBufferAttribute(o,c[C+1]),R.fromBufferAttribute(o,c[C+2]);const I=Ze(w.x+A.x+R.x)/3,U=(w.y+A.y+R.y)/3,W=(w.z+A.z+R.z)/3,H=A.sub(w).cross(R.sub(w)).length(),k=O(.083,.036,Kn(I-.088,(U-.474)*1.23))*O(.778,.839,W),q=O(.176,.314,U)*O(.543,.831,W),j=1+3.25*(O(.53,.595,U)*O(.098,.154,I))+1.1*O(-.53,-.627,U)+1.2*O(-.47,-.59,W)+6.2*q+16*k;E[C/3]=1/j,v+=H*j,M[C/3]=v}for(let C=0;C<n;C++){let I=0,U=M.length-1,W=a()*v;for(;I<U;){const P=U+I>>1;M[P]<W?I=P+1:U=P}L[C]=E[I];const H=I*3;let k=a(),q=a();k+q>1&&(k=1-k,q=1-q);const ee=C*2;S.setScalar(0);for(let P=0;P<3;P++){let G=c[H+P],he=P===0?k:P===1?q:1-k-q;m[C]+=t[G]*he/255,_[3*C+P]=G,y[3*C+P]=he,S.addScaledVector(w.fromBufferAttribute(o,G),he),f[ee]+=he*s[2*G],f[ee+1]+=he*s[2*G+1],b[ee]+=he*h[2*G],b[ee+1]+=he*h[2*G+1]}S.toArray(p,3*C);const{x:j,y:Y,z:le}=S,xe=O(-.485,-.57,le)*O(.138,.05,Ze(j)),Z=O(.623,.87,le)*O(.156,.34,Y),J=O(.49,.613,Y)*O(.074,.143,Ze(j)),fe=O(.17,.54,le)*O(.845,.639,le)*O(-.345,.126,Y),de=O(-.111,-.498,Y),N=a()<.36,F=N?-1:a()**7;let B=.055+.009*fe-.032*de;B*=1-.077*de*O(-.647,-.543,Y),B=it(B,.049-.009*b[ee+1],xe),B=it(B,.0095,O(-.558,-.627,Y)*O(.005,.054,le-(le>0?.537:-.405))),le<-.426&&le>-.496&&b[ee]<.1&&(B*=it(.043,1,O(.016,.063,Kn(j,(Y-.017)*1.23)))),B=it(B,.0081,Z),B=it(B,.0175,O(.467,.585,Y)*O(.54,.689,le));const K=O(.518,.612,Y)*O(.496,.615,le)*O(.151,.073,Ze(j));if(B=it(B,.0215,K),B=it(B,.009,J),J>0){const P=f[ee];B*=1-.68*P*O(.002,.022,.225-Ze(j));const G=Sd(j,Y);let he=0,ge=0;for(let $=0;$<3;$++)he+=e.normal.getZ(_[3*C+$])*y[3*C+$],ge+=e.normal.getX(_[3*C+$])*y[3*C+$];const Q=O(.652,.693,le)*O(.145,.187,Ze(j))*O(-.04,.49,he),Ae=Ed(G,Y,le,he,Math.sign(j)*ge),Se=Y+.42*G+.005*He(129*j+41*Y)+.002*He(274*j),Ie=vn(-(((Se-.586)/.014)**2))+.62*vn(-(((Se-.611)/.009)**2))+.81*vn(-(((Se-.63)/.013)**2))+.48*vn(-(((Se-.658)/.012)**2));B+=Ae*(.004+Ie*(N?.004:.011+.064*F));const Re=Td(j,Y,le,he),we=He(101*Y-45*Ze(j)+.71*He(178*Y+22*j)),ue=O(.02,.06,-G);B+=Re*ue*(.726+.106*we)*(N?.004:.019+.048*F);const Fe=Se-.59+.18*(Ze(j)-.19)+.002*He(87*j),Ce=Q*O(.212,.18,Ze(j))*vn(-((Fe/.009)**2));B+=Ce*(.006+.023*F);const Pe=Y-.561+.32*(Ze(j)-.186)+.003*He(213*j+36*Y),qe=Q*vn(-((Pe/.013)**2))*O(.134,.2,Ze(j));B+=qe*(N?.003:.017+.028*F)}B=it(B,.019,O(.52,.731,le)*O(.255,.442,Y)*O(.115,.19,Ze(j))*(1-J));const te=O(.704,.874,le)*O(.209,.292,Y)*O(.381,.326,Y);B=it(B,.014+.004*O(.337,.294,Y),te);const z=O(.68,.809,le)*O(.93,.853,le)*O(.19,.254,Y)*O(.367,.304,Y);B*=1-.055*z;const ce=O(.514,.707,le)*O(.874,.765,le)*O(.071,.205,Y)*O(.42,.286,Y);B=it(B,.032,ce*.87*(1-.26*z));const ae=O(.505,.701,le)*O(.868,.754,le)*O(-.02,.13,Y)*O(.327,.236,Y);B=it(B,.041,ae*.82);const ye=O(.038,.117,Ze(j))*O(.72,.844,le)*O(.264,.34,Y)*O(.475,.4,Y);if(B+=ye*(.0025+.008*F),le>.765){const P=Ze(j),G=P*Xd,he=yy(G,Y),ge=O(.389,.401,Y),Q=ge*(63e-5*He(1203*j)+32e-5*He(1901*j+656*Y));B*=1-O(-.008,8e-4+.0012*ge,he+Q);const Ae=_i(P),Se=Y-Ae,Ie=O(.86,.919,le)*O(.409,.372,Y)*O(.309,.342,Y),Re=.47*He(989*j+423*Y)+.31*He(1807*j-1408*Y)+.22*He(3022*j+2629*Y);B*=1-Ie*(.246-.194*Re-.255*Ve(0,F));const we=O(.002,-.004,Se)*O(.043,.016,P),ue=O(.0039+.0019*Re+.00242*we,48e-5+88e-5*we,Ze(Se))*O(.056,.029,P),Fe=O(.0046+86e-5*Re,.0013,P)*O(.334,.344,Y)*O(.38,.365,Y);if(B*=1-.997*O(.869,.913,le)*Ve(ue,Fe),b[ee]<0){const Pe=Ze(b[ee+1])+41e-5*He(Y*549+j*1882)+32e-5*He(j*679+le*546)+29e-5*He(789*j+927*Y),qe=O(.466,.485,Y-.147*(P-.084)),De=O(.001,.0027,Pe)*O(.0084,.003,Pe)*qe*(.001+.004*F)*(.63+.31*He(962*j)+.27*He(Y*653+j*461));B=it(.0032,B,O(.001,.013,Pe))*O(53e-5,.0021,Pe)+De,b[ee]<=-1&&(B=0)}}r(x,3*C,S,_,y,B,g,d),B*=ay(j,Y,le,x,3*C);const oe=a(),X=x[3*C+1],pe=.48+.3*O(.01,.059,B)+.22*xe,D=N?.52+.24*a():.979+pe*(.159*(a()-.5)+.192*F+.116*X+.219*x[3*C+2]);T[4*C]=oe,T[4*C+1]=B*D,T[4*C+2]=(a()+a()-1)*.075+.052*X,T[4*C+3]=F}return u.setAttribute("rate",new Hn(L,1)),u.setAttribute("auricle",new Hn(f,2)),u.setAttribute("part",new Hn(g,3)),u.setAttribute("swath",new Hn(d,3)),u.setAttribute("lock",new Hn(x,3)),u.setAttribute("ao",new Hn(m,1)),u.setAttribute("home",new Hn(p,3)),u.setAttribute("tri",new Hn(_,3)),u.setAttribute("bc",new Hn(y,3)),u.setAttribute("st",new Hn(b,2)),u.setAttribute("gene",new Hn(T,4)),u.setAttribute("position",new St([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),u.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),u.instanceCount=n,{h:u,total:v}}function F_(i,e,t,n,o,s,r){const{rest:a,rows:l,texture:c}=e,h=innerWidth<640?129e4:223e4,{h:u,total:f}=Cy(i,e,o,h);dy(u);const d=new Ht({vertexShader:My,fragmentShader:Ay,side:dn,uniforms:{...t.canopy,...r,floorMap:{value:t.floorProbe.texture},foldState:{value:$e()},jaw:{value:0},maskTex:{value:n},follicles:{value:ry()},frames:{value:c},rows:{value:l},sun:{value:t.sun.position},screenHeight:{value:1},visibleRoots:{value:h}}}),m=new Qt(Sy(u),d);m.frustumCulled=!1,i.add(m);const g=H3(i,d.uniforms),x=my(s,u,d.uniforms),p=vy(i,d.uniforms,l),_=Eh+Th,y=sy(i,{geometry:u},d.uniforms,_),b=fy(i,u,d.uniforms,_,f*.5,i.parent);i.material=new Ht({uniforms:d.uniforms,vertexShader:Mh+Cr+Xl+`
   attribute vec3 bindPoint;
   attribute vec2 coatSite,auricle;
   attribute float rootAO,skyAccess;
   uniform sampler2D hemisphere,coatBounce;
   centroid varying vec3 skinPoint,rootData,rootNormal,worldPoint,transfer;
   centroid varying vec2 siteAtRoot,lining;
   centroid varying float paneView;
   uniform vec3 sun;
   void main(){
    vec3 n=normalize(mat3(modelMatrix)*normal);
    float sky=clamp(n.y*.5+.5,0.,1.);
    float lit=dot(n,normalize(sun));
    float key=pow(max(0.,(lit+.17)/1.17),1.42)*mix(.17,1.,sunTransmission(position));
    float ground=mix(.206,1.,smoothstep(-.743,-.567,position.y));
    key*=windowSun((modelMatrix*vec4(position,1.)).xyz);
    float free=texelFetch(hemisphere,ivec2(gl_VertexID%512,gl_VertexID/512),0).w;
    rootData=vec3(skyAccess*(.14+.86*free),key,.765*ground*mix(.105,1.,rootAO));
    vec4 field=texelFetch(coatBounce,ivec2(gl_VertexID%512,gl_VertexID/512),0);
    paneView=field.w;
    vec3 received=field.rgb;
    transfer=received*(1.-.89*smoothstep(.49,.995,rootData.x))*.71;
    rootNormal=n;
    skinPoint=bindPoint;siteAtRoot=coatSite;lining=auricle;
    worldPoint=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:_d+Sh+Xl+_y+`
   centroid varying vec3 skinPoint,rootData,rootNormal,worldPoint,transfer;
   centroid varying vec2 siteAtRoot,lining;
   centroid varying float paneView;
   void main(){
    vec3 coat=pigment(siteAtRoot,skinPoint,lining.x);
    vec3 n=normalize(rootNormal);
    vec3 bounce=bouncedLight(worldPoint,n,coat,n.y*.5+.5,paneView);
    vec3 light=bounce*rootData.x+transfer+vec3(1.,.852,.693)*1.32*rootData.y*(.64+.36*rootData.x);
    light+=lining.y*vec3(.603,.271,.223)*max(0.,dot(n,normalize(vec3(8.,-6.26,2.21))))*rootData.x;
    light+=lining.x*vec3(.216,.138,.114);
    vec3 color=coat*light*rootData.z;
    if(skinPoint.z>.908&&abs(skinPoint.x)<.041&&abs(skinPoint.y-.384)<.028)
      color=planum(skinPoint,n,worldPoint,color,light);
    if(siteAtRoot.x<-.89){
     vec3 V=normalize(cameraPosition-worldPoint);
     float line=1.-smoothstep(.00032,.00146,abs(siteAtRoot.y));
     float flash=pow(max(0.,dot(n,normalize(V+vec3(-.69,.56,.44)))),60.);
     float dew=pow(1.-clamp(dot(n,V),0.,1.),4.);
     float bead=.47+.53*grain(skinPoint.xy*461.);
     color+=vec3(1.,.94,.87)*line*bead*(.18*flash+.038*dew);
    }
    if(licking&&skinPoint.z>.851&&abs(skinPoint.x)<.113)color*=lipContact(worldPoint);
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});const T=Ey(i,u,d.uniforms,s),w=l*512*4*3,A=c.image.data,R=new Float32Array(a.count*3),S=new Float32Array(a.count*3),v=S.slice(),M=new Float32Array(a.count);for(let H=0;H<a.count;H++){const k=a.getZ(H),q=a.getY(H),ee=O(.56,.822,k)*O(.17,.331,q),j=O(-.12,-.61,q);M[H]=(.108+.054*O(-.39,-.68,k))*(1-.97*ee)*(1-.89*j)}let E=-1;s.domElement.addEventListener("webglcontextrestored",()=>{E=-1});let L=!1;const C=new We,{delta:I,pull:U}=e.brush,W=ly(e);return function(k,q,ee,j){d.uniforms.envelope.value=j,g(),d.uniforms.jaw.value=k.jaw,d.uniforms.foldState.value.set(.63*k.lie+.42*k.sit-.26*k.stretch,.3+.25*k.sit+.24*k.lie+.42*k.sleep+.46*k.pitch-.3*k.chin,.47*k.yaw),d.uniforms.screenHeight.value=s.getDrawingBufferSize(C).y;const Y=ee.position.distanceTo(i.parent.position);d.uniforms.visibleRoots.value=Math.round(h*it(1,.74,O(5.5,8.5,Y)));const le=k.contact?.current(),xe=1/Ve(1e-8,I.lengthSq()),Z=k.contact?.pressure??1,J=48-14*Z,fe=vn(-q*24),de=vn(-q*3.9),N=vn(-q*24),F=vn(-q*11),B=1/Ve(.005,q);W.update(k);const K=i.parent.matrix.elements;for(let te=0;te<a.count;te++){const z=te*4,ce=te*3,ae=z+w;let ye=0,oe=0,X=0,ne=0;if(le){oe=A[z]-le.x,X=A[z+1]-le.y,ne=A[z+2]-le.z;const Pe=ht(1,Ve(0,-(oe*I.x+X*I.y+ne*I.z)*xe));oe+=Pe*I.x,X+=Pe*I.y,ne+=Pe*I.z;const qe=oe*oe+X*X+ne*ne;if(qe*J<1){const $=z+l*512*4,De=A[$]*oe+A[$+1]*X+A[$+2]*ne,Ne=1-O(.03,.089,De);ye=Ve(0,1-J*qe)*(1-.24*Pe)*Ne*Z}}const pe=A[z],D=A[z+2],P=K[0]*pe+K[8]*D+K[12],G=A[z+1],he=K[2]*pe+K[10]*D+K[14],ge=(P-S[ce])*B-v[ce],Q=(G-S[ce+1])*B-v[ce+1],Ae=(he-S[ce+2])*B-v[ce+2];S[ce]=P,S[ce+1]=G,S[ce+2]=he,L&&(v[ce]+=ge*(1-F),v[ce+1]+=Q*(1-F),v[ce+2]+=Ae*(1-F));const Se=L?-M[te]*(1-ye)/Math.sqrt(1+.42*(ge*ge+Q*Q+Ae*Ae)):0,Ie=(ge*K[0]+Ae*K[2])*Se,Re=Q*Se,we=(ge*K[8]+Ae*K[10])*Se,ue=Ve(ye*ye,A[ae+3]*de),Fe=ye?24:it(24,4.8,ht(1,ue*2.72)),Ce=ye?fe:ue>1e-4?vn(-Fe*q):N;for(let Pe=0;Pe<3;Pe++){const qe=(Pe===0?Ie:Pe===1?Re:we)+W.force[z+Pe]+ye*ye*((Pe===0?U.x+oe*6.6:Pe===1?U.y+X*6.6:U.z+ne*6.6)-A[z+l*512*4+Pe]*.584),$=A[ae+Pe]-qe,De=R[ce+Pe]+$*Fe;A[ae+Pe]=qe+($+De*q)*Ce,R[ce+Pe]=(R[ce+Pe]-De*q*Fe)*Ce}A[ae+3]=ue}L=!0,x(),E<=0&&p(s),y(s),b(s,E),E=(E+1)%4,T(ee,q)}}const Yo=new se;function oi(i,e,t,n,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),l=Math.PI/4;Yo.copy(e),Yo[n]=0,Yo.normalize();const c=.5*r/(r+a),h=1-Yo.angleTo(i)/l;return Math.sign(Yo[t])===1?h*c:a/(r+a)+c+c*(1-h)}class qd extends Ro{constructor(e=1,t=1,n=1,o=2,s=.1){const r=o*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:o,radius:s},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new se,c=new se,h=new se(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new se,x=.5/r;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[_+0]=oi(g,c,"z","y",s,n),d[_+1]=1-oi(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[_+0]=1-oi(g,c,"z","y",s,n),d[_+1]=1-oi(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[_+0]=1-oi(g,c,"x","z",s,e),d[_+1]=oi(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[_+0]=1-oi(g,c,"x","z",s,e),d[_+1]=1-oi(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[_+0]=1-oi(g,c,"x","y",s,e),d[_+1]=1-oi(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[_+0]=oi(g,c,"x","y",s,e),d[_+1]=1-oi(g,c,"y","x",s,t);break}}static fromJSON(e){return new qd(e.width,e.height,e.depth,e.segments,e.radius)}}class k_ extends Im{constructor(e){super(e),this.type=pn}parse(e){const r=function(R,S){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},u=function(R,S,v){S=S||1024;let E=R.pos,L=-1,C=0,I="",U=String.fromCharCode.apply(null,new Uint16Array(R.subarray(E,E+128)));for(;0>(L=U.indexOf(`
`))&&C<S&&E<R.byteLength;)I+=U,C+=U.length,E+=128,U+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(E,E+128)));return-1<L?(R.pos+=C+L+1,I+U.slice(0,L)):!1},f=function(R){const S=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let I,U;for((R.pos>=R.byteLength||!(I=u(R)))&&r(1,"no header found"),(U=I.match(S))||r(3,"bad initial token"),C.valid|=1,C.programtype=U[1],C.string+=I+`
`;I=u(R),I!==!1;){if(C.string+=I+`
`,I.charAt(0)==="#"){C.comments+=I+`
`;continue}if((U=I.match(v))&&(C.gamma=parseFloat(U[1])),(U=I.match(M))&&(C.exposure=parseFloat(U[1])),(U=I.match(E))&&(C.valid|=2,C.format=U[1]),(U=I.match(L))&&(C.valid|=4,C.height=parseInt(U[1],10),C.width=parseInt(U[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||r(3,"missing format specifier"),C.valid&4||r(3,"missing image size specifier"),C},d=function(R,S,v){const M=S;if(M<8||M>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);M!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");const E=new Uint8Array(4*S*v);E.length||r(4,"unable to allocate buffer space");let L=0,C=0;const I=4*M,U=new Uint8Array(4),W=new Uint8Array(I);let H=v;for(;H>0&&C<R.byteLength;){C+4>R.byteLength&&r(1),U[0]=R[C++],U[1]=R[C++],U[2]=R[C++],U[3]=R[C++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=M)&&r(3,"bad rgbe scanline format");let k=0,q;for(;k<I&&C<R.byteLength;){q=R[C++];const j=q>128;if(j&&(q-=128),(q===0||k+q>I)&&r(3,"bad scanline data"),j){const Y=R[C++];for(let le=0;le<q;le++)W[k++]=Y}else W.set(R.subarray(C,C+q),k),k+=q,C+=q}const ee=M;for(let j=0;j<ee;j++){let Y=0;E[L]=W[j+Y],Y+=M,E[L+1]=W[j+Y],Y+=M,E[L+2]=W[j+Y],Y+=M,E[L+3]=W[j+Y],L+=4}H--}return E},m=function(R,S,v,M){const E=R[S+3],L=Math.pow(2,E-128)/255;v[M+0]=R[S+0]*L,v[M+1]=R[S+1]*L,v[M+2]=R[S+2]*L,v[M+3]=1},g=function(R,S,v,M){const E=R[S+3],L=Math.pow(2,E-128)/255;v[M+0]=Br.toHalfFloat(Math.min(R[S+0]*L,65504)),v[M+1]=Br.toHalfFloat(Math.min(R[S+1]*L,65504)),v[M+2]=Br.toHalfFloat(Math.min(R[S+2]*L,65504)),v[M+3]=Br.toHalfFloat(1)},x=new Uint8Array(e);x.pos=0;const p=f(x),_=p.width,y=p.height,b=d(x.subarray(x.pos),_,y);let T,w,A;switch(this.type){case Pn:A=b.length/4;const R=new Float32Array(A*4);for(let v=0;v<A;v++)m(b,v*4,R,v*4);T=R,w=Pn;break;case pn:A=b.length/4;const S=new Uint16Array(A*4);for(let v=0;v<A;v++)g(b,v*4,S,v*4);T=S,w=pn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:y,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,o){function s(r,a){switch(r.type){case Pn:case pn:r.colorSpace=Nn,r.minFilter=It,r.magFilter=It,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,s,n,o)}}function O_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,l=new kt;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=gf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<r[h].length;++g)d.push(r[h][g][f]);const m=gf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function gf(i){let e,t,n,o=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),a=new Gt(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const g=h.getComponent(f,m);a.setComponent(f+u,m,g)}}else r.set(h.array,l);l+=h.count*t}return o!==void 0&&(a.gpuType=o),a}function vf(i,e){if(e===A0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cl||e===Uf){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,o=[];if(e===Cl)for(let r=1;r<=n;r++)o.push(t.getX(0)),o.push(t.getX(r)),o.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(o.push(t.getX(r)),o.push(t.getX(r+1)),o.push(t.getX(r+2))):(o.push(t.getX(r+2)),o.push(t.getX(r+1)),o.push(t.getX(r)));o.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(o),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class B_ extends Vs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uy(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new Yy(t)})}load(e,t,n,o){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=ar.extractUrlBase(e);r=ar.resolveURL(c,this.path)}else r=ar.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){o?o(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new vh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,o){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jd){try{r[At.KHR_BINARY_GLTF]=new $y(e)}catch(u){o&&o(u);return}s=JSON.parse(r[At.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new c_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case At.KHR_MATERIALS_UNLIT:r[u]=new Iy;break;case At.KHR_DRACO_MESH_COMPRESSION:r[u]=new Zy(s,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:r[u]=new Ky;break;case At.KHR_MESH_QUANTIZATION:r[u]=new Jy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,o)}parseAsync(e,t){const n=this;return new Promise(function(o,s){n.parse(e,t,o,s)})}}function Py(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ly{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,o=t.length;n<o;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let o=t.cache.get(n);if(o)return o;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new ut(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Nn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Om(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fm(h),c.distance=u;break;case"spot":c=new zm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),o=Promise.resolve(c),t.cache.add(n,o),o}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Iy{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return ys}extendParams(e,t,n){const o=[];e.color=new ut(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Nn),e.opacity=r[3]}s.baseColorTexture!==void 0&&o.push(n.assignTexture(e,"map",s.baseColorTexture,Cn))}return Promise.all(o)}}class Dy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Uy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(s)}}class zy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ny{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class Fy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ut(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=o.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Cn)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class ky{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class Oy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ut().setRGB(a[0],a[1],a[2],Nn),Promise.all(s)}}class By{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Vy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new ut().setRGB(a[0],a[1],a[2],Nn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Cn)),Promise.all(s)}}class Hy{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Gy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ki}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Wy{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,o=n.textures[e];if(!o.extensions||!o.extensions[this.name])return null;const s=o.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Xy{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=o.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class qy{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=o.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class jy{constructor(e){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const o=n.extensions[this.name],s=this.parser.getDependency("buffer",o.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=o.byteOffset||0,c=o.byteLength||0,h=o.count,u=o.byteStride,f=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,o.mode,o.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,o.mode,o.filter),d})})}else return null}}class Yy{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const o=t.meshes[n.mesh];for(const c of o.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const g=new rt,x=new se,p=new Si,_=new se(1,1,1),y=new Dp(m.geometry,m.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,g.compose(x,p,_));for(const b in l)if(b==="_COLOR_0"){const T=l[b];y.instanceColor=new Hn(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);on.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const jd="glTF",$o=12,yf={JSON:1313821514,BIN:5130562};class $y{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-$o,s=new DataView(e,$o);let r=0;for(;r<o;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===yf.JSON){const c=new Uint8Array(e,$o+r,a);this.content=n.decode(c)}else if(l===yf.BIN){const c=$o+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,o=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=Kl[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=Kl[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[e.attributes[h]],d=po[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){o.decodeDracoFile(h,function(d){for(const m in d.attributes){const g=d.attributes[m],x=l[m];x!==void 0&&(g.normalized=x)}u(d)},a,c,Nn,f)})})}}class Ky{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Jy{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class Yd extends Rr{constructor(e,t,n,o){super(e,t,n,o)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o*3+o;for(let r=0;r!==o;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=o-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,g=m-c,x=-2*d+3*f,p=d-f,_=1-x,y=p-f+u;for(let b=0;b!==a;b++){const T=r[g+b+a],w=r[g+b+l]*h,A=r[m+b+a],R=r[m+b]*h;s[b]=_*T+y*w+x*A+p*R}return s}}const Qy=new Si;class e_ extends Yd{interpolate_(e,t,n,o){const s=super.interpolate_(e,t,n,o);return Qy.fromArray(s).normalize().toArray(s),s}}const ri={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_f={9728:Xt,9729:It,9984:Af,9985:ga,9986:Zo,9987:zn},bf={33071:ci,33648:Pa,10497:vo},Vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t_={CUBICSPLINE:void 0,LINEAR:xr,STEP:mr},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function n_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new gh({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),i.DefaultMaterial}function Is(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function i_(i,e,t){let n=!1,o=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(o=!0),u.COLOR_0!==void 0&&(s=!0),n&&o&&s)break}if(!n&&!o&&!s)return Promise.resolve(i);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(f)}if(o){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),o&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function s_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,o=t.length;n<o;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function o_(i){let e;const t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=i.indices+":"+Gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,o=i.targets.length;n<o;n++)e+=":"+Gc(i.targets[n]);return e}function Gc(i){let e="";const t=Object.keys(i).sort();for(let n=0,o=t.length;n<o;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const a_=new rt;class c_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Py,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,o=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);o=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&o<17||s&&r<98?this.textureLoader=new Dm(this.options.manager):this.textureLoader=new Bm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,o=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][o.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:o.asset,parser:n,userData:{}};return Is(s,a,o),Pi(a,o),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let o=0,s=t.length;o<s;o++){const r=t[o].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let o=0,s=e.length;o<s;o++){const r=e[o];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const o=n.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(n,o),o.name+="_instance_"+e.uses[t]++,o}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const o=e(t[n]);if(o)return o}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let o=0;o<t.length;o++){const s=e(t[o]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let o=this.cache.get(n);if(!o){switch(e){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":o=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!o)throw new Error("Unknown type: "+e);break}this.cache.add(n,o)}return o}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,o=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(s,r){n.load(ar.resolveURL(t.uri,o.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const o=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+o)})}loadAccessor(e){const t=this,n=this.json,o=this.json.accessors[e];if(o.bufferView===void 0&&o.sparse===void 0){const r=Vc[o.type],a=po[o.componentType],l=o.normalized===!0,c=new a(o.count*r);return Promise.resolve(new Gt(c,r,l))}const s=[];return o.bufferView!==void 0?s.push(this.getDependency("bufferView",o.bufferView)):s.push(null),o.sparse!==void 0&&(s.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=Vc[o.type],c=po[o.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=o.byteOffset||0,d=o.bufferView!==void 0?n.bufferViews[o.bufferView].byteStride:void 0,m=o.normalized===!0;let g,x;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+p+":"+o.count;let y=t.cache.get(_);y||(g=new c(a,p*d,o.count*d/h),y=new Rp(g,d/h),t.cache.add(_,y)),x=new Er(y,l,f%d/h,m)}else a===null?g=new c(o.count*l):g=new c(a,f,o.count*l),x=new Gt(g,l,m);if(o.sparse!==void 0){const p=Vc.SCALAR,_=po[o.sparse.indices.componentType],y=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,T=new _(r[1],y,o.sparse.count*p),w=new c(r[2],b,o.sparse.count*l);a!==null&&(x=new Gt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let A=0,R=T.length;A<R;A++){const S=T[A];if(x.setX(S,w[A*l]),l>=2&&x.setY(S,w[A*l+1]),l>=3&&x.setZ(S,w[A*l+2]),l>=4&&x.setW(S,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const o=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[r.sampler]||{};return h.magFilter=_f[f.magFilter]||It,h.minFilter=_f[f.minFilter]||zn,h.wrapS=bf[f.wrapS]||vo,h.wrapT=bf[f.wrapT]||vo,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==It,o.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,o=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=o.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){const x=new yn(g);x.needsUpdate=!0,f(x)}),t.load(ar.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Pi(u,r),u.userData.mimeType=r.mimeType||r_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,o){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[At.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return o!==void 0&&(r.colorSpace=o),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const o=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new jf,Di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new qf,Di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(o||s||r){let a="ClonedMaterial:"+n.uuid+":";o&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),o&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return gh}loadMaterial(e){const t=this,n=this.json,o=this.extensions,s=n.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){const u=o[At.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new ut(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Cn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=dn);const h=s.alphaMode||Hc.OPAQUE;if(h===Hc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==ys&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new We(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==ys&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==ys){const u=s.emissiveFactor;a.emissive=new ut().setRGB(u[0],u[1],u[2],Nn)}return s.emissiveTexture!==void 0&&r!==ys&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Cn)),Promise.all(c).then(function(){const u=new r(a);return s.name&&(u.name=s.name),Pi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Is(o,u,s),u})}createUniqueName(e){const t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,o=this.primitiveCache;function s(a){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wf(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=o_(c),u=o[h];if(u)r.push(u.promise);else{let f;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=wf(new kt,c,t),o[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,o=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?n_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const g=h[d],x=r[d];let p;const _=c[d];if(x.mode===ri.TRIANGLES||x.mode===ri.TRIANGLE_STRIP||x.mode===ri.TRIANGLE_FAN||x.mode===void 0)p=s.isSkinnedMesh===!0?new Pp(g,_):new Qt(g,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===ri.TRIANGLE_STRIP?p.geometry=vf(p.geometry,Uf):x.mode===ri.TRIANGLE_FAN&&(p.geometry=vf(p.geometry,Cl));else if(x.mode===ri.LINES)p=new Fp(g,_);else if(x.mode===ri.LINE_STRIP)p=new fh(g,_);else if(x.mode===ri.LINE_LOOP)p=new kp(g,_);else if(x.mode===ri.POINTS)p=new Ts(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&s_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Pi(p,s),x.extensions&&Is(o,p,x),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Is(o,u[0],s),u[0];const f=new _s;s.extensions&&Is(o,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],o=n[n.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zn(zi.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let o=0,s=t.joints.length;o<s;o++)n.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(o){const s=o.pop(),r=o,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const f=new rt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hh(a,l)})}loadAnimation(e){const t=this.json,n=this,o=t.animations[e],s=o.name?o.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,f=o.channels.length;u<f;u++){const d=o.channels[u],m=o.samplers[d.sampler],g=d.target,x=g.node,p=o.parameters!==void 0?o.parameters[m.input]:m.input,_=o.parameters!==void 0?o.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(g))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],g=u[3],x=u[4],p=[];for(let y=0,b=f.length;y<b;y++){const T=f[y],w=d[y],A=m[y],R=g[y],S=x[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const v=n._createAnimationTracks(T,w,A,R,S);if(v)for(let M=0;M<v.length;M++)p.push(v[M])}const _=new Tm(s,void 0,p);return Pi(_,o),_})}createNodeMesh(e){const t=this.json,n=this,o=t.nodes[e];return o.mesh===void 0?null:n.getDependency("mesh",o.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,o.mesh,s);return o.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=o.weights.length;l<c;l++)a.morphTargetInfluences[l]=o.weights[l]}),r})}loadNode(e){const t=this.json,n=this,o=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=o.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=o.skin===void 0?Promise.resolve(null):n.getDependency("skin",o.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,a_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,o=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?o.createUniqueName(s.name):"",a=[],l=o._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(o.getDependency("camera",s.camera).then(function(c){return o._getNodeRef(o.cameraCache,s.camera,c)})),o._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Xf:c.length>1?h=new _s:c.length===1?h=c[0]:h=new on,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Pi(h,s),s.extensions&&Is(n,h,s),s.matrix!==void 0){const u=new rt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!o.associations.has(h))o.associations.set(h,{});else if(s.mesh!==void 0&&o.meshCache.refs[s.mesh]>1){const u=o.associations.get(h);o.associations.set(h,{...u})}return o.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],o=this,s=new _s;n.name&&(s.name=o.createUniqueName(n.name)),Pi(s,n),n.extensions&&Is(t,s,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(o.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of o.associations)(f instanceof Di||f instanceof yn)&&u.set(f,d);return h.traverse(f=>{const d=o.associations.get(f);d!=null&&u.set(f,d)}),u};return o.associations=c(s),s})}_createAnimationTracks(e,t,n,o,s){const r=[],a=e.name?e.name:e.uuid,l=[];ps[s.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ps[s.path]){case ps.weights:c=wo;break;case ps.rotation:c=Mo;break;case ps.translation:case ps.scale:c=So;break;default:switch(n.itemSize){case 1:c=wo;break;case 2:case 3:default:c=So;break}break}const h=o.interpolation!==void 0?t_[o.interpolation]:xr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+ps[s.path],t.array,u,h);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jl(t.constructor),o=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)o[s]=t[s]*n;t=o}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const o=this instanceof Mo?e_:Yd;return new o(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function l_(i,e,t){const n=e.attributes,o=new Ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(o.set(new se(l[0],l[1],l[2]),new se(c[0],c[1],c[2])),a.normalized){const h=Jl(po[a.componentType]);o.min.multiplyScalar(h),o.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new se,l=new se;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const g=Jl(po[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(a)}i.boundingBox=o;const r=new Ei;o.getCenter(r.center),r.radius=o.min.distanceTo(o.max)/2,i.boundingSphere=r}function wf(i,e,t){const n=e.attributes,o=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(const r in n){const a=Kl[r]||r.toLowerCase();a in i.attributes||o.push(s(n[r],a))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});o.push(r)}return Dt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Dt.workingColorSpace}" not supported.`),Pi(i,e),l_(i,e,t),Promise.all(o).then(function(){return e.targets!==void 0?i_(i,e.targets,t):i})}const yt=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},ma=()=>Math.random()<.5?-1:1;function h_(i,e){const t=e.paws[0].knead={},n=e.paws[2].knead={};let o=[],s=-1,r=-1,a=0,l=0;function c(h,u,f,d){const m=u===0?.89:u===s?.85:u%2?.967:1,g=d*m,x=(b,T,w,A)=>yt(b,T,f)*yt(A,w,f);h.reach=g*x(.052,.268,.389,.584),h.press=g*x(.354,.768,1.065,1.53);const p=u>1?1:0,_=u+2<=s?1:0,y=(b,T,w,A,R,S,v)=>d*(b+(T-b)*yt(A,R,f)-(T-w)*yt(S,v,f));h.curl=d*.71*p*yt(.285,0,f)+y(0,m,.71*_,1.039,1.59,1.805,2),h.release=g*x(1.415,1.658,1.729,1.997),h.lift=y(.745*p,m,0,.015,.166,.229,.443)+d*_*.745*yt(1.421,1.978,f)+.58*h.release*(1-_),h.ahead=y(.51*p,m,.51*_,.057,.368,1.521,1.924)}return c(t,0,0,0),c(n,0,0,0),(h,u,f)=>{const d=i.time;u&&(l=d+.39);const m=i.mode==="lie"&&i.lie>.94&&i.sleep<.18&&!i.toy&&i.annoy<.24;if(!o.length&&m&&u&&f&&d>a&&i.pleasure>.394){r=e.restSide,s=3+Math.floor(4*Math.random());const _=.438+.113*Math.random();o.push(d);for(let y=0;y<=s+1;y++)o.push(o[y]+_*(.96+.165*Math.random()+(y===s?.156:0)))}let g=0,x=0;if(o.length){let _=0;for(;_<o.length-2&&d>o[_+1];)_++;const y=Math.min(1,(d-o[_])/(o[_+1]-o[_]));(!m||d>l)&&(s=Math.min(s,_+1));const b=yt(.72,.952,i.lie)*yt(.47,.188,i.sleep)*yt(.44,.236,i.annoy),T=_%2?-r:r;for(let w=0;w<2;w++){const A=_-w,R=(w?-T:T)>0?n:t;A<0||A>s||(c(R,A,y+w,b),R===t?g=b:x=b)}(d>=o[s+2]||!b)&&(o=[],a=d+.727+Math.random()*1.452)}g||c(t,0,0,0),x||c(n,0,0,0);const p=(_,y,b)=>e[_]+=(y-e[_])*(1-Math.exp(-h*b));p("leanOn",n.press-t.press+.31*(t.lift-n.lift),11.8),p("advance",n.ahead+t.ahead,7.48),i.knead+=(Math.max(g,x)-i.knead)*(1-Math.exp(-h*9))}}function u_(i){const e=i.padLimit??Hv,t=i.padLimit?e-.548:3.46,n=i.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},o=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let s=null,r=1,a=0,l=.49,c=.04,h=.49,u=0,f=0,d=0,m=0,g=0,x=0,p=0,_=.446,y=null;function b(le){u=i.lie,f=i.time,s=i.time+Math.max(n.gait?1.3:0,.47*Math.max(i.sit,i.walk,.8*i.lie)+.32*i.sleep),r=.895+.112*Math.random(),p=.493+.19*u+.21*i.sleep+.28*(Math.random()-.5),_=.555+.046*Math.random()+.079*u,l=.485+.026*Math.random(),c=.031+.026*Math.random();const xe=i.heading+i.yawRate/12,Z=Math.sin(xe),J=Math.cos(xe),fe=(F,B,K)=>Math.abs(B)<.001?10:(e-.175*Math.abs(K)-Math.sign(B)*F)/Math.abs(B),de=Math.min(fe(i.pos.x,Z,J),fe(i.pos.z,J,Z))-i.step/14,N=Gv+l+.195+c-de;if(d=N>.015?Math.min(1.13,N+.043):0,m=0,!d&&le&&Math.max(Math.abs(i.pos.x),Math.abs(i.pos.z))<2.03&&n.reach<.04){const F=Math.atan2(le.x-i.pos.x,le.z-i.pos.z)-xe,B=Math.atan2(Math.sin(F),Math.cos(F)),K=Math.abs(B)<.055?n.restSide:Math.sign(B),te=.854-Math.abs(B)+.054*(Math.random()-.5);te>.203&&(m=-K*te,x=i.time+Math.max(n.gait?1.493:.155,.606*i.sit+.984*i.lie+.23*i.sleep),g=.396+.437*te,s=x+g+.538)}return d&&(x=Math.max(s,i.time+.77*i.sit+1.16*i.lie+.24*i.sleep),g=.39+.86*d,s=x+g+.655),h=l,a=0,y=null,i.stretch<.1&&(n.lead=m?-Math.sign(m):u>.65?n.restSide:ma()),s+(3.94+p)/r}function T(le){if(!y){const F=Math.max(n.bow,n.reach,n.trail,n.waking),B=o[0].lift>o[2].lift?-1:o[2].lift>0?1:n.lead,K=n.waking>0&&n.waking<=.497?-n.restSide:B;y={progress:0,load:.49*F,duration:.176+.392*F,first:K,from:{...n},stretch:i.stretch,pads:o.map(te=>({...te}))}}const xe=y;xe.progress=Math.min(1,xe.progress+le/xe.duration);const Z=xe.progress,J=1-yt(.08,.965,Z);for(const F of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[F]=xe.from[F]*J;i.stretch=xe.stretch*J;const fe=.107*xe.stretch,de=.085*xe.stretch,N=xe.from.waking;if(N>0&&xe.from.reach>0){const F=N>.497?.497:0;n.wristFold=(N-F)*yt(.441+fe,0,Z)+F*yt(.939,.492+de,Z)}for(let F=0;F<4;F++){const B=xe.pads[F],K=o[F],te=(F<2?-1:1)===xe.first,z=F%2===0?te:!te,ce=F%2===0,ae=z?Z:Z-(ce?.492+de:.43),ye=z?fe:-de,oe=1-yt(.037,ce?.407+ye:.519,ae),X=ce?.449+ye:.556,ne=Math.abs(B.z)+.241*B.remaining,pe=ce?yt(0,.29,ne):yt(.025,.58,ne),D=ae>=X?0:Math.sin(Math.PI*yt(0,X,ae))*pe;K.z=B.z*oe,K.extend=B.extend*oe,K.fromRest=B.fromRest*oe,K.remaining=B.remaining*oe,K.flex=B.flex*oe+.24*D;const P=ce?Math.max(.72*yt(.05,.68,N),.55*B.fromRest):0;K.lift=B.lift*oe+.111*D*(1-P)}Z===1&&(s=null,y=null)}function w(le){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,i.mode!=="stretch"){s!==null&&T(le);return}if(m&&i.time<s+.881){const ae=ye=>yt(x,x+g,ye);n.bowTurn=m*(ae(i.time)-ae(i.time-le))/le,n.leadYaw=.736*m*(1-ae(i.time)),n.lineUp=yt(x-.31,x+.059,i.time)*(1-yt(s+.473,s+.881,i.time))}if(d&&i.time>=x&&i.time<s){const ae=ye=>yt(x,x+g,ye);n.backStep=-d*(ae(i.time)-ae(i.time-le))/le}const xe=(i.time-s)*r,Z=xe-p*yt(1.22,2.156+p,xe),J=(ae,ye)=>yt(ae,ye,Z),fe=(ae,ye,oe,X)=>J(ae,ye)*(1-J(oe,X)),de=yt(0,.21,i.time-f),N=(ae,ye,oe)=>{const X=ae[ye]+(oe-ae[ye])*de;ae[ye]=Math.abs(X)<1e-5?0:X},F=(ae,ye)=>N(n,ae,ye);if(Z<2.06){const ae=(ye,oe)=>Math.abs(oe)<.001?l:(t-Math.sign(oe)*ye)/Math.abs(oe);h=Math.max(0,Math.min(l,ae(i.pos.x,Math.sin(i.heading)),ae(i.pos.z,Math.cos(i.heading))))}const B=h*J(2.06,3.12),te=Math.max(Math.abs(i.pos.x+Math.sin(i.heading)*(B-a)),Math.abs(i.pos.z+Math.cos(i.heading)*(B-a)))<t+.01?B-a:0;i.pos.x+=Math.sin(i.heading)*te,i.pos.z+=Math.cos(i.heading)*te,a=B;const z=fe(0,.21,.42,.67),ce=fe(.4,.65,.89,1.16);F("shift",n.lead*(-z+ce+.52*fe(1,1.38,1.55,1.9)-.46*fe(1.56,1.9,1.99,2.23)-.72*fe(2.25,2.65,3.28,3.75))),F("brace",fe(.25,.7,.89,1.295)*.47+fe(1.28,1.61,1.79,2.19)+.19*fe(2.29,2.61,2.73,3.01)),F("arch",fe(.04,.32,.41,.86)*.34+fe(2.39,3.16,3.2,3.86)),F("reach",fe(.08,.86,2.63,3.3)),F("raise",fe(.136,1.462,1.964,3.457)),F("bow",fe(.18,1.38,2.014,3.12)-.051*fe(1.415,1.685,1.727,1.963)),F("waking",d||m?0:u*(1-i.lie)*(1-J(.23,1.175))),F("squint",fe(.66,1.18,2.2,2.72)),F("forward",.311*fe(1.326,1.733,1.845,2.184)+fe(1.73,2.47,2.72,3.42)+.22*u*fe(1.29,1.49,1.54,1.8)),F("tilt",n.lead*fe(.57,1.39,2.19,2.81)),F("trail",fe(2.39,2.99,3.2,3.81)),N(i,"stretch",fe(.158,1.23,2.066,3.007));for(let ae=0;ae<4;ae++){const ye=o[ae],oe=ae%2===0,X=(ae<2?-1:1)===n.lead;if(oe){const ne=X?0:_,pe=J(.157+ne,.589+ne),D=fe(.089+ne,.301+ne,.339+ne,.64+ne),P=l+.195+(X?c:-c),G=X?2.228:2.761,he=J(G+.051,G+.428),ge=fe(G,G+.195,G+.239,G+.496);N(ye,"z",pe*P-B-(P-h)*he);const Q=1-u*(.42-.149*yt(.13,.53,pe));N(ye,"lift",D*(X?.107:.088)*Q+(.035+.101*(P-h))*ge),N(ye,"flex",D*.29-fe(.33+ne,.47+ne,.529+ne,.65+ne)*.157+ge*.178),N(ye,"extend",pe*(1-he)),ye.fromRest=m||d?0:yt(.55,.9,u)*yt(.268,.457,n.reach)*(1-J(1.29,1.58)),ye.remaining=ye.fromRest*(1-ye.extend)}else{const ne=X?.68:0,pe=fe(2.43+ne,2.66+ne,2.74+ne,2.998+ne),D=X?fe(2.974,3.11,3.17,3.36):0;N(ye,"z",h*J(2.504+ne,2.936+ne)-B),N(ye,"lift",.112*pe+.057*D),N(ye,"flex",pe*.4+.64*D),N(ye,"extend",X?n.trail:0)}}}let A="stand",R=0,S=0,v=0,M=0,E=0,L=1.1,C=2.1,I=.7,U=.5,W=2.84,H=0,k=0,q=.64;const ee=()=>i.lie+i.sit+Math.max(i.stretch,n.reach,n.waking,n.trail,y?.load||0);function j(le){const xe=Math.abs(i.step),Z=Math.abs(i.yawRate);n.pivot+=(yt(.35,1.62,Z)-n.pivot)*(1-Math.exp(-le*8));const J=(xe>.038||Z>.017||Math.abs(i.targetStep)>.065)&&ee()<.37;if(J&&!n.gait){const F=n.turnOut?n.bearing:i.yawRate;n.cycle=(F>0?.5:0)+(Z>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,i.hunt&&n.coil>.52&&Z<.35&&(n.cycle=i.strikeSide>0?.284:.784)}const fe=(i.hunt?.chase||0)*yt(.12,1.67,Math.max(xe,.74*i.targetStep));n.runOut=i.hunt?fe*yt(1.23,2.88,xe):Math.max(0,n.runOut-3.73*le),i.pace+=i.hunt?fe*(.48+.656*yt(.29,2.82,xe)):n.runOut*1.06;const de=Z*1.315,N=1.65*yt(.39,.082,xe+.53*Z);if(n.cadence=Math.max(i.pace,Math.min(2.46,de),N),n.gait=J?1.52:Math.max(0,n.gait-le*n.cadence),i.mode==="stretch"&&m&&i.time>x+g){n.gatherPads=i.time<s+.57;const F=Math.max(0,s-i.time);n.gait=Math.min(n.gait,F*1.49)}n.gait&&(n.cycle=(n.cycle+le*n.cadence)%1)}function Y(le,xe,Z,J){const fe=i.time,de=i.mode==="lie"||i.mode==="nap",N=de||i.mode==="sit";if(A!==i.mode){A=i.mode;const ue=N&&n.gait?.57:0,Fe=N&&de?0:.19*i.sleep+.087*i.lie;v=fe+ue+Fe,S=i.lie,R=i.sit+S,N&&R<.12&&n.waking<.025&&(n.restSide=ma(),q=.65+.34*Math.random())}const F=fe-v,B=yt(.04+(de?.36*(1-R):0),de?1.29:.729,F),K=yt(N?.042:.26*S,N?.978:.726+.229*S,F),te=R+((N?1:0)-R)*K;i.lie=Math.min(te,S+((de?1:0)-S)*B),i.sit=te-i.lie;const z=(ue,Fe,Ce)=>n[ue]+=(Fe-n[ue])*(1-Math.exp(-le*Ce)),ce=i.toy?yt(.6,.049,i.lie+i.sit+i.stretch):0,ae=i.meet?.crouch??ce*(i.crouch+.45*i.walk+.18);if(M+=(ae-M)*(1-Math.exp(-le*(ae>M?15:8))),i.crouch=M,i.hunt?.wind)E=Math.max(-11,Math.min(11,(i.wiggle-n.shimmy)/le)),n.shimmy=i.wiggle;else if(n.shimmy||E){const Fe=Math.exp(-21*le),Ce=E+21*n.shimmy;n.shimmy=(n.shimmy+Ce*le)*Fe,E=(E-21*Ce*le)*Fe,Math.abs(n.shimmy)+Math.abs(E)<1e-4&&(n.shimmy=E=0)}const ye=i.hunt,oe=ye?.launch||0,X=(ye?.chase||0)*yt(.035,.63,i.step-i.targetStep)*yt(.44,1.26,i.step);z("coil",ye?.coil||0,26),z("burst",oe,oe>n.burst?25:11),z("brake",X,X>n.brake?25:9);const ne=ce*(ye?.kind==="pat"?.46:ye?.kind==="hook"?.84:1),pe=ne*(.29*i.swat+.71*(ye?.stroke||0)),D=ne*(.49*(ye?.wind||0)+.74*(ye?.load||0)*(1-i.swat));z("draw",D,16),z("drive",pe,pe>n.drive?25:10.8),z("follow",n.drive-.52*n.draw,9.4),z("rollIn",(i.strikeSide||0)*pe,21);const P=(1-i.walk)*(1-n.reach)*(1-i.sleep)*Math.max(0,1-M);fe>W&&(W=fe+2.05+Math.random()*4.7,H=ma()*(.3+.7*Math.random())),fe>L&&(L=fe+2.18+Math.random()*4.6,k=Math.random()*1.12-.54),fe>C+I&&(C=fe+.72+Math.random()*4.91,I=.42+Math.random()*.58,U=ma()*(.42+Math.random()*.69));const G=yt(0,1,(fe-C)/I);n.tip=U*Math.sin(G*Math.PI*2.7)*Math.sin(G*Math.PI),z("carry",k*(1-ce)+.36*i.yawRate*ce,1.61),z("settle",n.restSide*q*i.lie,3.8),z("tuckIn",yt(.018,.93,i.sleep),4.82),n.lounge=i.lie*yt(.089,.36,i.lie)*(.755+.307*n.tuckIn+.082*(q-.64)),n.unweight=.031*Math.sin(Math.PI*i.lie)+.014*i.lie*Math.sin(Math.PI*n.tuckIn);const he=-(i.strikeSide||0)*ce*Math.min(1,i.swat+i.pawLift*5+(i.hunt?.load||0)*.64);z("weight",H*P*(1-i.lie)+he,he?14:3.5);const ge=yt(.76,.99,i.sit)*P,Q=ge*(1-i.annoy),Ae=Q*i.lean,Se=Q*(.68*i.chin+.32*i.nudge);z("pressSide",Ae,Math.abs(Ae)>Math.abs(n.pressSide)?9:4.6),z("offerChin",Se,Se>n.offerChin?7.1:4.4);const Ie=ge*(.61*n.pressSide+.24*n.listen+.385*n.restSide*q+.254*n.weight);z("seatLoad",Ie,5.4),z("interest",xe*P,7.5);const Re=(.27*i.walk+.59*J)*(1-ce)*(1-i.sleep)*(1-i.lie);z("inspect",Math.min(1,Z*P+ce*(.51+.28*M+.17*(i.hunt?.stroke||0))+Re),ce?11:6.9),z("listen",i.yaw*(1-i.sleep),4.11);const we=(ue,Fe)=>Math.sin(Math.PI*yt(Fe,Fe+.48,ue));n.offset=n.restSide*(we(te,0)-we(te,.49)+we(i.lie,0)-we(i.lie,.49))}return{begin:b,bow:w,body:Y,folded:ee,stepCycle:j,knead:h_(i,n)}}const nr=(i,e,t,n)=>it(i,e,1-vn(-t*n)),co=i=>Math.atan2(He(i),dt(i)),Wt=(i,e)=>it(i,e,Math.random()),f_="juniper-v3-bond";function d_(i){const{x:e,y:t,z:n}=i.rest;return i.tail?"tail":t<-.3?"paws":t>.54?"ears":n>.82&&t<.395?"chin":n>.59&&t>.2?"cheek":n<-.22&&t>.07?"rump":n>.375+.19*Ze(e)&&t<.14+.35*(n-.62)?"chest":t<-.122&&n<.293&&n>-.238?"belly":"back"}const Ca=.057,p_=.147,m_=.075,xa=i=>Math.atan2(-i.y,Kn(i.x,i.z))+Math.asin(ht(.2,Ca/i.range));function x_(i){const e=$e(),t=$e(),n=$e(),o=$e(),s=[$e(-7.8,2.7,3.2),$e(-6.5,1.8,-2.91),$e(-4.8,1,-5.7),$e(.8,1.7,-6),$e(5.5,1.25,2.7),$e(-4,.42,6.6),$e(6.61,.57,-3.86),$e(.6,2.16,6.7),$e(3.46,.06,3.6),$e(-1.8,.06,2.65)],r={yaw:0,pitch:0,roll:0};let a=!0,l=Wt(3.9,6.1),c=-10,h=-10,u=0,f=!1,d=0,m=Wt(1.2,2.13),g=-10,x=0,p=0,_=0,y=-10;function b(R,S){const v=i.traits.scale||1,M=(R.x-i.pos.x)/v,E=(R.z-i.pos.z)/v,L=dt(i.heading),C=He(i.heading),I=M*L-E*C-(S?.x??0),U=M*C+E*L-(S?.z??.805),W=(R.y-(i.elevation||0))/v-.727-(S?.y??.505),H=Kn(I,U),k=Math.atan2(I,it(Ve(.27,U),U,O(.28,.68,H)));return{x:I,y:W,z:U,yaw:k,pitch:Math.atan2(Ca-W,Ve(.12,H)),range:Kn(W,H)}}function T(R,S,v,M,E){const L=i.time;L<=E||M?e.copy(R):e.lerp(R,1-vn(-12*E)),(!v||M)&&(h=-1,l=Ve(l,L+2.34));const C=b(e,S);let I=!1;if(L>l){const Y=s.filter(le=>{const xe=b(le,S),Z=Kn(xe.yaw-i.yaw,xe.pitch-i.pitch);return Ze(xe.yaw)<1.24&&Z>.36&&Z<1.51});if(f=Y.length===0||Math.random()<.26,f){const le=Wt(-.51,.51)+i.yaw*.39,xe=Wt(1.52,2.24),Z=dt(i.heading),J=He(i.heading);t.set(i.pos.x+le*Z+xe*J,.035,i.pos.z+xe*Z-le*J)}else t.copy(Y[Math.floor(Math.random()*Y.length)]);n.copy(t),f?(n.x+=.19*dt(i.heading),n.z-=.19*He(i.heading)):(n.y+=Wt(.27,.84),n.z+=Wt(-.43,.54)),I=!0,c=L,u=Wt(.061,.144),h=L+Wt(1.22,2.95),l=h+Wt(2.8,6.4),d=Wt(.31,.94)*-Math.sign(b(t,S).yaw)}const U=L<h,W=L-c,H=h-L,k=O(.65,.98,i.sit)*(1-O(.11,.52,C.pitch));a=Ze(C.yaw)<(a?1.68+.82*k:1.42+.85*k)||M;const q=a;if(!v||!q||U||M)g=-1,m=Ve(m,L+.59);else if(L>m&&i.blink<.49){const Y=Ze(C.yaw)>.58?-Math.sign(C.yaw):Math.random()<.5?-1:1;x=Y*Wt(.046,.174),p=Wt(-.029,.214),_=Y*Wt(.17,.54),y=L,g=L+Wt(.51,1.39),m=g+Wt(1.37,3.04)}const ee=L<g;if(ee){const Y=O(.253,.331,L-y)*O(.05,.294,g-L),le=O(4.4,1.1,C.range);C.yaw+=x*(.76+.42*le-.36*Y),C.pitch+=p*(.77+.43*le-.24*Y)}return U&&o.lerpVectors(t,n,O(.61,f?1.39:.77,W)),{aim:U?b(o,S):q?C:{yaw:0,pitch:.13},cue:I,active:U,person:q,hold:U&&W<u||ee&&L-y<.079,interest:U?d*O(.13,.53,W)*O(0,.41,H):L<g?_:0,inspect:U&&f?O(.15,.72,W)*O(0,.46,H):0}}function w(R,S,v,M){const E=i[R]-S,L=(R==="yaw"?6.4:5.5)*(i.toy||i.walk>.05?1:.58+.42*i.alert),C=Ve(-L*2.18/v,ht(L*2.18/v,E)),I=r[R]+v*C,U=vn(-v*M);r[R]=(r[R]-v*I*M)*U,i[R]+=(C+I*M)*U-C}function A(R,S,v,M,E,L,C){const I=i.motion,U=i.sleep,W=O(.52,1.16,v),H=O(.68,.986,i.sit)*(1-O(.09,.54,v)),k=1.117-.39*W+.971*H,q=L||C||i.walk>.03?0:I.interest*(1-U),ee=Ve(-k,ht(k,S*.94-.044*q)),j=C&&L?O(.38,.88,v)*(1-O(.08,.67,i.lie+i.sit)):0;i.track=nr(i.track??0,j,15,R),i.drawBack=nr(i.drawBack??0,j*O(.7,1.27,v),8.6,R);const Y=i.track*(.12+.044*(i.hunt?.wind||0)),le=Ve(-.485,ht(C?1.202-.108*i.track:L?.829:.721,v*.94-.039*Ze(q)-Y)),xe=i.toy?22:13+6*i.alert-2.3*i.nudge,Z=i.walk*.039*He(Ns*i.phase*2-.48);M||(w("yaw",it(ee,.29*I.settle,U),xe,R),w("pitch",it(le-.6*Z+.009*i.breath,.042,U),xe*.87,R));const J=H*O(.81,1.91,Ze(i.yaw))*Math.sign(i.yaw),fe=.155*I.interest-.144*I.settle*U+.054*I.weight+.03*I.listen-.182*J;w("roll",fe-.035*i.yawRate+.026*i.alert,10.3,R);const de=(1-U)*(1-O(.75,1,i.blink)),N=(X,ne,pe)=>i[X]=nr(i[X],de*Ve(-1,ht(1,ne/pe)),39,R);let F=S-i.yaw,B=v-i.pitch-Z;if(!L&&E>0&&!C){const X=E*dt(v);L={x:X*He(S),y:Ca-E*He(v),z:X*dt(S)}}let te=0;if(L){const{x:X,y:ne,z:pe}=L,D=i.pitch+Z-i.chin*.19+.24*i.sleep+.027*i.stretch,P=i.roll-.24*i.lean-.136*I.tilt,G=X*dt(i.yaw)-pe*He(i.yaw),he=X*He(i.yaw)+pe*dt(i.yaw),ge=ne*dt(D)+he*He(D),Q=G*dt(P)+ge*He(P),Ae=ge*dt(P)-G*He(P)-Ca,Se=he*dt(D)-ne*He(D)-p_,Ie=O(.018,.127,Se);te=Ie,F=it(F,Math.atan2(Q,Ve(.096,Se)),Ie),B=it(B,Math.atan2(-Ae,Ve(.096,Kn(Q,Se))),Ie),E=Kn(Q,Ae,Se)}N("gazeX",F,Pd);const z=Ve(i.track,te);N("gazeY",B+Ld*z,Dd(i.track));const ce=Math.atan2(m_,Ve(.05,E)),ae=Id*z,ye=E>0?ht(.093+.03*i.track,ce):0,oe=ae+ye*(1-.65*O(.47,.985,Ze(i.gazeX)));i.vergence=nr(i.vergence,oe*(1-U),18,R)}return{notice:T,locate:b,turn:A}}function g_(i){const e=[-1,1].map(n=>({side:n,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));i.ears=e.map(n=>n.pose);function t(n,o,s,r,a){const l=n.pose[o]-s,c=n.speed[o],h=c+r*l,u=vn(-r*a);n.speed[o]=(c-r*h*a)*u,n.pose[o]=s+(l+h*a)*u}return(n,o,s,r,a,l,c)=>{const h=i.time,u=i.contact?.rest;if(o){const f=e[(Ze(s)>.15?s:i.motion.restSide)>0?1:0],d=sn(Ze(s));f.at=h,f.power=.075+.464*d,f.duration=.32+.34*d}for(const f of e){const d=(h-f.at)/f.duration,m=f.power*O(0,.17,d)*O(1,.38,d),g=r&&a===f.side,x=g&&u&&i.zone==="ears"?O(.532,.665,u.y)*O(.065,.138,u.x*f.side)*O(.857,.784,u.z):0,p=x*.59+(g&&i.zone==="cheek"?.087:0),_=i.sleep*(1-.28*f.side*i.motion.restSide),y=Ve(c*.55,i.annoy*.76)*(g?1:.94),b=ht(.81,.067*(1-l)+.145*_+Ve(y,p)),T=Ve(-.5,ht(1,s*f.side)),w=r?0:.54*T*(1-i.sleep),A=g&&i.zone==="back"?.31:0,R=-.055-.065*l+.07*f.side*i.motion.listen+.26*_,S=Ve(w,m,A,x*.29,y*.66),v=Ve(-.17,ht(.54,R+S+.36*ht(0,w)));t(f,"swivel",v,v>f.pose.swivel?32:15,n),t(f,"fold",b,b>f.pose.fold?25:13,n);const M=.033*b+.121*x-.012*f.speed.fold-.009*f.speed.swivel;t(f,"bend",M,30,n)}}}function V_(i,e=f_,t=3.46){let n=0;try{n=sn((+localStorage.getItem(e)||0)/100)*100}catch{}const o={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},s={time:0,mode:"stand",heading:0,pos:$e(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:o,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let r=Wt(10,15),a=Wt(1.4,2.6),l=.431,c=-10,h=!1,u=-20,f=-20,d=-20,m=0,g=0,x=null,p=0,_=1/0,y=-20,b=!1,T=1,w=!1,A=.965,R=2.93,S=-10,v=0,M=0,E=0,L=null,C=null,I,U="stand",W=0,H="stand",k=0,q=1,ee=-10,j=0,Y=-10,le=Math.floor(n),xe=0,Z=0;const J=$e(),fe=av(s);t>3.46&&(s.padLimit=t+.548);const de=u_(s),N=x_(s),F=g_(s);for(const oe of[s,s.motion,s.face,...s.motion.paws])for(const[X,ne]of Object.entries(oe))Number.isInteger(ne)&&(oe[X]=.5,oe[X]=ne);function B(oe,X,ne="stand"){if(oe==="stretch"&&s.mode===oe)return;const pe=s.time;if(_=1/0,I=null,W=pe,S=-10,E=0,L=oe==="sit"&&s.hunt?.watch?{ball:s.toy,until:pe+.51+.21*s.hunt.rest}:null,oe==="play"?(h=!1,s.purr=0):(s.toy=s.hunt=null,s.swat=s.wiggle=s.crouch=s.pawLift=0),oe==="walk"){T=Wt(.79,1.11),I=X||$e(Wt(-2.82,2.82),0,Wt(-2.7,2.7)),!X&&I.distanceTo(s.pos)<1.72&&(I=s.pos.clone().negate().add($e(.95,0,.5))),I.x=Ve(-t,ht(t,I.x)),I.z=Ve(-t,ht(t,I.z));const D=I.x-s.pos.x,P=I.z-s.pos.z;v=co(Math.atan2(D,P)-s.heading),M=.51*O(.15,.92,s.walk)*O(1.96,.57,Ze(v)),U=ne,k=1}oe==="stretch"?(H=ne,r=de.begin(ne==="stand"?C:null)):r=pe+(oe==="nap"?Wt(38,64):oe==="lie"?Wt(20,32):Wt(11,23)),s.mode=oe}function K(oe){const X=$e(oe.x,0,oe.z).sub(s.pos),ne=X.length();ne>2.5?B("walk",s.pos.clone().addScaledVector(X,1-1.68/ne),"sit"):ne>1.28?B("walk",s.pos.clone().addScaledVector(X,.56/ne),"sit"):B("sit"),L=null,Y=s.time,k=1,w=!0,s.annoy*=.55}function te(oe,X){if(s.contact=oe,!oe){x&&g>.64&&s.pleasure>.41&&s.annoy<.17&&s.zone==="cheek"&&(a=s.time+Wt(.52,.83),l=Wt(1.1,1.57),b=!0),x&&p>1.27&&s.pleasure>.57&&s.annoy<.1&&s.time-y>12&&(s.zone==="cheek"||s.zone==="chin")&&s.time-f<.37&&(_=s.time+.232,s.lickSide=q),x=null,s.time-u>.6&&(g=0,j=0);return}_=1/0;const ne=oe.rest,pe=d_(oe),D=x?ht(.24,x.distanceTo(ne)):0,P=D/Ve(X,.01),G=x&&pe==="back"&&ne.z>x.z+.009&&ne.z-x.z>D*.6,he=o.preferences[pe];if(s.time-u>.22&&(d=s.time,m=0,p=0),m||(xe=s.yaw,Z=s.pitch,q=Ze(ne.x)>.028?Math.sign(ne.x):Math.sign(s.yaw)||1),(!x||J.distanceToSquared(ne)>.005**2)&&(J.copy(ne),f=s.time,d=s.time),m+=X,(s.mode==="walk"||s.mode==="play")&&m>.18&&s.annoy<.48&&s.time-ee>1&&B("stand"),he>0&&P<5&&s.time-f<.33&&(h=!0,g+=X,pe==="chin"||pe==="cheek"?p+=X:p=0,s.bond=ht(100,s.bond+X*(.5+D*15)*he),Math.floor(s.bond)>le)){le=Math.floor(s.bond);try{localStorage.setItem(e,le.toFixed(0))}catch{}}s.zone=pe;const ge=Ve(0,he),Q=X*(s.time-f<.26?1:.12);s.pleasure=sn(s.pleasure+ge*Q*.85),j=Ve(0,j+(G?D*1.8:-X*.38)),j>.33&&s.time-ee>1.2&&(ee=s.time,j=0,s.annoy=sn(s.annoy+.21)),s.annoy=sn(s.annoy+Q*(-ht(0,he)*.81+(P>6?.12:0))-.16*ge*X),s.annoy>.78&&s.mode!=="walk"&&(B("walk",s.pos.clone().multiplyScalar(-.6).add($e(-Math.sign(ne.x||1)*1.63,0,.45)),"sit"),ee=s.time),Ze(ne.x)>.078&&(q=Math.sign(ne.x)),x=ne.clone()}function z(oe,X=0){const ne=Ze(s.yawRate),pe=Ve(0,Ze(oe)-X*ne);return O(1.65,.16,pe)*(1-.7*O(.46,1.74,ne-X*3))}function ce(oe,X,ne,pe){return ht(X+ne*O(.54,2.47,Ze(oe)),Ze(oe)*pe)}function ae(oe,X){return O(3.38,2.76,Ve(Ze(s.pos.x),Ze(s.pos.z)))*O(.45,1.39,Ze(X))*Ze(oe)*.12}function ye(oe,X,ne,pe=0){const D=s.time+=oe;C=X,s.contact&&(u=D);const P=D-u,G=P<.1,he=s.zone==="cheek"||s.zone==="ears"||s.zone==="chin",ge=P<.24&&o.preferences[s.zone]>0,Q=O(.33,.06,D-f),Ae=g>.48&&ge,Se=(Le,ze,ke)=>s[Le]=nr(s[Le],ze,ke,oe);s.contact&&s.mode==="nap"&&f>W&&Q>0&&m>.84&&B("lie"),P<.48&&s.mode!=="walk"&&s.mode!=="stretch"&&(r=Ve(r,D+6)),D>=r&&s.mode!=="walk"&&(!s.resident||s.mode==="stretch")&&(s.mode==="stretch"?B(H):s.mode==="lie"?B(Math.random()>.55?"nap":"stretch",null,"walk"):s.mode==="nap"?B("stretch",null,"walk"):s.mode==="sit"?B(Math.random()<.6?"lie":"walk",null,"lie"):s.mode==="stand"&&B(Math.random()<.54?"sit":"walk",null,"sit"));const Ie=D-W;de.bow(oe);const Re=s.motion,we=!s.toy&&!I&&s.mode!=="stretch"&&s.mode!=="nap"&&s.sleep<.2;(!we||pe>.03||s.walk>.12)&&(_=1/0),D>=_&&(y=_,_=1/0);const ue=(D-y)/.531;s.lick=ue>0&&ue<1?ue:0,s.jaw=Ve(pe,.49*O(0,.237,ue)*O(1,.754,ue));const Fe=D-(s.look?.time??-10),Ce=we&&Fe<1.14&&P>.32?N.locate(s.look.p,ne):null,Pe=Ce&&Ze(Ce.yaw)<1.47&&s.look.time>u+.16;L&&(G||Pe||D>=L.until)&&(L=null);const qe=we&&!L&&Ie>.8&&D>S&&P>.65&&!Pe,$=N.notice(X,ne,qe,D-Y<2.47,oe),De=D<S&&!Pe&&P>.63,Ne=De?O(0,.62,S-D):E,Ue=Pe?O(.83,.37,Ce.range)*O(.08,.49,Fe)*O(1.12,.68,Fe):0;de.body(oe,$.interest-(Pe?.57*Ce.yaw*Ue:0),$.inspect+(Pe?.52*O(-.14,.47,Ce.pitch)*Ue:0),Ne),Se("sleep",s.mode==="nap"?O(.95,2.8,Ie):0,s.mode==="nap"?2.6:5);let{yaw:Te,pitch:_e}=$.aim,Oe=(we||D-Y<2.47)&&!De&&!L?$.aim.range:0,Xe=null;De&&(Te=it(Te,v*.09,Ne),_e=it(_e,.49,Ne));let Qe=0,nt=0,je=0;const Rt=de.folded();if(Re.bearing=Re.turnOut=0,I){let Le=I.clone().sub(s.pos),ze=Le.length();const ke=co(Math.atan2(Le.x,Le.z)-s.heading);if(ze<.09)B(U),D-Y>3&&s.mode!=="sit"&&s.annoy<.32&&(S=D+Wt(.83,1.36));else{Re.bearing=ke,Re.turnOut=O(.07,.377,Ze(ke))*O(1.93,1.41,Ze(v))*(1-M/.51);const Ge=O(it(.38,.175,Re.turnOut),.04,Rt)*O(.18,.52,Ie+M);nt=Math.sign(ke)*ce(ke,1.59,.63,3.59)*Ge;const Je=ht(1.61*T*(s.stride??1),ze*3.75),et=O(.2,.89,ze)*ae(nt,ke);if(Qe=Je*z(ke)*Ge+et,je=Je*z(ke,.244)*O(.057,.403,Ie+M)*O(.48,.07,Rt)+et,D-Y>2.47)E=O(1.8,.33,ze)*O(.85,.26,Ze(ke)),Te=ke*.87+.09*v*E,_e=.223+.26*E+.073*O(.81,.12,Ie);else{const tt=D-Y,vt=O(.76,1.09,tt)*O(1.87,1.33,tt)*Ge*O(.075,.325,ze)*O(1.65,.31,Ze(ke));_e=it(_e,.34+.1*O(1.63,.41,ze),vt*.77),Te=it(Te,ke*.84-.109*Re.restSide,vt*.75)}}}const hn=s.toy||L?.ball;if(hn){const Le=hn.clone().sub(s.pos),ze=Kn(Le.x,Le.z),ke=co(Math.atan2(Le.x,Le.z)-s.heading);if(s.toy){const et=s.hunt,tt=et.drive*O(.48,.06,Rt)*(1-O(.05,.42,s.swat)),st=ke-et.line*O(2.02,1.09,ze);if(nt=Math.sign(st)*ce(st,1.65,.71,3.81)*tt*O(.044,.29,Ze(st)),ze<et.reach-.05||ze>et.reach+.024){const vt=ht(et.speed,Ve(-.57,(ze-et.reach)*(4.1+2.61*et.chase)))*tt,Pt=O(et.reach+.081,et.reach+.71,ze)*ae(nt,st);Qe=vt*z(st)+Pt,je=vt*z(st,.244)+Pt}(!et.watch||s.swat>.07)&&(k=1)}const Ge=N.locate(hn,ne),Je=O(1.72,.74,Ze(ke));Te=it(ke*.65,Ge.yaw,Je),_e=it(.39,xa(Ge),Je),Je>.65&&(Xe=Ge)}if((L||s.mode==="nap")&&Re.frontPads){const Le=L?s.strikeSide:-Re.restSide,ze=L?.55:.71,ke=Re.frontPads[Le>0?1:0],Ge=$e(ke.x+ze*He(s.heading),.05,ke.z+ze*dt(s.heading));if(L){const Je=O(.088,.429,Ie);Ge.lerp(L.ball,1-Je*.53),$.person&&Ge.lerp(X,O(.229,0,L.until-D)),Xe=N.locate(Ge,ne),Te=Xe.yaw,_e=xa(Xe)}else{const Je=O(.36,1.41,Ie),et=N.locate(Ge,ne);Te=it(Te,et.yaw,Je*.73),_e=it(_e,xa(et),Je*.8),Oe=it($.aim.range||0,et.range,Je)}}if(Re.bowTurn&&(nt=Re.bowTurn,Qe=.162*Ze(nt)),Re.lineUp&&(Te=it(Te,Re.leadYaw,Re.lineUp),_e=it(_e,.46,Re.lineUp)),Re.backStep&&(Qe=Re.backStep,Te=0,_e=.38),s.meet){const Le=co(s.meet.heading-s.heading),ze=O(.46,.05,Rt);Re.bearing=Le,Re.turnOut=O(.12,.68,Ze(Le)),nt=Ve(-3.3,ht(3.3,Le*4.8))*ze,Qe=s.meet.speed*ze*O(1.16,.22,Ze(Le)),je=0}if(s.targetStep=je||Qe,!s.toy&&Re.runOut&&(nt*=O(.52,.025,Re.runOut)),Se("yawRate",nt,12),s.heading=co(s.heading+s.yawRate*oe),Re.backStep)s.step=Re.backStep;else{const Le=s.hunt?.chase||0;Se("step",Qe,Qe<s.step?14+3*Le:6.4+6*Le)}s.pos.x+=He(s.heading)*s.step*oe,s.pos.z+=dt(s.heading)*s.step*oe,Re.backStep&&(s.pos.x=Ve(-t,ht(t,s.pos.x)),s.pos.z=Ve(-t,ht(t,s.pos.z))),s.pace=.938+.587*sn(Ze(s.step)/1.7)+.122*sn(Ze(s.yawRate))+.027*He(D*2.9),Se("walk",sn(Ze(s.step)*2+Ze(s.yawRate)*.63),9),de.stepCycle(oe),s.phase=Re.cycle,i.rotation.y=s.heading,i.position.x=s.pos.x,i.position.z=s.pos.z,s.pleasure=Ve(0,s.pleasure-oe*(G?.04:.119)),s.annoy=Ve(0,s.annoy-oe*(G?.02:.136)),k=Ve(0,k-oe*.67);const Ot=O(1.12,.41,D-ee);Se("alert",Ve(k,Ot,s.annoy),9),Pe&&(Te=Ce.yaw,_e=it(Ce.pitch,xa(Ce),O(.185,.29,Ce.range)),Xe=Ce);const Nt=$.cue||w||(s.toy||I)&&Ie<=oe+1e-5;F(oe,Nt,co(Te-s.yaw),G,q,k,Ot),w=!1,Nt&&(c=D);const ft=O(1.32,.197,D-c),Lt=s.hunt?s.hunt.watch?.58:.8+.2*s.hunt.wind:0,nn=Pe?.44+.41*Ue:$.active?.24:0,un=Ve(ft,nn,Lt,Ze(Re.interest)*.69,s.alert);Se("attention",un*(1-s.sleep),un>s.attention?18:3.4),D>a+l&&(a=D+Wt(2.1,5.8),b=qe&&$.person&&(s.lie>.7||s.pleasure>.44)&&Math.random()<.47,l=b?Wt(.98,1.52):Wt(.369,.462));const en=Lt||s.walk>.41||s.alert>.48||s.sleep>.47||ft>.53;en&&b&&D>=a&&(s.soften=s.blink,b=!1,l=.398,a=D+1.62),en&&D-a<oe&&(a=Ve(a,D+.72));const Tt=(D-a)/l,Fn=b?.4*O(0,.18,Tt)*O(.49,.238,Tt)+O(.27,.49,Tt)*O(1,.643,Tt):O(0,.234,Tt)*O(1,.552,Tt),ni=D-d,lt=he&&g>.36&&s.annoy<.22?O(.26,.82,ni)*O(1.62,.95,ni)*O(.72,.19,P):0,Ut=he&&ge?O(.08,.62,m)*O(1.22,.66,m):0,Ct=he?sn((ge?.19+Q*.41:0)+lt*.77+Ut*.43):0;Se("nudge",Ct,6),Se("lean",Ct*q*(s.zone==="chin"?.22:1),8),Se("chin",s.zone==="chin"?O(.84,.34,P):.18*Ct+.54*Ut+.37*lt,7),Se("lift",ge&&s.zone==="rump"?(.55+.45*Q)*(1-s.lie-s.sit):0,5.6),de.knead(oe,ge&&Q>.14,Ae&&Ot<.1),Se("purr",h?(.85+.15*s.bond/100)*s.pleasure*(1-s.annoy)*(1-Ot):0,2.4);const kn=(1-s.sleep)*(.039*s.sit+s.lie*(.096+.027*He(.94*D)-.016*s.breath))*(1-.88*s.attention),ii=O(.5,.087,s.attention)*O(.23,.91,Ie)*(.062*s.sit+.087*s.lie)*O(1.27,3.6,D-c),Wn=O(.83,.18,P),V=.29*O(.09,.43,ue)*O(.91,.5,ue)+.157*s.pleasure+Ct*.87+(Ae?.18:0)+kn+.22*s.pleasure*Wn+ii,be=s.mode==="nap"?Ve(s.sleep,O(.89,2.42,Ie)):s.sleep,Ee=Ve(be,sn(Ve(V,Re.squint*1.03))*(1-s.alert)*(1-.75*s.walk));Se("soften",Ee,Ee>s.soften?14:en?16:8.4),s.blink=s.soften+(1-s.soften)*Fn,A+=oe*(1+.41*s.walk+.22*s.alert)/R,A>=1&&(A-=1,R=Wt(2.59,3.22)),s.breath=2*O(0,.39,A)*O(.954,.39,A)-1+s.purr*.06*He(D*42);const Me=s.hunt?(s.strikeSide||0)*(.65*s.hunt.wind-.47*s.hunt.stroke):0;s.tailFlick=.53*Ot*He(D*13)+.68*s.annoy*He(D*8)+Me+Re.tip*(1-.87*s.sleep);const ve=O(.62,.11,P);if(ve>0){let Le=xe,ze=Z;if(he){const ke=s.zone==="ears",Ge=s.zone==="chin";Le-=q*(Ge?.051:ke?.18:.19+.24*Ut+.13*lt),ze+=ke?.157:Ge?-.125:-.097*Ct}else if(s.zone==="chest"){const ke=O(.092,.67,m);ze-=ke*(.089+.048*Q),Le*=1-.31*ke}else s.zone==="paws"?(Le=q*.36,ze=.68):(Le=it(xe,q*1.19,s.zone==="back"?.36:.78),ze=it(Z,.22,.51));Te=it(Te,Le,ve),_e=it(_e,ze,ve)}if(Ot>.2&&(Te=q*.96,_e=.1),Te=it(Te,.11*Re.tilt,Re.reach),_e=it(_e,.28-.146*Re.forward-.072*Re.brace,Re.bow),(ve>.12||Ot>.2||Re.bow>.1||Re.lineUp>.1)&&(Xe=null,Oe=0),s.meet){const Le=s.meet;if(Te=Le.yaw,_e=Le.pitch,Xe=null,Oe=0,s.blink=Ve(s.blink,Le.blink||0),s.lick=Le.lick||0,Le.lick&&(s.jaw=Ve(s.jaw,.48*O(.03,.28,Le.lick)*O(.95,.61,Le.lick))),s.tailFlick+=Le.flick||0,Le.fold)for(const ze of s.ears)ze.fold=Ve(ze.fold,Le.fold)}N.turn(oe,Te,_e,$.hold,Oe,Xe,hn),fe(oe,Ue),s.label=s.annoy>.55?"Needs a little space":Ot>.25?"On alert":s.toy?s.hunt.watch?"Watching the yarn":s.hunt.stroke>.91?"Got it!":s.walk>.5?"Chasing the yarn":"Ready to pounce":s.mode==="walk"?"Exploring":s.sleep>.71?"Fast asleep":s.mode==="stretch"?"Big stretch":lt>.23?"Asking for more":s.lift>.29?"Arching her back":s.chin>.54?"Chin scratches":s.knead>.45?"Making biscuits":s.purr>.25?"Purring":s.mode==="nap"?"Drifting off":s.mode==="lie"?"Lounging":s.mode==="sit"?"Sitting pretty":$.active?"Listening":"Taking it all in"}return Object.assign(s,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),s.motion.listen=s.yaw,{s,tick:ye,act:B,call:K,touch:te}}const v_={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},Mf=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+v_[i]+'"/></svg>';function H_(i,e,t,n,o){const s=f=>document.getElementById(f);function r(f,d,m,g){let x=document.createElement("button");return x.innerHTML=Mf(d)+(f==="actions"?"<span>"+m+"</span>":""),x.title=m,x.setAttribute("aria-label",m),x.onclick=()=>g(x),x.id=d,s(f).append(x),x}let a=s("guide");a.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,d])=>"<div>"+f+"<kbd>"+d+"</kbd></div>").join("")+'<a href="./">Back to the house</a><a href="./credits/">Credits</a>',i.robot||r("options","focus","Find Maddie",e);const l=r("options","audio","Sound",()=>{n.toggle(),h()});let c;function h(){c=n.on,l.innerHTML=Mf(c?"audio":"mute"),l.title=c?"Mute sound":"Turn on sound",l.setAttribute("aria-label",l.title)}if(h(),r("options","help","Controls",f=>{a.hidden=!a.hidden,f.setAttribute("aria-pressed",!a.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(a.hidden=!0,s("help").setAttribute("aria-pressed",!1))}),r("actions","call","Call",()=>{t(),n.reply(i.s)}),r("actions","play",i.robot?"Send toy":"Play",o),i.robot)r("actions","focus","Follow",e);else for(let[f,d]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))r("actions",f,d,()=>{i.act(i.s.mode===f?"stand":f),e(!1)});let u="";return()=>{c!==n.on&&h();const f=i.s;if(f.label!==s("state").textContent&&(s("state").textContent=f.label),!i.robot&&f.mode!==u){for(const d of s("actions").children)d.setAttribute("aria-pressed",d.id===f.mode);u=f.mode}}}function G_(i){let e;const t="juniper-v3-sound";let n=!0;try{n=localStorage.getItem(t)!=="off"}catch{}let o,s,r,a,l,c,h,u=-20;const f={},d=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];let m,g,x,p=0,_=-1,y=-1,b=-1,T=0,w=!1,A=-1;const R=new Map;let S=1,v=0;const M=new Float32Array(4);function E(j,Y){const le=o.currentTime;Y.gain.setTargetAtTime(0,le,.009),j.stop(le+.05)}function L(){m&&(E(m.voice,m.amp),m=null)}function C(j,Y,le,xe,Z,J){const fe=j.contact?.rest;if(fe&&x?p+=Math.min(.1,fe.distanceTo(x)):p=0,x=fe,p>.032&&j.time-_>.31){const N=Math.min(1,p*4.2);S=(S+1+ +(Math.random()<.5))%3,ee("fur"+(S+1),xe*(.13+.07*N),0,.88+.3*N),_=j.time,p=0}for(let N=0;N<4;N++){const F=Y[N],B=F.foot.pos.y-F.foot.p.y;if(M[N]=Math.max(M[N],B),M[N]>.044&&B<.012){const K=Math.min(1,M[N]/.146)*(F.fore?1:.64);if(M[N]=0,j.time-y<.08)continue;v=(v+1+ +(Math.random()<.5))%3,ee("paw"+(v+1),xe*(.008+K*(.014+.029*Math.min(1,Math.abs(j.step)))),0,.9+Math.random()*.21),y=j.time}}if(w&&j.mode!=="play")for(const[N,{name:F,amp:B}]of R)F==="tap"&&E(N,B);w=j.mode==="play",b!==le.tap&&(b=le.tap,L(),w&&b>=J&&ee("tap",Z*(.038+.094*le.force),0,.81+le.force*.14+.17*Math.random()));const de=w?le.rolling:0;if(de<.035){L();return}if(de>.04&&!m&&g){const N=o.createBufferSource(),F=o.createGain();N.buffer=g,N.connect(F),F.gain.value=0,F.connect(l),N.onended=()=>{N.disconnect(),F.disconnect()},m={voice:N,amp:F,rate:.91+.17*Math.random()},N.start()}if(m){const N=o.currentTime,F=Math.min(1,de*.62);m.voice.playbackRate.setTargetAtTime(m.rate*(.74+F*.42),N,.06),m.amp.gain.setTargetAtTime(Z*.047*F,N,.034)}}const I=d.map(j=>fetch("/cat-home-simulator/assets/sound/"+j+".wav").then(Y=>{if(!Y.ok)throw Error("Missing recording "+j);return Y.arrayBuffer()}).catch(Y=>(console.error(Y),null)));function U(){o=new AudioContext,s=o.createGain(),s.gain.value=0,s.connect(o.destination),r=o.createStereoPanner(),r.connect(s),l=o.createStereoPanner();const j=o.createBiquadFilter();j.type="lowpass",j.frequency.value=2750,j.Q.value=-3,l.connect(j),j.connect(s),a=o.createBiquadFilter(),a.type="lowpass",a.frequency.value=1640,a.Q.value=-3,a.connect(r),d.forEach((Y,le)=>{f[Y]=I[le].then(xe=>xe&&o.decodeAudioData(xe))}),i&&(e=i({ctx:o,bus:s,audio:f,note:ee,fade:E})),f.purr.then(Y=>{h=Y}).catch(console.error),f.roll.then(Y=>{g=Y}).catch(console.error),k(),o.addEventListener("statechange",()=>{o.state==="running"&&k()})}function W(){c&&(E(c.voice,c.amp),c=null)}function H(j,Y){const le=o.currentTime;if(Y<.002){if(!c)return;if(Y=0,le-c.last>.86){W();return}}if(!c){if(!h)return;const xe=o.createBufferSource(),Z=o.createGain();xe.buffer=h,xe.loop=!0,Z.gain.value=0,xe.connect(Z),Z.connect(r),xe.onended=()=>{xe.disconnect(),Z.disconnect()},xe.start(0,j%h.duration),c={voice:xe,amp:Z,last:le,level:0}}Y>0&&(c.last=le),Math.abs(Y-c.level)>5e-4&&(c.amp.gain.setTargetAtTime(Y,le,.12),c.level=Y)}function k(){if(!o)return;const j=o.currentTime,Y=n&&!document.hidden;if(s.gain.setTargetAtTime(Y?1:0,j,.018),!Y){T++,A=-1,e?.reset(),W(),L();for(const[le,{amp:xe}]of R)E(le,xe);R.clear(),x=null,M.fill(0)}}function q(){!n||document.hidden||(o||U(),o.state!=="running"&&o.resume().catch(console.error))}function ee(j,Y,le=0,xe=1,Z,J){if(!o||!f[j])return;const fe=o.currentTime+le,de=T;f[j].then(N=>{if(!N||!n||document.hidden||de!==T||o.currentTime-fe>.6||!Z&&j==="tap"&&!w)return;if(!Z&&(j==="tap"||j==="greeting")){for(const te of R.values())if(te.name===j)return}const F=o.createBufferSource(),B=o.createGain();F.buffer=N,F.playbackRate.value=xe,B.gain.value=Y,F.connect(B),B.connect(Z??(j==="tap"?l:j.startsWith("paw")?a:r)),R.set(F,{amp:B,name:j}),F.onended=()=>{R.delete(F),F.disconnect(),B.disconnect()};const K=Math.max(fe,o.currentTime);F.start(K),J?.(K),!Z&&j==="greeting"&&(A=K)}).catch(console.error)}for(const j of["pointerdown","touchend","keydown","click"])window.addEventListener(j,Y=>{Y.target.closest?.("#audio")||q()},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&o&&q(),k()}),n&&U(),{get on(){return n},get audible(){return n&&o?.state==="running"},get jaw(){if(A<0||!n||!o||o.state!=="running")return 0;const j=o.currentTime-A;if(j<-.054||j>.359)return 0;const Y=Math.min(1,(j+.054)/.178,(.359-j)/.235);return Y*Y*(3-2*Y)},toggle(){n=!n;try{localStorage.setItem(t,n?"on":"off")}catch{}n&&(q(),i||ee("greeting",.54,.045)),k()},reply(j){if(!(!n||document.hidden||j.annoy>.42)){if(e)return e.reply(j);j.time-u<8||(u=j.time,ee("greeting",.54,.18))}},updateRoom(){n&&!document.hidden&&o?.state==="running"&&e?.update()},update(j,Y,le,xe,Z,J){if(!o||!n||document.hidden)return;const fe=o.currentTime,de=Math.max(1,-Y.z),N=Math.max(1,-Z.z);o.state==="running"&&C(j,le,xe,Math.min(1,3.9/de),Math.min(1,3.9/N),J),l.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,Z.x*1.55/N)),fe,.045);const F=j.contact&&j.traits.preferences[j.zone]>0?Math.min(.4,.22+j.pleasure*.4):0,B=j.mode==="nap"?.135*j.sleep:0,K=Math.min(.94,.87*j.purr+F+B)*Math.min(1,3.9/de);j.mode==="play"?W():o.state==="running"&&H(j.time,K);const te=Math.max(-.72,Math.min(.72,Y.x/de*1.4));r.pan.setTargetAtTime(te,fe,.08)}}}export{Vm as $,zi as A,kt as B,ut as C,dn as D,wi as E,St as F,_s as G,pn as H,k0 as I,Oa as J,Ba as K,zn as L,Qt as M,Xt as N,Mi as O,Co as P,Si as Q,Gn as R,Ar as S,__ as T,Bf as U,se as V,ln as W,wh as X,it as Y,dh as Z,jc as _,gh as a,ry as a$,Gt as a0,Ni as a1,vo as a2,It as a3,k_ as a4,Qc as a5,Zf as a6,O_ as a7,xh as a8,fd as a9,_u as aA,ad as aB,Dh as aC,Wl as aD,ys as aE,as as aF,C_ as aG,Xv as aH,Ji as aI,Qi as aJ,b_ as aK,ud as aL,cd as aM,ld as aN,qv as aO,ah as aP,Wv as aQ,jv as aR,P_ as aS,L_ as aT,Vt as aU,E_ as aV,Dp as aW,Hn as aX,ja as aY,uh as aZ,Cy as a_,Ze as aa,$f as ab,nd as ac,hd as ad,Ts as ae,qd as af,Ro as ag,bt as ah,B_ as ai,Dm as aj,w_ as ak,Om as al,U_ as am,D_ as an,Cn as ao,Ti as ap,T_ as aq,Qd as ar,b0 as as,A_ as at,V_ as au,F_ as av,G_ as aw,H_ as ax,Km as ay,R_ as az,hi as b,my as b0,Sh as b1,_y as b2,by as b3,Th as b4,py as b5,Hd as b6,Vd as b7,I_ as b8,Pn as b9,$3 as ba,Ei as bb,Wf as bc,Hf as bd,Kv as be,Ht as c,rt as d,Eo as e,Os as f,rs as g,$e as h,sn as i,He as j,$n as k,vn as l,Ve as m,ht as n,dt as o,Zn as p,z_ as q,S_ as r,O as s,Ns as t,y_ as u,M_ as v,N_ as w,We as x,Ao as y,Ds as z};
