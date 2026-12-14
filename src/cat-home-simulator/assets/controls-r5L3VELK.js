/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const U_={ROTATE:0,DOLLY:1,PAN:2},N_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hd=0,kh=1,ud=2,If=1,fd=2,$i=3,as=0,ei=1,dn=2,os=0,ho=1,Oh=2,Bh=3,Vh=4,qa=5,vs=100,dd=101,pd=102,md=103,xd=104,gd=200,ks=201,vd=202,yd=203,$c=204,Zc=205,_d=206,bd=207,wd=208,Md=209,Sd=210,Td=211,Ed=212,Ad=213,Rd=214,Kc=0,Jc=1,Qc=2,mo=3,el=4,tl=5,nl=6,il=7,Df=0,Cd=1,Pd=2,Ts=0,Ld=1,Id=2,Dd=3,zd=4,Ud=5,Nd=6,Fd=7,Hh="attached",kd="detached",zf=300,xo=301,go=302,sl=303,ol=304,ja=306,vo=1e3,li=1001,Da=1002,Xt=1003,Uf=1004,Ko=1005,Dt=1006,_a=1007,Fn=1008,Ui=1009,Nf=1010,Ff=1011,fr=1012,sh=1013,cs=1014,In=1015,pn=1016,oh=1017,rh=1018,dr=1020,kf=35902,Of=35899,Bf=1021,Vf=1022,Xn=1023,pr=1026,mr=1027,Bs=1028,ah=1029,Eo=1030,ch=1031,Ya=1033,ba=33776,wa=33777,Ma=33778,Sa=33779,rl=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,xl=37811,gl=37812,vl=37813,yl=37814,_l=37815,bl=37816,wl=37817,Ml=37818,Sl=37819,Tl=37820,El=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Ll=36284,Il=36285,Dl=36286,xr=2300,gr=2301,oc=2302,Gh=2400,Wh=2401,Xh=2402,Od=2500,Bd=0,Hf=1,zl=2,Vd=3200,Hd=3201,Gf=0,Gd=1,ys="",Rn="srgb",kn="srgb-linear",za="linear",$t="srgb",Gs=7680,qh=519,Wd=512,Xd=513,qd=514,lh=515,jd=516,Yd=517,$d=518,Zd=519,Ul=35044,Kd=35048,Nl="300 es",Di=2e3,Ua=2001;function Wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=vr("canvas");return i.style.display="block",i}const jh={};function Na(...i){const e="THREE."+i.shift();console.log(e,...i)}function ct(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Rt(...i){const e="THREE."+i.shift();console.error(e,...i)}function yr(...i){const e=i.join(" ");e in jh||(jh[e]=!0,ct(...i))}function Qd(i,e,t){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const o=n[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yh=1234567;const sr=Math.PI/180,yo=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function ep(i,e,t,n,o){return n+(i-e)*(o-n)/(t-e)}function tp(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function np(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function ip(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ap(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(Yh=i);let e=Yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(i){return i*sr}function up(i){return i*yo}function fp(i){return(i&i-1)===0&&i!==0}function dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mp(i,e,t,n,o){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),f=r((e-n)/2),d=s((n-e)/2),m=r((n-e)/2);switch(o){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:sr,RAD2DEG:yo,generateUUID:hi,clamp:wt,euclideanModulo:hh,mapLinear:ep,inverseLerp:tp,lerp:or,damp:np,pingpong:ip,smoothstep:sp,smootherstep:op,randInt:rp,randFloat:ap,randFloatSpread:cp,seededRandom:lp,degToRad:hp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:dp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:jt,denormalize:vi};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6],this.y=o[1]*t+o[4]*n+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*o+e.x,this.y=s*o+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mi{constructor(e=0,t=0,n=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=o}static slerpFlat(e,t,n,o,s,r,a){let l=n[o+0],c=n[o+1],h=n[o+2],u=n[o+3],f=s[r+0],d=s[r+1],m=s[r+2],g=s[r+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=l*f+c*d+h*m+u*g;x<0&&(f=-f,d=-d,m=-m,g=-g,x=-x);let p=1-a;if(x<.9995){const _=Math.acos(x),y=Math.sin(_);p=Math.sin(p*_)/y,a=Math.sin(a*_)/y,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+g*a;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],h=n[o+3],u=s[r],f=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,o){return this._x=e,this._y=t,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(o/2),u=a(s/2),f=l(n/2),d=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,o=Math.sin(n);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-o)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-o)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const o=Math.min(1,t/n);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+o*c-s*l,this._y=o*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-o*a,this._w=r*h-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,o=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,o=-o,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+o*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,t=0,n=0){te.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*o,this.y=s[1]*t+s[4]*n+s[7]*o,this.z=s[2]*t+s[5]*n+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*n),h=2*(a*t-s*o),u=2*(s*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=o+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*o,this.y=s[1]*t+s[5]*n+s[9]*o,this.z=s[2]*t+s[6]*n+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,o=this.z-e.z;return t*t+n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const o=Math.sin(t)*e;return this.x=o*Math.sin(n),this.y=Math.cos(t)*e,this.z=o*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new te,$h=new Mi;class bt{constructor(e,t,n,o,s,r,a,l,c){bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c)}set(e,t,n,o,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=o,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=o[0],x=o[3],p=o[6],_=o[1],y=o[4],b=o[7],T=o[2],w=o[5],A=o[8];return s[0]=r*g+a*_+l*T,s[3]=r*x+a*y+l*w,s[6]=r*p+a*b+l*A,s[1]=c*g+h*_+u*T,s[4]=c*x+h*y+u*w,s[7]=c*p+h*b+u*A,s[2]=f*g+d*_+m*T,s[5]=f*x+d*y+m*w,s[8]=f*p+d*b+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,f=a*l-h*s,d=c*s-r*l,m=t*u+n*f+o*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(o*c-h*n)*g,e[2]=(a*n-o*r)*g,e[3]=f*g,e[4]=(h*t-o*l)*g,e[5]=(o*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<9;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new bt,Zh=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===$t&&(o.r=rs(o.r),o.g=rs(o.g),o.b=rs(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$t&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ys?za:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return yr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return yr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:za,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const Ut=xp();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class gp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=vr("canvas")),Ws.width=e.width,Ws.height=e.height;const o=Ws.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const o=n.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=rs(s[r]/255)*255;return n.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vp=0;class uh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(cc(o[r].image)):s.push(cc(o[r]))}else s=cc(o);n.url=s}return t||(e.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let yp=0;const lc=new te;class yn extends Vs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,n=li,o=li,s=Dt,r=Fn,a=Xn,l=Ui,c=yn.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=hi(),this.name="",this.source=new uh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=zf;yn.DEFAULT_ANISOTROPY=1;class Bt{constructor(e=0,t=0,n=0,o=1){Bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,o){return this.x=e,this.y=t,this.z=n,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,o,s;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(d+1)/2,T=(p+1)/2,w=(h+f)/4,A=(u+g)/4,R=(m+x)/4;return y>b&&y>T?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=w/n,s=A/n):b>T?b<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(b),n=w/o,s=R/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=A/s,o=R/s),this.set(n,o,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _p extends Vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);const o={width:e,height:t,depth:n.depth},s=new yn(o);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=n,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new uh(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends _p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xf extends yn{constructor(e=null,t=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fh extends yn{constructor(e=null,t=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(s,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),Fr.subVectors(this.max,No),Xs.subVectors(e.a,No),qs.subVectors(e.b,No),js.subVectors(e.c,No),ls.subVectors(qs,Xs),hs.subVectors(js,qs),As.subVectors(Xs,js);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-As.z,As.y,ls.z,0,-ls.x,hs.z,0,-hs.x,As.z,0,-As.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-As.y,As.x,0];return!hc(t,Xs,qs,js,Fr)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Xs,qs,js,Fr))?!1:(kr.crossVectors(ls,hs),t=[kr.x,kr.y,kr.z],hc(t,Xs,qs,js,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new te,new te,new te,new te,new te,new te,new te,new te],fi=new te,Nr=new Si,Xs=new te,qs=new te,js=new te,ls=new te,hs=new te,As=new te,No=new te,Fr=new te,kr=new te,Rs=new te;function hc(i,e,t,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Rs.fromArray(i,s);const a=o.x*Math.abs(Rs.x)+o.y*Math.abs(Rs.y)+o.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const bp=new Si,Fo=new te,uc=new te;class Ti{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bp.setFromPoints(e).getCenter(n);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);const t=Fo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),o=(n-this.radius)*.5;this.center.addScaledVector(Fo,o/n),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(uc)),this.expandByPoint(Fo.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vi=new te,fc=new te,Or=new te,us=new te,dc=new te,Br=new te,pc=new te;class Ao{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,o){fc.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),us.copy(this.origin).sub(fc);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Or),a=us.dot(this.direction),l=-us.dot(Or),c=us.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*l-a,f=r*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const g=1/h;u*=g,f*=g,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(fc).addScaledVector(Or,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const n=Vi.dot(this.direction),o=Vi.dot(Vi)-n*n,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,o,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,o,s){dc.subVectors(t,e),Br.subVectors(n,e),pc.crossVectors(dc,Br);let r=this.direction.dot(pc),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;us.subVectors(this.origin,e);const l=a*this.direction.dot(Br.crossVectors(us,Br));if(l<0)return null;const c=a*this.direction.dot(dc.cross(us));if(c<0||l+c>r)return null;const h=-a*us.dot(pc);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x)}set(e,t,n,o,s,r,a,l,c,h,u,f,d,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*o,t[1]=n[1]*o,t[2]=n[2]*o,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,o=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=r*h,d=r*u,m=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=m+d*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f+g*a,t[4]=m*a-d,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f-g*a,t[4]=-r*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*h,t[9]=g-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,d=r*u,m=a*h,g=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,d=r*c,m=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){const f=r*l,d=r*c,m=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=r*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Mp)}lookAt(e,t,n){const o=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),fs.crossVectors(n,ti),fs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),fs.crossVectors(n,ti)),fs.normalize(),Vr.crossVectors(ti,fs),o[0]=fs.x,o[4]=Vr.x,o[8]=ti.x,o[1]=fs.y,o[5]=Vr.y,o[9]=ti.y,o[2]=fs.z,o[6]=Vr.z,o[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],y=n[7],b=n[11],T=n[15],w=o[0],A=o[4],R=o[8],M=o[12],v=o[1],S=o[5],E=o[9],C=o[13],L=o[2],D=o[6],z=o[10],H=o[14],V=o[3],X=o[7],O=o[11],se=o[15];return s[0]=r*w+a*v+l*L+c*V,s[4]=r*A+a*S+l*D+c*X,s[8]=r*R+a*E+l*z+c*O,s[12]=r*M+a*C+l*H+c*se,s[1]=h*w+u*v+f*L+d*V,s[5]=h*A+u*S+f*D+d*X,s[9]=h*R+u*E+f*z+d*O,s[13]=h*M+u*C+f*H+d*se,s[2]=m*w+g*v+x*L+p*V,s[6]=m*A+g*S+x*D+p*X,s[10]=m*R+g*E+x*z+p*O,s[14]=m*M+g*C+x*H+p*se,s[3]=_*w+y*v+b*L+T*V,s[7]=_*A+y*S+b*D+T*X,s[11]=_*R+y*E+b*z+T*O,s[15]=_*M+y*C+b*H+T*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+s*l*u-o*c*u-s*a*f+n*c*f+o*a*d-n*l*d)+g*(+t*l*d-t*c*f+s*r*f-o*r*d+o*c*h-s*l*h)+x*(+t*c*u-t*a*d-s*r*u+n*r*d+s*a*h-n*c*h)+p*(-o*a*h-t*l*u+t*a*f+o*r*u-n*r*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],_=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,y=m*f*c-h*x*c-m*l*d+r*x*d+h*l*p-r*f*p,b=h*g*c-m*u*c+m*a*d-r*g*d-h*a*p+r*u*p,T=m*u*l-h*g*l-m*a*f+r*g*f+h*a*x-r*u*x,w=t*_+n*y+o*b+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=_*A,e[1]=(g*f*s-u*x*s-g*o*d+n*x*d+u*o*p-n*f*p)*A,e[2]=(a*x*s-g*l*s+g*o*c-n*x*c-a*o*p+n*l*p)*A,e[3]=(u*l*s-a*f*s-u*o*c+n*f*c+a*o*d-n*l*d)*A,e[4]=y*A,e[5]=(h*x*s-m*f*s+m*o*d-t*x*d-h*o*p+t*f*p)*A,e[6]=(m*l*s-r*x*s-m*o*c+t*x*c+r*o*p-t*l*p)*A,e[7]=(r*f*s-h*l*s+h*o*c-t*f*c-r*o*d+t*l*d)*A,e[8]=b*A,e[9]=(m*u*s-h*g*s-m*n*d+t*g*d+h*n*p-t*u*p)*A,e[10]=(r*g*s-m*a*s+m*n*c-t*g*c-r*n*p+t*a*p)*A,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*g*o-m*u*o+m*n*f-t*g*f-h*n*x+t*u*x)*A,e[14]=(m*a*o-r*g*o-m*n*l+t*g*l+r*n*x-t*a*x)*A,e[15]=(r*u*o-h*a*o+h*n*l-t*u*l-r*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,o=e.y,s=e.z;return t[0]*=n,t[4]*=o,t[8]*=s,t[1]*=n,t[5]*=o,t[9]*=s,t[2]*=n,t[6]*=o,t[10]*=s,t[3]*=n,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,o))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),o=Math.sin(t),s=1-n,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+n,h*l-o*r,0,c*l-o*a,h*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,o,s,r){return this.set(1,n,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,n){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,u=a+a,f=s*c,d=s*h,m=s*u,g=r*h,x=r*u,p=a*u,_=l*c,y=l*h,b=l*u,T=n.x,w=n.y,A=n.z;return o[0]=(1-(g+p))*T,o[1]=(d+b)*T,o[2]=(m-y)*T,o[3]=0,o[4]=(d-b)*w,o[5]=(1-(f+p))*w,o[6]=(x+_)*w,o[7]=0,o[8]=(m+y)*A,o[9]=(x-_)*A,o[10]=(1-(f+g))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,n){const o=this.elements;let s=Ys.set(o[0],o[1],o[2]).length();const r=Ys.set(o[4],o[5],o[6]).length(),a=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],di.copy(this);const c=1/s,h=1/r,u=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,o,s,r,a=Di,l=!1){const c=this.elements,h=2*s/(t-e),u=2*s/(n-o),f=(t+e)/(t-e),d=(n+o)/(n-o);let m,g;if(l)m=s/(r-s),g=r*s/(r-s);else if(a===Di)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ua)m=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,o,s,r,a=Di,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-o),f=-(t+e)/(t-e),d=-(n+o)/(n-o);let m,g;if(l)m=1/(r-s),g=r/(r-s);else if(a===Di)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===Ua)m=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let o=0;o<16;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ys=new te,di=new ot,wp=new te(0,0,0),Mp=new te(1,1,1),fs=new te,Vr=new te,ti=new te,Jh=new ot,Qh=new Mi;class bi{constructor(e=0,t=0,n=0,o=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,o=this._order){return this._x=e,this._y=t,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],u=o[2],f=o[6],d=o[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class dh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sp=0;const eu=new te,$s=new Mi,Hi=new ot,Hr=new te,ko=new te,Tp=new te,Ep=new Mi,tu=new te(1,0,0),nu=new te(0,1,0),iu=new te(0,0,1),su={type:"added"},Ap={type:"removed"},Zs={type:"childadded",child:null},mc={type:"childremoved",child:null};class rn extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new te,t=new bi,n=new Mi,o=new te(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ot},normalMatrix:{value:new bt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);const o=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ko,Hr,this.up):Hi.lookAt(Hr,ko,this.up),this.quaternion.setFromRotationMatrix(Hi),o&&(Hi.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(Hi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=o,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const o=e.children[n];this.add(o.clone())}return this}}rn.DEFAULT_UP=new te(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new te,Gi=new te,xc=new te,Wi=new te,Ks=new te,Js=new te,ou=new te,gc=new te,vc=new te,yc=new te,_c=new Bt,bc=new Bt,wc=new Bt;class ci{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,o){o.subVectors(n,t),pi.subVectors(e,t),o.cross(pi);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,n,o,s){pi.subVectors(o,t),Gi.subVectors(n,t),xc.subVectors(e,t);const r=pi.dot(pi),a=pi.dot(Gi),l=pi.dot(xc),c=Gi.dot(Gi),h=Gi.dot(xc),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(r*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,o){return this.getBarycoord(e,t,n,o,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,o,s,r,a,l){return this.getBarycoord(e,t,n,o,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,o,s,r){return _c.setScalar(0),bc.setScalar(0),wc.setScalar(0),_c.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(_c,s.x),r.addScaledVector(bc,s.y),r.addScaledVector(wc,s.z),r}static isFrontFacing(e,t,n,o){return pi.subVectors(n,t),Gi.subVectors(e,t),pi.cross(Gi).dot(o)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,o){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,n,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),pi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,o,s){return ci.getInterpolation(e,this.a,this.b,this.c,t,n,o,s)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,o=this.b,s=this.c;let r,a;Ks.subVectors(o,n),Js.subVectors(s,n),gc.subVectors(e,n);const l=Ks.dot(gc),c=Js.dot(gc);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,o);const h=Ks.dot(vc),u=Js.dot(vc);if(h>=0&&u<=h)return t.copy(o);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ks,r);yc.subVectors(e,s);const d=Ks.dot(yc),m=Js.dot(yc);if(m>=0&&d<=m)return t.copy(s);const g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Js,a);const x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return ou.subVectors(s,o),a=(u-h)/(u-h+(d-m)),t.copy(o).addScaledVector(ou,a);const p=1/(x+g+f);return r=g*p,a=f*p,t.copy(n).addScaledVector(Ks,r).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,o=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,o),this}setHSL(e,t,n,o=Ut.workingColorSpace){if(e=hh(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Mc(r,s,e+1/3),this.g=Mc(r,s,e),this.b=Mc(r,s,e-1/3)}return Ut.colorSpaceToWorking(this,o),this}setStyle(e,t=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Ut.workingToColorSpace(zn.copy(this),e),Math.round(wt(zn.r*255,0,255))*65536+Math.round(wt(zn.g*255,0,255))*256+Math.round(wt(zn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(zn.copy(this),t);const n=zn.r,o=zn.g,s=zn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Rn){Ut.workingToColorSpace(zn.copy(this),e);const t=zn.r,n=zn.g,o=zn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Gr);const n=or(ds.h,Gr.h,t),o=or(ds.s,Gr.s,t),s=or(ds.l,Gr.l,t);return this.setHSL(n,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*o,this.g=s[1]*t+s[4]*n+s[7]*o,this.b=s[2]*t+s[5]*n+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new ft;ft.NAMES=qf;let Rp=0;class zi extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ho,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Zc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const o=t.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class _s extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ns=Cp();function Cp(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,o[l]=24,o[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,o[l]=-c-1,o[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,o[l]=13,o[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,o[l]=24,o[l|256]=24):(n[l]=31744,n[l|256]=64512,o[l]=13,o[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Pp(i){Math.abs(i)>65504&&ct("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),ns.floatView[0]=i;const e=ns.uint32View[0],t=e>>23&511;return ns.baseTable[t]+((e&8388607)>>ns.shiftTable[t])}function Lp(i){const e=i>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[e]+(i&1023)]+ns.exponentTable[e],ns.floatView[0]}class Wr{static toHalfFloat(e){return Pp(e)}static fromHalfFloat(e){return Lp(e)}}const gn=new te,Xr=new Ge;let Ip=0;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[n+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,o){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}}class Dp extends Ht{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class jf extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yf extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zp=0;const oi=new ot,Sc=new rn,Qs=new te,ni=new Si,Oo=new Si,En=new te;class Ft extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?Yf:jf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let o=0;o<n;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const s=t[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ni.min,Oo.min),ni.expandByPoint(En),En.addVectors(ni.max,Oo.max),ni.expandByPoint(En)):(ni.expandByPoint(Oo.min),ni.expandByPoint(Oo.max))}ni.getCenter(n);let o=0;for(let s=0,r=e.count;s<r;s++)En.fromBufferAttribute(e,s),o=Math.max(o,n.distanceToSquared(En));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)En.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),En.add(Qs)),o=Math.max(o,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new te,l[R]=new te;const c=new te,h=new te,u=new te,f=new Ge,d=new Ge,m=new Ge,g=new te,x=new te;function p(R,M,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,v),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(S),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(S),a[R].add(g),a[M].add(g),a[v].add(g),l[R].add(x),l[M].add(x),l[v].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,M=_.length;R<M;++R){const v=_[R],S=v.start,E=v.count;for(let C=S,L=S+E;C<L;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new te,b=new te,T=new te,w=new te;function A(R){T.fromBufferAttribute(o,R),w.copy(T);const M=a[R];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),b.crossVectors(w,M);const S=b.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,S)}for(let R=0,M=_.length;R<M;++R){const v=_[R],S=v.start,E=v.count;for(let C=S,L=S+E;C<L;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new te,s=new te,r=new te,a=new te,l=new te,c=new te,h=new te,u=new te;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);o.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ht(f,h,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(o[l]=h,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const o=e.attributes;for(const c in o){const h=o[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new ot,Cs=new Ao,qr=new Ti,au=new te,jr=new te,Yr=new te,$r=new te,Tc=new te,Zr=new te,cu=new te,Kr=new te;class Jt extends rn{constructor(e=new Ft,t=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){Zr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Tc.fromBufferAttribute(u,e),r?Zr.addScaledVector(Tc,h):Zr.addScaledVector(Tc.sub(t),h))}t.add(Zr)}return t}raycast(e,t){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),Cs.copy(e.ray).recast(e.near),!(qr.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(qr,au)===null||Cs.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ru.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=r[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,T=y;b<T;b+=3){const w=a.getX(b),A=a.getX(b+1),R=a.getX(b+2);o=Jr(this,p,e,n,c,h,u,w,A,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const _=a.getX(x),y=a.getX(x+1),b=a.getX(x+2);o=Jr(this,r,e,n,c,h,u,_,y,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=r[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,T=y;b<T;b+=3){const w=b,A=b+1,R=b+2;o=Jr(this,p,e,n,c,h,u,w,A,R),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const _=x,y=x+1,b=x+2;o=Jr(this,r,e,n,c,h,u,_,y,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Up(i,e,t,n,o,s,r,a){let l;if(e.side===ei?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,e.side===as,a),l===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function Jr(i,e,t,n,o,s,r,a,l,c){i.getVertexPosition(a,jr),i.getVertexPosition(l,Yr),i.getVertexPosition(c,$r);const h=Up(i,e,t,n,jr,Yr,$r,cu);if(h){const u=new te;ci.getBarycoord(cu,jr,Yr,$r,u),o&&(h.uv=ci.getInterpolatedAttribute(o,a,l,c,u,new Ge)),s&&(h.uv1=ci.getInterpolatedAttribute(s,a,l,c,u,new Ge)),r&&(h.normal=ci.getInterpolatedAttribute(r,a,l,c,u,new te),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new te,materialIndex:0};ci.getNormal(jr,Yr,$r,f.normal),h.face=f,h.barycoord=u}return h}class Ro extends Ft{constructor(e=1,t=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,o,r,2),m("x","z","y",1,-1,e,n,-t,o,r,3),m("x","y","z",1,-1,e,t,n,o,s,4),m("x","y","z",-1,-1,e,t,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(g,x,p,_,y,b,T,w,A,R,M){const v=b/A,S=T/R,E=b/2,C=T/2,L=w/2,D=A+1,z=R+1;let H=0,V=0;const X=new te;for(let O=0;O<z;O++){const se=O*S-C;for(let J=0;J<D;J++){const ee=J*v-E;X[g]=ee*_,X[x]=se*y,X[p]=L,c.push(X.x,X.y,X.z),X[g]=0,X[x]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(J/A),u.push(1-O/R),H+=1}}for(let O=0;O<R;O++)for(let se=0;se<A;se++){const J=f+se+D*O,ee=f+se+D*(O+1),le=f+(se+1)+D*(O+1),Q=f+(se+1)+D*O;l.push(J,ee,Q),l.push(ee,le,Q),V+=6}a.addGroup(d,V,M),d+=V,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const o=i[t][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=o.clone():Array.isArray(o)?e[t][n]=o.slice():e[t][n]=o}}return e}function Gn(i){const e={};for(let t=0;t<i.length;t++){const n=_o(i[t]);for(const o in n)e[o]=n[o]}return e}function Np(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $f(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Fp={clone:_o,merge:Gn};var kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=Np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ph extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new te,lu=new Ge,hu=new Ge;class Jn extends ph{constructor(e=50,t=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,lu,hu),t.subVectors(hu,lu)}setViewOffset(e,t,n,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const eo=-90,to=1;class Zf extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Jn(eo,to,e,t);o.layers=this.layers,this.add(o);const s=new Jn(eo,to,e,t);s.layers=this.layers,this.add(s);const r=new Jn(eo,to,e,t);r.layers=this.layers,this.add(r);const a=new Jn(eo,to,e,t);a.layers=this.layers,this.add(a);const l=new Jn(eo,to,e,t);l.layers=this.layers,this.add(l);const c=new Jn(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,o),e.render(t,s),e.setRenderTarget(n,1,o),e.render(t,r),e.setRenderTarget(n,2,o),e.render(t,a),e.setRenderTarget(n,3,o),e.render(t,l),e.setRenderTarget(n,4,o),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,o),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Kf extends yn{constructor(e=[],t=xo,n,o,s,r,a,l,c,h){super(e,t,n,o,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jf extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},o=[n,n,n,n,n,n];this.texture=new Kf(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ro(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:os});s.uniforms.tEquirect.value=t;const r=new Jt(o,s),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Dt),new Zf(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,o=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,o);e.setRenderTarget(s)}}class bs extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bp={type:"move"};class Ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ui extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=t.array[n+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vn=new te;class Ar{constructor(e,t,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),o=jt(o,this.array),s=jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const uu=new te,fu=new Bt,du=new Bt,Hp=new te,pu=new ot,Qr=new te,Ac=new Ti,mu=new ot,Rc=new Ao;class Gp extends Jt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(o),e.ray.intersectsSphere(Ac)!==!1&&(mu.copy(o).invert(),Rc.copy(e.ray).applyMatrix4(mu),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,o=t.count;n<o;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,o=this.geometry;fu.fromBufferAttribute(o.attributes.skinIndex,e),du.fromBufferAttribute(o.attributes.skinWeight,e),uu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=du.getComponent(s);if(r!==0){const a=fu.getComponent(s);pu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hp.copy(uu).applyMatrix4(pu),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qf extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fi extends yn{constructor(e=null,t=1,n=1,o,s,r,a,l,c=Xt,h=Xt,u,f){super(null,r,a,l,c,h,o,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xu=new ot,Wp=new ot;class mh{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:Wp;xu.multiplyMatrices(a,t[s]),xu.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new mh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fi(t,e,e,Xn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,o=e.bones.length;n<o;n++){const s=e.bones[n];let r=t[s];r===void 0&&(ct("Skeleton: No bone found with UUID:",s),r=new Qf),this.bones.push(r),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let o=0,s=t.length;o<s;o++){const r=t[o];e.bones.push(r.uuid);const a=n[o];e.boneInverses.push(a.toArray())}return e}}class Wn extends Ht{constructor(e,t,n,o=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const no=new ot,gu=new ot,ea=[],vu=new Si,Xp=new ot,Bo=new Jt,Vo=new Ti;class qp extends Jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Xp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),vu.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(vu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),Vo.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(e,t){const n=this.matrixWorld,o=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,no),gu.multiplyMatrices(n,no),Bo.matrixWorld=gu,Bo.raycast(e,ea);for(let r=0,a=ea.length;r<a;r++){const l=ea[r];l.instanceId=s,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(o*this.count),o,this.count,Bs,In));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cc=new te,jp=new te,Yp=new bt;class zs{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,o){return this.normal.set(e,t,n),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const o=Cc.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Cc),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yp.getNormalMatrix(e),o=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new Ti,$p=new Ge(.5,.5),ta=new te;class xh{constructor(e=new zs,t=new zs,n=new zs,o=new zs,s=new zs,r=new zs){this.planes=[e,t,n,o,s,r]}set(e,t,n,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){const o=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],_=s[12],y=s[13],b=s[14],T=s[15];if(o[0].setComponents(c-r,d-h,p-m,T-_).normalize(),o[1].setComponents(c+r,d+h,p+m,T+_).normalize(),o[2].setComponents(c+a,d+u,p+g,T+y).normalize(),o[3].setComponents(c-a,d-u,p-g,T-y).normalize(),n)o[4].setComponents(l,f,x,b).normalize(),o[5].setComponents(c-l,d-f,p-x,T-b).normalize();else if(o[4].setComponents(c-l,d-f,p-x,T-b).normalize(),t===Di)o[5].setComponents(c+l,d+f,p+x,T+b).normalize();else if(t===Ua)o[5].setComponents(l,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);const t=$p.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){const t=this.planes,n=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const o=t[n];if(ta.x=o.normal.x>0?e.max.x:e.min.x,ta.y=o.normal.y>0?e.max.y:e.min.y,ta.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class e0 extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new te,ka=new te,yu=new ot,Ho=new Ao,na=new Ti,Pc=new te,_u=new te;class gh extends rn{constructor(e=new Ft,t=new e0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let o=1,s=t.count;o<s;o++)Fa.fromBufferAttribute(t,o-1),ka.fromBufferAttribute(t,o),n[o]=n[o-1],n[o]+=Fa.distanceTo(ka);e.setAttribute("lineDistance",new St(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(o),na.radius+=s,e.ray.intersectsSphere(na)===!1)return;yu.copy(o).invert(),Ho.copy(e.ray).applyMatrix4(yu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let g=d,x=m-1;g<x;g+=c){const p=h.getX(g),_=h.getX(g+1),y=ia(this,e,Ho,l,p,_,g);y&&t.push(y)}if(this.isLineLoop){const g=h.getX(m-1),x=h.getX(d),p=ia(this,e,Ho,l,g,x,m-1);p&&t.push(p)}}else{const d=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let g=d,x=m-1;g<x;g+=c){const p=ia(this,e,Ho,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ia(this,e,Ho,l,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ia(i,e,t,n,o,s,r){const a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,o),ka.fromBufferAttribute(a,s),t.distanceSqToSegment(Fa,ka,Pc,_u)>n)return;Pc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Pc);if(!(c<e.near||c>e.far))return{distance:c,point:_u.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const bu=new te,wu=new te;class Zp extends gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let o=0,s=t.count;o<s;o+=2)bu.fromBufferAttribute(t,o),wu.fromBufferAttribute(t,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+bu.distanceTo(wu);e.setAttribute("lineDistance",new St(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kp extends gh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class t0 extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mu=new ot,Fl=new Ao,sa=new Ti,oa=new te;class Es extends rn{constructor(e=new Ft,t=new t0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(o),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;Mu.copy(o).invert(),Fl.copy(e.ray).applyMatrix4(Mu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=f,g=d;m<g;m++){const x=c.getX(m);oa.fromBufferAttribute(u,x),Su(oa,x,l,o,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=f,g=d;m<g;m++)oa.fromBufferAttribute(u,m),Su(oa,m,l,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Su(i,e,t,n,o,s,r){const a=Fl.distanceSqToPoint(i);if(a<t){const l=new te;Fl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class F_ extends yn{constructor(e,t,n,o,s,r,a,l,c){super(e,t,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vh extends yn{constructor(e,t,n=cs,o,s,r,a=Xt,l=Xt,c,h=pr,u=1){if(h!==pr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,o,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class n0 extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class i0 extends Ft{constructor(e=1,t=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:o},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new te,h=new Ge;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*o;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i0(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class s0 extends Ft{constructor(e=1,t=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;_(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function _(){const b=new te,T=new te;let w=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const M=[],v=R/s,S=v*(t-e)+e;for(let E=0;E<=o;E++){const C=E/o,L=C*l+a,D=Math.sin(L),z=Math.cos(L);T.x=S*D,T.y=-v*n+x,T.z=S*z,u.push(T.x,T.y,T.z),b.set(D,A,z).normalize(),f.push(b.x,b.y,b.z),d.push(C,1-v),M.push(m++)}g.push(M)}for(let R=0;R<o;R++)for(let M=0;M<s;M++){const v=g[M][R],S=g[M+1][R],E=g[M+1][R+1],C=g[M][R+1];(e>0||M!==0)&&(h.push(v,S,C),w+=3),(t>0||M!==s-1)&&(h.push(S,E,C),w+=3)}c.addGroup(p,w,0),p+=w}function y(b){const T=m,w=new Ge,A=new te;let R=0;const M=b===!0?e:t,v=b===!0?1:-1;for(let E=1;E<=o;E++)u.push(0,x*v,0),f.push(0,v,0),d.push(.5,.5),m++;const S=m;for(let E=0;E<=o;E++){const L=E/o*l+a,D=Math.cos(L),z=Math.sin(L);A.x=M*z,A.y=x*v,A.z=M*D,u.push(A.x,A.y,A.z),f.push(0,v,0),w.x=D*.5+.5,w.y=z*.5*v+.5,d.push(w.x,w.y),m++}for(let E=0;E<o;E++){const C=T+E,L=S+E;b===!0?h.push(L,L+1,C):h.push(L+1,L,C),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s0(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yh extends Ft{constructor(e=[],t=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:o};const s=[],r=[];a(o),c(n),h(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new te,b=new te,T=new te;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],b),d(t[w+2],T),l(y,b,T,_)}function l(_,y,b,T){const w=T+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const M=_.clone().lerp(b,R/w),v=y.clone().lerp(b,R/w),S=w-R;for(let E=0;E<=S;E++)E===0&&R===w?A[R][E]=M:A[R][E]=M.clone().lerp(v,E/S)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const v=Math.floor(M/2);M%2===0?(f(A[R][v+1]),f(A[R+1][v]),f(A[R][v])):(f(A[R][v+1]),f(A[R+1][v+1]),f(A[R+1][v]))}}function c(_){const y=new te;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(_),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function h(){const _=new te;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const b=x(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;r.push(b,1-T)}m(),u()}function u(){for(let _=0;_<r.length;_+=6){const y=r[_+0],b=r[_+2],T=r[_+4],w=Math.max(y,b,T),A=Math.min(y,b,T);w>.9&&A<.1&&(y<.2&&(r[_+0]+=1),b<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){const b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function m(){const _=new te,y=new te,b=new te,T=new te,w=new Ge,A=new Ge,R=new Ge;for(let M=0,v=0;M<s.length;M+=9,v+=6){_.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),w.set(r[v+0],r[v+1]),A.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),T.copy(_).add(y).add(b).divideScalar(3);const S=x(T);g(w,v+0,_,S),g(A,v+2,y,S),g(R,v+4,b,S)}}function g(_,y,b,T){T<0&&_.x===1&&(r[y]=_.x-1),b.x===0&&b.z===0&&(r[y]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.vertices,e.indices,e.radius,e.details)}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,o=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(o),t.push(s),o=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let o=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,d=(r-h)/f;return(o+d)/(s-1)}getTangent(e,t){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=t||(r.isVector2?new Ge:new te);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new te,o=[],s=[],r=[],a=new te,l=new ot;for(let d=0;d<=e;d++){const m=d/e;o[d]=this.getTangentAt(m,new te)}s[0]=new te,r[0]=new te;let c=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(wt(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}r[d].crossVectors(o[d],s[d])}if(t===!0){let d=Math.acos(wt(s[0].dot(s[e]),-1,1));d/=e,o[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(o[m],d*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _h extends ki{constructor(e=0,t=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ge){const n=t,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jp extends _h{constructor(e,t,n,o,s,r){super(e,t,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bh(){let i=0,e=0,t=0,n=0;function o(s,r,a,l){i=s,e=a,t=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let f=(r-s)/c-(a-s)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+e*s+t*r+n*a}}}const ra=new te,Lc=new bh,Ic=new bh,Dc=new bh;class wh extends ki{constructor(e=[],t=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=o}getPoint(e,t=new te){const n=t,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%s]:(ra.subVectors(o[0],o[1]).add(o[0]),c=ra);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(ra.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Lc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),Ic.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Lc.calc(l),Ic.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new te().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tu(i,e,t,n,o){const s=(n-e)*.5,r=(o-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*a+s*i+t}function Qp(i,e){const t=1-i;return t*t*e}function em(i,e){return 2*(1-i)*i*e}function tm(i,e){return i*i*e}function rr(i,e,t,n){return Qp(i,e)+em(i,t)+tm(i,n)}function nm(i,e){const t=1-i;return t*t*t*e}function im(i,e){const t=1-i;return 3*t*t*i*e}function sm(i,e){return 3*(1-i)*i*i*e}function om(i,e){return i*i*i*e}function ar(i,e,t,n,o){return nm(i,e)+im(i,t)+sm(i,n)+om(i,o)}class o0 extends ki{constructor(e=new Ge,t=new Ge,n=new Ge,o=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new Ge){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ar(e,o.x,s.x,r.x,a.x),ar(e,o.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rm extends ki{constructor(e=new te,t=new te,n=new te,o=new te){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new te){const n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ar(e,o.x,s.x,r.x,a.x),ar(e,o.y,s.y,r.y,a.y),ar(e,o.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class r0 extends ki{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class am extends ki{constructor(e=new te,t=new te){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class a0 extends ki{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(rr(e,o.x,s.x,r.x),rr(e,o.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c0 extends ki{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(rr(e,o.x,s.x,r.x),rr(e,o.y,s.y,r.y),rr(e,o.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l0 extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){const n=t,o=this.points,s=(o.length-1)*e,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(Tu(a,l.x,c.x,h.x,u.x),Tu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const o=e.points[t];this.points.push(new Ge().fromArray(o))}return this}}var Oa=Object.freeze({__proto__:null,ArcCurve:Jp,CatmullRomCurve3:wh,CubicBezierCurve:o0,CubicBezierCurve3:rm,EllipseCurve:_h,LineCurve:r0,LineCurve3:am,QuadraticBezierCurve:a0,QuadraticBezierCurve3:c0,SplineCurve:l0});class cm extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,o=this.curves.length;n<o;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const o=e.curves[t];this.curves.push(new Oa[o.type]().fromJSON(o))}return this}}class Eu extends cm{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new r0(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,o){const s=new a0(this.currentPoint.clone(),new Ge(e,t),new Ge(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(e,t,n,o,s,r){const a=new o0(this.currentPoint.clone(),new Ge(e,t),new Ge(n,o),new Ge(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new l0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,o,s,r),this}absarc(e,t,n,o,s,r){return this.absellipse(e,t,n,n,o,s,r),this}ellipse(e,t,n,o,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,o,s,r,a,l),this}absellipse(e,t,n,o,s,r,a,l){const c=new _h(e,t,n,o,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class h0 extends Eu{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,o=this.holes.length;n<o;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const o=e.holes[t];this.holes.push(new Eu().fromJSON(o))}return this}}function lm(i,e,t=2){const n=e&&e.length,o=n?e[0]*t:i.length;let s=u0(i,0,o,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=pm(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<o;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _r(s,r,t,a,l,c,0),r}function u0(i,e,t,n,o){let s;if(o===Tm(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=Au(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Au(r/n|0,i[r],i[r+1],s);return s&&bo(s,s.next)&&(wr(s),s=s.next),s}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||cn(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,o,s,r){if(!i)return;!r&&s&&ym(i,n,o,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?um(i,n,o,s):hm(i)){e.push(l.i,i.i,c.i),wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=fm(Os(i),e),_r(i,e,t,n,o,s,2)):r===2&&dm(i,e,t,n,o,s):_r(Os(i),e,t,n,o,s,1);break}}}function hm(i){const e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;const o=e.x,s=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(o,s,r),u=Math.min(a,l,c),f=Math.max(o,s,r),d=Math.max(a,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Jo(o,a,s,l,r,c,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function um(i,e,t,n){const o=i.prev,s=i,r=i.next;if(cn(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,h=o.y,u=s.y,f=r.y,d=Math.min(a,l,c),m=Math.min(h,u,f),g=Math.max(a,l,c),x=Math.max(h,u,f),p=kl(d,m,e,t,n),_=kl(g,x,e,t,n);let y=i.prevZ,b=i.nextZ;for(;y&&y.z>=p&&b&&b.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==o&&y!==r&&Jo(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==o&&b!==r&&Jo(a,h,l,u,c,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==o&&y!==r&&Jo(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==o&&b!==r&&Jo(a,h,l,u,c,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fm(i,e){let t=i;do{const n=t.prev,o=t.next.next;!bo(n,o)&&d0(n,t,t.next,o)&&br(n,o)&&br(o,n)&&(e.push(n.i,t.i,o.i),wr(t),wr(t.next),t=i=o),t=t.next}while(t!==i);return Os(t)}function dm(i,e,t,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&wm(r,a)){let l=p0(r,a);r=Os(r,r.next),l=Os(l,l.next),_r(r,e,t,n,o,s,0),_r(l,e,t,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function pm(i,e,t,n){const o=[];for(let s=0,r=e.length;s<r;s++){const a=e[s]*n,l=s<r-1?e[s+1]*n:i.length,c=u0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),o.push(bm(c))}o.sort(mm);for(let s=0;s<o.length;s++)t=xm(o[s],t);return t}function mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=n-o}return t}function xm(i,e){const t=gm(i,e);if(!t)return e;const n=p0(t,i);return Os(n,n.next),Os(t,t.next)}function gm(i,e){let t=e;const n=i.x,o=i.y;let s=-1/0,r;if(bo(i,t))return t;do{if(bo(i,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&f0(o<c?n:s,o,l,c,o<c?s:n,o,t.x,t.y)){const u=Math.abs(o-t.y)/(n-t.x);br(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&vm(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function vm(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function ym(i,e,t,n){let o=i;do o.z===0&&(o.z=kl(o.x,o.y,e,t,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,_m(o)}function _m(i){let e,t=1;do{let n=i,o;i=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let c=0;c<t&&(a++,r=r.nextZ,!!r);c++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(o=n,n=n.nextZ,a--):(o=r,r=r.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=r}s.nextZ=null,t*=2}while(e>1);return i}function kl(i,e,t,n,o){return i=(i-t)*o|0,e=(e-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function f0(i,e,t,n,o,s,r,a){return(o-r)*(e-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(o-r)*(n-a)}function Jo(i,e,t,n,o,s,r,a){return!(i===r&&e===a)&&f0(i,e,t,n,o,s,r,a)}function wm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mm(i,e)&&(br(i,e)&&br(e,i)&&Sm(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||bo(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bo(i,e){return i.x===e.x&&i.y===e.y}function d0(i,e,t,n){const o=ca(cn(i,e,t)),s=ca(cn(i,e,n)),r=ca(cn(t,n,i)),a=ca(cn(t,n,e));return!!(o!==s&&r!==a||o===0&&aa(i,t,e)||s===0&&aa(i,n,e)||r===0&&aa(t,i,n)||a===0&&aa(t,e,n))}function aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function Mm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function Sm(i,e){let t=i,n=!1;const o=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function p0(i,e){const t=Ol(i.i,i.x,i.y),n=Ol(e.i,e.x,e.y),o=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Au(i,e,t,n){const o=Ol(i,e,t);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,e,t,n){let o=0;for(let s=e,r=t-n;s<t;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Em{static triangulate(e,t,n=2){return lm(e,t,n)}}class is{static area(e){const t=e.length;let n=0;for(let o=t-1,s=0;s<t;o=s++)n+=e[o].x*e[s].y-e[s].x*e[o].y;return n*.5}static isClockWise(e){return is.area(e)<0}static triangulateShape(e,t){const n=[],o=[],s=[];Ru(e),Cu(n,e);let r=e.length;t.forEach(Ru);for(let l=0;l<t.length;l++)o.push(r),r+=t[l].length,Cu(n,t[l]);const a=Em.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ru(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class m0 extends Ft{constructor(e=new h0([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,o=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Am;let y,b=!1,T,w,A,R;p&&(y=p.getSpacedPoints(h),b=!0,f=!1,T=p.computeFrenetFrames(h,!1),w=new te,A=new te,R=new te),f||(x=0,d=0,m=0,g=0);const M=a.extractPoints(c);let v=M.shape;const S=M.holes;if(!is.isClockWise(v)){v=v.reverse();for(let W=0,U=S.length;W<U;W++){const he=S[W];is.isClockWise(he)&&(S[W]=he.reverse())}}function C(W){const he=10000000000000001e-36;let pe=W[0];for(let ge=1;ge<=W.length;ge++){const fe=ge%W.length,j=W[fe],ne=j.x-pe.x,ue=j.y-pe.y,I=ne*ne+ue*ue,P=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(pe.x),Math.abs(pe.y)),$=he*P*P;if(I<=$){W.splice(fe,1),ge--;continue}pe=j}}C(v),S.forEach(C);const L=S.length,D=v;for(let W=0;W<L;W++){const U=S[W];v=v.concat(U)}function z(W,U,he){return U||Rt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(U,he)}const H=v.length;function V(W,U,he){let pe,ge,fe;const j=W.x-U.x,ne=W.y-U.y,ue=he.x-W.x,I=he.y-W.y,P=j*j+ne*ne,$=j*I-ne*ue;if(Math.abs($)>Number.EPSILON){const ie=Math.sqrt(P),xe=Math.sqrt(ue*ue+I*I),Y=U.x-ne/ie,we=U.y+j/ie,Me=he.x-I/xe,De=he.y+ue/xe,Se=((Me-Y)*I-(De-we)*ue)/(j*I-ne*ue);pe=Y+j*Se-W.x,ge=we+ne*Se-W.y;const Pe=pe*pe+ge*ge;if(Pe<=2)return new Ge(pe,ge);fe=Math.sqrt(Pe/2)}else{let ie=!1;j>Number.EPSILON?ue>Number.EPSILON&&(ie=!0):j<-Number.EPSILON?ue<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(I)&&(ie=!0),ie?(pe=-ne,ge=j,fe=Math.sqrt(P)):(pe=j,ge=ne,fe=Math.sqrt(P/2))}return new Ge(pe/fe,ge/fe)}const X=[];for(let W=0,U=D.length,he=U-1,pe=W+1;W<U;W++,he++,pe++)he===U&&(he=0),pe===U&&(pe=0),X[W]=V(D[W],D[he],D[pe]);const O=[];let se,J=X.concat();for(let W=0,U=L;W<U;W++){const he=S[W];se=[];for(let pe=0,ge=he.length,fe=ge-1,j=pe+1;pe<ge;pe++,fe++,j++)fe===ge&&(fe=0),j===ge&&(j=0),se[pe]=V(he[pe],he[fe],he[j]);O.push(se),J=J.concat(se)}let ee;if(x===0)ee=is.triangulateShape(D,S);else{const W=[],U=[];for(let he=0;he<x;he++){const pe=he/x,ge=d*Math.cos(pe*Math.PI/2),fe=m*Math.sin(pe*Math.PI/2)+g;for(let j=0,ne=D.length;j<ne;j++){const ue=z(D[j],X[j],fe);ve(ue.x,ue.y,-ge),pe===0&&W.push(ue)}for(let j=0,ne=L;j<ne;j++){const ue=S[j];se=O[j];const I=[];for(let P=0,$=ue.length;P<$;P++){const ie=z(ue[P],se[P],fe);ve(ie.x,ie.y,-ge),pe===0&&I.push(ie)}pe===0&&U.push(I)}}ee=is.triangulateShape(W,U)}const le=ee.length,Q=m+g;for(let W=0;W<H;W++){const U=f?z(v[W],J[W],Q):v[W];b?(A.copy(T.normals[0]).multiplyScalar(U.x),w.copy(T.binormals[0]).multiplyScalar(U.y),R.copy(y[0]).add(A).add(w),ve(R.x,R.y,R.z)):ve(U.x,U.y,0)}for(let W=1;W<=h;W++)for(let U=0;U<H;U++){const he=f?z(v[U],J[U],Q):v[U];b?(A.copy(T.normals[W]).multiplyScalar(he.x),w.copy(T.binormals[W]).multiplyScalar(he.y),R.copy(y[W]).add(A).add(w),ve(R.x,R.y,R.z)):ve(he.x,he.y,u/h*W)}for(let W=x-1;W>=0;W--){const U=W/x,he=d*Math.cos(U*Math.PI/2),pe=m*Math.sin(U*Math.PI/2)+g;for(let ge=0,fe=D.length;ge<fe;ge++){const j=z(D[ge],X[ge],pe);ve(j.x,j.y,u+he)}for(let ge=0,fe=S.length;ge<fe;ge++){const j=S[ge];se=O[ge];for(let ne=0,ue=j.length;ne<ue;ne++){const I=z(j[ne],se[ne],pe);b?ve(I.x,I.y+y[h-1].y,y[h-1].x+he):ve(I.x,I.y,u+he)}}}q(),re();function q(){const W=o.length/3;if(f){let U=0,he=H*U;for(let pe=0;pe<le;pe++){const ge=ee[pe];N(ge[2]+he,ge[1]+he,ge[0]+he)}U=h+x*2,he=H*U;for(let pe=0;pe<le;pe++){const ge=ee[pe];N(ge[0]+he,ge[1]+he,ge[2]+he)}}else{for(let U=0;U<le;U++){const he=ee[U];N(he[2],he[1],he[0])}for(let U=0;U<le;U++){const he=ee[U];N(he[0]+H*h,he[1]+H*h,he[2]+H*h)}}n.addGroup(W,o.length/3-W,0)}function re(){const W=o.length/3;let U=0;ce(D,U),U+=D.length;for(let he=0,pe=S.length;he<pe;he++){const ge=S[he];ce(ge,U),U+=ge.length}n.addGroup(W,o.length/3-W,1)}function ce(W,U){let he=W.length;for(;--he>=0;){const pe=he;let ge=he-1;ge<0&&(ge=W.length-1);for(let fe=0,j=h+x*2;fe<j;fe++){const ne=H*fe,ue=H*(fe+1),I=U+pe+ne,P=U+ge+ne,$=U+ge+ue,ie=U+pe+ue;G(I,P,$,ie)}}}function ve(W,U,he){l.push(W),l.push(U),l.push(he)}function N(W,U,he){B(W),B(U),B(he);const pe=o.length/3,ge=_.generateTopUV(n,o,pe-3,pe-2,pe-1);Z(ge[0]),Z(ge[1]),Z(ge[2])}function G(W,U,he,pe){B(W),B(U),B(pe),B(U),B(he),B(pe);const ge=o.length/3,fe=_.generateSideWallUV(n,o,ge-6,ge-3,ge-2,ge-1);Z(fe[0]),Z(fe[1]),Z(fe[3]),Z(fe[1]),Z(fe[2]),Z(fe[3])}function B(W){o.push(l[W*3+0]),o.push(l[W*3+1]),o.push(l[W*3+2])}function Z(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new Oa[o.type]().fromJSON(o)),new m0(n,e.options)}}const Am={generateTopUV:function(i,e,t,n,o){const s=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[o*3],h=e[o*3+1];return[new Ge(s,r),new Ge(a,l),new Ge(c,h)]},generateSideWallUV:function(i,e,t,n,o,s){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[o*3],d=e[o*3+1],m=e[o*3+2],g=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Ge(r,1-l),new Ge(c,1-u),new Ge(f,1-m),new Ge(g,1-p)]:[new Ge(a,1-l),new Ge(h,1-u),new Ge(d,1-m),new Ge(x,1-p)]}};function Rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class x0 extends yh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new x0(e.radius,e.detail)}}class g0 extends Ft{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:o},t=Math.floor(t),o=wt(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/t,u=new te,f=new Ge,d=new te,m=new te,g=new te;let x=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let _=0;_<=t;_++){const y=n+_*h*o,b=Math.sin(y),T=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*T,r.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);const A=l[3*w+0]*b,R=l[3*w+1],M=l[3*w+0]*T;c.push(A,R,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const b=y+_*e.length,T=b,w=b+e.length,A=b+e.length+1,R=b+1;s.push(T,w,R),s.push(A,R,w)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new g0(e.points,e.segments,e.phiStart,e.phiLength)}}class Co extends Ft{constructor(e=1,t=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(o),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){const _=p*f-r;for(let y=0;y<c;y++){const b=y*u-s;m.push(b,-_,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,b=_+c*(p+1),T=_+1+c*(p+1),w=_+1+c*p;d.push(y,b,w),d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.widthSegments,e.heightSegments)}}class v0 extends Ft{constructor(e=.5,t=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/o,d=new te,m=new Ge;for(let g=0;g<=o;g++){for(let x=0;x<=n;x++){const p=s+x/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<o;g++){const x=g*(n+1);for(let p=0;p<n;p++){const _=p+x,y=_,b=_+n+1,T=_+n+2,w=_+1;a.push(y,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new v0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class y0 extends Ft{constructor(e=new h0([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(s,3)),this.setAttribute("uv",new St(r,2));function c(h){const u=o.length/3,f=h.extractPoints(t);let d=f.shape;const m=f.holes;is.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){const _=m[x];is.isClockWise(_)===!0&&(m[x]=_.reverse())}const g=is.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){const _=m[x];d=d.concat(_)}for(let x=0,p=d.length;x<p;x++){const _=d[x];o.push(_.x,_.y,0),s.push(0,0,1),r.push(_.x,_.y)}for(let x=0,p=g.length;x<p;x++){const _=g[x],y=_[0]+u,b=_[1]+u,T=_[2]+u;n.push(y,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Cm(t,e)}static fromJSON(e,t){const n=[];for(let o=0,s=e.shapes.length;o<s;o++){const r=t[e.shapes[o]];n.push(r)}return new y0(n,e.curveSegments)}}function Cm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}class Rr extends Ft{constructor(e=1,t=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new te,f=new te,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let b=0;p===0&&r===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(o+w*s)*Math.sin(r+y*a),u.y=e*Math.cos(r+y*a),u.z=e*Math.sin(o+w*s)*Math.sin(r+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+b,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=h[p][_+1],b=h[p][_],T=h[p+1][_],w=h[p+1][_+1];(p!==0||r>0)&&d.push(y,b,w),(p!==n-1||l<Math.PI)&&d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _0 extends Ft{constructor(e=1,t=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],c=[],h=new te,u=new te,f=new te;for(let d=0;d<=n;d++)for(let m=0;m<=o;m++){const g=m/o*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/o),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=o;m++){const g=(o+1)*d+m-1,x=(o+1)*(d-1)+m-1,p=(o+1)*(d-1)+m,_=(o+1)*d+m;r.push(g,x,_),r.push(x,p,_)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class b0 extends Ft{constructor(e=new c0(new te(-1,-1,0),new te(-1,1,0),new te(1,1,0)),t=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:o,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new te,l=new te,c=new Ge;let h=new te;const u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function g(){for(let y=0;y<t;y++)x(y);x(s===!1?t:0),_(),p()}function x(y){h=e.getPointAt(y/t,h);const b=r.normals[y],T=r.binormals[y];for(let w=0;w<=o;w++){const A=w/o*Math.PI*2,R=Math.sin(A),M=-Math.cos(A);l.x=M*b.x+R*T.x,l.y=M*b.y+R*T.y,l.z=M*b.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=o;b++){const T=(o+1)*(y-1)+(b-1),w=(o+1)*y+(b-1),A=(o+1)*y+b,R=(o+1)*(y-1)+b;m.push(T,w,R),m.push(w,A,R)}}function _(){for(let y=0;y<=t;y++)for(let b=0;b<=o;b++)c.x=y/t,c.y=b/o,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new b0(new Oa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Mh extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gf,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oi extends Mh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pm extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lm extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function la(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dm(i){function e(o,s){return i[o]-i[s]}const t=i.length,n=new Array(t);for(let o=0;o!==t;++o)n[o]=o;return n.sort(e),n}function Pu(i,e,t){const n=i.length,o=new i.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)o[r++]=i[a+l]}return o}function w0(i,e,t,n){let o=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[o++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[o++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[o++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[o++];while(s!==void 0)}class Cr{constructor(e,t,n,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,o=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<o)){for(let a=n+2;;){if(o===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=o,o=t[++n],e<o)break e}r=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(o=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(o=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,o)}return this.interpolate_(n,s,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o;for(let r=0;r!==o;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class zm extends Cr{constructor(e,t,n,o){super(e,t,n,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){const o=this.parameterPositions;let s=e-2,r=e+1,a=o[s],l=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:s=e,a=2*t-n;break;case Xh:s=o.length-2,a=t+o[s]-o[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:r=e,l=2*n-t;break;case Xh:r=1,l=n+o[1]-o[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(o-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,b=d*x-d*g;for(let T=0;T!==a;++T)s[T]=p*r[h+T]+_*r[c+T]+y*r[l+T]+b*r[u+T];return s}}class Um extends Cr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(o-t),u=1-h;for(let f=0;f!==a;++f)s[f]=r[c+f]*u+r[l+f]*h;return s}}class Nm extends Cr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ei{constructor(e,t,n,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};const o=e.getInterpolation();o!==e.DefaultInterpolation&&(n.interpolation=o)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]*=e}return this}trim(e,t){const n=this.times,o=n.length;let s=0,r=o-1;for(;s!==o&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==o){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,o=this.values,s=n.length;s===0&&(Rt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){Rt("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(o!==void 0&&Im(o))for(let a=0,l=o.length;a!==l;++a){const c=o[a];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),o=this.getInterpolation()===oc,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(o)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,f=r*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,o=new n(this.name,e,t);return o.createInterpolant=this.createInterpolant,o}}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=gr;class Po extends Ei{constructor(e,t,n){super(e,t,n)}}Po.prototype.ValueTypeName="bool";Po.prototype.ValueBufferType=Array;Po.prototype.DefaultInterpolation=xr;Po.prototype.InterpolantFactoryMethodLinear=void 0;Po.prototype.InterpolantFactoryMethodSmooth=void 0;class M0 extends Ei{constructor(e,t,n,o){super(e,t,n,o)}}M0.prototype.ValueTypeName="color";class wo extends Ei{constructor(e,t,n,o){super(e,t,n,o)}}wo.prototype.ValueTypeName="number";class Fm extends Cr{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(o-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Mi.slerpFlat(s,0,r,c-a,r,c,l);return s}}class Mo extends Ei{constructor(e,t,n,o){super(e,t,n,o)}InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}}Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;class Lo extends Ei{constructor(e,t,n){super(e,t,n)}}Lo.prototype.ValueTypeName="string";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=xr;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends Ei{constructor(e,t,n,o){super(e,t,n,o)}}So.prototype.ValueTypeName="vector";class km{constructor(e="",t=-1,n=[],o=Od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=o,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,o=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Bm(n[r]).scale(o));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Ei.toJSON(n[s]));return o}static CreateFromMorphTargetSequence(e,t,n,o){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Dm(l);l=Pu(l,1,h),c=Pu(c,1,h),!o&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new wo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const o=e;n=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<n.length;o++)if(n[o].name===t)return n[o];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const o={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=o[u];f||(o[u]=f=[]),f.push(c)}}const r=[];for(const a in o)r.push(this.CreateFromMorphTargetSequence(a,o[a],t,n));return r}static parseAnimation(e,t){if(ct("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Rt("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,g){if(d.length!==0){const x=[],p=[];w0(d,x,p,m),x.length!==0&&g.push(new u(f,x,p))}},o=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(const g in d){const x=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){const y=f[m];x.push(y.time),p.push(y.morphTarget===g?1:0)}o.push(new wo(".morphTargetInfluence["+g+"]",x,p))}l=d.length*r}else{const d=".bones["+t[u].name+"]";n(So,d+".position",f,"pos",o),n(Mo,d+".quaternion",f,"rot",o),n(So,d+".scale",f,"scl",o)}}return o.length===0?null:new this(s,l,o,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,o=e.length;n!==o;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Om(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wo;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return M0;case"quaternion":return Mo;case"bool":case"boolean":return Po;case"string":return Lo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Om(i.type);if(i.times===void 0){const t=[],n=[];w0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ss={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Vm{constructor(e,t,n){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Hm=new Vm;class Hs{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(o,s){n.load(e,o,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xi={};class Gm extends Error{constructor(e,t){super(e),this.response=t}}class Sh extends Hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ss.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:o});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:o});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Xi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let g=0;const x=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:b})=>{if(y)p.close();else{g+=b.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let w=0,A=h.length;w<A;w++){const R=h[w];R.onProgress&&R.onProgress(T)}p.enqueue(b),_()}},y=>{p.error(y)})}}});return new Response(x)}else throw new Gm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ss.add(`file:${e}`,c);const h=Xi[e];delete Xi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const io=new WeakMap;class S0 extends Hs{constructor(e){super(e)}load(e,t,n,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ss.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let u=io.get(r);u===void 0&&(u=[],io.set(r,u)),u.push({onLoad:t,onError:o})}return r}const a=vr("img");function l(){h(),t&&t(this);const u=io.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}io.delete(this),s.manager.itemEnd(e)}function c(u){h(),o&&o(u),ss.remove(`image:${e}`);const f=io.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}io.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ss.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Wm extends Hs{constructor(e){super(e)}load(e,t,n,o){const s=this,r=new Fi,a=new Sh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(o!==void 0)o(h);else{h(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:li,r.wrapT=c.wrapT!==void 0?c.wrapT:li,r.magFilter=c.magFilter!==void 0?c.magFilter:Dt,r.minFilter=c.minFilter!==void 0?c.minFilter:Dt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=Fn),c.mipmapCount===1&&(r.minFilter=Dt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,o),r}}class Xm extends Hs{constructor(e){super(e)}load(e,t,n,o){const s=new yn,r=new S0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,o),s}}class $a extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class k_ extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zc=new ot,Lu=new te,Iu=new te;class Th{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xh,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qm extends Th{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=yo*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||o!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=o,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class jm extends $a{constructor(e,t,n=0,o=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new qm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Du=new ot,Go=new te,Uc=new te;class Ym extends Th{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new te(1,0,0),new te(-1,0,0),new te(0,0,1),new te(0,0,-1),new te(0,1,0),new te(0,-1,0)],this._cubeUps=[new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,0,1),new te(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,o=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),n.position.copy(Go),Uc.copy(n.position),Uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uc),n.updateMatrixWorld(),o.makeTranslation(-Go.x,-Go.y,-Go.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,n.coordinateSystem,n.reversedDepth)}}class $m extends $a{constructor(e,t,n=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wi extends ph{constructor(e=-1,t=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zm extends Th{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Km extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Zm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Za extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Nc=new WeakMap;class T0 extends Hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ss.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{if(Nc.has(r)===!0)o&&o(Nc.get(r)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ss.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){o&&o(c),Nc.set(l,c),ss.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ss.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Jm extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Eh="\\[\\]\\.:\\/",Qm=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",e1="[^"+Eh.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",Ah),n1=/(WCOD+)?/.source.replace("WCOD",e1),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),o1=new RegExp("^"+t1+n1+i1+s1+"$"),r1=["material","materials","bones","map"];class a1{constructor(e,t,n){const o=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,o=this._bindings[n];o!==void 0&&o.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=n.length;o!==s;++o)n[o].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Yt{constructor(e,t,n){this.path=t,this.parsedPath=n||Yt.parseTrackName(t),this.node=Yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Yt.Composite(e,t,n):new Yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){const t=o1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=n.nodeName&&n.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){const s=n.nodeName.substring(o+1);r1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,o),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},o=n(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)e[t++]=n[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,o=t.propertyName;let s=t.propertyIndex;if(e||(e=Yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[o];if(r===void 0){const c=t.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Yt.Composite=a1;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const zu=new ot;class c1{constructor(e,t,n=0,o=1/0){this.ray=new Ao(e,t),this.near=n,this.far=o,this.camera=null,this.layers=new dh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(Uu),n}intersectObjects(e,t=!0,n=[]){for(let o=0,s=e.length;o<s;o++)Bl(e[o],this,n,t);return n.sort(Uu),n}}function Uu(i,e){return i.distance-e.distance}function Bl(i,e,t,n){let o=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Bl(s[r],e,t,!0)}}class O_{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class B_ extends Vs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ct("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Nu(i,e,t,n){const o=l1(n);switch(t){case Bf:return i*e;case Bs:return i*e/o.components*o.byteLength;case ah:return i*e/o.components*o.byteLength;case Eo:return i*e*2/o.components*o.byteLength;case ch:return i*e*2/o.components*o.byteLength;case Vf:return i*e*3/o.components*o.byteLength;case Xn:return i*e*4/o.components*o.byteLength;case Ya:return i*e*4/o.components*o.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case cl:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Il:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l1(i){switch(i){case Ui:case Nf:return{byteLength:1,components:1};case fr:case Ff:case pn:return{byteLength:2,components:1};case oh:case rh:return{byteLength:2,components:4};case cs:case sh:case In:return{byteLength:4,components:1};case kf:case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function E0(){let i=null,e=!1,t=null,n=null;function o(s,r){t(s,r),n=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function h1(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,_1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,T1=`#ifdef USE_BUMPMAP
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,U1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",H1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,lx=`uniform sampler2D dfgLUT;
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_x=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$x=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Fg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:u1,alphahash_pars_fragment:f1,alphamap_fragment:d1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:x1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:y1,batching_vertex:_1,begin_vertex:b1,beginnormal_vertex:w1,bsdfs:M1,iridescence_fragment:S1,bumpmap_pars_fragment:T1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:C1,color_fragment:P1,color_pars_fragment:L1,color_pars_vertex:I1,color_vertex:D1,common:z1,cube_uv_reflection_fragment:U1,defaultnormal_vertex:N1,displacementmap_pars_vertex:F1,displacementmap_vertex:k1,emissivemap_fragment:O1,emissivemap_pars_fragment:B1,colorspace_fragment:V1,colorspace_pars_fragment:H1,envmap_fragment:G1,envmap_common_pars_fragment:W1,envmap_pars_fragment:X1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:ix,envmap_vertex:j1,fog_vertex:Y1,fog_pars_vertex:$1,fog_fragment:Z1,fog_pars_fragment:K1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:ox,lights_phong_fragment:rx,lights_phong_pars_fragment:ax,lights_physical_fragment:cx,lights_physical_pars_fragment:lx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:fx,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:xx,map_fragment:gx,map_pars_fragment:vx,map_particle_fragment:yx,map_particle_pars_fragment:_x,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Mx,morphcolor_vertex:Sx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Px,normal_pars_vertex:Lx,normal_vertex:Ix,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Fx,opaque_fragment:kx,packing:Ox,premultiplied_alpha_fragment:Bx,project_vertex:Vx,dithering_fragment:Hx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:jx,shadowmap_vertex:Yx,shadowmask_pars_fragment:$x,skinbase_vertex:Zx,skinning_pars_vertex:Kx,skinning_vertex:Jx,skinnormal_vertex:Qx,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:og,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:xg,depth_frag:gg,distanceRGBA_vert:vg,distanceRGBA_frag:yg,equirect_vert:_g,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:Tg,meshlambert_vert:Eg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:zg,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:kg,points_frag:Og,shadow_vert:Bg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Gg},tt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Li={basic:{uniforms:Gn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Gn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ft(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Gn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Gn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Gn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new ft(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Gn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Gn([tt.points,tt.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Gn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Gn([tt.common,tt.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Gn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Gn([tt.sprite,tt.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:Gn([tt.common,tt.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:Gn([tt.lights,tt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Li.physical={uniforms:Gn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const ha={r:0,b:0,g:0},Ls=new bi,Wg=new ot;function Xg(i,e,t,n,o,s,r){const a=new ft(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function g(y){let b=!1;const T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,b){const T=m(b);T&&(T.isCubeTexture||T.mapping===ja)?(h===void 0&&(h=new Jt(new Ro(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:_o(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),Ls.copy(b.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Ls)),h.material.toneMapped=Ut.getTransfer(T.colorSpace)!==$t,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Jt(new Co(2,2),new Vt({name:"BackgroundMaterial",uniforms:_o(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(T.colorSpace)!==$t,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(ha,$f(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,b,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:x,dispose:_}}function qg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(v,S,E,C,L){let D=!1;const z=u(C,E,S);s!==z&&(s=z,c(s.object)),D=d(v,C,E,L),D&&m(v,C,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,b(v,S,E,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,S,E){const C=E.wireframe===!0;let L=n[v.id];L===void 0&&(L={},n[v.id]=L);let D=L[S.id];D===void 0&&(D={},L[S.id]=D);let z=D[C];return z===void 0&&(z=f(l()),D[C]=z),z}function f(v){const S=[],E=[],C=[];for(let L=0;L<t;L++)S[L]=0,E[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:E,attributeDivisors:C,object:v,attributes:{},index:null}}function d(v,S,E,C){const L=s.attributes,D=S.attributes;let z=0;const H=E.getAttributes();for(const V in H)if(H[V].location>=0){const O=L[V];let se=D[V];if(se===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),O===void 0||O.attribute!==se||se&&O.data!==se.data)return!0;z++}return s.attributesNum!==z||s.index!==C}function m(v,S,E,C){const L={},D=S.attributes;let z=0;const H=E.getAttributes();for(const V in H)if(H[V].location>=0){let O=D[V];O===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(O=v.instanceColor));const se={};se.attribute=O,O&&O.data&&(se.data=O.data),L[V]=se,z++}s.attributes=L,s.attributesNum=z,s.index=C}function g(){const v=s.newAttributes;for(let S=0,E=v.length;S<E;S++)v[S]=0}function x(v){p(v,0)}function p(v,S){const E=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;E[v]=1,C[v]===0&&(i.enableVertexAttribArray(v),C[v]=1),L[v]!==S&&(i.vertexAttribDivisor(v,S),L[v]=S)}function _(){const v=s.newAttributes,S=s.enabledAttributes;for(let E=0,C=S.length;E<C;E++)S[E]!==v[E]&&(i.disableVertexAttribArray(E),S[E]=0)}function y(v,S,E,C,L,D,z){z===!0?i.vertexAttribIPointer(v,S,E,L,D):i.vertexAttribPointer(v,S,E,C,L,D)}function b(v,S,E,C){g();const L=C.attributes,D=E.getAttributes(),z=S.defaultAttributeValues;for(const H in D){const V=D[H];if(V.location>=0){let X=L[H];if(X===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const O=X.normalized,se=X.itemSize,J=e.get(X);if(J===void 0)continue;const ee=J.buffer,le=J.type,Q=J.bytesPerElement,q=le===i.INT||le===i.UNSIGNED_INT||X.gpuType===sh;if(X.isInterleavedBufferAttribute){const re=X.data,ce=re.stride,ve=X.offset;if(re.isInstancedInterleavedBuffer){for(let N=0;N<V.locationSize;N++)p(V.location+N,re.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let N=0;N<V.locationSize;N++)x(V.location+N);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let N=0;N<V.locationSize;N++)y(V.location+N,se/V.locationSize,le,O,ce*Q,(ve+se/V.locationSize*N)*Q,q)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)p(V.location+re,X.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<V.locationSize;re++)x(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let re=0;re<V.locationSize;re++)y(V.location+re,se/V.locationSize,le,O,se*Q,se/V.locationSize*re*Q,q)}}else if(z!==void 0){const O=z[H];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(V.location,O);break;case 3:i.vertexAttrib3fv(V.location,O);break;case 4:i.vertexAttrib4fv(V.location,O);break;default:i.vertexAttrib1fv(V.location,O)}}}}_()}function T(){R();for(const v in n){const S=n[v];for(const E in S){const C=S[E];for(const L in C)h(C[L].object),delete C[L];delete S[E]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const S=n[v.id];for(const E in S){const C=S[E];for(const L in C)h(C[L].object),delete C[L];delete S[E]}delete n[v.id]}function A(v){for(const S in n){const E=n[S];if(E[v.id]===void 0)continue;const C=E[v.id];for(const L in C)h(C[L].object),delete C[L];delete E[v.id]}}function R(){M(),r=!0,s!==o&&(s=o,c(s.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function jg(i,e,t){let n;function o(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];t.update(m,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yg(i,e,t,n){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:T,maxSamples:w}}function $g(i){const e=this;let t=null,n=0,o=!1,s=!1;const r=new zs,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||o;return o=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!o||m===null||m.length===0||s&&!x)s?h(null):c();else{const _=s?0:n,y=_*4;let b=p.clippingState||null;l.value=b,b=h(m,f,y,d);for(let T=0;T!==y;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const g=u!==null?u.length:0;let x=null;if(g!==0){if(x=l.value,m!==!0||x===null){const p=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,b=d;y!==g;++y,b+=4)r.copy(u[y]).applyMatrix4(_,a),r.normal.toArray(x,b),x[b+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function Zg(i){let e=new WeakMap;function t(r,a){return a===sl?r.mapping=xo:a===ol&&(r.mapping=go),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===sl||a===ol)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Jf(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",o),t(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ws=4,Fu=[.125,.215,.35,.446,.526,.582],Ns=20,Kg=256,Wo=new wi,ku=new ft;let Fc=null,kc=0,Oc=0,Bc=!1;const Jg=new te;class Ou{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,o=100,s={}){const{size:r=256,position:a=Jg}=s;Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fc,kc,Oc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:pn,format:Xn,colorSpace:kn,depthBuffer:!1},o=Bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Qg(s)),this._blurMaterial=t2(s,e,t),this._ggxMaterial=e2(s,e,t)}return o}_compileMaterial(e){const t=new Jt(new Ft,e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,o,s){const l=new Jn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=Ts,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new Ro,new _s({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,x=g.material;let p=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(ku),p=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const T=this._cubeSize;so(o,b*T,y>2?T:0,T,T),u.setRenderTarget(o),p&&u.render(g,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,o=e.mapping===xo||e.mapping===go;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());const s=o?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;so(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Wo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let s=1;s<o;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const o=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-ws?n-m+ws:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,so(s,x,p,3*g,2*g),o.setRenderTarget(s),o.render(a,Wo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-n,so(e,x,p,3*g,2*g),o.setRenderTarget(e),o.render(a,Wo)}_blur(e,t,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,o,"latitudinal",s),this._halfBlur(r,e,n,n,o,"longitudinal",s)}_halfBlur(e,t,n,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Rt("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[o];u.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):Ns;x>Ns&&ct(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ns}`);const p=[];let _=0;for(let A=0;A<Ns;++A){const R=A/g,M=Math.exp(-R*R/2);p.push(M),A===0?_+=M:A<x&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const b=this._sizeLods[o],T=3*b*(o>y-ws?o-y+ws:0),w=4*(this._cubeSize-b);so(t,T,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Wo)}}function Qg(i){const e=[],t=[],n=[];let o=i;const s=i-ws+1+Fu.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-ws?l=Fu[r-i+ws-1]:r===0&&(l=0),t.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*d),y=new Float32Array(x*m*d),b=new Float32Array(p*m*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,R=w>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(M,g*m*w),y.set(f,x*m*w);const v=[w,w,w,w,w,w];b.set(v,p*m*w)}const T=new Ft;T.setAttribute("position",new Ht(_,g)),T.setAttribute("uv",new Ht(y,x)),T.setAttribute("faceIndex",new Ht(b,p)),n.push(new Jt(T,null)),o>ws&&o--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bu(i,e,t){const n=new hn(i,e,t);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,o){i.viewport.set(e,t,n,o),i.scissor.set(e,t,n,o)}function e2(i,e,t){return new Vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Kg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function t2(i,e,t){const n=new Float32Array(Ns),o=new te(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Vu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Hu(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function n2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===sl||l===ol,h=l===xo||l===go;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ou(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&o(d)?(t===null&&(t=new Ou(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function i2(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const o=i.getExtension(n);return e[n]=o,o}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const o=t(n);return o===null&&yr("WebGLRenderer: "+n+" extension not supported."),o}}}function s2(i,e,t,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let g=0;if(d!==null){const _=d.array;g=d.version;for(let y=0,b=_.length;y<b;y+=3){const T=_[y+0],w=_[y+1],A=_[y+2];f.push(T,w,w,A,A,T)}}else if(m!==void 0){const _=m.array;g=m.version;for(let y=0,b=_.length/3-1;y<b;y+=3){const T=y+0,w=y+1,A=y+2;f.push(T,w,w,A,A,T)}}else return;const x=new(Wf(f)?Yf:jf)(f,1);x.version=g;const p=s.get(u);p&&e.remove(p),s.set(u,x)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o2(i,e,t){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*r),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*r,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*g[_];t.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r2(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Rt("WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:n}}function a2(i,e,t){const n=new WeakMap,o=new Bt;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*T*4*u),A=new Xf(w,b,T,u);A.type=In,A.needsUpdate=!0;const R=y*4;for(let v=0;v<u;v++){const S=x[v],E=p[v],C=_[v],L=b*T*4*v;for(let D=0;D<S.count;D++){const z=D*R;d===!0&&(o.fromBufferAttribute(S,D),w[L+z+0]=o.x,w[L+z+1]=o.y,w[L+z+2]=o.z,w[L+z+3]=0),m===!0&&(o.fromBufferAttribute(E,D),w[L+z+4]=o.x,w[L+z+5]=o.y,w[L+z+6]=o.z,w[L+z+7]=0),g===!0&&(o.fromBufferAttribute(C,D),w[L+z+8]=o.x,w[L+z+9]=o.y,w[L+z+10]=o.z,w[L+z+11]=C.itemSize===4?o.w:1)}}f={count:u,texture:A,size:new Ge(b,T)},n.set(a,f),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function c2(i,e,t,n){let o=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(o.get(u)!==c&&(e.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const A0=new yn,Gu=new vh(1,1),R0=new Xf,C0=new fh,P0=new Kf,Wu=[],Xu=[],qu=new Float32Array(16),ju=new Float32Array(9),Yu=new Float32Array(4);function Io(i,e,t){const n=i[0];if(n<=0||n>0)return i;const o=e*t;let s=Wu[o];if(s===void 0&&(s=new Float32Array(o),Wu[o]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(s,a)}return s}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function l2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function h2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function d2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),wn(t,n)}}function p2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;ju.set(n),i.uniformMatrix3fv(this.addr,!1,ju),wn(t,n)}}function m2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),wn(t,n)}}function x2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function g2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function v2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function y2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function _2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function b2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function w2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function M2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function S2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=lh,s=Gu):s=A0,t.setTexture2D(e||s,o)}function T2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture3D(e||C0,o)}function E2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTextureCube(e||P0,o)}function A2(i,e,t){const n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture2DArray(e||R0,o)}function R2(i){switch(i){case 5126:return l2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return x2;case 35667:case 35671:return g2;case 35668:case 35672:return v2;case 35669:case 35673:return y2;case 5125:return _2;case 36294:return b2;case 36295:return w2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(i,e){i.uniform1fv(this.addr,e)}function P2(i,e){const t=Io(e,this.size,2);i.uniform2fv(this.addr,t)}function L2(i,e){const t=Io(e,this.size,3);i.uniform3fv(this.addr,t)}function I2(i,e){const t=Io(e,this.size,4);i.uniform4fv(this.addr,t)}function D2(i,e){const t=Io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z2(i,e){const t=Io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function U2(i,e){const t=Io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N2(i,e){i.uniform1iv(this.addr,e)}function F2(i,e){i.uniform2iv(this.addr,e)}function k2(i,e){i.uniform3iv(this.addr,e)}function O2(i,e){i.uniform4iv(this.addr,e)}function B2(i,e){i.uniform1uiv(this.addr,e)}function V2(i,e){i.uniform2uiv(this.addr,e)}function H2(i,e){i.uniform3uiv(this.addr,e)}function G2(i,e){i.uniform4uiv(this.addr,e)}function W2(i,e,t){const n=this.cache,o=e.length,s=Ja(t,o);bn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let r=0;r!==o;++r)t.setTexture2D(e[r]||A0,s[r])}function X2(i,e,t){const n=this.cache,o=e.length,s=Ja(t,o);bn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||C0,s[r])}function q2(i,e,t){const n=this.cache,o=e.length,s=Ja(t,o);bn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let r=0;r!==o;++r)t.setTextureCube(e[r]||P0,s[r])}function j2(i,e,t){const n=this.cache,o=e.length,s=Ja(t,o);bn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||R0,s[r])}function Y2(i){switch(i){case 5126:return C2;case 35664:return P2;case 35665:return L2;case 35666:return I2;case 35674:return D2;case 35675:return z2;case 35676:return U2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return k2;case 35669:case 35673:return O2;case 5125:return B2;case 36294:return V2;case 36295:return H2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return j2}}class $2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R2(t.type)}}class Z2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y2(t.type)}}class K2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],n)}}}const Vc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function J2(i,e,t){const n=i.name,o=n.length;for(Vc.lastIndex=0;;){const s=Vc.exec(n),r=Vc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){$u(t,c===void 0?new $2(a,i,e):new Z2(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new K2(a),$u(t,u)),t=u}}}class Ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=e.getActiveUniform(t,o),r=e.getUniformLocation(t,s.name);J2(s,r,this)}}setValue(e,t,n,o){const s=this.map[t];s!==void 0&&s.setValue(e,n,o)}setOptional(e,t,n){const o=t[n];o!==void 0&&this.setValue(e,n,o)}static upload(e,t,n,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const n=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&n.push(r)}return n}}function Zu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Q2=37297;let e3=0;function t3(i,e){const t=i.split(`
`),n=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Ku=new bt;function n3(i){Ut._getMatrix(Ku,Ut.workingColorSpace,i);const e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t3(i.getShaderSource(e),a)}else return s}function i3(i,e){const t=n3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s3(i,e){let t;switch(e){case Ld:t="Linear";break;case Id:t="Reinhard";break;case Dd:t="Cineon";break;case zd:t="ACESFilmic";break;case Nd:t="AgX";break;case Fd:t="Neutral";break;case Ud:t="Custom";break;default:ct("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ua=new te;function o3(){Ut.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function a3(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c3(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(e,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Qo(i){return i!==""}function Qu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(l3,u3)}const h3=new Map;function u3(i,e){let t=At[e];if(t===void 0){const n=h3.get(e);if(n!==void 0)t=At[n],ct('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}const f3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(f3,d3)}function d3(i,e,t,n){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function p3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===If?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function m3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xo:case go:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x3(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function g3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Df:e="ENVMAP_BLENDING_MULTIPLY";break;case Cd:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function v3(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function y3(i,e,t,n){const o=i.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=p3(t),c=m3(t),h=x3(t),u=g3(t),f=v3(t),d=r3(t),m=a3(s),g=o.createProgram();let x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(x=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?At.tonemapping_pars_fragment:"",t.toneMapping!==Ts?s3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,i3("linearToOutputTexel",t.outputColorSpace),o3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),r=Vl(r),r=Qu(r,t),r=ef(r,t),a=Vl(a),a=Qu(a,t),a=ef(a,t),r=tf(r),a=tf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+x+r,b=_+p+a,T=Zu(o,o.VERTEX_SHADER,y),w=Zu(o,o.FRAGMENT_SHADER,b);o.attachShader(g,T),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function A(S){if(i.debug.checkShaderErrors){const E=o.getProgramInfoLog(g)||"",C=o.getShaderInfoLog(T)||"",L=o.getShaderInfoLog(w)||"",D=E.trim(),z=C.trim(),H=L.trim();let V=!0,X=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,g,T,w);else{const O=Ju(o,T,"vertex"),se=Ju(o,w,"fragment");Rt("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+O+`
`+se)}else D!==""?ct("WebGLProgram: Program Info Log:",D):(z===""||H==="")&&(X=!1);X&&(S.diagnostics={runnable:V,programLog:D,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:p}})}o.deleteShader(T),o.deleteShader(w),R=new Ta(o,g),M=c3(o,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=o.getProgramParameter(g,Q2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let _3=0;class b3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new w3(e),t.set(e,n)),n}}class w3{constructor(e){this.id=_3++,this.code=e,this.usedTimes=0}}function M3(i,e,t,n,o,s,r){const a=new dh,l=new b3,c=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,v,S,E,C){const L=E.fog,D=C.geometry,z=M.isMeshStandardMaterial?E.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),V=H&&H.mapping===ja?H.image.height:null,X=m[M.type];M.precision!==null&&(d=o.getMaxPrecision(M.precision),d!==M.precision&&ct("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=O!==void 0?O.length:0;let J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let ee,le,Q,q;if(X){const nt=Li[X];ee=nt.vertexShader,le=nt.fragmentShader}else ee=M.vertexShader,le=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);const re=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ve=C.isInstancedMesh===!0,N=C.isBatchedMesh===!0,G=!!M.map,B=!!M.matcap,Z=!!H,W=!!M.aoMap,U=!!M.lightMap,he=!!M.bumpMap,pe=!!M.normalMap,ge=!!M.displacementMap,fe=!!M.emissiveMap,j=!!M.metalnessMap,ne=!!M.roughnessMap,ue=M.anisotropy>0,I=M.clearcoat>0,P=M.dispersion>0,$=M.iridescence>0,ie=M.sheen>0,xe=M.transmission>0,Y=ue&&!!M.anisotropyMap,we=I&&!!M.clearcoatMap,Me=I&&!!M.clearcoatNormalMap,De=I&&!!M.clearcoatRoughnessMap,Se=$&&!!M.iridescenceMap,Pe=$&&!!M.iridescenceThicknessMap,Re=ie&&!!M.sheenColorMap,Oe=ie&&!!M.sheenRoughnessMap,Te=!!M.specularMap,de=!!M.specularColorMap,Xe=!!M.specularIntensityMap,K=xe&&!!M.transmissionMap,ze=xe&&!!M.thicknessMap,Le=!!M.gradientMap,Ue=!!M.alphaMap,Ce=M.alphaTest>0,be=!!M.alphaHash,Fe=!!M.extensions;let He=Ts;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(He=i.toneMapping);const Qe={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:le,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:N,batchingColor:N&&C._colorsTexture!==null,instancing:ve,instancingColor:ve&&C.instanceColor!==null,instancingMorph:ve&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:kn,alphaToCoverage:!!M.alphaToCoverage,map:G,matcap:B,envMap:Z,envMapMode:Z&&H.mapping,envMapCubeUVHeight:V,aoMap:W,lightMap:U,bumpMap:he,normalMap:pe,displacementMap:f&&ge,emissiveMap:fe,normalMapObjectSpace:pe&&M.normalMapType===Gd,normalMapTangentSpace:pe&&M.normalMapType===Gf,metalnessMap:j,roughnessMap:ne,anisotropy:ue,anisotropyMap:Y,clearcoat:I,clearcoatMap:we,clearcoatNormalMap:Me,clearcoatRoughnessMap:De,dispersion:P,iridescence:$,iridescenceMap:Se,iridescenceThicknessMap:Pe,sheen:ie,sheenColorMap:Re,sheenRoughnessMap:Oe,specularMap:Te,specularColorMap:de,specularIntensityMap:Xe,transmission:xe,transmissionMap:K,thicknessMap:ze,gradientMap:Le,opaque:M.transparent===!1&&M.blending===ho&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Ce,alphaHash:be,combine:M.combine,mapUv:G&&g(M.map.channel),aoMapUv:W&&g(M.aoMap.channel),lightMapUv:U&&g(M.lightMap.channel),bumpMapUv:he&&g(M.bumpMap.channel),normalMapUv:pe&&g(M.normalMap.channel),displacementMapUv:ge&&g(M.displacementMap.channel),emissiveMapUv:fe&&g(M.emissiveMap.channel),metalnessMapUv:j&&g(M.metalnessMap.channel),roughnessMapUv:ne&&g(M.roughnessMap.channel),anisotropyMapUv:Y&&g(M.anisotropyMap.channel),clearcoatMapUv:we&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(M.sheenRoughnessMap.channel),specularMapUv:Te&&g(M.specularMap.channel),specularColorMapUv:de&&g(M.specularColorMap.channel),specularIntensityMapUv:Xe&&g(M.specularIntensityMap.channel),transmissionMapUv:K&&g(M.transmissionMap.channel),thicknessMapUv:ze&&g(M.thicknessMap.channel),alphaMapUv:Ue&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pe||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(G||Ue),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:C.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:G&&M.map.isVideoTexture===!0&&Ut.getTransfer(M.map.colorSpace)===$t,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(M.emissiveMap.colorSpace)===$t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const S in M.defines)v.push(S),v.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(_(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){const v=m[M.type];let S;if(v){const E=Li[v];S=Fp.clone(E.uniforms)}else S=M.uniforms;return S}function T(M,v){let S;for(let E=0,C=h.length;E<C;E++){const L=h[E];if(L.cacheKey===v){S=L,++S.usedTimes;break}}return S===void 0&&(S=new y3(i,v,M,s),h.push(S)),S}function w(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function S3(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:o,dispose:s}}function T3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){const i=[];let e=0;const t=[],n=[],o=[];function s(){e=0,t.length=0,n.length=0,o.length=0}function r(u,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function a(u,f,d,m,g,x){const p=r(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?o.push(p):t.push(p)}function l(u,f,d,m,g,x){const p=r(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?o.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||T3),n.length>1&&n.sort(f||sf),o.length>1&&o.sort(f||sf)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:h,sort:c}}function E3(){let i=new WeakMap;function e(n,o){const s=i.get(n);let r;return s===void 0?(r=new of,i.set(n,[r])):o>=s.length?(r=new of,s.push(r)):r=s[o],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function A3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new ft};break;case"SpotLight":t={position:new te,direction:new te,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function R3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let C3=0;function P3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L3(i){const e=new A3,t=R3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new te);const o=new te,s=new ot,r=new ot;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,_=0,y=0,b=0,T=0,w=0,A=0;c.sort(P3);for(let M=0,v=c.length;M<v;M++){const S=c[M],E=S.color,C=S.intensity,L=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=E.r*C,u+=E.g*C,f+=E.b*C;else if(S.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(S.sh.coefficients[z],C);A++}else if(S.isDirectionalLight){const z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const H=S.shadow,V=t.get(S);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=S.shadow.matrix,_++}n.directional[d]=z,d++}else if(S.isSpotLight){const z=e.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(E).multiplyScalar(C),z.distance=L,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,n.spot[g]=z;const H=S.shadow;if(S.map&&(n.spotLightMap[T]=S.map,T++,H.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[g]=H.matrix,S.castShadow){const V=t.get(S);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=D,b++}g++}else if(S.isRectAreaLight){const z=e.get(S);z.color.copy(E).multiplyScalar(C),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),n.rectArea[x]=z,x++}else if(S.isPointLight){const z=e.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),z.distance=S.distance,z.decay=S.decay,S.castShadow){const H=S.shadow,V=t.get(S);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=S.shadow.matrix,y++}n.point[m]=z,m++}else if(S.isHemisphereLight){const z=e.get(S);z.skyColor.copy(S.color).multiplyScalar(C),z.groundColor.copy(S.groundColor).multiplyScalar(C),n.hemi[p]=z,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=tt.LTC_FLOAT_1,n.rectAreaLTC2=tt.LTC_FLOAT_2):(n.rectAreaLTC1=tt.LTC_HALF_1,n.rectAreaLTC2=tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==b||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=b,R.numSpotMaps=T,R.numLightProbes=A,n.version=C3++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0;const x=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(x),u++}else if(y.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),r.identity(),s.copy(y.matrixWorld),s.premultiply(x),r.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function rf(i){const e=new L3(i),t=[],n=[];function o(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function I3(i){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new rf(i),e.set(o,[a])):s>=r.length?(a=new rf(i),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const D3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z3=`uniform sampler2D shadow_pass;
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
}`;function U3(i,e,t){let n=new xh;const o=new Ge,s=new Ge,r=new Bt,a=new Pm({depthPacking:Hd}),l=new Lm,c={},h=t.maxTextureSize,u={[as]:ei,[ei]:as,[dn]:dn},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:D3,fragmentShader:z3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Jt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let p=this.type;this.render=function(w,A,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),E=i.state;E.setBlending(os),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const C=p!==$i&&this.type===$i,L=p===$i&&this.type!==$i;for(let D=0,z=w.length;D<z;D++){const H=w[D],V=H.shadow;if(V===void 0){ct("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const X=V.getFrameExtents();if(o.multiply(X),s.copy(V.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/X.x),o.x=s.x*X.x,V.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/X.y),o.y=s.y*X.y,V.mapSize.y=s.y)),V.map===null||C===!0||L===!0){const se=this.type!==$i?{minFilter:Xt,magFilter:Xt}:{};V.map!==null&&V.map.dispose(),V.map=new hn(o.x,o.y,se),V.map.texture.name=H.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const O=V.getViewportCount();for(let se=0;se<O;se++){const J=V.getViewport(se);r.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),E.viewport(r),V.updateMatrices(H,se),n=V.getFrustum(),b(A,R,V.camera,H,this.type)}V.isPointLightShadow!==!0&&this.type===$i&&_(V,R),V.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(M,v,S)};function _(w,A){const R=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hn(o.x,o.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,d,g,null)}function y(w,A,R,M){let v=null;const S=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const E=v.uuid,C=A.uuid;let L=c[E];L===void 0&&(L={},c[E]=L);let D=L[C];D===void 0&&(D=v.clone(),L[C]=D,A.addEventListener("dispose",T)),v=D}if(v.visible=A.visible,v.wireframe=A.wireframe,M===$i?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const E=i.properties.get(v);E.light=R}return v}function b(w,A,R,M,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===$i)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const C=e.update(w),L=w.material;if(Array.isArray(L)){const D=C.groups;for(let z=0,H=D.length;z<H;z++){const V=D[z],X=L[V.materialIndex];if(X&&X.visible){const O=y(w,X,M,v);w.onBeforeShadow(i,w,A,R,C,O,V),i.renderBufferDirect(R,null,C,O,w,V),w.onAfterShadow(i,w,A,R,C,O,V)}}}else if(L.visible){const D=y(w,L,M,v);w.onBeforeShadow(i,w,A,R,C,D,null),i.renderBufferDirect(R,null,C,D,w,null),w.onAfterShadow(i,w,A,R,C,D,null)}}const E=w.children;for(let C=0,L=E.length;C<L;C++)b(E[C],A,R,M,v)}function T(w){w.target.removeEventListener("dispose",T);for(const R in c){const M=c[R],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const N3={[Kc]:Jc,[Qc]:nl,[el]:il,[mo]:tl,[Jc]:Kc,[nl]:Qc,[il]:el,[tl]:mo};function F3(i,e){function t(){let K=!1;const ze=new Bt;let Le=null;const Ue=new Bt(0,0,0,0);return{setMask:function(Ce){Le!==Ce&&!K&&(i.colorMask(Ce,Ce,Ce,Ce),Le=Ce)},setLocked:function(Ce){K=Ce},setClear:function(Ce,be,Fe,He,Qe){Qe===!0&&(Ce*=He,be*=He,Fe*=He),ze.set(Ce,be,Fe,He),Ue.equals(ze)===!1&&(i.clearColor(Ce,be,Fe,He),Ue.copy(ze))},reset:function(){K=!1,Le=null,Ue.set(-1,0,0,0)}}}function n(){let K=!1,ze=!1,Le=null,Ue=null,Ce=null;return{setReversed:function(be){if(ze!==be){const Fe=e.get("EXT_clip_control");be?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ze=be;const He=Ce;Ce=null,this.setClear(He)}},getReversed:function(){return ze},setTest:function(be){be?re(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(be){Le!==be&&!K&&(i.depthMask(be),Le=be)},setFunc:function(be){if(ze&&(be=N3[be]),Ue!==be){switch(be){case Kc:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=be}},setLocked:function(be){K=be},setClear:function(be){Ce!==be&&(ze&&(be=1-be),i.clearDepth(be),Ce=be)},reset:function(){K=!1,Le=null,Ue=null,Ce=null,ze=!1}}}function o(){let K=!1,ze=null,Le=null,Ue=null,Ce=null,be=null,Fe=null,He=null,Qe=null;return{setTest:function(nt){K||(nt?re(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(nt){ze!==nt&&!K&&(i.stencilMask(nt),ze=nt)},setFunc:function(nt,ut,Lt){(Le!==nt||Ue!==ut||Ce!==Lt)&&(i.stencilFunc(nt,ut,Lt),Le=nt,Ue=ut,Ce=Lt)},setOp:function(nt,ut,Lt){(be!==nt||Fe!==ut||He!==Lt)&&(i.stencilOp(nt,ut,Lt),be=nt,Fe=ut,He=Lt)},setLocked:function(nt){K=nt},setClear:function(nt){Qe!==nt&&(i.clearStencil(nt),Qe=nt)},reset:function(){K=!1,ze=null,Le=null,Ue=null,Ce=null,be=null,Fe=null,He=null,Qe=null}}}const s=new t,r=new n,a=new o,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,b=null,T=null,w=null,A=new ft(0,0,0),R=0,M=!1,v=null,S=null,E=null,C=null,L=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=H>=2);let X=null,O={};const se=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ee=new Bt().fromArray(se),le=new Bt().fromArray(J);function Q(K,ze,Le,Ue){const Ce=new Uint8Array(4),be=i.createTexture();i.bindTexture(K,be),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Le;Fe++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ze+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return be}const q={};q[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),re(i.DEPTH_TEST),r.setFunc(mo),he(!1),pe(kh),re(i.CULL_FACE),W(os);function re(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function ce(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function ve(K,ze){return u[K]!==ze?(i.bindFramebuffer(K,ze),u[K]=ze,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function N(K,ze){let Le=d,Ue=!1;if(K){Le=f.get(ze),Le===void 0&&(Le=[],f.set(ze,Le));const Ce=K.textures;if(Le.length!==Ce.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Fe=Ce.length;be<Fe;be++)Le[be]=i.COLOR_ATTACHMENT0+be;Le.length=Ce.length,Ue=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Le)}function G(K){return m!==K?(i.useProgram(K),m=K,!0):!1}const B={[vs]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};B[md]=i.MIN,B[xd]=i.MAX;const Z={[gd]:i.ZERO,[ks]:i.ONE,[vd]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function W(K,ze,Le,Ue,Ce,be,Fe,He,Qe,nt){if(K===os){g===!0&&(ce(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),K!==qa){if(K!==x||nt!==M){if((p!==vs||b!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,b=vs),nt)switch(K){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",K);break}else switch(K){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",K);break}_=null,y=null,T=null,w=null,A.set(0,0,0),R=0,x=K,M=nt}return}Ce=Ce||ze,be=be||Le,Fe=Fe||Ue,(ze!==p||Ce!==b)&&(i.blendEquationSeparate(B[ze],B[Ce]),p=ze,b=Ce),(Le!==_||Ue!==y||be!==T||Fe!==w)&&(i.blendFuncSeparate(Z[Le],Z[Ue],Z[be],Z[Fe]),_=Le,y=Ue,T=be,w=Fe),(He.equals(A)===!1||Qe!==R)&&(i.blendColor(He.r,He.g,He.b,Qe),A.copy(He),R=Qe),x=K,M=!1}function U(K,ze){K.side===dn?ce(i.CULL_FACE):re(i.CULL_FACE);let Le=K.side===ei;ze&&(Le=!Le),he(Le),K.blending===ho&&K.transparent===!1?W(os):W(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),r.setFunc(K.depthFunc),r.setTest(K.depthTest),r.setMask(K.depthWrite),s.setMask(K.colorWrite);const Ue=K.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),fe(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(K){v!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),v=K)}function pe(K){K!==hd?(re(i.CULL_FACE),K!==S&&(K===kh?i.cullFace(i.BACK):K===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),S=K}function ge(K){K!==E&&(z&&i.lineWidth(K),E=K)}function fe(K,ze,Le){K?(re(i.POLYGON_OFFSET_FILL),(C!==ze||L!==Le)&&(i.polygonOffset(ze,Le),C=ze,L=Le)):ce(i.POLYGON_OFFSET_FILL)}function j(K){K?re(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function ne(K){K===void 0&&(K=i.TEXTURE0+D-1),X!==K&&(i.activeTexture(K),X=K)}function ue(K,ze,Le){Le===void 0&&(X===null?Le=i.TEXTURE0+D-1:Le=X);let Ue=O[Le];Ue===void 0&&(Ue={type:void 0,texture:void 0},O[Le]=Ue),(Ue.type!==K||Ue.texture!==ze)&&(X!==Le&&(i.activeTexture(Le),X=Le),i.bindTexture(K,ze||q[K]),Ue.type=K,Ue.texture=ze)}function I(){const K=O[X];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(K){K("WebGLState:",K)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(K){K("WebGLState:",K)}}function ie(){try{i.texSubImage2D(...arguments)}catch(K){K("WebGLState:",K)}}function xe(){try{i.texSubImage3D(...arguments)}catch(K){K("WebGLState:",K)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(K){K("WebGLState:",K)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(K){K("WebGLState:",K)}}function Me(){try{i.texStorage2D(...arguments)}catch(K){K("WebGLState:",K)}}function De(){try{i.texStorage3D(...arguments)}catch(K){K("WebGLState:",K)}}function Se(){try{i.texImage2D(...arguments)}catch(K){K("WebGLState:",K)}}function Pe(){try{i.texImage3D(...arguments)}catch(K){K("WebGLState:",K)}}function Re(K){ee.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),ee.copy(K))}function Oe(K){le.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),le.copy(K))}function Te(K,ze){let Le=c.get(ze);Le===void 0&&(Le=new WeakMap,c.set(ze,Le));let Ue=Le.get(K);Ue===void 0&&(Ue=i.getUniformBlockIndex(ze,K.name),Le.set(K,Ue))}function de(K,ze){const Ue=c.get(ze).get(K);l.get(ze)!==Ue&&(i.uniformBlockBinding(ze,Ue,K.__bindingPointIndex),l.set(ze,Ue))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,O={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,b=null,T=null,w=null,A=new ft(0,0,0),R=0,M=!1,v=null,S=null,E=null,C=null,L=null,ee.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:re,disable:ce,bindFramebuffer:ve,drawBuffers:N,useProgram:G,setBlending:W,setMaterial:U,setFlipSided:he,setCullFace:pe,setLineWidth:ge,setPolygonOffset:fe,setScissorTest:j,activeTexture:ne,bindTexture:ue,unbindTexture:I,compressedTexImage2D:P,compressedTexImage3D:$,texImage2D:Se,texImage3D:Pe,updateUBOMapping:Te,uniformBlockBinding:de,texStorage2D:Me,texStorage3D:De,texSubImage2D:ie,texSubImage3D:xe,compressedTexSubImage2D:Y,compressedTexSubImage3D:we,scissor:Re,viewport:Oe,reset:Xe}}function k3(i,e,t,n,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,P){return d?new OffscreenCanvas(I,P):vr("canvas")}function g(I,P,$){let ie=1;const xe=ue(I);if((xe.width>$||xe.height>$)&&(ie=$/Math.max(xe.width,xe.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Y=Math.floor(ie*xe.width),we=Math.floor(ie*xe.height);u===void 0&&(u=m(Y,we));const Me=P?m(Y,we):u;return Me.width=Y,Me.height=we,Me.getContext("2d").drawImage(I,0,0,Y,we),ct("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Y+"x"+we+")."),Me}else return"data"in I&&ct("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,P,$,ie,xe=!1){if(I!==null){if(i[I]!==void 0)return i[I];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=P;if(P===i.RED&&($===i.FLOAT&&(Y=i.R32F),$===i.HALF_FLOAT&&(Y=i.R16F),$===i.UNSIGNED_BYTE&&(Y=i.R8)),P===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Y=i.R8UI),$===i.UNSIGNED_SHORT&&(Y=i.R16UI),$===i.UNSIGNED_INT&&(Y=i.R32UI),$===i.BYTE&&(Y=i.R8I),$===i.SHORT&&(Y=i.R16I),$===i.INT&&(Y=i.R32I)),P===i.RG&&($===i.FLOAT&&(Y=i.RG32F),$===i.HALF_FLOAT&&(Y=i.RG16F),$===i.UNSIGNED_BYTE&&(Y=i.RG8)),P===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Y=i.RG8UI),$===i.UNSIGNED_SHORT&&(Y=i.RG16UI),$===i.UNSIGNED_INT&&(Y=i.RG32UI),$===i.BYTE&&(Y=i.RG8I),$===i.SHORT&&(Y=i.RG16I),$===i.INT&&(Y=i.RG32I)),P===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),$===i.UNSIGNED_INT&&(Y=i.RGB32UI),$===i.BYTE&&(Y=i.RGB8I),$===i.SHORT&&(Y=i.RGB16I),$===i.INT&&(Y=i.RGB32I)),P===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),$===i.UNSIGNED_INT&&(Y=i.RGBA32UI),$===i.BYTE&&(Y=i.RGBA8I),$===i.SHORT&&(Y=i.RGBA16I),$===i.INT&&(Y=i.RGBA32I)),P===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),P===i.RGBA){const we=xe?za:Ut.getTransfer(ie);$===i.FLOAT&&(Y=i.RGBA32F),$===i.HALF_FLOAT&&(Y=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Y=we===$t?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(I,P){let $;return I?P===null||P===cs||P===dr?$=i.DEPTH24_STENCIL8:P===In?$=i.DEPTH32F_STENCIL8:P===fr&&($=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===cs||P===dr?$=i.DEPTH_COMPONENT24:P===In?$=i.DEPTH_COMPONENT32F:P===fr&&($=i.DEPTH_COMPONENT16),$}function T(I,P){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xt&&I.minFilter!==Dt?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function w(I){const P=I.target;P.removeEventListener("dispose",w),R(P),P.isVideoTexture&&h.delete(P)}function A(I){const P=I.target;P.removeEventListener("dispose",A),v(P)}function R(I){const P=n.get(I);if(P.__webglInit===void 0)return;const $=I.source,ie=f.get($);if(ie){const xe=ie[P.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&M(I),Object.keys(ie).length===0&&f.delete($)}n.remove(I)}function M(I){const P=n.get(I);i.deleteTexture(P.__webglTexture);const $=I.source,ie=f.get($);delete ie[P.__cacheKey],r.memory.textures--}function v(I){const P=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(P.__webglFramebuffer[ie]))for(let xe=0;xe<P.__webglFramebuffer[ie].length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[ie][xe]);else i.deleteFramebuffer(P.__webglFramebuffer[ie]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ie])}else{if(Array.isArray(P.__webglFramebuffer))for(let ie=0;ie<P.__webglFramebuffer.length;ie++)i.deleteFramebuffer(P.__webglFramebuffer[ie]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ie=0;ie<P.__webglColorRenderbuffer.length;ie++)P.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ie]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const $=I.textures;for(let ie=0,xe=$.length;ie<xe;ie++){const Y=n.get($[ie]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove($[ie])}n.remove(I)}let S=0;function E(){S=0}function C(){const I=S;return I>=o.maxTextures&&ct("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),S+=1,I}function L(I){const P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function D(I,P){const $=n.get(I);if(I.isVideoTexture&&j(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){const ie=I.image;if(ie===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{q($,I,P);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+P)}function z(I,P){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){q($,I,P);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+P)}function H(I,P){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){q($,I,P);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+P)}function V(I,P){const $=n.get(I);if(I.version>0&&$.__version!==I.version){re($,I,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+P)}const X={[vo]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},O={[Xt]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},se={[Wd]:i.NEVER,[Zd]:i.ALWAYS,[Xd]:i.LESS,[lh]:i.LEQUAL,[qd]:i.EQUAL,[$d]:i.GEQUAL,[jd]:i.GREATER,[Yd]:i.NOTEQUAL};function J(I,P){if(P.type===In&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Dt||P.magFilter===_a||P.magFilter===Ko||P.magFilter===Fn||P.minFilter===Dt||P.minFilter===_a||P.minFilter===Ko||P.minFilter===Fn)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[P.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[P.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[P.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,O[P.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,O[P.minFilter]),P.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Xt||P.minFilter!==Ko&&P.minFilter!==Fn||P.type===In&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ee(I,P){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",w));const ie=P.source;let xe=f.get(ie);xe===void 0&&(xe={},f.set(ie,xe));const Y=L(P);if(Y!==I.__cacheKey){xe[Y]===void 0&&(xe[Y]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,$=!0),xe[Y].usedTimes++;const we=xe[I.__cacheKey];we!==void 0&&(xe[I.__cacheKey].usedTimes--,we.usedTimes===0&&M(P)),I.__cacheKey=Y,I.__webglTexture=xe[Y].texture}return $}function le(I,P,$){return Math.floor(Math.floor(I/$)/P)}function Q(I,P,$,ie){const Y=I.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,$,ie,P.data);else{Y.sort((Pe,Re)=>Pe.start-Re.start);let we=0;for(let Pe=1;Pe<Y.length;Pe++){const Re=Y[we],Oe=Y[Pe],Te=Re.start+Re.count,de=le(Oe.start,P.width,4),Xe=le(Re.start,P.width,4);Oe.start<=Te+1&&de===Xe&&le(Oe.start+Oe.count-1,P.width,4)===de?Re.count=Math.max(Re.count,Oe.start+Oe.count-Re.start):(++we,Y[we]=Oe)}Y.length=we+1;const Me=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Pe=0,Re=Y.length;Pe<Re;Pe++){const Oe=Y[Pe],Te=Math.floor(Oe.start/4),de=Math.ceil(Oe.count/4),Xe=Te%P.width,K=Math.floor(Te/P.width),ze=de,Le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,Xe,K,ze,Le,$,ie,P.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function q(I,P,$){let ie=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ie=i.TEXTURE_3D);const xe=ee(I,P),Y=P.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+$);const we=n.get(Y);if(Y.version!==we.__version||xe===!0){t.activeTexture(i.TEXTURE0+$);const Me=Ut.getPrimaries(Ut.workingColorSpace),De=P.colorSpace===ys?null:Ut.getPrimaries(P.colorSpace),Se=P.colorSpace===ys||Me===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Pe=g(P.image,!1,o.maxTextureSize);Pe=ne(P,Pe);const Re=s.convert(P.format,P.colorSpace),Oe=s.convert(P.type);let Te=y(P.internalFormat,Re,Oe,P.colorSpace,P.isVideoTexture);J(ie,P);let de;const Xe=P.mipmaps,K=P.isVideoTexture!==!0,ze=we.__version===void 0||xe===!0,Le=Y.dataReady,Ue=T(P,Pe);if(P.isDepthTexture)Te=b(P.format===mr,P.type),ze&&(K?t.texStorage2D(i.TEXTURE_2D,1,Te,Pe.width,Pe.height):t.texImage2D(i.TEXTURE_2D,0,Te,Pe.width,Pe.height,0,Re,Oe,null));else if(P.isDataTexture)if(Xe.length>0){K&&ze&&t.texStorage2D(i.TEXTURE_2D,Ue,Te,Xe[0].width,Xe[0].height);for(let Ce=0,be=Xe.length;Ce<be;Ce++)de=Xe[Ce],K?Le&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,de.width,de.height,Re,Oe,de.data):t.texImage2D(i.TEXTURE_2D,Ce,Te,de.width,de.height,0,Re,Oe,de.data);P.generateMipmaps=!1}else K?(ze&&t.texStorage2D(i.TEXTURE_2D,Ue,Te,Pe.width,Pe.height),Le&&Q(P,Pe,Re,Oe)):t.texImage2D(i.TEXTURE_2D,0,Te,Pe.width,Pe.height,0,Re,Oe,Pe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){K&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Te,Xe[0].width,Xe[0].height,Pe.depth);for(let Ce=0,be=Xe.length;Ce<be;Ce++)if(de=Xe[Ce],P.format!==Xn)if(Re!==null)if(K){if(Le)if(P.layerUpdates.size>0){const Fe=Nu(de.width,de.height,P.format,P.type);for(const He of P.layerUpdates){const Qe=de.data.subarray(He*Fe/de.data.BYTES_PER_ELEMENT,(He+1)*Fe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,He,de.width,de.height,1,Re,Qe)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,de.width,de.height,Pe.depth,Re,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,Te,de.width,de.height,Pe.depth,0,de.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,de.width,de.height,Pe.depth,Re,Oe,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,Te,de.width,de.height,Pe.depth,0,Re,Oe,de.data)}else{K&&ze&&t.texStorage2D(i.TEXTURE_2D,Ue,Te,Xe[0].width,Xe[0].height);for(let Ce=0,be=Xe.length;Ce<be;Ce++)de=Xe[Ce],P.format!==Xn?Re!==null?K?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,Te,de.width,de.height,0,de.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Le&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,de.width,de.height,Re,Oe,de.data):t.texImage2D(i.TEXTURE_2D,Ce,Te,de.width,de.height,0,Re,Oe,de.data)}else if(P.isDataArrayTexture)if(K){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Te,Pe.width,Pe.height,Pe.depth),Le)if(P.layerUpdates.size>0){const Ce=Nu(Pe.width,Pe.height,P.format,P.type);for(const be of P.layerUpdates){const Fe=Pe.data.subarray(be*Ce/Pe.data.BYTES_PER_ELEMENT,(be+1)*Ce/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Pe.width,Pe.height,1,Re,Oe,Fe)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,Re,Oe,Pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,Pe.width,Pe.height,Pe.depth,0,Re,Oe,Pe.data);else if(P.isData3DTexture)K?(ze&&t.texStorage3D(i.TEXTURE_3D,Ue,Te,Pe.width,Pe.height,Pe.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,Re,Oe,Pe.data)):t.texImage3D(i.TEXTURE_3D,0,Te,Pe.width,Pe.height,Pe.depth,0,Re,Oe,Pe.data);else if(P.isFramebufferTexture){if(ze)if(K)t.texStorage2D(i.TEXTURE_2D,Ue,Te,Pe.width,Pe.height);else{let Ce=Pe.width,be=Pe.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Te,Ce,be,0,Re,Oe,null),Ce>>=1,be>>=1}}else if(Xe.length>0){if(K&&ze){const Ce=ue(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Te,Ce.width,Ce.height)}for(let Ce=0,be=Xe.length;Ce<be;Ce++)de=Xe[Ce],K?Le&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Re,Oe,de):t.texImage2D(i.TEXTURE_2D,Ce,Te,Re,Oe,de);P.generateMipmaps=!1}else if(K){if(ze){const Ce=ue(Pe);t.texStorage2D(i.TEXTURE_2D,Ue,Te,Ce.width,Ce.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Oe,Pe)}else t.texImage2D(i.TEXTURE_2D,0,Te,Re,Oe,Pe);x(P)&&p(ie),we.__version=Y.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function re(I,P,$){if(P.image.length!==6)return;const ie=ee(I,P),xe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);const Y=n.get(xe);if(xe.version!==Y.__version||ie===!0){t.activeTexture(i.TEXTURE0+$);const we=Ut.getPrimaries(Ut.workingColorSpace),Me=P.colorSpace===ys?null:Ut.getPrimaries(P.colorSpace),De=P.colorSpace===ys||we===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Se=P.isCompressedTexture||P.image[0].isCompressedTexture,Pe=P.image[0]&&P.image[0].isDataTexture,Re=[];for(let be=0;be<6;be++)!Se&&!Pe?Re[be]=g(P.image[be],!0,o.maxCubemapSize):Re[be]=Pe?P.image[be].image:P.image[be],Re[be]=ne(P,Re[be]);const Oe=Re[0],Te=s.convert(P.format,P.colorSpace),de=s.convert(P.type),Xe=y(P.internalFormat,Te,de,P.colorSpace),K=P.isVideoTexture!==!0,ze=Y.__version===void 0||ie===!0,Le=xe.dataReady;let Ue=T(P,Oe);J(i.TEXTURE_CUBE_MAP,P);let Ce;if(Se){K&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Xe,Oe.width,Oe.height);for(let be=0;be<6;be++){Ce=Re[be].mipmaps;for(let Fe=0;Fe<Ce.length;Fe++){const He=Ce[Fe];P.format!==Xn?Te!==null?K?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe,0,0,He.width,He.height,Te,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe,Xe,He.width,He.height,0,He.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe,0,0,He.width,He.height,Te,de,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe,Xe,He.width,He.height,0,Te,de,He.data)}}}else{if(Ce=P.mipmaps,K&&ze){Ce.length>0&&Ue++;const be=ue(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Xe,be.width,be.height)}for(let be=0;be<6;be++)if(Pe){K?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Re[be].width,Re[be].height,Te,de,Re[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Xe,Re[be].width,Re[be].height,0,Te,de,Re[be].data);for(let Fe=0;Fe<Ce.length;Fe++){const Qe=Ce[Fe].image[be].image;K?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe+1,0,0,Qe.width,Qe.height,Te,de,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe+1,Xe,Qe.width,Qe.height,0,Te,de,Qe.data)}}else{K?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Te,de,Re[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Xe,Te,de,Re[be]);for(let Fe=0;Fe<Ce.length;Fe++){const He=Ce[Fe];K?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe+1,0,0,Te,de,He.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe+1,Xe,Te,de,He.image[be])}}}x(P)&&p(i.TEXTURE_CUBE_MAP),Y.__version=xe.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function ce(I,P,$,ie,xe,Y){const we=s.convert($.format,$.colorSpace),Me=s.convert($.type),De=y($.internalFormat,we,Me,$.colorSpace),Se=n.get(P),Pe=n.get($);if(Pe.__renderTarget=P,!Se.__hasExternalTextures){const Re=Math.max(1,P.width>>Y),Oe=Math.max(1,P.height>>Y);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Y,De,Re,Oe,P.depth,0,we,Me,null):t.texImage2D(xe,Y,De,Re,Oe,0,we,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,xe,Pe.__webglTexture,0,ge(P)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,xe,Pe.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,P,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),P.depthBuffer){const ie=P.depthTexture,xe=ie&&ie.isDepthTexture?ie.type:null,Y=b(P.stencilBuffer,xe),we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=ge(P);fe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Y,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Y,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Y,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,I)}else{const ie=P.textures;for(let xe=0;xe<ie.length;xe++){const Y=ie[xe],we=s.convert(Y.format,Y.colorSpace),Me=s.convert(Y.type),De=y(Y.internalFormat,we,Me,Y.colorSpace),Se=ge(P);$&&fe(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,De,P.width,P.height):fe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,De,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,De,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(P.depthTexture);ie.__renderTarget=P,(!ie.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),D(P.depthTexture,0);const xe=ie.__webglTexture,Y=ge(P);if(P.depthTexture.format===pr)fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(P.depthTexture.format===mr)fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function G(I){const P=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==I.depthTexture){const ie=I.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ie){const xe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ie.removeEventListener("dispose",xe)};ie.addEventListener("dispose",xe),P.__depthDisposeCallback=xe}P.__boundDepthTexture=ie}if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ie=I.texture.mipmaps;ie&&ie.length>0?N(P.__webglFramebuffer[0],I):N(P.__webglFramebuffer,I)}else if($){P.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ie]),P.__webglDepthbuffer[ie]===void 0)P.__webglDepthbuffer[ie]=i.createRenderbuffer(),ve(P.__webglDepthbuffer[ie],I,!1);else{const xe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=P.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Y)}}else{const ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ve(P.__webglDepthbuffer,I,!1);else{const xe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(I,P,$){const ie=n.get(I);P!==void 0&&ce(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&G(I)}function Z(I){const P=I.texture,$=n.get(I),ie=n.get(P);I.addEventListener("dispose",A);const xe=I.textures,Y=I.isWebGLCubeRenderTarget===!0,we=xe.length>1;if(we||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=P.version,r.memory.textures++),Y){$.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer[Me]=[];for(let De=0;De<P.mipmaps.length;De++)$.__webglFramebuffer[Me][De]=i.createFramebuffer()}else $.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer=[];for(let Me=0;Me<P.mipmaps.length;Me++)$.__webglFramebuffer[Me]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(we)for(let Me=0,De=xe.length;Me<De;Me++){const Se=n.get(xe[Me]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&fe(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Me=0;Me<xe.length;Me++){const De=xe[Me];$.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Me]);const Se=s.convert(De.format,De.colorSpace),Pe=s.convert(De.type),Re=y(De.internalFormat,Se,Pe,De.colorSpace,I.isXRRenderTarget===!0),Oe=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,$.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ve($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),J(i.TEXTURE_CUBE_MAP,P);for(let Me=0;Me<6;Me++)if(P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ce($.__webglFramebuffer[Me][De],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De);else ce($.__webglFramebuffer[Me],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);x(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Me=0,De=xe.length;Me<De;Me++){const Se=xe[Me],Pe=n.get(Se);let Re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,Pe.__webglTexture),J(Re,Se),ce($.__webglFramebuffer,I,Se,i.COLOR_ATTACHMENT0+Me,Re,0),x(Se)&&p(Re)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ie.__webglTexture),J(Me,P),P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ce($.__webglFramebuffer[De],I,P,i.COLOR_ATTACHMENT0,Me,De);else ce($.__webglFramebuffer,I,P,i.COLOR_ATTACHMENT0,Me,0);x(P)&&p(Me),t.unbindTexture()}I.depthBuffer&&G(I)}function W(I){const P=I.textures;for(let $=0,ie=P.length;$<ie;$++){const xe=P[$];if(x(xe)){const Y=_(I),we=n.get(xe).__webglTexture;t.bindTexture(Y,we),p(Y),t.unbindTexture()}}}const U=[],he=[];function pe(I){if(I.samples>0){if(fe(I)===!1){const P=I.textures,$=I.width,ie=I.height;let xe=i.COLOR_BUFFER_BIT;const Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(I),Me=P.length>1;if(Me)for(let Se=0;Se<P.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const De=I.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<P.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Pe=n.get(P[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,$,ie,0,0,$,ie,xe,i.NEAREST),l===!0&&(U.length=0,he.length=0,U.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(U.push(Y),he.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Se=0;Se<P.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Pe=n.get(P[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const P=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ge(I){return Math.min(o.maxSamples,I.samples)}function fe(I){const P=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function j(I){const P=r.render.frame;h.get(I)!==P&&(h.set(I,P),I.update())}function ne(I,P){const $=I.colorSpace,ie=I.format,xe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==kn&&$!==ys&&(Ut.getTransfer($)===$t?(ie!==Xn||xe!==Ui)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",$)),P}function ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=V,this.rebindTextures=B,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe}function O3(i,e){function t(n,o=ys){let s;const r=Ut.getTransfer(o);if(n===Ui)return i.UNSIGNED_BYTE;if(n===oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===sh)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===Xn)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Bs)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Eo)return i.RG;if(n===ch)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ma||n===Sa)if(r===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===cl||n===ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hl||n===ul)return r===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===xl||n===gl||n===vl||n===yl||n===_l||n===bl||n===wl||n===Ml||n===Sl||n===Tl||n===El)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return r===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===Il||n===Dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const B3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V3=`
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

}`;class H3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new n0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vt({vertexShader:B3,fragmentShader:V3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G3 extends Vs{constructor(e,t){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new H3,p={},_=t.getContextAttributes();let y=null,b=null;const T=[],w=[],A=new Ge;let R=null;const M=new Jn;M.viewport=new Bt;const v=new Jn;v.viewport=new Bt;const S=[M,v],E=new Jm;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=T[q];return re===void 0&&(re=new Ec,T[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=T[q];return re===void 0&&(re=new Ec,T[q]=re),re.getGripSpace()},this.getHand=function(q){let re=T[q];return re===void 0&&(re=new Ec,T[q]=re),re.getHandSpace()};function D(q){const re=w.indexOf(q.inputSource);if(re===-1)return;const ce=T[re];ce!==void 0&&(ce.update(q.inputSource,q.frame,c||r),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){o.removeEventListener("select",D),o.removeEventListener("selectstart",D),o.removeEventListener("selectend",D),o.removeEventListener("squeeze",D),o.removeEventListener("squeezestart",D),o.removeEventListener("squeezeend",D),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",H);for(let q=0;q<T.length;q++){const re=w[q];re!==null&&(w[q]=null,T[q].disconnect(re))}C=null,L=null,x.reset();for(const q in p)delete p[q];e.setRenderTarget(y),d=null,f=null,u=null,o=null,b=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(o,t)),u},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",D),o.addEventListener("selectstart",D),o.addEventListener("selectend",D),o.addEventListener("squeeze",D),o.addEventListener("squeezestart",D),o.addEventListener("squeezeend",D),o.addEventListener("end",z),o.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ve=null,N=null;_.depth&&(N=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?mr:pr,ve=_.stencil?dr:cs);const G={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(G),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new hn(f.textureWidth,f.textureHeight,{format:Xn,type:Ui,depthTexture:new vh(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,t,ce),o.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new hn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),Q.setContext(o),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(q){for(let re=0;re<q.removed.length;re++){const ce=q.removed[re],ve=w.indexOf(ce);ve>=0&&(w[ve]=null,T[ve].disconnect(ce))}for(let re=0;re<q.added.length;re++){const ce=q.added[re];let ve=w.indexOf(ce);if(ve===-1){for(let G=0;G<T.length;G++)if(G>=w.length){w.push(ce),ve=G;break}else if(w[G]===null){w[G]=ce,ve=G;break}if(ve===-1)break}const N=T[ve];N&&N.connect(ce)}}const V=new te,X=new te;function O(q,re,ce){V.setFromMatrixPosition(re.matrixWorld),X.setFromMatrixPosition(ce.matrixWorld);const ve=V.distanceTo(X),N=re.projectionMatrix.elements,G=ce.projectionMatrix.elements,B=N[14]/(N[10]-1),Z=N[14]/(N[10]+1),W=(N[9]+1)/N[5],U=(N[9]-1)/N[5],he=(N[8]-1)/N[0],pe=(G[8]+1)/G[0],ge=B*he,fe=B*pe,j=ve/(-he+pe),ne=j*-he;if(re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ne),q.translateZ(j),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),N[10]===-1)q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ue=B+j,I=Z+j,P=ge-ne,$=fe+(ve-ne),ie=W*Z/I*ue,xe=U*Z/I*ue;q.projectionMatrix.makePerspective(P,$,ie,xe,ue,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let re=q.near,ce=q.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),E.near=v.near=M.near=re,E.far=v.far=M.far=ce,(C!==E.near||L!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,L=E.far),E.layers.mask=q.layers.mask|6,M.layers.mask=E.layers.mask&3,v.layers.mask=E.layers.mask&5;const ve=q.parent,N=E.cameras;se(E,ve);for(let G=0;G<N.length;G++)se(N[G],ve);N.length===2?O(E,M,v):E.projectionMatrix.copy(M.projectionMatrix),J(q,E,ve)};function J(q,re,ce){ce===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(q){return p[q]};let ee=null;function le(q,re){if(h=re.getViewerPose(c||r),m=re,h!==null){const ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ve=!1;ce.length!==E.cameras.length&&(E.cameras.length=0,ve=!0);for(let Z=0;Z<ce.length;Z++){const W=ce[Z];let U=null;if(d!==null)U=d.getViewport(W);else{const pe=u.getViewSubImage(f,W);U=pe.viewport,Z===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let he=S[Z];he===void 0&&(he=new Jn,he.layers.enable(Z),he.viewport=new Bt,S[Z]=he),he.matrix.fromArray(W.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(W.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(U.x,U.y,U.width,U.height),Z===0&&(E.matrix.copy(he.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ve===!0&&E.cameras.push(he)}const N=o.enabledFeatures;if(N&&N.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Z=u.getDepthInformation(ce[0]);Z&&Z.isValid&&Z.texture&&x.init(Z,o.renderState)}if(N&&N.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Z=0;Z<ce.length;Z++){const W=ce[Z].camera;if(W){let U=p[W];U||(U=new n0,p[W]=U);const he=u.getCameraImage(W);U.sourceTexture=he}}}}for(let ce=0;ce<T.length;ce++){const ve=w[ce],N=T[ce];ve!==null&&N!==void 0&&N.update(ve,re,c||r)}ee&&ee(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}const Q=new E0;Q.setAnimationLoop(le),this.setAnimationLoop=function(q){ee=q},this.dispose=function(){}}}const Is=new bi,W3=new ot;function X3(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,$f(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function o(x,p,_,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,b)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),g(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(r(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===ei&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===ei&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,b=_.envMapRotation;y&&(x.envMap.value=y,Is.copy(b),Is.x*=-1,Is.y*=-1,Is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),x.envMapRotation.value.setFromMatrix4(W3.makeRotationFromEuler(Is)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function r(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=y*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ei&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function q3(i,e,t,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const b=y.program;n.uniformBlockBinding(_,b)}function c(_,y){let b=o[_.id];b===void 0&&(m(_),b=h(_),o[_.id]=b,_.addEventListener("dispose",x));const T=y.program;n.updateUBOMapping(_,T);const w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function h(_){const y=u();_.__bindingPointIndex=y;const b=i.createBuffer(),T=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=o[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=b.length;w<A;w++){const R=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,v=R.length;M<v;M++){const S=R[M];if(d(S,w,M,T)===!0){const E=S.__offset,C=Array.isArray(S.value)?S.value:[S.value];let L=0;for(let D=0;D<C.length;D++){const z=C[D],H=g(z);typeof z=="number"||typeof z=="boolean"?(S.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,E+L,S.__data)):z.isMatrix3?(S.__data[0]=z.elements[0],S.__data[1]=z.elements[1],S.__data[2]=z.elements[2],S.__data[3]=0,S.__data[4]=z.elements[3],S.__data[5]=z.elements[4],S.__data[6]=z.elements[5],S.__data[7]=0,S.__data[8]=z.elements[6],S.__data[9]=z.elements[7],S.__data[10]=z.elements[8],S.__data[11]=0):(z.toArray(S.__data,L),L+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,b,T){const w=_.value,A=y+"_"+b;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const R=T[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(_){const y=_.uniforms;let b=0;const T=16;for(let A=0,R=y.length;A<R;A++){const M=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,S=M.length;v<S;v++){const E=M[v],C=Array.isArray(E.value)?E.value:[E.value];for(let L=0,D=C.length;L<D;L++){const z=C[L],H=g(z),V=b%T,X=V%H.boundary,O=V+X;b+=X,O!==0&&T-O<H.storage&&(b+=T-O),E.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,b+=H.storage}}}const w=b%T;return w>0&&(b+=T-w),_.__size=b,_.__cache={},this}function g(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ct("WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){const y=_.target;y.removeEventListener("dispose",x);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function p(){for(const _ in o)i.deleteBuffer(o[_]);r=[],o={},s={}}return{bind:l,update:c,dispose:p}}const j3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let qi=null;function Y3(){return qi===null&&(qi=new Fi(j3,32,32,Eo,pn),qi.minFilter=Dt,qi.magFilter=Dt,qi.wrapS=li,qi.wrapT=li,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class V_{constructor(e={}){const{canvas:t=Jd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const m=new Set([Ya,ch,ah]),g=new Set([Ui,cs,fr,dr,oh,rh]),x=new Uint32Array(4),p=new Int32Array(4);let _=null,y=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let A=!1;this._outputColorSpace=Rn;let R=0,M=0,v=null,S=-1,E=null;const C=new Bt,L=new Bt;let D=null;const z=new ft(0);let H=0,V=t.width,X=t.height,O=1,se=null,J=null;const ee=new Bt(0,0,V,X),le=new Bt(0,0,V,X);let Q=!1;const q=new xh;let re=!1,ce=!1;const ve=new ot,N=new te,G=new Bt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function W(){return v===null?O:1}let U=n;function he(k,ye){return t.getContext(k,ye)}try{const k={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r181"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),U===null){const ye="webgl2";if(U=he(ye,k),U===null)throw he(ye)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw k("WebGLRenderer: "+k.message),k}let pe,ge,fe,j,ne,ue,I,P,$,ie,xe,Y,we,Me,De,Se,Pe,Re,Oe,Te,de,Xe,K,ze;function Le(){pe=new i2(U),pe.init(),Xe=new O3(U,pe),ge=new Yg(U,pe,e,Xe),fe=new F3(U,pe),ge.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),j=new r2(U),ne=new S3,ue=new k3(U,pe,fe,ne,ge,Xe,j),I=new Zg(w),P=new n2(w),$=new h1(U),K=new qg(U,$),ie=new s2(U,$,j,K),xe=new c2(U,ie,$,j),Oe=new a2(U,ge,ue),Se=new $g(ne),Y=new M3(w,I,P,pe,ge,K,Se),we=new X3(w,ne),Me=new E3,De=new I3(pe),Re=new Xg(w,I,P,fe,xe,d,l),Pe=new U3(w,xe,ge),ze=new q3(U,j,ge,fe),Te=new jg(U,pe,j),de=new o2(U,pe,j),j.programs=Y.programs,w.capabilities=ge,w.extensions=pe,w.properties=ne,w.renderLists=Me,w.shadowMap=Pe,w.state=fe,w.info=j}Le();const Ue=new G3(w,U);this.xr=Ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const k=pe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=pe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(k){k!==void 0&&(O=k,this.setSize(V,X,!1))},this.getSize=function(k){return k.set(V,X)},this.setSize=function(k,ye,Ee=!0){if(Ue.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}V=k,X=ye,t.width=Math.floor(k*O),t.height=Math.floor(ye*O),Ee===!0&&(t.style.width=k+"px",t.style.height=ye+"px"),this.setViewport(0,0,k,ye)},this.getDrawingBufferSize=function(k){return k.set(V*O,X*O).floor()},this.setDrawingBufferSize=function(k,ye,Ee){V=k,X=ye,O=Ee,t.width=Math.floor(k*Ee),t.height=Math.floor(ye*Ee),this.setViewport(0,0,k,ye)},this.getCurrentViewport=function(k){return k.copy(C)},this.getViewport=function(k){return k.copy(ee)},this.setViewport=function(k,ye,Ee,Ae){k.isVector4?ee.set(k.x,k.y,k.z,k.w):ee.set(k,ye,Ee,Ae),fe.viewport(C.copy(ee).multiplyScalar(O).round())},this.getScissor=function(k){return k.copy(le)},this.setScissor=function(k,ye,Ee,Ae){k.isVector4?le.set(k.x,k.y,k.z,k.w):le.set(k,ye,Ee,Ae),fe.scissor(L.copy(le).multiplyScalar(O).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(k){fe.setScissorTest(Q=k)},this.setOpaqueSort=function(k){se=k},this.setTransparentSort=function(k){J=k},this.getClearColor=function(k){return k.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(k=!0,ye=!0,Ee=!0){let Ae=0;if(k){let _e=!1;if(v!==null){const Ie=v.texture.format;_e=m.has(Ie)}if(_e){const Ie=v.texture.type,ke=g.has(Ie),Be=Re.getClearColor(),Ne=Re.getClearAlpha(),Ye=Be.r,Ze=Be.g,et=Be.b;ke?(x[0]=Ye,x[1]=Ze,x[2]=et,x[3]=Ne,U.clearBufferuiv(U.COLOR,0,x)):(p[0]=Ye,p[1]=Ze,p[2]=et,p[3]=Ne,U.clearBufferiv(U.COLOR,0,p))}else Ae|=U.COLOR_BUFFER_BIT}ye&&(Ae|=U.DEPTH_BUFFER_BIT),Ee&&(Ae|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Re.dispose(),Me.dispose(),De.dispose(),ne.dispose(),I.dispose(),P.dispose(),xe.dispose(),K.dispose(),ze.dispose(),Y.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",kt),Ue.removeEventListener("sessionend",Zt),Gt.stop()};function Ce(k){k.preventDefault(),Na("WebGLRenderer: Context Lost."),A=!0}function be(){Na("WebGLRenderer: Context Restored."),A=!1;const k=j.autoReset,ye=Pe.enabled,Ee=Pe.autoUpdate,Ae=Pe.needsUpdate,_e=Pe.type;Le(),j.autoReset=k,Pe.enabled=ye,Pe.autoUpdate=Ee,Pe.needsUpdate=Ae,Pe.type=_e}function Fe(k){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function He(k){const ye=k.target;ye.removeEventListener("dispose",He),Qe(ye)}function Qe(k){nt(k),ne.remove(k)}function nt(k){const ye=ne.get(k).programs;ye!==void 0&&(ye.forEach(function(Ee){Y.releaseProgram(Ee)}),k.isShaderMaterial&&Y.releaseShaderCache(k))}this.renderBufferDirect=function(k,ye,Ee,Ae,_e,Ie){ye===null&&(ye=B);const ke=_e.isMesh&&_e.matrixWorld.determinant()<0,Be=en(k,ye,Ee,Ae,_e);fe.setMaterial(Ae,ke);let Ne=Ee.index,Ye=1;if(Ae.wireframe===!0){if(Ne=ie.getWireframeAttribute(Ee),Ne===void 0)return;Ye=2}const Ze=Ee.drawRange,et=Ee.attributes.position;let lt=Ze.start*Ye,gt=(Ze.start+Ze.count)*Ye;Ie!==null&&(lt=Math.max(lt,Ie.start*Ye),gt=Math.min(gt,(Ie.start+Ie.count)*Ye)),Ne!==null?(lt=Math.max(lt,0),gt=Math.min(gt,Ne.count)):et!=null&&(lt=Math.max(lt,0),gt=Math.min(gt,et.count));const dt=gt-lt;if(dt<0||dt===1/0)return;K.setup(_e,Ae,Be,Ee,Ne);let zt,vt=Te;if(Ne!==null&&(zt=$.get(Ne),vt=de,vt.setIndex(zt)),_e.isMesh)Ae.wireframe===!0?(fe.setLineWidth(Ae.wireframeLinewidth*W()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(_e.isLine){let at=Ae.linewidth;at===void 0&&(at=1),fe.setLineWidth(at*W()),_e.isLineSegments?vt.setMode(U.LINES):_e.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else _e.isPoints?vt.setMode(U.POINTS):_e.isSprite&&vt.setMode(U.TRIANGLES);if(_e.isBatchedMesh)if(_e._multiDrawInstances!==null)yr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount,_e._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))vt.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else{const at=_e._multiDrawStarts,qt=_e._multiDrawCounts,Pt=_e._multiDrawCount,Sn=Ne?$.get(Ne).bytesPerElement:1,Ke=ne.get(Ae).currentProgram.getUniforms();for(let mt=0;mt<Pt;mt++)Ke.setValue(U,"_gl_DrawID",mt),vt.render(at[mt]/Sn,qt[mt])}else if(_e.isInstancedMesh)vt.renderInstances(lt,dt,_e.count);else if(Ee.isInstancedBufferGeometry){const at=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,qt=Math.min(Ee.instanceCount,at);vt.renderInstances(lt,dt,qt)}else vt.render(lt,dt)};function ut(k,ye,Ee){k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=ei,k.needsUpdate=!0,xn(k,ye,Ee),k.side=as,k.needsUpdate=!0,xn(k,ye,Ee),k.side=dn):xn(k,ye,Ee)}this.compile=function(k,ye,Ee=null){Ee===null&&(Ee=k),y=De.get(Ee),y.init(ye),T.push(y),Ee.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ye.layers)&&(y.pushLight(_e),_e.castShadow&&y.pushShadow(_e))}),k!==Ee&&k.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ye.layers)&&(y.pushLight(_e),_e.castShadow&&y.pushShadow(_e))}),y.setupLights();const Ae=new Set;return k.traverse(function(_e){if(!(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite))return;const Ie=_e.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){const Be=Ie[ke];ut(Be,Ee,_e),Ae.add(Be)}else ut(Ie,Ee,_e),Ae.add(Ie)}),y=T.pop(),Ae},this.compileAsync=function(k,ye,Ee=null){const Ae=this.compile(k,ye,Ee);return new Promise(_e=>{function Ie(){if(Ae.forEach(function(ke){ne.get(ke).currentProgram.isReady()&&Ae.delete(ke)}),Ae.size===0){_e(k);return}setTimeout(Ie,10)}pe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Lt=null;function Je(k){Lt&&Lt(k)}function kt(){Gt.stop()}function Zt(){Gt.start()}const Gt=new E0;Gt.setAnimationLoop(Je),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(k){Lt=k,Ue.setAnimationLoop(k),k===null?Gt.stop():Gt.start()},Ue.addEventListener("sessionstart",kt),Ue.addEventListener("sessionend",Zt),this.render=function(k,ye){if(ye!==void 0&&ye.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ye.parent===null&&ye.matrixWorldAutoUpdate===!0&&ye.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(ye),ye=Ue.getCamera()),k.isScene===!0&&k.onBeforeRender(w,k,ye,v),y=De.get(k,T.length),y.init(ye),T.push(y),ve.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),q.setFromProjectionMatrix(ve,Di,ye.reversedDepth),ce=this.localClippingEnabled,re=Se.init(this.clippingPlanes,ce),_=Me.get(k,b.length),_.init(),b.push(_),Ue.enabled===!0&&Ue.isPresenting===!0){const Ie=w.xr.getDepthSensingMesh();Ie!==null&&Nt(Ie,ye,-1/0,w.sortObjects)}Nt(k,ye,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(se,J),Z=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,Z&&Re.addToRenderList(_,k),this.info.render.frame++,re===!0&&Se.beginShadows();const Ee=y.state.shadowsArray;Pe.render(Ee,k,ye),re===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=_.opaque,_e=_.transmissive;if(y.setupLights(),ye.isArrayCamera){const Ie=ye.cameras;if(_e.length>0)for(let ke=0,Be=Ie.length;ke<Be;ke++){const Ne=Ie[ke];un(Ae,_e,k,Ne)}Z&&Re.render(k);for(let ke=0,Be=Ie.length;ke<Be;ke++){const Ne=Ie[ke];mn(_,k,Ne,Ne.viewport)}}else _e.length>0&&un(Ae,_e,k,ye),Z&&Re.render(k),mn(_,k,ye);v!==null&&M===0&&(ue.updateMultisampleRenderTarget(v),ue.updateRenderTargetMipmap(v)),k.isScene===!0&&k.onAfterRender(w,k,ye),K.resetDefaultState(),S=-1,E=null,T.pop(),T.length>0?(y=T[T.length-1],re===!0&&Se.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?_=b[b.length-1]:_=null};function Nt(k,ye,Ee,Ae){if(k.visible===!1)return;if(k.layers.test(ye.layers)){if(k.isGroup)Ee=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ye);else if(k.isLight)y.pushLight(k),k.castShadow&&y.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||q.intersectsSprite(k)){Ae&&G.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ve);const ke=xe.update(k),Be=k.material;Be.visible&&_.push(k,ke,Be,Ee,G.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||q.intersectsObject(k))){const ke=xe.update(k),Be=k.material;if(Ae&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),G.copy(k.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),G.copy(ke.boundingSphere.center)),G.applyMatrix4(k.matrixWorld).applyMatrix4(ve)),Array.isArray(Be)){const Ne=ke.groups;for(let Ye=0,Ze=Ne.length;Ye<Ze;Ye++){const et=Ne[Ye],lt=Be[et.materialIndex];lt&&lt.visible&&_.push(k,ke,lt,Ee,G.z,et)}}else Be.visible&&_.push(k,ke,Be,Ee,G.z,null)}}const Ie=k.children;for(let ke=0,Be=Ie.length;ke<Be;ke++)Nt(Ie[ke],ye,Ee,Ae)}function mn(k,ye,Ee,Ae){const{opaque:_e,transmissive:Ie,transparent:ke}=k;y.setupLightsView(Ee),re===!0&&Se.setGlobalState(w.clippingPlanes,Ee),Ae&&fe.viewport(C.copy(Ae)),_e.length>0&&xt(_e,ye,Ee),Ie.length>0&&xt(Ie,ye,Ee),ke.length>0&&xt(ke,ye,Ee),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function un(k,ye,Ee,Ae){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Ae.id]===void 0&&(y.state.transmissionRenderTarget[Ae.id]=new hn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?pn:Ui,minFilter:Fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Ie=y.state.transmissionRenderTarget[Ae.id],ke=Ae.viewport||C;Ie.setSize(ke.z*w.transmissionResolutionScale,ke.w*w.transmissionResolutionScale);const Be=w.getRenderTarget(),Ne=w.getActiveCubeFace(),Ye=w.getActiveMipmapLevel();w.setRenderTarget(Ie),w.getClearColor(z),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear(),Z&&Re.render(Ee);const Ze=w.toneMapping;w.toneMapping=Ts;const et=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),y.setupLightsView(Ae),re===!0&&Se.setGlobalState(w.clippingPlanes,Ae),xt(k,Ee,Ae),ue.updateMultisampleRenderTarget(Ie),ue.updateRenderTargetMipmap(Ie),pe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let gt=0,dt=ye.length;gt<dt;gt++){const zt=ye[gt],{object:vt,geometry:at,material:qt,group:Pt}=zt;if(qt.side===dn&&vt.layers.test(Ae.layers)){const Sn=qt.side;qt.side=ei,qt.needsUpdate=!0,Qt(vt,Ee,Ae,at,qt,Pt),qt.side=Sn,qt.needsUpdate=!0,lt=!0}}lt===!0&&(ue.updateMultisampleRenderTarget(Ie),ue.updateRenderTargetMipmap(Ie))}w.setRenderTarget(Be,Ne,Ye),w.setClearColor(z,H),et!==void 0&&(Ae.viewport=et),w.toneMapping=Ze}function xt(k,ye,Ee){const Ae=ye.isScene===!0?ye.overrideMaterial:null;for(let _e=0,Ie=k.length;_e<Ie;_e++){const ke=k[_e],{object:Be,geometry:Ne,group:Ye}=ke;let Ze=ke.material;Ze.allowOverride===!0&&Ae!==null&&(Ze=Ae),Be.layers.test(Ee.layers)&&Qt(Be,ye,Ee,Ne,Ze,Ye)}}function Qt(k,ye,Ee,Ae,_e,Ie){k.onBeforeRender(w,ye,Ee,Ae,_e,Ie),k.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),_e.onBeforeRender(w,ye,Ee,Ae,k,Ie),_e.transparent===!0&&_e.side===dn&&_e.forceSinglePass===!1?(_e.side=ei,_e.needsUpdate=!0,w.renderBufferDirect(Ee,ye,Ae,_e,k,Ie),_e.side=as,_e.needsUpdate=!0,w.renderBufferDirect(Ee,ye,Ae,_e,k,Ie),_e.side=dn):w.renderBufferDirect(Ee,ye,Ae,_e,k,Ie),k.onAfterRender(w,ye,Ee,Ae,_e,Ie)}function xn(k,ye,Ee){ye.isScene!==!0&&(ye=B);const Ae=ne.get(k),_e=y.state.lights,Ie=y.state.shadowsArray,ke=_e.state.version,Be=Y.getParameters(k,_e.state,Ie,ye,Ee),Ne=Y.getProgramCacheKey(Be);let Ye=Ae.programs;Ae.environment=k.isMeshStandardMaterial?ye.environment:null,Ae.fog=ye.fog,Ae.envMap=(k.isMeshStandardMaterial?P:I).get(k.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&k.envMap===null?ye.environmentRotation:k.envMapRotation,Ye===void 0&&(k.addEventListener("dispose",He),Ye=new Map,Ae.programs=Ye);let Ze=Ye.get(Ne);if(Ze!==void 0){if(Ae.currentProgram===Ze&&Ae.lightsStateVersion===ke)return Mn(k,Be),Ze}else Be.uniforms=Y.getUniforms(k),k.onBeforeCompile(Be,w),Ze=Y.acquireProgram(Be,Ne),Ye.set(Ne,Ze),Ae.uniforms=Be.uniforms;const et=Ae.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(et.clippingPlanes=Se.uniform),Mn(k,Be),Ae.needsLights=qn(k),Ae.lightsStateVersion=ke,Ae.needsLights&&(et.ambientLightColor.value=_e.state.ambient,et.lightProbe.value=_e.state.probe,et.directionalLights.value=_e.state.directional,et.directionalLightShadows.value=_e.state.directionalShadow,et.spotLights.value=_e.state.spot,et.spotLightShadows.value=_e.state.spotShadow,et.rectAreaLights.value=_e.state.rectArea,et.ltc_1.value=_e.state.rectAreaLTC1,et.ltc_2.value=_e.state.rectAreaLTC2,et.pointLights.value=_e.state.point,et.pointLightShadows.value=_e.state.pointShadow,et.hemisphereLights.value=_e.state.hemi,et.directionalShadowMap.value=_e.state.directionalShadowMap,et.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,et.spotShadowMap.value=_e.state.spotShadowMap,et.spotLightMatrix.value=_e.state.spotLightMatrix,et.spotLightMap.value=_e.state.spotLightMap,et.pointShadowMap.value=_e.state.pointShadowMap,et.pointShadowMatrix.value=_e.state.pointShadowMatrix),Ae.currentProgram=Ze,Ae.uniformsList=null,Ze}function Ct(k){if(k.uniformsList===null){const ye=k.currentProgram.getUniforms();k.uniformsList=Ta.seqWithValue(ye.seq,k.uniforms)}return k.uniformsList}function Mn(k,ye){const Ee=ne.get(k);Ee.outputColorSpace=ye.outputColorSpace,Ee.batching=ye.batching,Ee.batchingColor=ye.batchingColor,Ee.instancing=ye.instancing,Ee.instancingColor=ye.instancingColor,Ee.instancingMorph=ye.instancingMorph,Ee.skinning=ye.skinning,Ee.morphTargets=ye.morphTargets,Ee.morphNormals=ye.morphNormals,Ee.morphColors=ye.morphColors,Ee.morphTargetsCount=ye.morphTargetsCount,Ee.numClippingPlanes=ye.numClippingPlanes,Ee.numIntersection=ye.numClipIntersection,Ee.vertexAlphas=ye.vertexAlphas,Ee.vertexTangents=ye.vertexTangents,Ee.toneMapping=ye.toneMapping}function en(k,ye,Ee,Ae,_e){ye.isScene!==!0&&(ye=B),ue.resetTextureUnits();const Ie=ye.fog,ke=Ae.isMeshStandardMaterial?ye.environment:null,Be=v===null?w.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:kn,Ne=(Ae.isMeshStandardMaterial?P:I).get(Ae.envMap||ke),Ye=Ae.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,Ze=!!Ee.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),et=!!Ee.morphAttributes.position,lt=!!Ee.morphAttributes.normal,gt=!!Ee.morphAttributes.color;let dt=Ts;Ae.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(dt=w.toneMapping);const zt=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,vt=zt!==void 0?zt.length:0,at=ne.get(Ae),qt=y.state.lights;if(re===!0&&(ce===!0||k!==E)){const yt=k===E&&Ae.id===S;Se.setState(Ae,k,yt)}let Pt=!1;Ae.version===at.__version?(at.needsLights&&at.lightsStateVersion!==qt.state.version||at.outputColorSpace!==Be||_e.isBatchedMesh&&at.batching===!1||!_e.isBatchedMesh&&at.batching===!0||_e.isBatchedMesh&&at.batchingColor===!0&&_e.colorTexture===null||_e.isBatchedMesh&&at.batchingColor===!1&&_e.colorTexture!==null||_e.isInstancedMesh&&at.instancing===!1||!_e.isInstancedMesh&&at.instancing===!0||_e.isSkinnedMesh&&at.skinning===!1||!_e.isSkinnedMesh&&at.skinning===!0||_e.isInstancedMesh&&at.instancingColor===!0&&_e.instanceColor===null||_e.isInstancedMesh&&at.instancingColor===!1&&_e.instanceColor!==null||_e.isInstancedMesh&&at.instancingMorph===!0&&_e.morphTexture===null||_e.isInstancedMesh&&at.instancingMorph===!1&&_e.morphTexture!==null||at.envMap!==Ne||Ae.fog===!0&&at.fog!==Ie||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Se.numPlanes||at.numIntersection!==Se.numIntersection)||at.vertexAlphas!==Ye||at.vertexTangents!==Ze||at.morphTargets!==et||at.morphNormals!==lt||at.morphColors!==gt||at.toneMapping!==dt||at.morphTargetsCount!==vt)&&(Pt=!0):(Pt=!0,at.__version=Ae.version);let Sn=at.currentProgram;Pt===!0&&(Sn=xn(Ae,ye,_e));let Ke=!1,mt=!1,Ot=!1;const Tt=Sn.getUniforms(),tn=at.uniforms;if(fe.useProgram(Sn.program)&&(Ke=!0,mt=!0,Ot=!0),Ae.id!==S&&(S=Ae.id,mt=!0),Ke||E!==k){fe.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Tt.setValue(U,"projectionMatrix",k.projectionMatrix),Tt.setValue(U,"viewMatrix",k.matrixWorldInverse);const Et=Tt.map.cameraPosition;Et!==void 0&&Et.setValue(U,N.setFromMatrixPosition(k.matrixWorld)),ge.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",k.isOrthographicCamera===!0),E!==k&&(E=k,mt=!0,Ot=!0)}if(_e.isSkinnedMesh){Tt.setOptional(U,_e,"bindMatrix"),Tt.setOptional(U,_e,"bindMatrixInverse");const yt=_e.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Tt.setValue(U,"boneTexture",yt.boneTexture,ue))}_e.isBatchedMesh&&(Tt.setOptional(U,_e,"batchingTexture"),Tt.setValue(U,"batchingTexture",_e._matricesTexture,ue),Tt.setOptional(U,_e,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",_e._indirectTexture,ue),Tt.setOptional(U,_e,"batchingColorTexture"),_e._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",_e._colorsTexture,ue));const st=Ee.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0)&&Oe.update(_e,Ee,Sn),(mt||at.receiveShadow!==_e.receiveShadow)&&(at.receiveShadow=_e.receiveShadow,Tt.setValue(U,"receiveShadow",_e.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(tn.envMap.value=Ne,tn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&ye.environment!==null&&(tn.envMapIntensity.value=ye.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Y3()),mt&&(Tt.setValue(U,"toneMappingExposure",w.toneMappingExposure),at.needsLights&&rt(tn,Ot),Ie&&Ae.fog===!0&&we.refreshFogUniforms(tn,Ie),we.refreshMaterialUniforms(tn,Ae,O,X,y.state.transmissionRenderTarget[k.id]),Ta.upload(U,Ct(at),tn,ue)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(Ta.upload(U,Ct(at),tn,ue),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&Tt.setValue(U,"center",_e.center),Tt.setValue(U,"modelViewMatrix",_e.modelViewMatrix),Tt.setValue(U,"normalMatrix",_e.normalMatrix),Tt.setValue(U,"modelMatrix",_e.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const yt=Ae.uniformsGroups;for(let Et=0,nn=yt.length;Et<nn;Et++){const Kt=yt[Et];ze.update(Kt,Sn),ze.bind(Kt,Sn)}}return Sn}function rt(k,ye){k.ambientLightColor.needsUpdate=ye,k.lightProbe.needsUpdate=ye,k.directionalLights.needsUpdate=ye,k.directionalLightShadows.needsUpdate=ye,k.pointLights.needsUpdate=ye,k.pointLightShadows.needsUpdate=ye,k.spotLights.needsUpdate=ye,k.spotLightShadows.needsUpdate=ye,k.rectAreaLights.needsUpdate=ye,k.hemisphereLights.needsUpdate=ye}function qn(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(k,ye,Ee){const Ae=ne.get(k);Ae.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),ne.get(k.texture).__webglTexture=ye,ne.get(k.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:Ee,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ye){const Ee=ne.get(k);Ee.__webglFramebuffer=ye,Ee.__useDefaultFramebuffer=ye===void 0};const Ai=U.createFramebuffer();this.setRenderTarget=function(k,ye=0,Ee=0){v=k,R=ye,M=Ee;let Ae=!0,_e=null,Ie=!1,ke=!1;if(k){const Ne=ne.get(k);if(Ne.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(U.FRAMEBUFFER,null),Ae=!1;else if(Ne.__webglFramebuffer===void 0)ue.setupRenderTarget(k);else if(Ne.__hasExternalTextures)ue.rebindTextures(k,ne.get(k.texture).__webglTexture,ne.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const et=k.depthTexture;if(Ne.__boundDepthTexture!==et){if(et!==null&&ne.has(et)&&(k.width!==et.image.width||k.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(k)}}const Ye=k.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);const Ze=ne.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ze[ye])?_e=Ze[ye][Ee]:_e=Ze[ye],Ie=!0):k.samples>0&&ue.useMultisampledRTT(k)===!1?_e=ne.get(k).__webglMultisampledFramebuffer:Array.isArray(Ze)?_e=Ze[Ee]:_e=Ze,C.copy(k.viewport),L.copy(k.scissor),D=k.scissorTest}else C.copy(ee).multiplyScalar(O).floor(),L.copy(le).multiplyScalar(O).floor(),D=Q;if(Ee!==0&&(_e=Ai),fe.bindFramebuffer(U.FRAMEBUFFER,_e)&&Ae&&fe.drawBuffers(k,_e),fe.viewport(C),fe.scissor(L),fe.setScissorTest(D),Ie){const Ne=ne.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne.__webglTexture,Ee)}else if(ke){const Ne=ye;for(let Ye=0;Ye<k.textures.length;Ye++){const Ze=ne.get(k.textures[Ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,Ee,Ne)}}else if(k!==null&&Ee!==0){const Ne=ne.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,Ee)}S=-1},this.readRenderTargetPixels=function(k,ye,Ee,Ae,_e,Ie,ke,Be=0){if(!(k&&k.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Ne){fe.bindFramebuffer(U.FRAMEBUFFER,Ne);try{const Ye=k.textures[Be],Ze=Ye.format,et=Ye.type;if(!ge.textureFormatReadable(Ze)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(et)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ye>=0&&ye<=k.width-Ae&&Ee>=0&&Ee<=k.height-_e&&(k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(ye,Ee,Ae,_e,Xe.convert(Ze),Xe.convert(et),Ie))}finally{const Ye=v!==null?ne.get(v).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(k,ye,Ee,Ae,_e,Ie,ke,Be=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ne.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Ne)if(ye>=0&&ye<=k.width-Ae&&Ee>=0&&Ee<=k.height-_e){fe.bindFramebuffer(U.FRAMEBUFFER,Ne);const Ye=k.textures[Be],Ze=Ye.format,et=Ye.type;if(!ge.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.bufferData(U.PIXEL_PACK_BUFFER,Ie.byteLength,U.STREAM_READ),k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(ye,Ee,Ae,_e,Xe.convert(Ze),Xe.convert(et),0);const gt=v!==null?ne.get(v).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,gt);const dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qd(U,dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ie),U.deleteBuffer(lt),U.deleteSync(dt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ye=null,Ee=0){const Ae=Math.pow(2,-Ee),_e=Math.floor(k.image.width*Ae),Ie=Math.floor(k.image.height*Ae),ke=ye!==null?ye.x:0,Be=ye!==null?ye.y:0;ue.setTexture2D(k,0),U.copyTexSubImage2D(U.TEXTURE_2D,Ee,0,0,ke,Be,_e,Ie),fe.unbindTexture()};const jn=U.createFramebuffer(),Cn=U.createFramebuffer();this.copyTextureToTexture=function(k,ye,Ee=null,Ae=null,_e=0,Ie=null){Ie===null&&(_e!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=_e,_e=0):Ie=0);let ke,Be,Ne,Ye,Ze,et,lt,gt,dt;const zt=k.isCompressedTexture?k.mipmaps[Ie]:k.image;if(Ee!==null)ke=Ee.max.x-Ee.min.x,Be=Ee.max.y-Ee.min.y,Ne=Ee.isBox3?Ee.max.z-Ee.min.z:1,Ye=Ee.min.x,Ze=Ee.min.y,et=Ee.isBox3?Ee.min.z:0;else{const st=Math.pow(2,-_e);ke=Math.floor(zt.width*st),Be=Math.floor(zt.height*st),k.isDataArrayTexture?Ne=zt.depth:k.isData3DTexture?Ne=Math.floor(zt.depth*st):Ne=1,Ye=0,Ze=0,et=0}Ae!==null?(lt=Ae.x,gt=Ae.y,dt=Ae.z):(lt=0,gt=0,dt=0);const vt=Xe.convert(ye.format),at=Xe.convert(ye.type);let qt;ye.isData3DTexture?(ue.setTexture3D(ye,0),qt=U.TEXTURE_3D):ye.isDataArrayTexture||ye.isCompressedArrayTexture?(ue.setTexture2DArray(ye,0),qt=U.TEXTURE_2D_ARRAY):(ue.setTexture2D(ye,0),qt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ye.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ye.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ye.unpackAlignment);const Pt=U.getParameter(U.UNPACK_ROW_LENGTH),Sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ke=U.getParameter(U.UNPACK_SKIP_PIXELS),mt=U.getParameter(U.UNPACK_SKIP_ROWS),Ot=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,et);const Tt=k.isDataArrayTexture||k.isData3DTexture,tn=ye.isDataArrayTexture||ye.isData3DTexture;if(k.isDepthTexture){const st=ne.get(k),yt=ne.get(ye),Et=ne.get(st.__renderTarget),nn=ne.get(yt.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Et.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Kt=0;Kt<Ne;Kt++)Tt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.get(k).__webglTexture,_e,et+Kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.get(ye).__webglTexture,Ie,dt+Kt)),U.blitFramebuffer(Ye,Ze,ke,Be,lt,gt,ke,Be,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(_e!==0||k.isRenderTargetTexture||ne.has(k)){const st=ne.get(k),yt=ne.get(ye);fe.bindFramebuffer(U.READ_FRAMEBUFFER,jn),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Cn);for(let Et=0;Et<Ne;Et++)Tt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,_e,et+Et):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,_e),tn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,Ie,dt+Et):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,Ie),_e!==0?U.blitFramebuffer(Ye,Ze,ke,Be,lt,gt,ke,Be,U.COLOR_BUFFER_BIT,U.NEAREST):tn?U.copyTexSubImage3D(qt,Ie,lt,gt,dt+Et,Ye,Ze,ke,Be):U.copyTexSubImage2D(qt,Ie,lt,gt,Ye,Ze,ke,Be);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else tn?k.isDataTexture||k.isData3DTexture?U.texSubImage3D(qt,Ie,lt,gt,dt,ke,Be,Ne,vt,at,zt.data):ye.isCompressedArrayTexture?U.compressedTexSubImage3D(qt,Ie,lt,gt,dt,ke,Be,Ne,vt,zt.data):U.texSubImage3D(qt,Ie,lt,gt,dt,ke,Be,Ne,vt,at,zt):k.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ie,lt,gt,ke,Be,vt,at,zt.data):k.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ie,lt,gt,zt.width,zt.height,vt,zt.data):U.texSubImage2D(U.TEXTURE_2D,Ie,lt,gt,ke,Be,vt,at,zt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,mt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ot),Ie===0&&ye.generateMipmaps&&U.generateMipmap(qt),fe.unbindTexture()},this.initRenderTarget=function(k){ne.get(k).__webglFramebuffer===void 0&&ue.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ue.setTextureCube(k,0):k.isData3DTexture?ue.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ue.setTexture2DArray(k,0):ue.setTexture2D(k,0),fe.unbindTexture()},this.resetState=function(){R=0,M=0,v=null,fe.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}const $3=typeof createImageBitmap=="function"?new T0:new S0;async function H_(i,e=new yn){return e.flipY=!1,e.colorSpace=Rn,e.anisotropy=8,e.image=await $3.loadAsync(i),e.needsUpdate=!0,e}const{min:Hl,max:Ms,cos:Z3,sin:Hc,PI:fa,abs:Ea,sqrt:K3}=Math,Us=64,$n=64;function Yn(i,e,t){const n=Hl(1,Ms(0,(t-i)/(e-i)));return n*n*(3-2*n)}function J3(i){const{position:e,bindPoint:t}=i.geometry.attributes,n=[],o=new te;for(let a=0;a<t.count;a++)Ea(t.getX(a))<.067&&t.getY(a)>.311&&t.getY(a)<.444&&t.getZ(a)>.895&&n.push(a);const s=65,r=new Float32Array(s*s);return{trace(a){r.fill(.89);for(const l of n){o.fromBufferAttribute(e,l).applyMatrix4(a);const c=32+o.x*500,h=(o.y-.305)*500;for(let u=Ms(0,Math.floor(h)-2);u<=Hl(s-1,h+2.5);u++){const f=o.z-42e-5*(u-h)**2;for(let d=Ms(0,Math.floor(c)-2);d<=Hl(s-1,c+2.5);d++){const m=u*s+d;r[m]=Ms(r[m],f-42e-5*(d-c)**2)}}}},depth(a,l){const c=32+a*500,h=(l-.305)*500;if(c<0||c>=s-1||h<0||h>=s-1)return .89;const u=Math.floor(c),f=Math.floor(h),d=f*s+u,m=c-u,g=h-f;return((1-m)*r[d]+m*r[d+1])*(1-g)+((1-m)*r[d+s]+m*r[d+s+1])*g}}}function Q3(i,e){const t=$n*(Us+1),n=T=>T<.782?T:.782+.218*Hc(.5*fa*(T-.782)/.218),o=new Ht(new Float32Array(t*3),3),s=new Ht(new Float32Array(t*2),2),r=[];for(let T=0;T<=Us;T++)for(let w=0;w<$n;w++){const A=T*$n+w,R=T*$n+(w+1)%$n;s.setXY(A,w*2*fa/$n,n(T/Us)),T<Us&&r.push(A,A+$n,R,R,A+$n,R+$n)}const a=new Ft;a.setIndex(r),a.setAttribute("position",o),a.setAttribute("uv",s),a.computeVertexNormals();const l=new Vt({side:dn,vertexShader:`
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
   }`}),c=new Jt(a,l);c.name="Tongue curl",c.frustumCulled=!1,c.visible=!1,i.add(c);const h=e.reduce((T,w)=>Ea(T.x)<Ea(w.x)?T:w),u=i.geometry.attributes.position,f=J3(i),d=new ot,m=new te,g=new te,x=new wh(Array.from({length:7},()=>new te)),p=new te,_=new te,y=new te,b=new te;return(T,w)=>{const A=T.lick??0;if(c.visible=A>0&&A<1,!c.visible)return;d.copy(w.m).invert(),f.trace(d),m.fromBufferAttribute(u,h.base).applyMatrix4(d),g.fromBufferAttribute(u,h.top).applyMatrix4(d);const R=.51*m.y+.49*g.y,M=(T.lickSide??1)*(Yn(.303,.768,A)*.039-.008),v=.396-.017*Yn(.55,.846,A),S=x.points;if(S[0].set(0,R,.909),S[1].set(0,R,.938),S[2].set(.13*M,R-8e-4,.947),S[3].set(.36*M,R+.002,.958+.001*Yn(.525,.78,A)),S[4].set(.57*M,.349,.956+.002*Yn(.513,.79,A)),S[5].set(.84*M,.363,.965-.006*Yn(.52,.787,A)),S[6].set(M,v,.969-.014*Yn(.49,.81,A)),T.meet?.lick){const L=Yn(.35,.78,A);S[3].set(.002,R-.003,.963),S[4].set(.004,R-.008,.983),S[5].set(.005,R-.018+.012*L,1.009),S[6].set(.006,R-.034+.027*L,1.058-.011*L)}x.updateArcLengths();const C=.12+.88*(Yn(.041,.476,A)*Yn(.938,.54,A));for(let L=0;L<=Us;L++){const D=n(L/Us),z=C*D;x.getPointAt(z,p),x.getTangentAt(z,_),b.set(1,0,0).addScaledVector(_,-_.x).normalize(),y.crossVectors(_,b);const H=Ms(0,(D-.782)/.218),V=K3(Ms(0,1-H*H)),X=(.012+.0052*Yn(.3,.84,D))*V,O=(.00455+.00123*Hc(fa*D))*V;for(let se=0;se<$n;se++){const J=se*2*fa/$n,ee=Hc(J),le=ee*X,Q=O*Z3(J)+V*(.00177*ee*ee-66e-5*Math.exp(-54*ee*ee)),q=p.x+b.x*le,re=p.y+b.y*le,ce=p.z+b.z*le,ve=ce+y.z*Q,N=f.depth(q,re),G=Ms(0,N+.0046*V-ce),B=Yn(.331,.344,re)*Yn(.18,.47,z),Z=.001+.004*Yn(.015,.033,Ea(q))+.0042*Yn(.37,.343,re),W=Ms(.91*G,N+Z-ve);o.setXYZ(L*$n+se,q+y.x*Q,re+y.y*Q,ve+B*W)}}o.needsUpdate=!0,a.computeVertexNormals(),c.matrixAutoUpdate=!1,c.matrix.copy(w.m),c.matrixWorldNeedsUpdate=!0}}function ev(i,e){const t=i.getObjectByName("Tongue curl"),n=t.geometry.attributes.position,o=Array.from({length:7},()=>new te),s=new ot,r=new te;return e.lickPath={value:o},e.intoMouth={value:s},e.licking={value:!1},()=>{if(e.licking.value=t.visible,!!t.visible){t.updateWorldMatrix(!0,!1),s.copy(t.matrixWorld).invert();for(let a=0;a<7;a++){const l=Math.round((.28+.11*a)*Us)*$n;o[a].fromBufferAttribute(n,l).lerp(r.fromBufferAttribute(n,l+$n/2),.5)}}}}const L0=`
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
`,{abs:Ln,sin:af,min:Mr,max:tv,exp:Aa}=Math;function Nn(i,e,t){const n=tv(0,Mr(1,(t-i)/(e-i)));return n*n*(3-2*n)}const I0=.3453,D0=.0187,z0=.0098;function yi(i){return I0-D0*Nn(-.012,.046,i)+z0*Nn(.033,.077,i)}const nv=`
 float lipAt(float x){
  return ${I0}-${D0}*smoothstep(-.012,.046,x)+${z0}*smoothstep(.033,.077,x);
 }
`;function iv(i){const e=i.attributes.position,t=i.index.array,n=e.count,o=new Float64Array(n),s=[],r=new Map,a=[],l=[];for(let h=0;h<n;h++){const u=Ln(e.getX(h)),f=e.getY(h)-yi(u);o[h]=f,Ln(f)<195e-6&&u<.071&&e.getZ(h)>.843&&(o[h]=f<0?-195e-6:195e-6,e.setY(h,yi(u)+o[h]))}function c(h,u){if(o[h]<0==o[u]<0||e.getZ(h)<.843||e.getZ(u)<.843)return null;h>u&&([h,u]=[u,h]);let f=0,d=1;for(let p=0;p<18;p++){const _=(f+d)*.5;e.getY(h)*(1-_)+e.getY(u)*_-yi(Ln(e.getX(h)*(1-_)+e.getX(u)*_))<0==o[h]<0?f=_:d=_}const m=(f+d)*.5,g=e.getX(h)*(1-m)+e.getX(u)*m;if(Ln(g)>.066)return null;const x=h*n+u;if(!r.has(x)){const p=n+a.length*2,_={i:h,j:u,t:m,x:g,top:p,base:p+1,id:a.length};r.set(x,_),a.push(_)}return r.get(x)}for(let h=0;h<t.length;h+=3){const u=t[h],f=t[h+1],d=t[h+2];let m=c(u,f),g=c(f,d),x=c(d,u);if(!m&&!g&&!x){s.push(u,f,d);continue}let p=u,_=f,y=d;if(!m&&g||g&&x?(p=f,_=d,y=u,m=g,g=x):x&&(p=d,_=u,y=f,g=m,m=x),!g){s.push(p,m.top,y,m.top,_,y);continue}const b=o[p]>=0,T=b?m.top:m.base,w=b?g.top:g.base;s.push(p,T,y,T,w,y,b?m.base:m.top,_,b?g.base:g.top),l.push(m.id,g.id)}if(!l.length)throw Error("Missing lip edge");for(const[h,u]of Object.entries(i.attributes)){const f=u.itemSize,d=new Float32Array((n+2*a.length)*f);d.set(u.array);for(const{i:m,j:g,t:x,x:p,top:_,base:y}of a){for(let b=0;b<f;b++){const T=d[m*f+b]*(1-x)+d[g*f+b]*x;d[_*f+b]=d[y*f+b]=T}if(h==="position"){const b=Mr(Ln(o[m]),Ln(o[g])),T=Mr(13e-5,.22*b)*Nn(.061,.035,Ln(p));d[_*3+1]=yi(Ln(p))+T,d[y*3+1]=yi(Ln(p))-T}}i.setAttribute(h,new Ht(d,f))}return i.setIndex(s),i.computeVertexNormals(),{pairs:a,segments:l}}function sv(i,e){const t=new Float32Array(i.count);for(let n=0;n<i.count;n++){const o=i.getZ(n),s=Ln(i.getX(n)),r=i.getY(n);if(o<.72||r<.162||r>=yi(s))continue;const a=yi(s)-r,l=Nn(.054,.01,s-.42*a),c=1-.164*Nn(.026,.066,s);t[n]=Nn(.741,.894,o)*l*c*Nn(.176,.278,r)}for(const{top:n}of e.pairs)t[n]=0;return t}function ov(i,e){const t=new bs;t.name="Teeth",t.matrixAutoUpdate=!1,i.add(t);const n=new Vt({uniforms:{open:{value:0}},vertexShader:`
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
   }`}),o=i.geometry.attributes.bindPoint;for(const s of[-1,1])for(let r=0;r<4;r++){const a=r===3,l=s*(a?.0264+4e-4*s:.00281+r*.00581),c=new Rr(1,24,24),h=c.attributes.position;for(let g=0;g<h.count;g++){const x=h.getY(g),p=(1-x)*.5,_=a?1-.48*p-.17*p*p:.782+.056*p,y=a?p*p*(.61-.1*s):.11*p,b=a?p:p+.98*p*p*(1-p);h.setXYZ(g,h.getX(g)*_-s*y,-b,h.getZ(g)*_-(a?.91:.18)*p*p)}c.computeVertexNormals();const u=new Jt(c,n),f=a?.00425:.00321;u.scale.set(f,1,f),t.add(u);const d=e.reduce((g,x)=>Ln(g.x-l)<Ln(x.x-l)?g:x).top,m=u.position.fromBufferAttribute(o,d);m.x=l,m.z-=a?.0093:.0075,m.y+=.0049,u.scale.y=a?.01245+27e-5*s:.00738+156e-6*r}return(s,r)=>{n.uniforms.open.value=s.jaw,t.visible=s.jaw>.045,t.visible&&(t.matrix.copy(r.m),t.matrixWorldNeedsUpdate=!0)}}function rv(i,e){const t=new Rr(1,96,60),n=t.attributes.position;for(let u=0;u<n.count;u++){const f=n.getX(u),d=n.getY(u),m=n.getZ(u),g=Nn(.21,1,m),x=Aa(-((f/.122)**2)),p=.0021*f*f-.00139*x+.0035*g+93e-5*f;n.setXYZ(u,f*.0299*(1+.11*g),d*.0178+p,.038*m)}t.computeVertexNormals();const o=new Vt({uniforms:{opening:{value:0}},vertexShader:`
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
   }`}),s=new Jt(t,o);s.matrixAutoUpdate=!1,s.name="Tongue",i.add(s);const r=e.reduce((u,f)=>Ln(u.x)<Ln(f.x)?u:f).base,a=new te,l=new te,c=new ot,h=new bt;return(u,f)=>{const d=u.jaw;if(s.visible=d>.07,!s.visible)return;o.uniforms.opening.value=d,l.fromBufferAttribute(i.geometry.attributes.position,r);const m=Nn(.23,.92,d);a.set(.0013*m,-.0049-.0027*m,-.048+.0068*m),c.makeScale(.91+.09*m,d,.97),s.matrix.multiplyMatrices(f.m,c),s.matrix.setPosition(l.add(a.applyMatrix3(h.setFromMatrix4(f.m)))),s.matrixWorldNeedsUpdate=!0}}function av(i,e){const{pairs:t,segments:n}=e,o=rv(i,t),s=ov(i,t),r=Q3(i,t),a=i.geometry.attributes.position.array,l=new Ft,c=[],h=72,u=h+1,f=new Ht(new Float32Array(t.length*u*3),3),d=new Ht(new Float32Array(t.length*u*2),2);for(const{x,id:p}of t)for(let _=0;_<=h;_++)d.setXY(p*u+_,x,_/h);for(let x=0;x<n.length;x+=2)for(let p=0;p<h;p++){const _=n[x]*u+p,y=n[x+1]*u+p;c.push(_,y,y+1,_,y+1,_+1)}l.setAttribute("position",f),l.setAttribute("uv",d),l.setIndex(c);const m=new Vt({side:dn,uniforms:{open:{value:0}},vertexShader:`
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
   }`}),g=new Jt(l,m);return g.name="Inner lip and tongue",g.frustumCulled=!1,i.add(g),(x,p)=>{const _=p.m.elements;o(x,p),s(x,p),r(x,p),m.uniforms.open.value=x.jaw;for(const{id:y,x:b,top:T,base:w}of t){const A=T*3,R=w*3,M=Nn(.061,.013,Ln(b));for(let v=0;v<u;v++){const S=v/h,E=Mr(S,1-S),C=Nn(.43,.76,S),L=S+(.975-S)*C*Nn(1,.9,S),D=Aa(-((b/.023)**2)),z=Nn(.019,.226,E),H=af(Mr(1,E/.085)*Math.PI),V=M*(.00126*H-(.004+.046*x.jaw)*z),X=Aa(-(((S-.095)/.05)**2))*Nn(.052,.036,Ln(b)),O=Aa(-(((Ln(b)-.027)/.0054)**2)),se=X*(.0016+.0014*O-27e-5*D*Math.cos(b*1025)),J=.004*Nn(.51,.19,x.jaw)*Nn(.52,.21,S)*z,ee=-M*J-x.jaw*M*(97e-5*af(S*Math.PI*2)+.0045*D*C*z+se);f.setXYZ(y*u+v,a[A]*(1-L)+a[R]*L+_[8]*V+_[4]*ee,a[A+1]*(1-L)+a[R+1]*L+_[9]*V+_[5]*ee,a[A+2]*(1-L)+a[R+2]*L+_[10]*V+_[6]*ee)}}f.needsUpdate=!0}}const U0=(i,e)=>Math.abs(i)-.218-.174*(e-.648);function N0(i,e,t,n){const o=(r,a,l)=>Ni.smoothstep(l,r,a),s=Math.abs(i)-.142-.475*(e-.606)+.003*Math.sin(121*e+27*i);return o(-.031,-.007,s)*(1-o(.006,.022,s))*o(.557,.603,e)*(1-o(.664,.704,e))*o(.65,.703,t)*o(.015,.39,n)*(1-o(.751,.783,t))}function F0(i,e,t,n,o){const s=(r,a,l)=>Ni.smoothstep(l,r,a);return s(-.037,-.011,i)*(1-s(.003,.016,i))*s(.536,.58,e)*(1-s(.646,.71,e))*s(.637,.684,t)*s(-.19,.35,n)*(1-s(.2,.64,o))}function cv(i,e){const{min:t,max:n,abs:o,ceil:s,floor:r,exp:a}=Math,l=(p,_,y)=>Ni.smoothstep(p,_,y),c=new Float32Array(2*e.count),h=384,u=new Float32Array(e.count),f=new Float32Array(e.count),d=e.array,m=new Float32Array(2*h*h).fill(2),g=new Float32Array(2*h*h);for(let p=0;p<e.count;p++)u[p]=(o(e.getX(p))-.23*(e.getZ(p)-.7)-.052)*h/.238,f[p]=(e.getY(p)-.507)*h/.257;const x=i.index.array;for(let p=0;p<x.length;p+=3){const _=x[p],y=x[p+1],b=x[p+2];if(f[_]<-32||d[3*_+2]<.42)continue;const T=d[3*_]<0?h*h:0,w=u[y]-u[_],A=f[y]-f[_],R=u[b]-u[_],M=f[b]-f[_],v=w*M-A*R;if(o(v)<1e-8)continue;const S=n(0,s(t(u[_],u[y],u[b]))),E=t(h-1,r(n(u[_],u[y],u[b]))),C=t(h-1,r(n(f[_],f[y],f[b])));for(let L=n(0,s(t(f[_],f[y],f[b])));L<=C;L++)for(let D=S;D<=E;D++){const z=((D-u[_])*M-(L-f[_])*R)/v,H=(w*(L-f[_])-A*(D-u[_]))/v;if(z<0||H<0||z+H>1)continue;const V=d[3*_+2]*(1-z-H)+d[3*y+2]*z+d[3*b+2]*H,X=T+L*h+D;m[X]=t(m[X],V),g[X]=n(g[X],V)}}for(let p=0;p<e.count;p++){if(u[p]<4||u[p]>h-5||f[p]<4||f[p]>h-5||e.getZ(p)<.55)continue;const _=(d[3*p]<0?h*h:0)+Math.round(f[p])*h+Math.round(u[p]);let y=0,b=0,T=0;for(let R=-4;R<=4;R+=2)for(let M=-4;M<=4;M+=2){const v=_+R*h+M,S=g[v]-m[v];if(S<.001)continue;const E=1/(1+.21*(R*R+M*M));b+=E*l((e.getZ(p)-m[v])/S,.21,.89),y+=E*S,T+=E}if(!T)continue;const w=y/T,A=l(e.getY(p),.531,.582)*l(o(e.getX(p)),.087,.145);c[2*p]=A*b/T*(1-l(w,.057,.105)),c[2*p+1]=A*a(-w*34)}return i.setAttribute("auricle",new Ht(c,2)),c}function lv(i){const{position:e}=i.attributes,t=i.index.array,{abs:n,round:o}=Math,s=new Map,r=new Int32Array(e.count).fill(-1),a=(u,f,d)=>Ni.smoothstep(d,u,f);for(let u=0;u<e.count;u++){const f=e.getX(u),d=n(f),m=e.getY(u),g=e.getZ(u);if(d<.065||m<.39||m>.785||g<.45||g>.92)continue;const x=o(f*1e5)+","+o(m*1e5)+","+o(g*1e5),p=s.get(x);if(p){p.clones.push(u),r[u]=p.id;continue}const _=m+.27*(d-.19)-.12*(g-.689),y=a(.462,.527,m)*(1-a(.556,.603,_)),b=a(.125,.177,d)*a(.583,.645,g)*(1-a(.702,.782,g)),T=a(.626,.69,m)*a(.099,.155,d);s.set(x,{id:u,clones:[u],weight:y*b+.37*T,edges:new Set}),r[u]=u}const l=new Map;for(const u of s.values())u.weight>0&&l.set(u.id,u);for(let u=0;u<t.length;u++){const f=l.get(r[t[u]]);if(f)for(let d=0;d<3;d++){const m=r[t[u-u%3+d]];m>=0&&m!==f.id&&f.edges.add(m*3)}}const c=e.array,h=new Float32Array(c.length);for(let u=0;u<34;u++){for(const{id:f,edges:d,weight:m}of l.values()){const g=f*3;let x=0,p=0,_=0;for(const T of d)x+=c[T],p+=c[T+1],_+=c[T+2];const y=.61*m,b=y/d.size;h[g]=(1-y)*c[g]+b*x,h[g+1]=(1-y)*c[g+1]+b*p,h[g+2]=(1-y)*c[g+2]+b*_}for(const{id:f}of l.values()){const d=f*3;c[d]=h[d],c[d+1]=h[d+1],c[d+2]=h[d+2]}}for(const{id:u,clones:f}of l.values())for(const d of f)d!==u&&e.copyAt(d,e,u)}function Gl(i,e,t=!1){const n=e.length;let o=0;for(const f of e)o+=f.ring.length;const s=new Int32Array(o),r=new Int32Array(n),a=new Int32Array(n),l=new Int32Array(n),c=new Int32Array(n),h=new Float64Array(n),u=new Float32Array(i.length);e=[...e].sort((f,d)=>(f.ring.length!==6)-(d.ring.length!==6));for(let f=0,d=0;f<n;f++){const m=e[f].ring;s.set(m,d),r[f]=d+=m.length}return f=>{let d=0,m=0;for(let p=0;p<n;p++){const _=e[p];if(!_.mix)continue;const y=p?r[p-1]:0;a[d]=y,r[p]-y===6&&m++,l[d]=_.k,h[d]=_.mix/(r[p]-y),c[d++]=r[p]}if(!d)return;let g=i,x=u;x.set(g);for(let p=0;p<f;p++){for(let y=0;y<m;y++){const b=l[y],T=g[b],w=g[b+1],A=g[b+2],R=a[y],M=s[R],v=s[R+1],S=s[R+2],E=s[R+3],C=s[R+4],L=s[R+5],D=g[M]-T+(g[v]-T)+(g[S]-T)+(g[E]-T)+(g[C]-T)+(g[L]-T),z=g[M+1]-w+(g[v+1]-w)+(g[S+1]-w)+(g[E+1]-w)+(g[C+1]-w)+(g[L+1]-w),H=g[M+2]-A+(g[v+2]-A)+(g[S+2]-A)+(g[E+2]-A)+(g[C+2]-A)+(g[L+2]-A),V=h[y];x[b]=T+(t?Math.fround(D*V):D*V),x[b+1]=w+(t?Math.fround(z*V):z*V),x[b+2]=A+(t?Math.fround(H*V):H*V)}for(let y=m;y<d;y++){const b=l[y],T=g[b],w=g[b+1],A=g[b+2];let R=0,M=0,v=0;for(let E=a[y],C=c[y];E<C;E++){const L=s[E];R+=g[L]-T,M+=g[L+1]-w,v+=g[L+2]-A}const S=h[y];x[b]=T+(t?Math.fround(R*S):R*S),x[b+1]=w+(t?Math.fround(M*S):M*S),x[b+2]=A+(t?Math.fround(v*S):v*S)}const _=g;g=x,x=_}g!==i&&i.set(g)}}const{abs:ji,min:hv}=Math,_t=(i,e,t)=>Ni.smoothstep(t,i,e);function uv(i){const{position:e,bindPoint:t}=i.attributes,n=e.count,o=i.index.array,s=new Map,r=new Int32Array(n),a=[],l=[];for(let _=0;_<n;_++){const y=t.getX(_),b=t.getY(_),T=t.getZ(_);if(b<-.189||b>.576||T<.174||T>.818)continue;const w=[y,b,T].map(A=>Math.round(A*1e5)).join();if(s.has(w))l.push(_*3,3*s.get(w));else{s.set(w,_);const A=_t(.282,.473,T)*(1-_t(.627,.789,T))*_t(.006,.158,b)*(1-_t(.452,.548,b)),R=_t(.477,.639,T)*(1-_t(.737,.795+.022*_t(.028,.099,ji(y)),T))*_t(.045,.122,b)*(1-_t(.271,.425,b)),M=_t(.508,.64,T)*(1-_t(.707,.751,T))*_t(-.041,.018,b)*(1-_t(.082,.226,b))*_t(.058,.12,ji(y)),v=_t(.187,.242,ji(y))*_t(.412,.489,T)*(1-_t(.535,.619,T))*_t(-.159,-.088,b)*(1-_t(-.032,.051,b)),S=_t(.566,.679,T)*(1-_t(.741,.814,T))*_t(-.128,-.06,b)*(1-_t(.057,.152,b));a[_]={k:_*3,mix:0,back:A,front:R,bow:M,arm:v,low:S,x:y,neighbors:new Set}}r[_]=s.get(w)}for(let _=0;_<o.length;_++){const y=o[_],b=o[_%3===2?_-2:_+1],T=r[y]||y,w=r[b]||b;T!==w&&(a[T]?.neighbors.add(w*3),a[w]?.neighbors.add(T*3))}const c=a.filter(_=>_.back+_.front+_.bow+_.low+_.arm>.006&&_.neighbors.size>=3);for(const _ of c)_.ring=Int32Array.from(_.neighbors);const h=e.array,u=a.filter(({k:_,ring:y})=>y&&t.array[_+1]<.154&&t.array[_+2]>.54),f=[],d=[],m=new ot;for(let _=0;_<n;_++){const y=t.getX(_),b=t.getY(_),T=t.getZ(_),w=ji(y),A=_t(.525,.697,T)*(1-_t(.779,.839,T))*_t(-.165,-.008,b)*(1-_t(.217,.292+.16*w,b));A>1e-4&&d.push({k:3*_,weight:A,x:y})}const g=(_,y)=>Math.exp(-((_/y)**2));a.forEach(({k:_,x:y})=>{const b=t.array[_+1],T=t.array[_+2],w=_t(.625,.744,T)*(1-_t(.796,.879,T))*_t(.104,.228,b)*(1-_t(.335,.381,b));if(w<.001)return;const A=Math.hypot(y,T-.589),R=y/A,M=(T-.589)/A,v=b-.25*(.79-T)-.0055*Math.sin(28*y+17*T),S=v-.246-.019*R*R-.021*R,E=v-.156+.045*Math.sin(11*y-.09),C=_t(.047,.154,ji(y)),L=.0071*g(S-.03,.033)-.0081*g(S,.016),D=.0084*g(S+.032,.028)-.0057*g(E,.014),z=w*(.33+.13*Math.sin(39*y)+.57*C);f.push({k:_,side:R,forward:M,rise:z*L,drop:z*D})});const x=Gl(h,c,!0),p=Gl(h,u,!0);return(_,y)=>{const b=_t(.051,.95,ji(_.yaw)),T=_t(.03,.32,_.pitch),w=_.sleep*_.lie,A=_t(1.06,1.76,ji(_.yaw));for(const E of c){const L=(.27+.94*_t(-.07,.14,E.x*Math.sign(_.yaw)))*b+1.21*w+.17*_.lie+.71*_.stretch+A*.61;E.mix=.58*hv(1,E.arm*.91*_.lie+E.back*L+(E.bow+.78*E.low)*_.stretch+E.front*(.64*b+T*.54+.87*w+.66*A))}x(34);const R=y.m.elements,M=.19+.58*T+.24*w+.19*_.lie-.34*_.chin;for(const{k:E,side:C,forward:L,rise:D,drop:z}of f){const H=Ni.clamp(M+C*_.yaw*.71,0,1.24)*(1-.87*_t(.76,1.12,C*_.yaw)),V=D*(.07+.71*H)+z*(.76*H),X=V*C,O=V*L,se=-.34*V;h[E]+=R[0]*X+R[4]*se+R[8]*O,h[E+1]+=R[1]*X+R[5]*se+R[9]*O,h[E+2]+=R[2]*X+R[6]*se+R[10]*O}const v=_t(.492,.939,_.pitch),S=_t(.79,1.12,ji(_.yaw))*_t(.17,.47,_.pitch);if(v+S>0){const E=m.copy(y.m).invert().elements;for(const{k:C,weight:L,x:D}of d){const z=h[C],H=h[C+1],V=h[C+2],X=E[0]*z+E[4]*H+E[8]*V+E[12],O=E[1]*z+E[5]*H+E[9]*V+E[13],se=E[2]*z+E[6]*H+E[10]*V+E[14],J=.242+2.16*X*X+.199*(se-.8)-_.jaw*.026,ee=O-J,le=.5*(ee+Math.sqrt(ee*ee+16e-5)),Q=S*_t(.021,.115,D*Math.sign(_.yaw)),q=L*le*Math.max(v,Q)*_t(.653,.776,se)*(1-_t(.143,.214,ji(X)))*(1-_t(.892,1.013,se));h[C]-=R[4]*q,h[C+1]-=R[5]*q,h[C+2]-=R[6]*q}if(v>0){for(const C of u)C.mix=.54*C.low*v;p(12)}}for(let E=0;E<l.length;E+=2){const C=l[E],L=l[E+1];h[C]=h[L],h[C+1]=h[L+1],h[C+2]=h[L+2]}}}const{max:er,min:Wl,exp:da,sqrt:fv}=Math;function Xo(i,e,t){const n=Wl(1,er(0,(t-i)/(e-i)));return n*n*(3-2*n)}function cf(i){const{position:e,normal:t,coatSite:n,bindPoint:o}=i.attributes,s=e.array,r=t.array,a=new Float32Array(s.length),l=new Float32Array(s.length),c=[];for(let p=0;p<e.count;p++){const _=o.getY(p),y=o.getZ(p),T=(1-Xo(.17,.33,_)*Xo(.496,.746,y))*(1-Xo(-.12,-.39,_))*(1-Xo(-.395,-.494,y))*(1-Xo(.291,.412,_));n.getX(p)===0&&T>.001&&c.push({k:3*p,compliance:T})}const h=new te,u=new te;let f=null,d=0,m=-10,g=0;function x(p){const _=er(.001,Wl(.16,p.time-d));if(d=p.time,!p.contact&&d-m>1.26){h.setScalar(0),u.setScalar(0),f=null;return}const y=p.contact?.current(),b=f?.current(),T=b&&y&&b.distanceToSquared(y)<.09&&f.rest.distanceToSquared(p.contact.rest)<.105;T?h.subVectors(y,b):h.setScalar(0),y?(f||(g=d-_),m=d,T?u.lerp(h.clone().multiplyScalar(.63/_).clampLength(0,1),1-da(-_*23)):u.setScalar(0)):u.multiplyScalar(da(-_*12)),f=p.contact;const w=1/er(1e-9,h.lengthSq()),R=(p.contact?.pressure??1)*(1-da(-17*er(0,d-g)));for(const{k:M,compliance:v}of c){let S=0,E=0,C=0,L=0;if(y){const H=s[M]-y.x,V=s[M+1]-y.y,X=s[M+2]-y.z,O=Wl(1,er(0,-(H*h.x+V*h.y+X*h.z)*w)),se=H+h.x*O,J=V+h.y*O,ee=X+h.z*O,le=(se*se+J*J+ee*ee)*33;if(le<1){const Q=r[M],q=r[M+1],re=r[M+2],ce=1/fv(Q*Q+q*q+re*re+1e-9);L=(1-le)**2*v*R*(1-.47*O);const ve=-(u.x*Q+u.y*q+u.z*re)*ce,N=(.079*le-.025+.031*ve)*ce;S=L*(N*Q+.031*u.x),E=L*(N*q+.031*u.y),C=L*(N*re+.031*u.z)}}const D=L>0?32:16,z=da(-_*D);for(let H=M;H<M+3;H++){const V=H===M?S:H===M+1?E:C,X=a[H]-V,O=l[H]+D*X;a[H]=V+(X+_*O)*z,l[H]=(l[H]-_*D*O)*z,s[H]+=a[H]}}}return{press:x,delta:h,pull:u}}const{min:Ra,max:tr,floor:oo,exp:dv}=Math,lf=.003,An=67,pv=An*An,mv=.35,gs=12,hf=Float32Array.from({length:2*gs+1},(i,e)=>dv(-.5*((e-gs)/4.72)**2));function ro(i,e,t){const n=Ra(1,tr(0,(t-i)/(e-i)));return n*n*(3-2*n)}function xv(i){const{position:e,bindPoint:t,coatSite:n}=i.attributes,o=e.array,s=i.index.array,r=new ot,a=new Float32Array(o.length),l=new Float32Array(e.count),c=An*(An+2*gs),h=new Float32Array(c),u=new Float32Array(c),f=new Float32Array(c),d=new Float32Array(c),m=An+2*gs,g=new Float32Array(pv);function x(_,y,b,T,w,A,R,M,v){for(let S=A;S<=R;S++){const E=S*m;for(let C=M;C<=v;C++){const L=C*m+S+gs;let D=0,z=0;for(let H=0;H<hf.length;H++){const V=hf[H],X=E+C+H;D+=_[X]*V,z+=y[X]*V}w?b[C*An+S]=D/tr(.001,z):(b[L]=D,T[L]=z)}}}const p=[];for(const _ of[-1,1]){const y=new Set,b=[],T=[];for(let w=0;w<s.length;w+=3){const A=s[w];if(!(t.getX(A)*_<-.012||t.getX(A)*_>.202||t.getY(A)<.345||t.getY(A)>.538||t.getZ(A)<.744))for(let R=w;R<w+3;R++)y.add(s[R]),b.push(s[R]*3)}for(const w of y){const A=_*t.getX(w),R=t.getY(w),M=n.getX(w)<0?ro(.003,.016,n.getY(w)):1,v=ro(.016,.047,A)*ro(.166,.128,A)*ro(.374,.41,R)*ro(.479,.444,R)*ro(.787,.848,t.getZ(w));v*M>0&&T.push({k:w*3,influence:v*M})}p.push({side:_,ids:Int32Array.from(y,w=>3*w),tri:Int32Array.from(b),move:T})}return _=>{const y=_.m.elements,b=r.copy(_.m).invert().elements;for(const{side:T,ids:w,tri:A,move:R}of p){for(const C of w){const L=o[C],D=o[C+1],z=o[C+2];a[C]=T*(b[0]*L+b[4]*D+b[8]*z+b[12])/lf,a[C+1]=(b[1]*L+b[5]*D+b[9]*z+b[13]-mv)/lf,a[C+2]=b[2]*L+b[6]*D+b[10]*z+b[14]}h.fill(0),u.fill(0),l.fill(0);for(let C=0;C<A.length;C+=3){const L=A[C],D=A[C+1],z=A[C+2],H=a[L],V=a[L+1],X=a[D]-H,O=a[D+1]-V,se=a[z]-H,J=a[z+1]-V,ee=T*(X*J-se*O);ee<=0||(l[L/3]+=ee,l[D/3]+=ee,l[z/3]+=ee)}for(const C of w){const L=a[C],D=a[C+1],z=a[C+2],H=oo(L),V=oo(D),X=L-H,O=D-V;if(H<0||V<0||H>=An-1||V>=An-1)continue;const se=l[C/3],J=H+V*m+gs,ee=se*(1-X),le=se*X,Q=ee*(1-O),q=le*(1-O),re=ee*O,ce=le*O;h[J]+=Q*z,u[J]+=Q,h[J+1]+=q*z,u[J+1]+=q,h[J+m]+=re*z,u[J+m]+=re,h[J+m+1]+=ce*z,u[J+m+1]+=ce}let M=An,v=0,S=An,E=0;for(const{k:C}of R){const L=oo(a[C]),D=oo(a[C+1]);L<0||D<0||L>=An-1||D>=An-1||(M=Ra(M,L),v=tr(v,L+1),S=Ra(S,D),E=tr(E,D+1))}x(h,u,f,d,!1,tr(0,S-gs),Ra(An-1,E+gs),M,v),x(f,d,g,null,!0,M,v,S,E);for(const{k:C,influence:L}of R){const D=a[C],z=a[C+1],H=oo(D),V=oo(z),X=D-H,O=z-V,se=H+V*An;if(H<0||V<0||H>=An-1||V>=An-1)continue;const J=(g[se]*(1-X)+g[se+1]*X)*(1-O)+(g[se+An]*(1-X)+g[se+An+1]*X)*O,ee=.96*L*(J-a[C+2]);o[C]+=y[8]*ee,o[C+1]+=y[9]*ee,o[C+2]+=y[10]*ee}}}}const{abs:uf,exp:k0,max:Sr,min:Xl,sign:gv}=Math,vn=(i,e)=>k0(-((i/e)**2));function an(i,e,t){const n=Xl(1,Sr(0,(t-i)/(e-i)));return n*n*(3-2*n)}function vv(i){const e=i.face={left:0,right:0,scent:0,reach:0,lift:0};let t=-1;return function(o,s){const{motion:r,contact:a}=i,l=a?.rest,c=l?an(.601,.818,l.z)*an(.241,.311,l.y)*an(.546,.403,l.y)*(a.pressure??1):0,h=l?2*an(-.064,.064,l.x)-1:0,u=Sr(r.inspect,s)*(1-i.sleep);u>.13&&t<0&&(t=i.time),u<.035&&(t=-1);const f=t<0?-2:i.time-t,d=u*(vn(f-.179,.088)+.87*vn(f-.477,.105)+.43*vn(f-.974,.143)),m=i.hunt?.41+.41*i.hunt.wind+.32*i.hunt.stroke:0,g=Sr(m,i.attention*.37+.58*i.alert,.69*u+.36*d),x=i.pleasure*(1-i.annoy),p=.29*an(.05,.38,i.lick)*an(.88,.52,i.lick)+.35*x+.55*i.nudge+.42*i.chin+.22*i.blink*(1-i.sleep),_=(y,b,T)=>{e[y]+=(b-e[y])*(1-k0(-T*o))};_("left",c*(1-h)*.5,c?19:9),_("right",c*(1+h)*.5,c?19:9),_("scent",d,24),_("reach",Xl(1,g)*(1-i.annoy)*(1-i.sleep),g>e.reach?16:6),_("lift",Xl(1,p),11)}}function yv(i){const{position:e,bindPoint:t,coatSite:n}=i.attributes,o=[];for(let r=0;r<t.count;r++){const a=t.getX(r),l=t.getY(r),c=t.getZ(r),h=uf(a);if(l<.268||l>.614||c<.655)continue;const f=(n.getX(r)<0?an(.003,.022,uf(n.getY(r))):1)*an(.655,.792,c),d=1-.94*an(.365,.44,l)*an(.178,.117,h),m=f*d*vn(l-.397,.06)*vn(h-.125,.056),g=f*vn(l-.529-.05*h,.032)*vn(h-.089,.061),x=vn(l-.382,.013)*vn(h-.018,.014)*an(.912,.949,c),p=f*d*an(.001,.035,h)*vn(h-.053,.051)*vn(l-.355-.123*h,.036)*an(.81,.916,c),_=f*vn(l-.337,.021)*vn(h-.05,.038)*an(.814,.913,c),y=an(.818,.924,c)*vn(l-.351-.061*h,.032),b=y*vn(h-.066,.033)*an(.012,.055,h),T=y*vn(h-.048,.04)*an(.002,.028,h),w=f*d*vn(h-.141,.063)*vn(l-.372,.046),A=f*an(.268,.298,l)*an(.347,.317,l)*an(.809,.905,c),R=f*an(.905,.969,c)*an(.35,.376,l)*an(.434,.397,l),M=f*vn(l-.474,.052)*vn(h-.171,.038);m+g+x+p+_+M+b+T+w+A+R<.001||o.push({k:3*r,side:gv(a),tip:R,chin:A,corner:b,pad:T,masseter:w,cheek:m,brow:g,nose:x,muzzle:p,lip:_,temple:M})}const s=e.array;return(r,a)=>{const l=a.m.elements,c=r.face,h=r.attention??0,u=c.reach+.091*r.breath-.23*r.sleep,f=c.scent+.35*r.breath+.35*r.jaw;for(const{k:d,side:m,tip:g,chin:x,corner:p,pad:_,masseter:y,cheek:b,brow:T,nose:w,muzzle:A,lip:R,temple:M}of o){const v=m<0?c.left:c.right,S=r.blink*(.32+.53*r.pleasure+.15*(r.soften??0))+.42*v,E=c.lift+.23*S+.063*r.breath,C=Sr(r.alert,h)*(.77+.23*m*r.gazeX)-.38*r.annoy-.23*r.gazeY,L=1-.74*Sr(r.jaw,c.scent)-.61*u,D=.0048*E+.0068*v-9e-4*L+8e-4*m*(1-r.jaw),z=m*((-.0043*u+.004*E-.008*v)*A+.0034*r.jaw*R+(.0023*S-.014*v)*b+.00165*f*w-.0036*S*M+(.0017*L+.0028*E-.0048*v)*y+(.0016*L-.0022*u)*_),H=(.0073*E+.0061*v)*b+.0044*S*M+(.0048*C-.0055*S)*T+(.0067*E+.0023*u+.0033*v+.0026*r.jaw)*A+.0018*f*w+(.0038*E+.0022*v-.002*u)*R+D*p-.001*L*_-8e-4*g+.0047*x,V=(.0033*S+.0014*r.breath-.009*v)*b+(.009*u-.0038*E-.0032*v)*A+.0015*f*w+.0017*S*T-.0024*r.jaw*R+(.0014*L-.007*v)*y+.0012*L*_-.0035*p-.0061*g-.008*x;s[d]+=l[0]*z+l[4]*H+l[8]*V,s[d+1]+=l[1]*z+l[5]*H+l[9]*V,s[d+2]+=l[2]*z+l[6]*H+l[10]*V}}}const{PI:Tr,sin:Ss,cos:O0,min:lo,max:_i,abs:Ca,sqrt:nr,atan2:_v,hypot:B0,exp:Ki}=Math,V0=.248,H0=.022,G0=.104,W0=(i=0)=>.202+.146*i,Qa=.119,X0=i=>.00307*(1-Pn(.14,.944,i)),qo=2*Tr,bv=.061,wv=.052,Ba=O0(Qa),Va=Ss(Qa);function Pn(i,e,t){const n=_i(0,lo(1,(t-i)/(e-i)));return n*n*(3-2*n)}const Zn=(i,e,t)=>i+(e-i)*t,Ha=.8317,Rh=.0758,Ga=.4715;function q0(i,e){const t=_i(-.6,i.gazeY),n=_i(i.alert,i.attention??0),o=e<0?i.face?.left:i.face?.right,r=(i.lie??0)*(.073+.052*(1-n))*(1-(i.track??0)*.78)+.082*(1-n)+.046*t+.025*e*i.gazeX+.132*(o??0);return i.blink>.97?1:lo(1,_i(0,r+(1-r)*i.blink*(1+.012*e)))}function j0(i,e,t,n=0){const o=_i(0,1-i*i),s=Ki(-((i+.857)**2)*54),r=Pn(.36,.018,e)*(.47-.53*n),l=(.00808+58e-5*t-e*(.00447+22e-5*t)-57e-5*r)*i-.0014*o+96e-5*o*i-.00263*s*(1-e)*nr(o)+48e-5*o*Ss(6.3*i+t),c=1-e*.27*Ca(i)**4,h=Pn(.41,.97,i),u=(.0306+.00501*r)*o**(.661-.105*h-.158*r)*(1-.083*i-.042*i*i-.03*s+.026*t+.035*h),f=Ki(-((i+.588)**2)*19),d=(.0256+.00197*r*(1-.66*h))*o**(.499+.192*e-.036*r*(1-.77*h))*(1+.082*i-.081*i*i-.135*s-.031*t-.065*f)+48e-5*o*Ss(6.7*i+.4*t),m=-n*o*(1-e)**1.42,g=l+.0038*m-d*(1-e**1.19)*c,x=l+.0067*m+u*(1-e**1.22)*c;return[g,x]}function ff(i,e,t,n,o){const{side:s,ca:r,sa:a,bx:l,by:c,bz:h,f:u,roll:f}=i,d=a>=0,m=.0388*r-X0(e),g=j0(r,e,s,o)[d?1:0],x=Ki(-((r+.94)**2)*33),p=Pn(.015,.54,-a)*(1-.69*e),_=Ki(-(((r+.58)/.44)**2)),y=d?18e-5:25e-5*(1+Ss(8.7*r+.52*s))+p*(76e-5+57e-5*_),b=(53e-5+.00235*x+y)*(1-e),T=Zn(m,l,u)-r*b*f,w=Pn(.72,1,e),A=(d?.00131:93e-5)*a*w*(1-f*f)*(1-u)**4,R=69e-5*a*x*f*f*w*(1-Pn(.84,1,e)),M=Zn(g,c,u)-a*b*f+A+R,v=T*T+M*M,S=B0(T-m,M-g),E=nr(_i(1e-6,.0515**2-v))+.0034*_i(0,1-v/.0398**2)**2,C=Zn(.046+6e-4*r,h,u)+.002*a*(1-u),L=d?1:.64,z=.00149+.00244*Pn(0,.0046,S)+.00112*x,H=E+z-C,V=.5*(H+nr(H*H+24e-6)),X=C+V*(1-Pn(.45,1,u)),O=Pn(-.5,.87,r),se=.009+.0027*O+9e-4*Ss(5.7*r+s),J=Ki(-(((S-se)/.0056)**2)),ee=L*(.0034*Ki(-(((S-.0046)/.0048)**2))-.00125*J)*(d?1:.34+.36*O),le=d?(.0029+.0036*Pn(.03,.83,a))*(.38+.62*Pn(-1,-.23,r))*Ss(Tr*u):.0028*Ss(Tr*u),Q=Pn(.02,.54,-a),q=m*m+g*g,re=nr(.0515**2-q)+.0034*_i(0,1-q/.0398**2)**2+.00149+.00112*x,ce=u*(1-.75*(1-u)**2),ve=Zn(re,h,ce),N=E+.00156-ve,G=ve+.5*(N+nr(N*N+38e-7)),B=Zn(E+z,G,Pn(0,.0036,S));let Z=Zn(E+z,X,Pn(0,.015,S));Z=Zn(Z,B,Q)+(1-Pn(.43,.92,u))*ee*.51+le+62e-5*a*w*(1-f)*Ki(-S/.009)-(.00242+.00176*x)*f*f;const W=Ki(-(((S-.0036)/.0049)**2)),U=Ki(-(((S-.012-.003*_)/.008)**2));Z+=p*(1-f*f)*(.00197+.00154*_)*W;const he=(.0012+.0027*_)*U*(1-Pn(.41,.86,u));Z-=p*he*Pn(91e-5,.0062,Z-E),f===1&&(Z=Zn(Z,E+48e-5,w)),t[n]=s*(Rh+Ba*T+Va*Z),t[n+1]=Ga+M,t[n+2]=Ha-.0018*s+Ba*Z-Va*T}function Mv(i){const e=i.attributes.position,t=e.count,n=Array.from(e.array);let o=i.index.array;const s=[],r=[],a=[],l=new Map,c=[];for(let d=0;d<t;d++){const m=[e.getX(d),e.getY(d),e.getZ(d)].map(g=>Math.round(g*1e5)).join();l.has(m)||l.set(m,d),c[d]=l.get(m)}for(const d of[-1,1]){const m=[];for(let M=0;M<t;M++){const v=e.getX(M)*d-Rh,S=e.getZ(M)-Ha+.0018*d,E=Ba*v-Va*S,C=e.getY(M)-Ga,L=Va*v+Ba*S,D=E/bv,z=(C-E*.111)/wv;m.push({x:E,y:C,z:L,u:D,v:z,a:(_v(z,D)+qo)%qo,inside:D*D+z*z<1&&e.getZ(M)>.756})}const g=[],x=new Map,p=(M,v)=>{const S=c[M],E=c[v];x.delete(E*t+S)||x.set(S*t+E,S)};for(let M=0;M<o.length;M+=3){const v=o[M],S=o[M+1],E=o[M+2];if(v>=t||S>=t||E>=t||!(m[v].inside||m[S].inside||m[E].inside)){g.push(v,S,E);continue}p(v,S),p(S,E),p(E,v)}const _=Array.from(x.values()).sort((M,v)=>m[M].a-m[v].a);if(_.length<12||new Set(_).size!==_.length)throw Error("Unexpected orbital boundary");a.push(..._);const b=Array.from({length:168},(M,v)=>qo*v/168).filter(M=>_.every(v=>Ca(M-m[v].a)>.006||M===0||M===Tr));b.push(..._.map(M=>m[M].a));for(const M of[...b])M>0&&M!==Tr&&!b.some(v=>Ca(v-(qo-M))<1e-8)&&b.push(qo-M);b.sort((M,v)=>M-v);const T=4,w=21+T,A=[];for(const M of b){let v=_.findIndex(le=>m[le].a>=M);v<0&&(v=0);const S=_[(v+_.length-1)%_.length],E=_[v],C=m[S],L=m[E],D=O0(M),z=Ss(M),H=C.u*z-C.v*D,V=L.u*z-L.v*D,X=_i(0,lo(1,H/(H-V))),O=Zn(C.x,L.x,X),se=Zn(C.y,L.y,X),J=Zn(C.z,L.z,X),ee=[];for(let le=0;le<w;le++){const Q=_i(0,le-T)/(w-T),q=.44*Q+.56*Q*Q,re=_i(0,1-le/T),ce={side:d,ca:D,sa:z,bx:O,by:se,bz:J,f:q,roll:re},ve=n.length/3;ff(ce,0,n,3*ve),s.push(ce),ee.push(ve);const N=ee[lo(le,T)]*3,G=B0(n[ve*3]-n[N],n[ve*3+1]-n[N+1],n[ve*3+2]-n[N+2]);r.push(q-1-re,G+1e-4)}A.push(ee)}const R=(M,v,S)=>d>0?g.push(M,v,S):g.push(M,S,v);for(let M=0;M<A.length;M++){const v=A[M],S=A[(M+1)%A.length];for(let E=0;E<w-1;E++)R(v[E],v[E+1],S[E]),R(v[E+1],S[E+1],S[E])}for(let M=0;M<_.length;M++){const v=_[M],S=_[(M+1)%_.length],E=b.indexOf(m[v].a),L=(b.indexOf(m[S].a)-E+A.length)%A.length,D=w-1;for(let z=0;z<L;z++){const H=A[(E+z)%A.length],V=A[(E+z+1)%A.length];R(H[D],z<L/2?v:S,V[D]),z===Math.ceil(L/2)-1&&R(v,S,V[D])}}o=g}for(const[d,m]of Object.entries(i.attributes)){const g=m.itemSize,x=new Float32Array(n.length/3*g);x.set(d==="position"?n:m.array),i.setAttribute(d,new Ht(x,g))}i.setIndex(o),i.computeVertexNormals();let h,u;const f=[-1,0,1].map(d=>Array.from({length:17},(m,g)=>{const x=new Float32Array(s.length*3);for(let p=0;p<s.length;p++)ff(s[p],g/16,x,3*p,d);return x}));return{start:t,paint:d=>{d.set(r,2*t);for(const m of a)d[2*m+1]=.035},pose(d,m){const g=i.attributes.position.array,x=m.m.elements;for(let p of[-1,1]){const _=q0(d,p)*16,y=lo(15,Math.floor(_)),b=_-y,T=lo(1,Ca(d.gazeY)),w=d.gazeY<0?0:2,A=f[1][y],R=f[1][y+1],M=f[w][y],v=f[w][y+1],S=E=>Zn(Zn(A[E],R[E],b),Zn(M[E],v[E],b),T);for(let E=0;E<s.length;E++){if(s[E].side!==p)continue;const C=E*3,L=C+3*t,D=S(C),z=S(C+1),H=S(C+2);g[L]=x[0]*D+x[4]*z+x[8]*H+x[12],g[L+1]=x[1]*D+x[5]*z+x[9]*H+x[13],g[L+2]=x[2]*D+x[6]*z+x[10]*H+x[14]}}h??=yv(i),h(d,m),u??=xv(i),u(m)}}}const{abs:Zi,min:lr,max:ln}=Math;function oe(i,e,t){const n=ln(0,lr(1,(t-i)/(e-i)));return n*n*(3-2*n)}const xs=(i,e,t)=>i+(e-i)*t;function Sv(i){const[,e,t,n]=i.bones,o=e.pos,s=t.pos,r=n.pos.clone(),a=n.m.elements;r.x+=a[8]*.068,r.z+=a[10]*.068;function l(u,f,d,m){const g=f.x-u.x,x=f.z-u.z,p=1/ln(1e-4,g*g+x*x);return(_,y)=>{const b=_-u.x,T=y-u.z,w=ln(0,lr(1,(b*g+T*x)*p)),A=(b-g*w)**2+(T-x*w)**2,R=ln(0,1-A/(d*d));return-.763+(xs(u.y,f.y,w)+m+.763)*R}}const c=l(s,r,.172,.139);if(!i.fore)return c;const h=l(o,s,.19,.152);return(u,f)=>ln(h(u,f),c(u,f))}function df(i){const[e,,t]=i.bones;return oe(.448,.216,e.pos.y-t.pos.y)*oe(-.412,-.654,t.pos.y)}function pf(i){return oe(.187,.068,Zi(i.x))*oe(-.539,-.424,i.y)}function Tv(i,e){const{position:t,bindPoint:n,coatSite:o}=i.attributes,s=t.array,r=[],a=[],l=[],c=[],h=[[],[]],u=[[],[]],f=[[],[]],d=[],m=[],g=[[],[]];for(let p=0;p<t.count;p++){const _=n.getX(p),y=n.getY(p),b=n.getZ(p),T=_>0?1:-1,w=3*p,A=Zi(_),R=oe(-.491,-.584,y)*oe(.419,.542,b);R&&m.push({k:w,pad:R});const M=oe(.059,-.092,y)*oe(-.586,-.498,y)*oe(.253,.382,b)*oe(.009,.086,A);if(M){const P=(.083-y)/.618,$=.47-.031*oe(.083,-.22,y)+.049*oe(-.22,-.535,y),ie=b-$,xe=2*(.51-Math.sqrt((.5-P)**2+.01));f[T>0?1:0].push({k:w,arm:M,u:P,progress:P+.234*(1-P)**2,rounded:xe,depth:ie,lateral:_-T*.138})}const v=oe(.143,-.093,y)*oe(-.318,-.215,y)*oe(.303,.517,b)*oe(.744,.601,b),S=oe(.027,-.14,y)*oe(-.312,-.217,y)*oe(.082,.241,b)*oe(.489,.394,b)*oe(.124,.035,A),E=oe(.142,-.011,y)*oe(-.336,-.226,y)*oe(-.041,.146,b)*oe(.452,.318,b)*oe(.004,.074,A);v+E+S>0&&d.push({k:w,side:T,z:b,keel:v,underarm:E,armpit:S,sag:oe(.103,.007,A),center:oe(.198,.018,A)});const C=oe(-.05,.119,y)*oe(.445,.334,y)*oe(.096,.236,b)*oe(.57,.41,b)*oe(.013,.103,A);C&&h[T>0?1:0].push({k:w,blade:C,dorsal:oe(.12,.324,y),offset:b-.46+.42*y});const L=oe(.241,.376,b)*oe(.792,.68,b)*oe(.248,.115,y)*oe(-.583,-.478,y);if(L){const P=oe(.083,.24,A),$=oe(-.026,-.233,y)*oe(-.5,-.295,y)*oe(.024,.098,A),ie=oe(-.272,-.395,y)*oe(-.554,-.449,y)*oe(.017,.076,A),xe=oe(-.091,-.244,y)*oe(-.432,-.277,y)*oe(.431,.537,b)*oe(.026,.104,A),Y=oe(.12,.018,Zi(b-.371-.15*y))*oe(.182,.031,y)*oe(-.323,-.194,y)*P,we=oe(.34,.547,b),Me=oe(.025,.123,A)*oe(.209,.064,y)*oe(-.237,-.11,y),De=oe(.507,.616,b)*oe(.231,.057,y)*oe(-.326,-.167,y),Se=De*oe(.107,.003,Zi(A-.142-.458*y)),Pe=De*oe(.109,.005,Zi(A-.202-.148*y)),Re=P*oe(.454,.556,b)*oe(.171,.01,y)*oe(-.399,-.135,y),Oe=De*oe(.139,.018,A),Te=we*oe(.238,-.081,y)*oe(-.254,-.137,y)*oe(.228,.042,A),de=we*oe(.014,.11,y)*oe(.243,.145,y)*oe(.218,.071,A);g[T>0?1:0].push({k:w,sleeve:L,outer:P,elbow:$,tendon:ie,extensor:xe,seam:Y,bib:Te,throat:de,shoulder:Me,furrow:Se,shoulderCap:Pe,outerArm:Re,breast:Oe,front:we})}const D=oe(.16,-.097,y)*oe(-.449,-.292,y)*oe(-.472,-.306,b)*oe(.663,.495,b);if(D){const P=oe(-.26,.417,b),$=oe(.008,.114,A),ie=oe(.092,.032,A)*oe(.088,-.092,b),xe=oe(.12,.201,A),Y=oe(-.28,-.188,y)*oe(.024,-.104,y);u[T>0?1:0].push({k:w,y,z:b,forward:P,center:$,medial:ie,flank:xe,belly:Y,compress:D})}const z=oe(-.173,.026,y)*oe(.296,.135,y)*oe(.36,.655,b),H=oe(.193,.396,y)*oe(.543,.367,y)*oe(-.126,.589,b)*oe(.742,.566,b),V=oe(-.067,-.195,y)*oe(-.272,-.213,y)*oe(.029,-.139,b)*oe(-.263,-.167,b);if(z+H+V>0&&c.push({k:w,tuck:z,scruff:H,groin:V}),y<-.375&&y>-.656&&b<-.27&&b>-.55){const P=oe(-.375,-.449,y)*oe(-.619,-.548,y-.174*(b+.405)),$=ln(0,lr(1,(-.438-y)/.227)),ie=b+.466-.052*$*$;a.push({k:w,side:T,blend:P,u:$,depth:ie})}if(y<-.464||y>.325||b>.727||b<-.555)continue;const X=oe(.325,.224,y)*oe(-.555,-.455,b)*oe(.727,.59,b)*(1-o.getX(p)),O=X*oe(-.072,.147,y)*oe(.149,-.266,b),se=X*oe(-.051,.133,y)*oe(-.447,-.232,b)*oe(.13,-.154,b),ee=oe(.047,.138,y)*oe(-.495,-.31,b)*(.048*oe(.051,.301,y)*oe(.149,-.224,b)-.59*(.158*O+.055*se)),le=oe(.079,.256,y)*oe(-.466,-.276,b)*oe(.067,-.144,b),Q=X*oe(.003,.022,A)*oe(.105,.071,A)*oe(-.325,-.218,y)*oe(-.075,-.168,y)*oe(-.175,-.291,b),q=X*oe(-.299,-.435,b)*oe(.134,-.06,y)*oe(-.257,-.125,y),re=X*oe(-.21,-.436,b)*oe(.127,-.115,y)*oe(-.394,-.226,y),ce=X*oe(-.297,-.103,y)*oe(.199,.05,y)*oe(.045,-.209,b),ve=X*oe(.15,-.133,b)*oe(-.432,-.252,b)*oe(-.235,-.046,y)*oe(.239,.14,y),N=oe(.045,.174,A),G=oe(-.453,-.365,y)*oe(.235,.031,y)*oe(-.064,-.234,b)*oe(.011,.082,A+oe(-.19,-.279,y)*.07);if(G>0){const P=oe(-.192,-.443,y),$=oe(.037,-.21,y)*(1-P),ie=N*oe(.12,-.061,y)*oe(-.419,-.248,y)*oe(-.49,-.302,b)*oe(-.115,-.255,b);l.push({k:w,side:T,x:_,y,z:b,leg:G*(1-o.getX(p)),shin:P,knee:$,glute:ie})}const B=X*oe(.015,-.098,y)*oe(-.34,-.208,y),Z=B*oe(.184,.335,b),W=oe(.141,-.044,y)*oe(-.193,-.105,y)*oe(.354,.489,b)*oe(.768,.61,b),U=oe(.021,-.098,y)*oe(-.319,-.184,y)*oe(.22,.414,b)*oe(.648,.559,b)*oe(.027,.144,A),he=B*oe(.186,.012,b),pe=X*oe(.041,.225,y)*oe(.04,-.284,b),ge=oe(-.239,-.506,b),fe=X*oe(-.303,-.223,y)*oe(.091,-.114,y)*oe(-.322,-.133,b)*oe(.213,.045,b)*oe(.133,.202,A),j=X*oe(.153,.01,y)*oe(-.365,-.217,y)*oe(-.56,-.329,b)*oe(.143,-.024,b)*oe(.01,.07,A),ne=X*oe(.079,-.07,y)*oe(-.25,-.168,y)*oe(.097,.253,b)*oe(.493,.315,b)*oe(.062,.147,A),ue=X*oe(.114,-.066,y)*oe(-.233,-.156,y)*oe(.319,.492,b)*oe(.741,.618,b)*oe(.042,.147,A),I=X*oe(.115,-.036,y)*oe(-.252,-.089,y)*oe(.437,.633,b);O+re+ce+he+Z+W+U+ve+Q+q+se+pe+fe+I+j+ne+ue>0&&r.push({k:w,side:T,outer:N,ridge:ee,curve:le,crest:O,roll:ce,flank:he,bib:W,hollow:U,breast:Z,seat:re,barrel:ve,medial:Q,rump:q,loin:se,cap:pe,fold:fe,apron:I,slope:ge,shelf:ue,axilla:ne,waist:j,bindZ:b})}function x(p){const _=oe(.14,.99,p.stretch);if(_)for(const{k:L,tuck:D,scruff:z,groin:H}of c)s[L+1]+=_*(.107*D+.091*z+.064*H),s[L+2]-=_*(.127*z-.025*D);const y=oe(.014,.42,p.crouch)*oe(.63,.079,p.stretch+p.lie),b=oe(.435,.011,p.lie+p.stretch+p.motion.waking)*(1-y);if(p.walk>.001||b)for(let L=0;L<2;L++){const{foot:D,bones:z,side:H}=e[2*L],V=2*oe(-.34,.35,D.pos.z-z[0].pos.z-.067)-1,X=oe(.109,.008,D.pos.y-D.p.y),O=b*(.48+.23*H*p.motion.weight);for(const{k:se,blade:J,dorsal:ee,offset:le}of h[L]){const Q=oe(.16,.009,Zi(le+.059*V)),q=J*p.walk;s[se]+=H*J*(p.walk*(.008+.012*X)+O*.018)*Q,s[se+1]+=ee*(q*((.012+.023*X)*Q-.009*(1-X))+J*O*.017*Q),s[se+2]-=q*ee*V*.019}}const T=ln(p.walk,oe(.23,1.22,p.motion.gait)*oe(.39,.073,p.sit+p.lie+p.stretch));if(T>.001)for(let L=0;L<2;L++){const D=e[2*L].bones[1].pos,z=e[2*L+1].bones[1].pos,H=oe(.896,.302,D.z-z.z),V=oe(.465,.215,D.z),X=oe(-.167,-.04,z.y)*oe(-.412,-.212,z.z);for(const{k:O,y:se,z:J,forward:ee,center:le,medial:Q,flank:q,belly:re,compress:ce}of u[L]){const ve=T*ce*ln(Q,.87*H,.94*X*(1-ee),.89*V*ee),N=xs(-.113,xs(z.z+.28,D.z-.439,ee),1-Q),G=xs(.023,xs(z.y+.199,D.y+.22,ee),1-Q);s[O]+=(L?1:-1)*ve*le*(.029+.013*Q-.012*q+.036*ee*(1-q)),s[O+1]+=ve*(se+.025+.51*G+.043*re*(1-q)-s[O+1]),s[O+2]+=ve*(J+N*.61-s[O+2])}}const w=oe(.145,.264,e[2].bones[2].pos.x-e[0].bones[2].pos.x);if(b)for(let L=0;L<2;L++){const{bones:D,foot:z,side:H}=e[2*L],V=oe(.115,.009,z.pos.y-z.p.y),X=oe(.003,.033,H*(D[1].pos.x-D[2].pos.x)),O=oe(.021,.125,(D[0].pos.z+D[2].pos.z)*.5-D[1].pos.z),se=2*oe(-.231,.242,z.pos.z-D[0].pos.z-.068)-1,J=oe(.079,.814,p.sit),ee=(1-T)*w,le=se*T,Q=H*p.motion.weight,q=1-V;for(const{k:re,sleeve:ce,outer:ve,elbow:N,tendon:G,extensor:B,seam:Z,bib:W,throat:U,shoulder:he,furrow:pe,shoulderCap:ge,outerArm:fe,breast:j,front:ne}of g[L]){const ue=ce*b;s[re]+=H*ue*(-ee*(.011+.011*X*V+.013*ve)*N+.004*w*G-.026*Z-.006*ve*he-(.017-.004*Q)*fe),s[re+1]+=ue*(-W*(.005+.003*J)+.014*j+he*(.021*q+.012*se-.011*V)),s[re+2]+=ue*(ge*(.013+.025*le+.021*q)-(.032-.008*q)*pe-.021*j),s[re+2]+=ue*(-.014*W-.006*U+.018*G*(1-ne)+.021*B*O)}}const A=ln(y,.76*oe(.06,.5,p.motion.waking)),R=oe(.08,.65,p.stretch);if(A||R)for(let L=0;L<2;L++){const D=e[2*L].bones,z=D[0].pos,H=D[1].pos,V=D[2].pos,X=V.x-z.x,O=V.y-z.y,se=V.z-z.z,J=ln(.001,Math.hypot(O,se)),ee=ln(A,.398*R*oe(.026,.195,se))*oe(.659,.428,J);if(ee<=0)continue;const le=e[2*L].side*.068*oe(.304,.09,H.z);for(const{k:Q,arm:q,u:re,progress:ce,rounded:ve,depth:N,lateral:G}of f[L]){const B=q*ee,Z=z.x+X*re+(H.x-z.x-.5*X+le)*ve+G,W=z.z+se*ce+(H.z-z.z-.5*se)*ve-1.19*N*O/J,U=z.y+O*ce+(H.y-z.y-.5*O)*ve+1.19*N*se/J;s[Q]+=B*(Z-s[Q]),s[Q+1]+=B*(U-s[Q+1]),s[Q+2]+=B*(W-s[Q+2])}}const M=oe(.298,.576,e[2].foot.pos.x-e[0].foot.pos.x),v=ln(pf(e[0].bones[2].pos),pf(e[2].bones[2].pos)),S=oe(.012,-.149,lr(-e[0].foot.pos.x,e[2].foot.pos.x)),E=(.26+.74*M)*(1-v)*(1-S),C=ln(S,oe(.326,.118,lr(e[0].bones[1].pos.z,e[2].bones[1].pos.z)));if(y||p.sit)for(const{k:L,side:D,z,keel:H,underarm:V,armpit:X,sag:O,center:se}of d){const J=e[D>0?2:0].bones[1].pos,ee=oe(.55,.403,J.z)*oe(.13,.89,p.sit);s[L]-=D*V*y*.007;const le=.031+(.061-.108*O)*E-(.054+.076*M-.082*v)*se,Q=.027*se+M*(.041*se-.021)-.036*E*(1-O);s[L+1]+=y*(.023*V+.068*X*C+le*H),s[L+2]+=y*(Q*H+V*(z*ln(.31,J.z/.479)-s[L+2])),s[L+2]+=V*ee*(J.z-.228-.039*b+.433*z-s[L+2])}}return p=>{x(p);const _=p.sit+p.lie,y=oe(.013,.62,p.motion.waking);if(_+y<.001)return;const b=y*oe(.22,.607,p.motion.reach),T=oe(.14,.98,_),w=oe(.15,.97,p.lie),A=w*oe(.84,.998,p.sleep);if(A)for(const{k:C,pad:L}of m)s[C+1]-=.0012*A*L*oe(-.69,-.62,s[C+1])*oe(.158,.079,Zi(s[C]));const R=oe(.59,.996,_),M=R*oe(.11,.88,p.sit),v=M&&[M*df(e[1]),M*df(e[3])];for(const{k:C,side:L,x:D,y:z,z:H,leg:V,shin:X,knee:O,glute:se}of l){const[J,ee,le]=e[L>0?3:1].bones,Q=V*T,q=J.pos,re=ee.pos,ce=le.pos,ve=H+.3+.167*X,N=D-L*.143,G=M*O*oe(-.198,-.32,H),B=G*ln(0,re.z-ce.z-.221),Z=q.x*(1-X-O)+re.x*O-L*.035*G+ce.x*X+N+.009*L*se,W=q.y+.662*z+.064+.051*O+.159*ve,U=q.z*(1-O-X)+re.z*O-B+ce.z*X+ve-(.084+.053*w)*O;s[C]+=Q*(Z-s[C]),s[C+1]+=Q*(xs(W,ce.y+.88*(z+.439),X)-s[C+1]),s[C+2]+=Q*(U-s[C+2])}for(const{k:C,side:L,blend:D,u:z,depth:H}of a){const[,,V,X]=e[L>0?3:1].bones,O=V.pos,se=X.pos,J=T*D,ee=xs(O.y,se.y,z)+H*1.08-.008,le=xs(O.z,se.z,z);s[C+1]+=(ee-s[C+1])*J,s[C+2]+=(le-s[C+2])*J}const S=e.map(Sv),E=y*oe(.132,.355,_)*oe(.94,.651,_);for(const{k:C,side:L,outer:D,ridge:z,curve:H,crest:V,roll:X,flank:O,bib:se,hollow:J,breast:ee,seat:le,barrel:Q,medial:q,rump:re,loin:ce,cap:ve,fold:N,apron:G,slope:B,shelf:Z,axilla:W,waist:U,bindZ:he}of r){const pe=s[C],ge=s[C+1],fe=s[C+2],j=L===1?2:0,ne=e[j+1].bones[1].pos,ue=oe(-.082,.073,fe-ne.z-.56*(ge-ne.y)),I=O*D*T*ue*oe(.247,.082,fe-ne.z),P=T&&O?ln(S[1](pe,fe),S[3](pe,fe)):0,$=(w||y)&&ee?ln(S[0](pe,fe),S[2](pe,fe)):0,ie=le*R,xe=e[j+1].bones[2].pos,Y=oe(.045,-.079,fe-xe.z);s[C]+=L*(D*X*T*.031-.018*I+.027*D*ie+.023*Q*D*T),s[C]+=T*q*(L*(.049-.012*w)+.014*p.motion.settle-s[C]),s[C+1]+=.044*I+(.158*T-.031*w)*V-.02*X*R*D-ie*(.043+.223*Y),s[C+1]+=M*z,s[C+2]-=M*H*.054,s[C+1]+=ce*(.055*T-.035*w)-R*re*Y*(.145-.061*w),s[C+1]+=ve*(.012*T-.012*w-(.048*T+.057*w)*B),s[C+2]-=ve*.024*T*(1-B);const we=N*R*(.85+.15*p.motion.settle*L);s[C]+=L*we*(.038+.042*w),s[C+1]-=we*(.074+.083*w);const Me=U*E;s[C+2]+=Me*(he+.061-s[C+2]),s[C+1]+=Me*oe(-.277,-.427,he)*.43*(n.array[C+1]+e[j+1].bones[0].pos.y-s[C+1]);const{ahead:De=0,lift:Se=0,release:Pe=0}=e[j].knead,Re=ln(Se,Pe);s[C+2]+=.65*(w+Re*.22)*W*(he+.043+.114*De-s[C+2]);const Oe=e[j^2].knead.lift||0,Te=ln(Se,Oe*(1-D));s[C+1]+=Te*.063*G+.034*Se*Z,s[C]-=.009*L*Se*Z;const de=w*G*D;s[C]-=L*de*.023,s[C+2]-=de*.024,s[C+1]-=w*(se*(.144-.08*p.sleep-.018*D)-(.022+.019*p.sleep)*J),s[C+1]+=.044*de+.047*b*se+.048*De*Z;const Xe=$+.014*y+.032*de+(.048*De+.052*Se)*Z;if(s[C+1]+=T*O*ln(0,P+.012*w-s[C+1])+ln(w,y)*ee*ln(0,Xe-s[C+1]),s[C+1]-=.038*w*O*oe(-.155,.02,fe)*oe(.255,.013,fe),s[C+1]+=.072*re*T*(1-R),s[C]+=L*.062*w*(1-w)*q*oe(-.181,-.262,n.array[C+1]),s[C+2]+=.018*I-.037*X*R-.04*ie,M&&he<.062){const K=s[C+1]-xe.y,ze=s[C+2]-xe.z,Le=L*(s[C]-xe.x),Ue=1-o.getX(C/3),Ce=M*Ue*oe(.062,-.128,he)*oe(.052,.194,Le),be=oe(-.177,.187,ze),Fe=Ce*oe(.079,.275,K)*oe(.628,.332,K);s[C+2]+=Fe*be*.342*(ne.z-xe.z);const He=Ce*oe(-.087,.115,K)*oe(.446,.124,K);s[C]-=L*He*(.019+.061*be),s[C+1]-=He*(.114-.045*be);const Qe=v[j/2]*Ue*oe(.021,-.154,he),ut=Qe*oe(.15,.21,Zi(n.array[C]))*oe(-.449,-.365,he)*oe(.021,.099,Le)*oe(.389,.111,K)*oe(-.062,.068,K),Lt=oe(.272,.05,ze);s[C]+=L*ut*(.021-.046*oe(.092,.154,Le)),s[C+1]-=ut*(.029+.151*Lt),s[C+2]+=ut*(.033-.065*Lt);const kt=Qe*oe(.077,.135,Le)*oe(.132,.265,K)*oe(.547,.365,K)*oe(.193,.039,Zi(s[C+2]-ne.z));s[C]+=L*kt*.023,s[C+2]+=kt*.026}}}}const{abs:Ev,min:Av,max:Er,sqrt:ql}=Math;function Ci(i,e,t){const n=Av(1,Er(0,(t-i)/(e-i)));return n*n*(3-2*n)}function pa(i,e,t){const n=Ev(i),s=.101*(Ci(.143,-.051,t)*Ci(-.363,-.163,t)*Ci(.151,.254,n))*Ci(.016,.233,e)*Ci(.815,.349,e),r=Ci(-.739,-.623,t)*Ci(-.296,-.443,t)*Ci(.262,.075,n),a=.885*Er(0,e),l=Er(0,.927*(t+.674)),c=.5*(a+l-ql((a-l)*(a-l)+.018*a*l));return s-r*c*Ci(.834,.387,e)}function Rv(i,e){const{position:t,normal:n,bindPoint:o,coatSite:s}=i.attributes,r=t.array,a=n.array,l=[];for(let c=0;c<t.count;c++)o.getZ(c)<.298&&s.getY(c)<.417&&l.push(c);return(c,h,u)=>{const f=Ci(.634,.997,c.sit);if(!f)return;const d=e.bones;let m=d[7].pos,g=m.x,x=m.y,p=m.z;for(let y=6;y>=0;y--){const{pos:b,m:T}=d[y],w=b.x-g,A=b.y-x,R=b.z-p;g=b.x,x=b.y,p=b.z;const M=A+f*(.014/18-A),v=w*w+R*R,S=ql(Er(0,1+(A*A-M*M)/Er(v,1e-10)));b.set(m.x+S*w,m.y+M,m.z+S*R),T.elements[12]+=b.x-g,T.elements[13]+=b.y-x,T.elements[14]+=b.z-p,m=b}if(!h)return;const _=.001;for(let y=0;y<l.length;y++){const b=l[y],T=b*3,w=b*4,A=r[T],R=r[T+1]+.711,M=r[T+2];if(M>=.143||M<=-.739||R>=.834||R<=0)continue;const v=pa(A,R,M);if(!v)continue;const S=f*(pa(A+_,R,M)-v)/_,E=1+f*(pa(A,R+_,M)-v)/_,C=f*(pa(A,R,M+_)-v)/_;h[w+1]=r[T+1]+=f*v;const L=w+2*u;h[L+1]=S*h[L]+E*h[L+1]+C*h[L+2];const D=a[T+1]/E,z=a[T]-S*D,H=a[T+2]-C*D,V=1/ql(z*z+D*D+H*H+1e-20);h[w+u]=a[T]=z*V,h[w+u+1]=a[T+1]=D*V,h[w+u+2]=a[T+2]=H*V}}}function Cv(i,e){const{position:t,bindPoint:n,coatSite:o}=i.attributes,s=t.array,r=[[],[]],a=[],{min:l,max:c,abs:h,exp:u}=Math;function f(m,g,x){const p=l(1,c(0,(x-m)/(g-m)));return p*p*(3-2*p)}const d=(m,g)=>u(-(m*m)/(g*g));for(let m=0;m<t.count;m++){const g=n.getX(m),x=n.getY(m),p=n.getZ(m),_=h(g),y=f(-.415,-.266,p)*f(.022,-.117,p)*f(.063,.226,x);y&&a.push({k:3*m+1,drop:y*(.037*d(_-.153,.068)-.022*d(_,.117))});const b=f(.065,-.047,p)*f(.206,.078,x)*f(-.598,-.53,x)*(1-o.getX(m));if(!b)continue;const T=f(.103,.21,_),w=f(.172,.049,_),A=d(p+.038,.166)*d(x+.197,.117)*w,R=d(p+.286-.164*x,.143)*d(x+.08,.203)*T,M=d(p+.087-.062*x,.11)*d(x+.019,.205)*T,v=d(p+.179,.142)*d(x+.218,.119)*f(.025,.129,_),S=d(x+.341,.086)*f(-.455,-.284,p),E=d(x+.211,.134)*f(-.314,-.454,p)*f(.081,.14,_),C=d(x+.337,.067)*f(-.39,-.476,p),L=d(x+.427,.067)*f(-.413,-.528,p),D=d(x+.494,.066)*f(-.492,-.418,p),z=d(x+.494,.077)*(_-.143),H=1.34*g*d(g,.069)*f(.002,-.108,x)*f(-.342,-.186,x)*f(-.436,-.354,p)*f(-.116,-.229,p),V=T*d(p+.335,.152)*d(x+.196,.133)*(f(-.271,-.124,x)-.5),X=d(x+.252,.129)*d(p+.443,.082)*d(_-.113,.073)*f(.018,.079,_)*(_-.103),O=d(p+.441,.084)*d(_-.106,.091)*d(x+.214,.117)*(x+.217);r[g>0?1:0].push({k:3*m,limb:b,popliteal:O,crease:V,inward:X,inner:H,belly:A,muscle:R,fold:M,knee:v,shin:S,calf:E,tendon:C,heel:L,ankle:D,shaft:z})}return m=>{const g=f(.385,.941,m.sit),x=f(.46,.994,m.sit+m.lie),p=f(.267,.911,m.lie);if(p)for(const{k:_,drop:y}of a)s[_]-=p*y;for(let _=0;_<2;_++){const{side:y,bones:b}=e[_*2+1],[T,w,A,R]=b,M=f(.059,.246,A.pos.y-R.pos.y),v=f(.089,.004,R.pos.y-R.p.y),S=f(-.1,.219,w.pos.z-T.pos.z),E=T.pos.y-A.pos.y,C=f(.636,.43,E),L=f(.17,.497,E)*(1-x),D=f(.49,.363,E)*f(.267,.063,T.pos.z-A.pos.z)*(1-x),z=L+.54*g,H=p*.111,V=.84*C;for(const{k:X,limb:O,popliteal:se,crease:J,inward:ee,inner:le,belly:Q,muscle:q,fold:re,knee:ce,shin:ve,calf:N,tendon:G,heel:B,ankle:Z,shaft:W}of r[_]){const U=O*L,he=O*M,pe=O*z,j=O*g*f(.095,.186,y*s[X])*f(-.61,-.443,s[X+1])*f(-.075,-.336,s[X+1])*f(-.306,-.047,s[X+2])*f(.2,-.053,s[X+2]);s[X]+=U*le+y*(.035*j+pe*(.005*(1+C)*q-.019*re+.009*ce)+he*(V*ee+.006*N-.075*W)),s[X+1]+=.38*O*D*se+.018*j+U*(.027*Q-.023*ce-.014*q)+he*(.012*ve+.006*B)+O*H*J,s[X+2]+=U*((.041-.015*S)*ce+.006*Q-.008*ve)+.072*j+he*((.015+.006*S)*B-.005*N+.018*G+(.003+.004*v)*Z)}}}}function je(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}const mf=i=>je(.116,.01,i.pos.y-i.p.y);function Pv(i,e){const{bindPoint:t,position:n}=i.attributes,o=n.array,s=[],r=[[],[]],a=[[],[]];for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),f=Math.abs(c),d=je(.019,.312,u)*je(.664,.391,u)*je(.06,.315,h)*je(.47,.369,h),g=je(-.136,.217,h)*je(.436,.201,h)*je(.117,.431,u)*je(.82,.596,u)*je(.055,.221,f),x=je(.569,.724,u)*je(.846,.773,u)*je(-.101,.019,h)*je(.31,.149,h);d+g+x>.001&&s.push({k:3*l,back:d,capeSide:g,breast:x,side:c<0?-1:1});const p=je(.014,.057,f)*je(.156,.094,f)*je(.321,.444,u)*je(.618,.528,u)*je(-.097,-.213,h)*je(-.512,-.361,h),_=je(-.035,.257,u)*je(.893,.685,u)*je(.406,.173,h)*je(-.375,-.163,h);if(_||p){const M=je(-.302,-.114,h)*je(.214,.055,h),v=je(.478,.661,u)*je(.202,.008,f),S=f-.12-.206*h,E=je(.46,.633,u)*je(.124,.009,Math.abs(S))*M,C=je(.328,.545,u)*je(.085,.199,f)*M,L=je(-.105,.126,h)*je(.668,.475,u)*je(.016,.153,f),D=u+.376*h-.454,z=je(.194,.024,f),H=je(.108,.221,f)*je(.235,.456,u)*je(.683,.568,u);a[c>0?1:0].push({k:3*l,slide:p,w:_,x:c,y:h,sternum:v,groove:E,deltoid:C,blade:L,rail:D,h:M,medial:z,lateral:H})}if(h>.11||h<-.478||u<.162||u>.732)continue;const y=je(.091,.202,f),b=y*je(.064,-.118,h)*je(-.35,-.215,h)*je(.216,.392,u)*je(.674,.546,u),T=je(-.072,-.215,h)*je(-.435,-.254,h)*je(.263,.398,u)*je(.579,.469,u),w=je(.026,.089,f)*je(.166,.109,f)*je(-.101,-.188,h)*je(-.303,-.239,h)*je(.198,.303,u)*je(.405,.334,u),A=je(.026,.089,f)*je(.151,.112,f)*je(-.101,-.188,h)*je(-.303,-.239,h)*je(.198,.303,u)*je(.389,.337,u),R=je(.05,-.124,h)*je(-.3,-.19,h)*je(.338,.564,u)*je(.732,.604,u);b+T+R+w+A>0&&r[c>0?1:0].push({k:3*l,edge:b,elbow:T,outer:T*y,underarm:w,sling:A,keel:R,center:R*je(.133,.012,f)})}return l=>{const c=je(.064,.49,l.lie)*je(1,.795,l.lie),h=je(.034,.599,l.crouch)*je(.65,.058,l.lie+l.stretch),u=je(.775,.127,l.lie)*je(.453,.042,l.stretch+l.motion.waking);if(u+c+h<=0)return;const f=je(.16,.98,l.sit)*u;if(f)for(const{k:d,back:m,capeSide:g,breast:x,side:p}of s){const _=p*l.motion.seatLoad,y=.019*m+.011*g;o[d]-=p*f*g*(.016-.002*_),o[d+1]-=f*(y+.006*x+.011*g*_),o[d+2]+=f*(.038*m+.019*x+.013*g)}for(let d=0;d<2;d++){const{side:m,foot:g,bones:x}=e[2*d],p=mf(g),_=p-mf(e[2-2*d].foot),y=je(.67,.362,x[0].pos.distanceTo(x[2].pos)),b=je(.039,.127,m*(x[1].pos.x-x[2].pos.x)),T=h*(.29+.71*y);if(u){const w=x[0].pos,A=x[1].pos,R=x[2].pos,M=e[2-2*d].bones[0].pos,v=2*je(-.298,.298,.86*(w.z-M.z)+.35*(R.z-w.z)+.42*(A.z-w.z+.14))-1,S=je(-.012,.092,A.y-R.y-.16)*p,E=je(.59,.31,w.y-R.y)*je(.176,.29,w.z-A.z),C=m*_*(.035-.012*l.walk),L=je(.029,.771,l.crouch+.66*c),D=L*je(.367,.152,A.y-R.y)*je(.108,.258,R.z-A.z);for(const{k:z,slide:H,w:V,x:X,y:O,sternum:se,groove:J,deltoid:ee,blade:le,rail:Q,h:q,medial:re,lateral:ce}of a[d]){const ve=u*D*H*(je(-.205,-.381,O)-.06);o[z]-=m*.004*ve,o[z+1]-=.043*ve,o[z+2]+=.053*ve;const N=V*u,G=E*ce,B=le*je(.163,.005,Math.abs(Q-.071*v)),Z=.053*v-.012*_,W=L*(.021+.021*S);o[z]+=N*(C*(.53+.47*re)+m*(.018*G+B*(.018+.012*p)-.009*J-.014*ee*L)),o[z+1]+=N*(-C*X*.76+B*(.035*S+.015*p)+ee*(.043*v-.017*_)*(1-G)+G*.053*(2*je(-.168,.136,O)-1)+se*(W*q-.013*L)),o[z+2]+=N*(Z*(.68*le+ee)*(1-G)-(.056*L+.019)*se*q-(.026+.024*L+.013*_)*J+.021*L*ee)}}for(const{k:w,edge:A,elbow:R,outer:M,underarm:v,sling:S,keel:E,center:C}of r[d]){const L=je(.39,.539,o[w+2]),D=je(.21,.94,l.sit)*u*S;o[w+2]-=D*(.038+.028*Math.abs(l.motion.seatLoad)+.016*l.motion.offerChin),o[w]-=m*.019*D,o[w]-=m*(c*(.022*A+.008*M-.013*_*E)+T*(.031*A+.007*b*M)),o[w+1]+=c*((.056+.013*(1-p))*A+.05*E-.072*C)+T*(.021*A+.011*M)+.026*E*h,o[w+2]+=c*(-.017*v+.007*C+.033*M*(1-L)-.032*L*(E+.41*A))+T*((.026*R+.018*M)*(1-L)-.016*L*A)}}}}function Lv(i,e,t,n,o,s,r){const a=[],l=(T,w)=>a.push([T.pos,w]);l(e,.207),l(o,.245),l(n,.244),l(t,.241);for(const T of s)l(T.bones[1],T.fore?.093:.138),l(T.bones[2],.058),l(T.foot,.084);for(let T=4;T<r.bones.length;T+=3)l(r.bones[T],.068);const{position:c,normal:h}=i.attributes,u=c.count,f=new Ht(new Float32Array(u),1).setUsage(Kd);i.setAttribute("skyAccess",f);const d=c.array,m=h.array,g=new Map,x=i.attributes.bindPoint.array;for(let T=0;T<u;T++){const w=T*3,A=[0,1,2].map(R=>Math.floor(x[w+R]*7)).join();g.has(A)||g.set(A,[]),g.get(A).push(T)}const p=new Int32Array(u),_=new Int32Array(g.size);let y=0,b=0;for(const T of g.values())p.set(T,b),_[y++]=b+=T.length;return T=>{const w=f.array;w.fill(0);for(let A=0,R=0;A<_.length;A++){const M=_[A];let v=1/0,S=1/0,E=1/0,C=-1/0,L=-1/0,D=-1/0;for(let z=R;z<M;z++){const H=p[z]*3,V=d[H],X=d[H+1],O=d[H+2];v=Math.min(v,V),S=Math.min(S,X),E=Math.min(E,O),C=Math.max(C,V),L=Math.max(L,X),D=Math.max(D,O)}for(let z=0;z<a.length;z++){const H=a[z],{x:V,y:X,z:O}=H[0],se=H[1],J=se*se,ee=J*14,le=se*.35,Q=Math.max(0,v-V,V-C),q=Math.max(0,S-X,X-L),re=Math.max(0,E-O,O-D);if(!(Q*Q+q*q+re*re>=ee))for(let ce=R;ce<M;ce++){const ve=p[ce],N=ve*3,G=V-d[N],B=X-d[N+1],Z=O-d[N+2],W=G*G+B*B+Z*Z;if(W>=ee)continue;const U=m[N]*G+m[N+1]*B+m[N+2]*Z+le;if(U<=0)continue;const he=Math.max(W,.66*J),pe=Math.max(0,Math.min(1,J/he)-1/14);w[ve]+=pe*Math.min(1,U/Math.sqrt(he))}}R=M}for(let A=0;A<u;A++)T[A*4+3]=f.array[A]=.137+.863*Math.exp(-1.46*f.array[A]);f.needsUpdate=!0}}function Yi(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function xf(i){let e,t;return({age:n=5,build:o=0})=>{if(!o&&n===5)return i;if(t?.age===n&&t.build===o)return e;t={age:n,build:o},e??=new Float32Array(i.length);const s=Yi(2.3,.5,n),r=Yi(7,14,n);for(let a=0;a<i.length;a+=3){const l=i[a],c=i[a+1],h=i[a+2],u=Yi(-.55,-.34,h)*Yi(.715,.398,h)*Yi(-.39,-.123,c)*Yi(.457,.247,c),f=Yi(.479,.132,Math.abs(h+.041)),d=Yi(.293,.055,c),m=Yi(.072,-.229,c)*f,g=(.148+.148*f)*o-.051*r+.031*s;e[a]=l*(1+u*g*(.76+.24*d)),e[a+1]=c+u*(.026*o*(1-d)-m*(.079*o+.036*r+.019*s)),e[a+2]=h}return e}}function Un(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function Iv({phase:i,u:e,rise:t,span:n,lip:o=.5}){const s=e+(i==="load"?-1:i==="land"?1:0),r=(M,v,S,E)=>Un(M,v,s)*Un(E,S,s),a=Un(-.6,1.5,t),l=.72+.28*Un(.7,3,Math.hypot(n,t)),c=r(-1,-.45,1.15,2),h=r(-1,-.42,-.42,0)*l,u=r(-.36,.025,.11,.5)*a,f=r(-.24,.2,.43,.92),d=r(.02,.31,.55,.96)*(1-a),m=r(.48,.86,1,1.42),g=r(1,1.34,1.34,2)*(1.1-.24*a)*l,x=r(1.13,1.51,1.51,2)*l,p=r(.21,.56,.71,1.28),_=r(0,.2,.23,.56),y=-.211*h+.032*u+(.033+.037*a)*_+.11*p+.075*d+.109*m-.174*x,b=-.163*h+.217*u+.099*f-.132*d-.017*m-.147*g,T=.052*h-.035*u+.06*p+.056*g,w=Math.atan2(y-b,.946),A=-.106*h+.036*f+.043*g,R=.236*(y-b)**2+.041*p;return{focus:c,hipY:y,chestY:b,pitch:w,arch:T,hipZ:A+R,chestZ:A-R,gaze:-.245*u+.35*d+.24*m+.126*g+.26*(1-a)*h,headY:b-.054*h-.042*d+.068*g,headZ:A-R+.082*f+.084*d+.043*m,tail:.17-.43*u-.35*f+.42*d+.48*m+.29*g+.5*Un(-2.2,-3.45,t)*r(.17,.51,.99,1.52),curl:.66*h+.39*u-.48*m-.62*g,pad(M,v){const S=v>0?.048:0;if(M){const L=a*Un(.57,.31,o-.88/n),D=r(-.34+S,.04,.34+.16*a,.86+S),z=r(-.2+.4*L,.28+.24*L,.61,.952+S),H=r(-.33+S,-.045,.01+.13*L,.32+.12*L);return{y:(.229+.175*a)*D+.043*H,z:(.328+v*.032)*z+.05*H,roll:.55*H-.164*z}}const E=r(.21+S,.57,.74,1.27+S);return{y:.225*r(0,.185,.48,1.27+S)+.118*E,z:-.25*_+.17*E,roll:.65*_+.31*E}}}}function Dv(i){const{u:e,intensity:t}=i.defense,n=Un(0,.12,e)*Un(.91,.41,e)*(.45+.55*t),o=Un(.47,.025,i.sit+i.lie+i.walk+i.stretch+i.motion.waking+i.crouch),s=Un(0,.22,e)*Un(.98,.48,e)*o,r=Un(.5,.84,t),a=Un(.09,.36,e)*Un(.87,.47,e)*o*r,l=Un(.03,.16,e)*Un(.32,.16,e)*o*r,c=s*(.68+.32*t)*(1-.83*r),h=-.99*a,u=.067*c-.077*l-.045*a,f=-.078*a-.041*l,d=u-.946*Math.sin(h)-.051*c,m=f+.946*(Math.cos(h)-1)-.059*c;return{focus:n,brace:s,fold:.76*n,hipY:u,chestY:d,hipZ:f,chestZ:m,pitch:h,arch:.21*c+.06*a,hipPitch:-.24*c-.59*a,chestPitch:.24*c-1.04*a,headY:d-.113*c+.027*a+.029*n,headZ:m-.046*c-.125*a-.019*n,gaze:.12+.19*a,tail:.94-.74*a,curl:-.76,pad(g,x){if(g)return{y:d*a+(.196+.042*x)*a+.93*a*(1-a),z:m+.355*a+.059*x*a+.059*c+.041*l,roll:.42*a}}}}function zv({u:i,side:e}){const t=(f,d)=>{const m=Math.min(1,Math.max(0,(i-f)/(d-f)));return m*m*(3-2*m)},n=(f,d,m,g)=>t(f,d)*t(g,m),o=n(0,.12,.12,.24),s=n(.69,.84,.84,1),r=n(.18,.455,.48,.77),a=n(.125,.45,.51,.72),l=n(0,.225,.72,1),c=.19*e*r,h=.196*r-.105*o-.069*s,u=.154*a-.12*o-.086*s;return{focus:l,hipY:h,chestY:u,sideStep:c,arch:.136*l,hipPitch:-.24*r,chestPitch:.27*r,pitch:h-u,headY:u-.049*r,headZ:-.076*l,gaze:.097,fold:.43*l,tail:1.35,curl:-.64,pad(f,d){const m=(f?0:.058)+(d===e?0:.033),g=n(.163+m,.414+m,.454+m,.717+m);return{x:(.173*e+.044*d)*g,y:(f?.24:.266)*g,z:(f?.045:-.05)*g,roll:(f?.42:.22)*g}}}}const{sin:Gc,PI:Wc,min:Y0,max:Uv}=Math;function Ii(i,e,t){const n=Y0(1,Uv(0,(t-i)/(e-i)));return n*n*(3-2*n)}function Nv(i,e){const t=i*e,n=Math.floor(t),o=t-n,s=Ii(.01,.31,o)*Ii(.55,.35,o),r=Ii(.44,.55,o)*Ii(.93,.73,o),a=Ii(.54,.83,o);return{i:n,lift:s,press:r,pull:a,t:o,progress:Y0(1,(n+a)/e)}}function Fv(i){const{stage:e,u:t,strokes:n,side:o}=i.litter,s=(R,M,v,S)=>Ii(R,M,t)*Ii(S,v,t),r=e==="sniff"?s(0,.31,.76,1):0,a=e==="dig"||e==="cover",{i:l,lift:c,press:h,pull:u,t:f}=Nv(t,n),d=a?s(0,.11,.87,1):0,m=o*(l%2?-1:1),g=e==="squat"?s(0,.24,.78,1):0,x=e==="squat"?s(.28,.48,.54,.69):0,p=e==="shake"?s(.02,.27,.69,.98):0,_=r*Gc(t*Wc*6),y=d*(.084*c-.058*u*Ii(1,.83,f)),b=.021*r+.049*d-.275*g-.02*x,T=-.343*r-.214*d-.05*h*d-.081*g-.027*p,w=Math.atan2(b-T,.946);return{focus:r+d+g+p,hipY:b,chestY:T,pitch:w,hipPitch:w-.183*g,chestPitch:w+.13*g,arch:.119*g+.031*x+.038*r+.064*d,hipZ:.105*g+.36*y,chestZ:.043*r+.071*d+y-.014*g,headY:T-.389*r-.032*_-.177*d+.065*g-.029*x,headZ:.038*r+.066*d+.75*y-.05*g,gaze:.16+.83*r+.42*d+.056*_+.068*h*d-.14*g,tail:.63+.72*g+.17*x+.16*d+.65*p,curl:.14-.91*g+.18*x+.44*r-.94*p+.13*d*Gc(f*2*Wc),fold:.22*x+.11*d,pad(R,M){if(!R)return{y:0,z:(.156-.038*M)*g};if(e==="shake"&&M===o){const E=Gc(Wc*t*8);return{y:p*(.159+.033*E),z:p*(.093+.066*E),roll:p*(.3-.42*E)}}if(!a||M!==m)return;const v=Ii(.1,.43,f)-u,S=u*Ii(1,.84,f);return{y:.198*c-.028*h+.049*S,z:.318*v-.132*S,roll:.62*c-.19*v+.37*S}}}}const{min:ma,max:ao,sqrt:xa,sin:gf,cos:vf,abs:Pa}=Math,jo=2.53;function G_(i,e,t,n){const o=i.brain.s,s=o.pos,r=[vf(o.heading),gf(o.heading)];for(const l of n)l.x0-s.x>jo||s.x-l.x1>jo||l.z0-s.z>jo||s.z-l.z1>jo||l.height<=(o.elevation||0)+.08||r.push(l.x0-s.x,l.z0-s.z,l.x1-s.x,l.z1-s.z,(l.height??20)-(o.elevation||0),0);function a(l,c,h){const u=l.x-s.x,f=l.z-s.z;u*u+f*f<(jo+c)**2&&r.push(u,f,u,f,h,c)}o.elevation||a(t,.54,1.35);for(const l of e){if(l===i||Pa(l.brain.s.elevation-o.elevation)>1.55)continue;const{pos:c,heading:h}=l.brain.s;if(Pa(c.x-s.x)>3.73||Pa(c.z-s.z)>3.73)continue;const u=.4*gf(h),f=.4*vf(h);a({x:c.x-u,z:c.z-f},.42,1.24),a({x:c.x+u,z:c.z+f},.43,1.44)}return r.length>2?r:null}function kv(i,e,t,n){const o=i.tailBounds,s=o[0],r=o[1],a=s*e.x+r*e.z,l=s*e.z-r*e.x;let c=s*t.x+r*t.z,h=s*t.z-r*t.x,u=!1;for(let f=2;f<o.length;f+=6){if(e.y+.727>o[f+4]+.1)continue;const d=a-ma(o[f+2],ao(o[f],a)),m=l-ma(o[f+3],ao(o[f+1],l)),g=o[f+5]+.098,x=d*d+m*m;if(x>=(g+.31)**2||x<1e-10)continue;const p=xa(x),_=d/p,y=m/p,b=ao(0,p-g),T=-(c*_+h*y),w=ma(b/n,xa(b/.31));if(T<=w)continue;const A=h*_-c*y,R=xa(ao(0,1-w*w)),M=(1-i.sit)*ao(0,1-3*Pa(A)),v=ma(R,t.y+M*(T-w)),S=(A<0?-1:1)*xa(ao(0,R*R-v*v));c=-_*w-y*S,h=-y*w+_*S,t.y=v,u=!0}u&&(t.x=c*s-h*r,t.z=h*s+c*r)}const{min:Ov,max:Bv}=Math;function $0(i,e){const t=i.attributes.position.count,n=i.attributes.position.array;let o=i.index.array;const s=Array.from(n),r=[];for(let c=0;c<2;c++){let d=function(g,x){const p=g*3,_=x*3;if(!e(s,p,_,c))return 0;const y=Ov(g,x)*f+Bv(g,x);if(u.has(y))return u.get(y);const b=s.length/3;u.set(y,b),r.push(g,x);for(let T=0;T<3;T++)s.push(.5*(s[p+T]+s[_+T]));return b},m=function(g,x,p,_,y){y?h.push(g,_,p,_,y,p,_,x,y):h.push(g,_,p,_,x,p)};const h=[],u=new Map,f=s.length/3;for(let g=0;g<o.length;g+=3){const x=o[g],p=o[g+1],_=o[g+2],y=d(x,p),b=d(p,_),T=d(_,x);y&&b&&T?h.push(x,y,T,y,p,b,T,b,_,y,b,T):y&&!T?m(x,p,_,y,b):b&&!y?m(p,_,x,b,T):T&&!b?m(_,x,p,T,y):h.push(x,p,_)}o=h}const a=s.length/3;function l(c,h){for(let u=0;u<r.length;u+=2){const f=h*r[u],d=h*r[u+1],m=(t+u/2)*h;for(let g=0;g<h;g++)c[m+g]=.5*(c[f+g]+c[d+g])}}for(const[c,h]of Object.entries(i.attributes)){const u=h.itemSize,f=new Float32Array(a*u);f.set(h.array),l(f,u),i.setAttribute(c,new St(f,u))}return i.setIndex(o),c=>{const h=new Uint8Array(a);return h.set(c),l(h,1),h}}const{abs:ts,exp:Vv,min:Z0,max:jl}=Math;function mi(i,e,t){const n=Z0(1,jl(0,(t-i)/(e-i)));return n*n*(3-2*n)}const K0=i=>i-(i>0?.537:-.405);function Hv(i,e,t,n){const o=.5*(i[e+1]+i[t+1]);if(o>-.584||K0(.5*(i[e+2]+i[t+2]))<.022||ts(i[e]-i[t])<.004&&ts(i[e+1]-i[t+1])<.009&&ts(i[e+2]-i[t+2])<.009)return!1;if(n){const s=ts(.5*(i[e]+i[t]));if(o<-.707||ts(s-(i[e+2]>0?.136:.145))>.054||ts(i[e]-i[t])<.0048)return!1}return!0}function Gv(i){const e=$0(i,Hv),{position:t,normal:n}=i.attributes,o=[[],[],[],[]];for(let a=0;a<t.count;a++){const l=t.getX(a),c=t.getY(a),h=t.getZ(a),u=K0(h),f=h>0,d=Math.sign(l),m=mi(.009,.072,u)*mi(-.581,-.644,c);if(!m)continue;const g=mi(.028,.094,u),x=(ts(l)-(f?.136:.145)+.0025*g)/(.0285+.009*g),p=x-Z0(1,jl(-1,Math.round(x))),_=Vv(-36*p*p),y=(1-_)*mi(2.06,1.53,ts(x)),b=mi(1.51,.68,ts(x+.09)),T=.9-.12*x,w=mi(-.661,-.617,c)*mi(.102,.06,u),A=mi(-.69,-.628,c),R=mi(-.672,-.709,c),M={i:a,weight:m,crease:_,dome:y,top:A,bias:T,x:d*(x-.096*Math.sin(2*Math.PI*x)),y:(.003*y*T-.007*_-.009*g)*A+.003*R*_+.003*y*w,z:(.005*y*T+.011*b-.006*_)*(.34+.66*g),tilt:-d*p*_*4.4,curl:(.72+b*.28)*g,roll:g*(.5*b-.21*x)};o[(l>0?2:0)+(f?0:1)].push(M)}function s(a){const l=e(a);for(const c of o)for(const h of c)l[h.i]*=1-.47*h.crease*h.weight;return l}function r(a,l,c,h){const u=t.array,f=n.array;for(let d=0;d<4;d++){const m=l[d],g=m.foot,x=g.m.elements,p=mi(.067,.002,g.pos.y-g.p.y),_=a.motion.paws[d].extend*p,y=p*(1-p)*4,b=p*(m.fore?1-a.lie*.51:1-.58*(a.sit+a.lie)),T=m.fore?a.motion.seatLoad*m.side*a.sit*p:0,w=.0022*b+.008*_-.004*(1-p)+.0024*T,A=m.fore?a.lie*mi(-.17,-.62,m.side*x[8])*(1-a.sleep):0,R=.38*A*m.side,M=Math.cos(R)-1,v=Math.sin(R),{reach:S,press:E,curl:C}=m.knead;for(const L of o[d]){const D=L.i,z=D*3,H=D*4,V=L.weight,X=A*L.top*(.018*L.dome-.004*L.crease),O=V*L.x*(w+.003*A+.008*S+.004*E-.004*C),se=V*(L.y+X-.011*(1-p)*L.curl-.006*b-.0021*T+.002*_*L.dome-.013*y*L.roll+(.013*S-.018*C)*L.curl-.006*E),J=V*(L.z-.008*(1-p)*L.curl+.005*_*L.dome+(.019*S+.009*E-.026*C)*L.curl*L.bias),ee=u[z]-g.pos.x,le=u[z+2]-g.pos.z;c[H]=u[z]+=x[0]*O+x[4]*se+x[8]*J+V*(M*ee+v*le),c[H+1]=u[z+1]=jl(-.714,u[z+1]+x[1]*O+x[5]*se+x[9]*J),c[H+2]=u[z+2]+=x[2]*O+x[6]*se+x[10]*J+V*(M*le-v*ee);const Q=L.tilt*V,q=f[z]+x[0]*Q+V*(M*f[z]+v*f[z+2]),re=f[z+1]+x[1]*Q,ce=f[z+2]+x[2]*Q+V*(M*f[z+2]-v*f[z]),ve=1/Math.sqrt(q*q+re*re+ce*ce+1e-14);c[H+h]=f[z]=q*ve,c[H+h+1]=f[z+1]=re*ve,c[H+h+2]=f[z+2]=ce*ve}}}return{toeOcclusion:s,articulate:r}}const{abs:fn,exp:Wv,max:Xv,min:qv,sign:jv}=Math;function ae(i,e,t){const n=Xv(0,qv(1,(t-i)/(e-i)));return n*n*(3-2*n)}const me=(i,e)=>Wv(-((i/e)**2));function Yv(i,e,t){const n=fn(i),o=me(n-.018,.013)*me(e-.39,.01),s=.378+.009*ae(.004,.022,n),r=me(e-s,.009)*me(n,.033),a=me(e-.387-.23*n,.0064)*me(n-.02,.018),l=e-.379-.496*(n-.014)+.003*me(n-.014,.003),c=me(n-.015,.0063)*me(e-.38,.0054),h=me(l,.0019)*ae(.009,.014,n)*ae(.032,.021,n),u=me(n,.0019+.001*ae(.35,.396,e))*me(e-.364,.028),f=me(e-.413,.019)*me(i,.041),d=me(e-.382,.013)*me(n,.014),m=me(e-.371,.007)*me(n-.014,.007),g=.976-.018*(i/.032)**2+.0042*r+.0032*a+.0013*o-.0026*u+.0059*d-.0041*m,x=ae(.037,.025,n)*ae(.352,.374,e)*ae(.417,.397,e);return t+(g-t)*x-.0075*f-.007*c-.0039*h}function $v(i){for(let e=0;e<i.count;e++){const t=i.getX(e),n=i.getY(e),o=i.getZ(e);if(n<.22||o<.42)continue;const s=fn(t),r=jv(t),a=ae(.076,.18,s)*ae(.488,.71,o),l=me(n-.414+.21*(o-.795),.057),c=me(n-.503,.071)*me(o-.761,.126),h=me(n-.364,.068)*me(o-.728,.103),u=me(n-.328,.046)*me(o-.708,.103),f=me(n-.544,.043)*me(o-.715,.094),d=a*(.014*l+.016*c+.015*h-.003*u+.001*f),m=me(s-.075,.074)*me(n-.522-.045*s,.034)*ae(.704,.84,o),g=me(s,.041)*me(n-.481,.047)*ae(.787,.854,o),x=me(s,.029)*me(n-.441,.031)*ae(.814,.917,o),p=me(s-.052,.033)*me(n-.366,.029)*ae(.86,.923,o),_=me(n-.401+.19*(s-.082),.017)*me(s-.093,.045)*ae(.784,.881,o),y=me(n-.31,.032)*ae(.108,.034,s)*ae(.79,.91,o),b=me(n-.333+.117*s,.008)*me(s-.045,.047)*ae(.86,.916,o),T=ae(.572,.726,n)*ae(.084,.148,s),w=me(s-.199,.038)*ae(.633,.712,n),A=me(o-.755,.083)*me(n-.58,.084)*ae(.13,.18,s),R=me(s-.087,.035)*me(n-.366,.042)*ae(.784,.875,o),M=me(n-.327,.08)*me(o-.763,.116)*ae(.082,.193,s);let v=t+r*(.009*R-.006*M-.004*a*l+d+.003*m+(-.002+.002*r)*T-.003*A),S=n+.002*M+.004*a*l+.003*m+.006*p+.005*y+(-.008+.003*r)*T+.002*w,E=o+.004*m-.006*g-.008*x+.001*p-.006*_-.005*y-.0021*b;if(E+=.012*R-.006*p+.0028*y+.011*a*l*ae(.671,.817,o)+.011*T,S>.506&&s>.083){const st=ae(.518,.624,S)*ae(.087,.155,s),yt=S-.592+.47*(s-.209)-.003*r,Et=me(s-.214-.07*(S-.616),.014),nn=me(s-.188-.21*(S-.625),.039),Kt=me(yt,.0057)-.62*me(yt+.009,.0054),On=ae(.647,.693,E)*ae(.82,.741,E),Tn=me(S-.581,.038)*ae(.17,.209,s),Bn=s-.148-.54*(S-.599),si=me(Bn+.009,.013)*me(E-.747,.04);v+=r*(st*(.16*(s-.196)+.006*Et-.006*si)-.004*Tn*Kt),E+=On*ae(.516,.565,S)*(.007*Kt*Et-.011*nn*me(S-.595,.036)+.007*si+.0028*Et+.004*me(Bn-.025,.006)*me(S-.65,.037)),S+=.005*st-.009*Tn+.002*r*Et*st}const C=ae(.105,.193,s)*ae(.53,.702,o)*ae(.894,.815,o);v+=r*C*(-.012*me(n-.432,.054)+.003*me(n-.365,.048)),E-=.006*me(n-.431,.034)*me(s-.166,.047)*ae(.748,.814,o);const L=ae(.356,.293,n)*ae(.783,.875,o);if(E-=.011*L,S+=.005*L,E-=.005*me(n-.553,.068)*ae(.149,.051,s)*ae(.744,.856,o),o>.914&&s<.066&&n>.32&&n<.44&&(E=Yv(v,S,E)),n<.445&&o>.766){const st=Math.hypot(v*1.09,E-.789),yt=.157+.016*me(n-.367,.033)-.019*me(n-.321,.021),nn=1+.85*(ae(.033,.081,s)*ae(.144,.102,s)*ae(.79,.881,o)*ae(.327,.351,n)*ae(.424,.373,n))*(yt/st-1);v*=nn,E=.789+(E-.789)*nn;const Kt=yi(s),On=me(S-Kt,.005)*ae(.086,.049,s)*ae(.872,.925,o),Tn=me(v,.004)*me(S-.355,.017)*ae(.909,.947,o);E-=.003*On+.0027*Tn,E+=.002*me(s-.026,.021)*me(S-.348,.012)*ae(.907,.944,o),S+=.0028*me(S-.319,.018)*ae(.099,.031,s)*ae(.841,.914,o)}const D=ae(.813,.944,E),z=D*ae(.052,.024,s)*ae(.348,.384,S)*ae(.451,.413,S),H=me(S-.316,.03)*ae(.108,.031,s)*ae(.783,.907,E),V=me(S-.36,.041)*me(s-.061,.032)*ae(.806,.894,E);E+=.011*H-D*(.004+.009*ae(.331,.377,S))+.004*V,v=v*(1-.099*z)+r*.004*V;const X=me(S-.273,.055)*ae(.581,.708,E)*ae(.911,.81,E),O=ae(.751,.848,E)*ae(.12,.05,s)*me(S-.299,.025);S-=.001*X+.005*O,E+=.006*O+.004*X,v+=.007*r*X*ae(.038,.139,s);const se=ae(.062,.168,s)*ae(.573,.748,o)*me(n-.356,.072);v-=r*.003*se,E-=.004*se*ae(.68,.824,o);const J=me(s-.033,.026)*me(n-.366,.026)*ae(.886,.932,o);if(E+=.002*J,S+=.006*me(S-.336,.026)*me(s-.073,.046)*ae(.831,.921,E),E>.733&&S>.304&&S<.45){const st=Math.atan2(fn(v),E-.762),yt=ae(.315,.536,st)*ae(1.59,1.235,st)*ae(.304,.344,S)*ae(.45,.4,S)*ae(.737,.824,E),Et=ae(.245,1.17,st),nn=me(S-.368,.038),Kt=.16+.022*nn-.011*ae(.35,.321,S),On=.15+.042*ae(.326,.466,S),Tn=Kt*(1-Et)+On*Et+.002*me(st-.61,.23)*nn,Bn=Math.hypot(v,E-.762),si=.955*yt*(Tn/Bn-1);v+=si*v,E+=si*(E-.762)}const ee=ae(.024,.087,s)*ae(.174,.118,s)*me(S-.324,.035)*ae(.745,.873,E);S-=.005*ee,E+=.006*ee;const le=ae(.792,.966,E)*ae(.122,.045,s);E+=le*(.005*me(S-.305,.032)-.0038*me(S-.396,.038)),S-=.0036*me(S-.389,.038)*le,v+=r*(.006*me(S-.369,.043)*me(E-.791,.058)-.004*me(S-.495,.06)*me(E-.747,.081))*ae(.088,.176,s),E+=.0055*me(S-.377,.053)*me(s-.125,.041)*ae(.744,.831,E);const Q=ae(.672,.746,S)*ae(.12,.183,s),q=.221+.11*(S-.715);v+=r*(.303*(q-fn(v))-.003)*Q,S+=Q*(.006-.003*r+.006*me(s-.215,.024)),E-=Q*(.006+.28*(E-.75));const re=ae(.21,.266,n)*ae(.353,.29,S)*ae(.634,.801,E)*ae(.923,.844,E),ce=me(S-.269-.15*s,.04)*re;E-=.012*ce,v-=.008*r*ce*ae(.017,.144,s);const ve=me(S-.311,.032)*ae(.795,.881,E)*ae(.139,.054,s);S-=.0035*ve,E+=.0024*ve,v+=r*.005*ve*ae(.023,.067,s);const N=me(s-.048,.036)*me(S-.36,.026)*ae(.85,.928,E),G=me(s-.09,.04)*me(S-.381,.03)*ae(.82,.905,E);E+=.0078*N-.0086*G,S+=.0026*N,v+=r*.003*N;const B=me(S-.405,.051)*ae(.087,.184,s)*ae(.625,.796,E);v+=r*.004*B;const Z=ae(.789,.855,E)*ae(.411,.457,S)*ae(.599,.548,S),U=.887-.37*(S-.48)+.005*me(S-.463,.03)+.009*me(S-.545,.034)-.009*(s/.071)**2;E+=(U-E)*Z*ae(.065,.021,s)*.78;const he=ae(.127,.188,s)*ae(.533,.654,E)*ae(.831,.69,E),pe=me(S-.327+.15*(E-.728),.034);v+=r*he*(.005*me(S-.39,.05)-.009*pe);const ge=ae(.215,.284,n)*ae(.357,.302,n)*ae(.658,.797,E)*ae(.92,.843,E);S-=.0038*ge,E-=.003*ge*me(S-.263,.033);const fe=ae(.893,.954,E)*me(S-.387,.019)*me(v,.035);if(E+=.0135*fe,E-=.0031*me(S-.358,.013)*ae(.887,.947,E)*ae(.085,.02,s),S>.513&&s>.095){const st=fn(v),yt=S-.615,Et=ae(.562,.605,E)*ae(.83,.747,E)*ae(.513,.572,S)*ae(.735,.698,S),nn=Et*ae(.109,.156,st)*ae(.245,.224,st),Kt=.217+.124*yt+.005*me(yt+.011,.009),On=S-.594+.54*(st-.193)-.002*r-.002*Math.sin(76*st),Tn=me(On,.0064)*ae(.143,.188,st),Bn=me(On+.011,.0045)*ae(.169,.197,st),si=st-.167-.302*yt+.006*Math.sin(71*yt+1.5*r),Lr=me(si,.0067)*ae(.58,.627,S)*ae(.68,.639,S),Ir=me(si-.66*(S-.623),.0057)*me(S-.646,.029),Dr=me(st-.186-.15*yt,.027)*me(S-.581,.016);E+=nn*(.0091*Tn-.0042*Bn-.0068*Dr+.0058*Lr+.0039*Ir),E+=Et*ae(.178,.214,st)*(.008*me(st-Kt,.0068)-.004*me(st-Kt+.009,.006)),v+=r*Et*ae(.115,.202,st)*(.005*ae(.638,.71,S)-.004*me(On+.009,.011))}if(E>.784&&S>.291&&S<.441){const st=Math.atan2(fn(v),E-.767),yt=ae(.039,.42,st)*ae(1.28,.71,st),Et=ae(.797,.878,E)*ae(.291,.32,S)*ae(.441,.399,S),nn=S-.362+.004*Math.sin(st*6.5),Kt=Math.hypot((st-.244)/.488,nn/.034),On=.0028*me(Kt,1.06)-.0022*me(Kt-1.12,.45),Tn=.0017*me(S-.338-.019*ae(.46,.76,st),.008),Bn=(On-Tn)*Et*yt;v+=r*Math.sin(st)*Bn,E+=Math.cos(st)*Bn}const j=ae(.107,.185,s)*ae(.533,.703,E)*ae(.91,.836,E),ne=me(S-.368+.115*(E-.729),.082),ue=me(S-.502,.058);v+=r*j*(.008*ue-.003*ne),S+=.0037*ne*j;const I=ae(.603,.718,E)*ae(.904,.829,E)*ae(.148,.066,s);S+=.0058*I*ae(.539,.607,S)*me(v,.068),E+=.0045*ae(.815,.888,E)*me(S-.448,.03)*me(s-.026,.034);const P=ae(.528,.636,S)*ae(.07,.149,s)*ae(.53,.644,E),$=ae(.63,.708,S),ie=me(S-.665,.052),xe=me(S-.602,.038),Y=fn(v)-.183-.255*(S-.61),we=me(Y,.037)*me(S-.619+.19*Y,.044),Me=me(Y-.048,.014),De=me(Y+.034,.013)*me(S-.638,.051),Se=me(S-.606+.49*Y-.004*r,.008)*me(Y-.005,.035),Pe=ae(.541,.618,S)*ae(.598,.661,E),Re=(.0049-.002*r)*$+.0097*ie*Math.tanh((s-.192)/.044);v+=r*P*(Re-.004*xe-.0027*Me+.0042*De),E+=P*(.003*$-.009*ie*ae(.192,.238,s))+Pe*(.008*De+.011*Me-.021*we+.009*Se),S+=P*(.002*$+.0048*ie*ae(.166,.213,s)-.0042*xe),S-=P*(.003+.005*r)*$;const Oe=ae(.617,.701,S)*ae(.206,.146,s);S+=.014*Oe*P,v-=r*.008*P*$*ae(.192,.251,s),S+=.006*ae(.511,.614,S)*me(s-.092,.054)*me(E-.692,.083);const Te=fn(v),de=ae(.83,.923,E),Xe=S-yi(Te),K=me(Xe-.023,.021)*ae(-.001,.009,Xe)*ae(.394,.375,S),ze=.0024*me(Te-.041,.036)-.0053*me(Te,.017)-.0034*me(Te-.08,.035),Le=ae(.001,-.024,Xe)*ae(.254,.305,S)*ae(.12,.035,Te);E+=de*(K*ze-.0081*Le),v+=r*de*K*(.0028*me(Te-.037,.016)-.0031*me(Te-.089,.018)),S+=de*K*.0058*me(Te-.075,.021);const Ue=ae(.687,.787,E)*ae(.952,.876,E)*me(Te-.135,.058);v+=r*.0098*Ue*me(S-.342,.054),E+=.009*Ue*me(S-.375,.069),E+=de*me(Te,.034)*(.0048*me(S-.372,.012)-.0053*me(S-.403,.015));const Ce=me(S-.554+.063*(Te-.071),.059)*ae(.671,.811,E);E+=Ce*(.0042*me(Te-.077,.064)-.001*me(Te,.037)),E+=ae(.753,.878,E)*ae(.065,.02,Te)*(.0092*me(S-.481,.04)+.0043*me(S-.423,.022));const be=ae(.718,.829,E)*ae(.983,.913,E)*ae(.143,.052,Te);S-=.004*be*me(S-.294,.041),E+=.006*me(S-.313,.042)*ae(.763,.909,E)*ae(.117,.048,Te);const Fe=ae(.056,.129,Te)*ae(.578,.736,E),He=me(S-.339+.072*(E-.764),.052);S-=.009*He*Fe,E+=.009*He*Fe*ae(.65,.782,E)*ae(.934,.83,E);const Qe=ae(.215,.289,S)*ae(.369,.317,S)*ae(.658,.808,E);S+=Qe*(.002+.0015*me(Te,.089)),E+=Qe*(.0025*me(E-.823,.048)-.0041*ae(.85,.921,E));const nt=ae(.014,.053,Te)*ae(.124,.065,Te)*ae(.818,.913,E),ut=me(S-.357-.075*Te,.028)*nt;v+=r*.005*ut,E-=.0067*ut,E-=.0046*me(S-.354,.024)*ae(.896,.943,E)*ae(.012,.033,Te);const Lt=S-.304-.139*Te,Je=ae(.7,.826,E)*ae(.921,.847,E)*ae(.214,.271,S),kt=ae(.331,.305,S)*ae(.146,.042,Te),Zt=me(E-.916,.043)*me(S-.307,.024);S+=Je*(.011*me(Lt+.028,.052)+.005*me(Lt-.006,.041)),E-=Je*.012*me(Lt+.046,.067),S-=kt*Zt*.0039,E+=kt*Zt*.0031,v-=r*ae(.09,.187,Te)*me(E-.768,.099)*me(S-.354,.058)*.011;const Gt=ae(.124,.207,Te)*me(E-.682,.074),Nt=S+.28*(Te-.189)+.002*r;v-=r*Gt*(.023*me(Nt-.513,.057)+.004*me(Nt-.55,.049)),v+=r*Gt*.003*me(Nt-.576,.018);const mn=ae(.112,.17,Te)*ae(.612,.682,E)*ae(.812,.708,E);E+=mn*(.024*me(Nt-.538,.047)+.011*me(Te-.158,.037)*me(Nt-.57,.035));const un=ae(.128,.193,Te)*ae(.59,.689,E)*ae(.796,.717,E);E+=un*(.012*me(Nt-.558,.022)-.014*me(Nt-.59,.025)),S-=.009*un*me(Nt-.558,.065)*ae(.157,.217,Te);const xt=ae(.569,.757,S)*ae(.112,.215,Te);if(v-=r*.012*xt,S+=.009*xt,E>.907&&S>.322&&S<.435){const st=fn(v)*1.106,yt=ae(.91,.953,E)*ae(.423,.405,S)*ae(.347,.364,S),Et=S-.3794-.32*(st-.014)+36e-5*r,nn=me(st-.015,.0053)*me(Et,.00385),Kt=me(st-.019,.0103),On=me(Et-.005,.0037)-.52*me(Et,.00175);E+=yt*(.0029*Kt*On-.0056*nn+.0019*me(Et+.0047,.0026)*me(st-.013,.0065)),E-=yt*.0011*me(st,.0017)*me(S-.376,.014);const Tn=S-yi(fn(v)),Bn=ae(.9,.928,E)*ae(.078,.03,st)*ae(.36,.35,S);E+=Bn*(.0018*me(Tn-.006,.0048)-.0019*me(Tn,.003))}const Qt=ae(.089,.19,fn(v))*ae(.513,.693,E),xn=me(S-.379+.077*(E-.738),.069);v-=r*Qt*(.014*xn+.003*me(S-.457,.04)),S+=Qt*.006*me(S-.338,.046);const Ct=ae(.78,.904,E)*ae(.031,.062,fn(v)),Mn=S-.365+.083*(fn(v)-.065);E+=Ct*(.0023*me(Mn,.03)*me(fn(v)-.062,.04)-.0024*me(Mn-.038,.019)*me(fn(v)-.081,.044)),S-=.0045*ae(.328,.298,S)*ae(.782,.903,E)*ae(.1,.056,fn(v));const en=fn(v),rt=E-.734,qn=Math.atan2(en,rt),Ai=ae(.366,.421,S),jn=ae(.39,.879,qn)*ae(2.71,1.94,qn),k=ae(.302,.352,S)*ae(.457+.048*jn,.398+.029*jn,S)*ae(.049,.125,en)*ae(.561,.674,E),ye=.192+.0032*Ai-.051*ae(.419,.29,S)+.0052*me(S-.367,.036)*ae(.456,.421,S),Ee=.197-.029*Ai-.027*ae(.363,.297,S),Ae=Math.hypot(en/ye,rt/Ee),_e=.85*k*(1/Math.max(.5,Ae)-1);v*=1+_e,E+=rt*_e;const Ie=S-.401-.28*(en-.115)-.007*r,ke=1-ae(.398,.435,S)*ae(.182,.146,en),Be=ae(.013,.099,en)*ae(.224,.182,en)*ae(.61,.78,E)*ke,Ne=me(Ie,.029),Ye=me(Ie+.051,.032),Ze=me(Ie+.093,.049),et=ae(.05,.189,en);v+=r*Be*et*(.0046*Ne-.0039*Ye-.003*Ze),E+=Be*(.005*Ne-.004*Ye-.002*Ze)*(1-.73*et);const lt=ae(.105,.171,en)*ae(.604,.721,E)*ae(.838,.784,E),gt=S-.414+.133*(E-.774);v+=r*lt*(.0071*me(gt,.052)-.005*me(gt-.082,.049));const dt=ae(.815,.892,E)*ae(.411,.436,S)*ae(.547,.493,S);E+=dt*.0078*me(en,.023)*ae(.029,.014,en);const zt=ae(.541,.649,S)*ae(.083,.156,fn(v)),vt=ae(.671,.736,S)*ae(.105,.173,en),at=fn(v)-.179-.36*(S-.619),qt=S-.586+.24*at-.003*r,Pt=me(at,.029)*me(qt-.004,.024),Sn=me(at-.049,.018),Ke=me(qt,.0063)*Sn,mt=me(qt+.0094,.0084)*Sn,Ot=ae(.517,.554,S)*ae(.569,.674,E),Tt=zt*(.134+.019*r);v+=r*(Tt*(.689-E)+.014*zt-.074*vt*(en-.209)+Ot*(.008*mt-.007*Ke)),E+=Tt*at+Ot*(.017*mt-.012*Ke-.012*Pt),S+=zt*(.006+.001*r)-.016*vt*ae(.219,.135,en)+.003*mt;const tn=me(fn(v)-.122,.056);S-=ae(.601,.682,S)*ae(.06,.119,fn(v))*(.006+.024*tn),v+=r*.01*vt,i.setXYZ(e,v,S,E)}}function Zv(i){return $0(i,(e,t,n)=>{const o=(e[t+1]+e[n+1])*.5;if(o<.28||o>.425&&o<.538)return!1;const s=Math.abs(e[t]+e[n])*.5,r=(e[t+2]+e[n+2])*.5,a=o>.538&&s>.104&&r>.6,l=o<.425&&s<.104&&r>.867;return(a||l)&&Math.hypot(e[t]-e[n],e[t+1]-e[n+1],e[t+2]-e[n+2])>(a?.0048:s<.047?.0014:.003)})}function Kv(i,e){const{position:t,normal:n,bindPoint:o}=i.attributes,s=o.array,r=t.count,a=i.index.array,l=new Int32Array(r),c=new Map,h=new Set,u=[],f=[];for(let N=0;N<r;N++){const G=N*3;if(i.attributes.coatSite.getX(N)<0){l[N]=G;continue}const B=Math.round(s[G]*1e5)+","+Math.round(s[G+1]*1e5)+","+Math.round(s[G+2]*1e5);c.has(B)||c.set(B,G),l[N]=c.get(B)}const d=Int32Array.from(a,N=>l[N]);for(let N=0;N<d.length;N++){const G=d[N],B=d[N%3===2?N-2:N+1],Z=Math.min(G,B)*r*3+Math.max(G,B);if(h.has(Z)||G===B)continue;h.add(Z);const W=Math.hypot(s[G]-s[B],s[G+1]-s[B+1],s[G+2]-s[B+2]);u.push(G,B),f.push(W*1.27+6e-4)}const m=new Int32Array(u),g=new Float32Array(f),x=new Float32Array(r*3),p=new Float32Array(r*3);for(let N=0;N<g.length;N++){const G=(g[N]-6e-4)/1.27;x[m[2*N]]+=G,x[m[2*N+1]]+=G}function _(N){p.fill(0);for(let G=0;G<m.length;G+=2){const B=m[G],Z=m[G+1],W=N[B]-N[Z],U=N[B+1]-N[Z+1],he=N[B+2]-N[Z+2],pe=Math.sqrt(W*W+U*U+he*he);p[B]+=pe,p[Z]+=pe}}function y(){w.fill(0);for(let N=0;N<m.length;N+=2){const G=m[N],B=m[N+1];w[G]+=p[B],w[B]+=p[G]}}function b(N){_(N);for(let G=0;G<E.length;G++){const B=E[G];p[B]=v(.037,.285,1-p[B]/Math.max(.001,x[B]))}y();for(let G=0;G<E.length;G++){const B=E[G];p[B]=.4*p[B]+.6*w[B]/Math.max(1,A[B])}}const T=new Float32Array(r*3),w=new Float32Array(r*3),A=new Float32Array(r*3),R=new Float32Array(r),M=new Float32Array(r);for(const N of m)A[N]++;function v(N,G,B){const Z=Math.max(0,Math.min(1,(B-N)/(G-N)));return Z*Z*(3-2*Z)}for(let N=0;N<r;N++){const G=Math.abs(s[3*N]),B=s[3*N+1],Z=s[3*N+2],W=v(-.19,-.53,B),U=v(.52,.74,Z)*v(.13,.32,B),he=v(-.485,-.566,Z-.042*v(.005,.142,B))*v(.118,.07,G),pe=v(.904,.77,Z)*v(.55,.43,B)*v(.118,.184,G),ge=v(.02,.5,Z)*v(-.41,.01,B),fe=v(-.53,-.26,Z)*v(.48,.07,Z),j=v(-.29,-.01,Z)*v(.37,.09,Z),ne=(.024+.021*fe-.019*j-.012*ge)*(1-W)+.005*W,ue=v(-.343,-.463,Z)*v(-.52,-.486,Z)*v(-.292,-.104,B)*v(.176,.071,B),I=Math.exp(-(((G-.113)/.097)**2+((B+.021)/.156)**2)),P=Math.exp(-((G/.043)**2));R[N]=ue*(.033*I-.02*P)+((ne*(1-U)+.007*pe*U)*(1-he)+.004*he)*v(-.719,-.64,B),M[N]=.91*v(.236,.111,B)*v(-.156,-.022,B)*v(-.556,-.516,Z)*v(-.399,-.483,Z)*v(.171,.091,G)*v(.001,.045,s[3*N]),R[N]*=1-v(.472,.558,B)*v(.51,.651,Z)}const S=[];for(let N=0;N<r;N++)l[N]===3*N&&S.push(N*3);const E=new Int32Array(S);function C(){for(let N=0;N<3;N++){w.fill(0);for(let G=0;G<m.length;G+=2){const B=m[G],Z=m[G+1];w[B]+=T[Z],w[B+1]+=T[Z+1],w[B+2]+=T[Z+2],w[Z]+=T[B],w[Z+1]+=T[B+1],w[Z+2]+=T[B+2]}for(let G=0;G<E.length;G++){const B=E[G],Z=A[B]*.68,W=w[B]+Z*T[B],U=w[B+1]+Z*T[B+1],he=w[B+2]+Z*T[B+2],pe=1/Math.sqrt(W*W+U*U+he*he+1e-20);T[B]=W*pe,T[B+1]=U*pe,T[B+2]=he*pe}}}const L=[],D=new Map;for(const N of E){const G=s[N+1],B=s[N+2];if(G<-.707||G>.506||B<-.738||B>.771)continue;const Z=v(-.63,-.543,G)*v(.24,.086,G),W=Z*v(.122,.325,B)*v(.716,.632,B),U=v(.103,.184,Math.abs(s[N]))*v(-.279,-.103,G)*v(.26,.132,G)*v(-.182,-.012,B)*v(.431,.254,B),he=Z*v(.073,-.094,B)*v(-.536,-.44,B)+.106*v(-.738,-.642,B)*v(-.493,-.57,B),pe=v(.156,.264,G)*v(.506,.417,G)*v(.191,.39,B)*v(.693,.589,B),ge=v(-.063,.028,G)*v(.284,.174,G)*v(.427,.597,B)*v(.771,.709,B),fe=Z*v(-.557,-.425,B)*v(.718,.624,B)*v(-.521,-.347,G),j=v(-.483,-.61,G)*v(-.707,-.657,G)*(B>.09?v(.54,.473,B):v(-.401,-.472,B));if(W+he+pe+ge+fe+j+U>0){const ne=[];D.set(N,ne);const ue=W*v(-.074,-.184,G)*v(-.392,-.254,G)*v(.654,.502,B),I={k:N,ribs:U,fore:W,rear:he,nape:pe,collar:ge,moving:fe,cuff:j,elbow:ue,ring:ne,mix:0};L.push(I)}}for(let N=0;N<m.length;N+=2){const G=m[N],B=m[N+1];D.get(G)?.push(B),D.get(B)?.push(G)}const z=Gl(t.array,L),H=[],V=[];for(const{k:N,cuff:G}of L){const B=Math.abs(s[N]),Z=s[N+1],W=s[N+2],U=s[N]>0?1:-1;if(W>.09){const he=v(.291,.409,W)*v(-.246,-.368,Z)*v(-.634,-.578,Z),pe=v(-.252,-.323,Z)*v(-.432,-.341,Z)*v(.409,.531,W),ge=v(.103,.211,B)*v(.312,.478,W)*v(.717,.568,W)*v(.149,-.035,Z)*v(-.251,-.124,Z),fe=v(.026,.126,B)*v(.278,.187,B)*v(.469,.626,W)*v(.763,.693,W),j=v(.147,-.021,Z)*v(-.234,-.104,Z),ne=v(.077,.203,B),ue=v(-.17,-.256,Z),I=v(-.46,-.32,Z),P=v(.26,.433,W),$=v(.237,.362,W),ie=v(.53,.396,W),xe=v(-.034,-.152,Z),Y=v(-.292,-.218,Z);(G||he||pe||ge||fe*j||ne*ue*I*P||$*ie*xe*Y)&&H.push({k:N,x:B,side:U,cuff:G,wrist:he,fold:pe,drape:ge,roll:fe,hinge:j,crook:ne,arm:ue,pit:I,tip:P,chest:$,back:ie,upper:xe,lower:Y,elbow:v(-.531,-.373,Z),lean:.057-.018*v(.522,.614,W),reach:v(.52,.373,W),taper:v(-.336,-.505,Z)})}else{const he=(1-i.attributes.coatSite.getX(N/3))*v(-.235,-.408,W)*v(-.27,-.103,Z)*v(.113,-.006,Z),pe=v(-.001,-.16,W)*v(-.56,-.461,W)*v(.044,.175,B),ge=v(-.331,-.162,Z)*v(.077,-.042,Z),fe=v(-.092,-.152,W)*v(-.309,-.217,W)*v(-.34,-.244,Z)*v(-.066,-.134,Z),j=v(.051,.117,B)*v(.18,.128,B)*v(-.413,-.49,W),ne=v(.006,.049,B)*v(.139,.077,B)*v(-.082,-.267,W)*v(-.529,-.44,W),ue=v(-.173,-.259,Z)*v(-.424,-.343,Z);(G||he||pe||fe||j||ne*ue)&&V.push({k:N,x:B,side:U,cuff:G,seat:he,skirt:pe,glute:ge,lap:fe,hollow:j,inner:ne,shin:ue,edge:v(.25,.139,B),leg:v(-.391,-.244,Z),knee:2*v(-.243,-.146,Z)-1,rim:v(-.328,-.159,W),hip:v(-.13,-.016,Z)})}}function X(N,G){const B=v(.054,.582,G.lie+.74*G.stretch),Z=Y=>v(.523,.391,Y.bones[0].pos.y-Y.bones[2].pos.y),W=Math.max(v(.054,.566,G.lie+G.sit),Z(e[1]),Z(e[3])),U=v(.59,.996,G.lie+G.sit),he=v(.19,.96,G.stretch),pe=v(.3,.96,G.sleep),ge=v(.008,.956,G.walk),fe=v(.24,.76,G.sit)*(1-v(.895,.998,G.sit)),j=v(.21,.78,G.crouch)*Math.max(Z(e[0]),Z(e[2])),ne=ge+v(.003,.218,G.motion.bow)+.687*fe+j,ue=1-v(.016,.56,G.lie+G.stretch+G.motion.waking),I=ue*v(.057,.615,G.sit),P=B||W||ne;for(const Y of L){const we=Y.fore*B+Y.rear*W+Y.nape*he+Y.collar*pe+Y.moving*ne+Y.ribs*I+.58*Y.cuff*U+Y.elbow*ue;Y.mix=P||Y.elbow?.66*Math.min(1,we):0}if(z(16),!B&&!W)return;const $=v(.26,1,G.lie),ie=v(.71,.995,G.lie)*(1-v(.024,.623,G.sleep))*(1-v(.006,.47,G.knead)),xe=.024*$+.141*he*(1-he);if(xe||pe)for(const Y of H){const{k:we,side:Me,x:De}=Y,Se=v(-.457,-.665,N[we+1]),Pe=Y.cuff*$;N[we+1]-=Pe*v(-.578,-.666,N[we+1])*.038,N[we]+=Me*Pe*(De-.14)*.099;const Re=v(-.552,-.662,N[we+1]);N[we+1]-=xe*Y.fold;const Oe=$*Y.drape,Te=Me===G.motion.restSide;N[we]+=Me*Oe*(Te?.001:.022),N[we+1]-=Oe*(Te?.015:Y.lean),Te&&ie&&(N[we+1]-=.031*ie*Y.roll*Y.hinge);const de=$*Y.crook*Y.arm*Y.pit*Y.tip;N[we]-=Me*de*(Te?.006:.008),N[we+2]+=de*.015*Y.reach,N[we+1]-=de*.012,N[we+1]-=.013*pe*Y.chest*Y.back*Y.upper*Y.lower,N[we+1]-=Se*(Y.wrist*$*(.033*Re+.026*Y.elbow)),N[we]+=Me*Y.wrist*$*(De-.138)*.26*Y.taper}for(const Y of V){const{k:we,side:Me,x:De,skirt:Se}=Y;if(U||$||pe){const Re=v(-.457,-.665,N[we+1]),Oe=Y.cuff*U;N[we+1]-=Oe*v(-.578,-.666,N[we+1])*.045,N[we]+=Me*Oe*(De-.14)*.099;const Te=e[Me>0?3:1].bones[2].pos,de=v(.011,-.097,N[we+2]-Te.z);N[we+1]-=Re*(Y.seat*U*de*Y.edge*(.078-.038*$));const Xe=v(-.268,-.548,N[we+1])*Y.leg,K=v(.008,.074,Me*(N[we]-Te.x)),ze=v(-.82,.68,Me*G.motion.settle),Le=v(.085,.151,Me*(N[we]-Te.x));N[we]+=(.016*$+.009*pe)*Me*Y.glute*Se*K*Y.rim,N[we+1]-=Xe*U*Se*((.031+.039*ze)*$*K+(.021+.061*$)*Le);const Ue=v(.276,.377,Me*N[we])*v(-.469,-.636,N[we+1]);N[we]-=Me*$*Ue*Se*.021}N[we+2]+=(.011*pe+.004*$)*Y.lap*Y.knee,N[we+2]+=$*Y.hollow*Y.hip*.019;const Pe=v(.32,.85,Me*G.motion.settle);N[we]+=Me*W*(.036*(1-U)+U*(.012+.018*$+.022*Pe))*Y.shin*Y.inner}}const O=32,se=new Uint8Array(Math.ceil(g.length/O)),J=Array.from({length:r},()=>[]);for(let N=0;N<m.length;N++){const G=J[m[N]/3],B=Math.floor(N/(2*O));(!G.length||G[G.length-1]!==B)&&G.push(B)}const ee=new Int32Array(r*3),le=new Int32Array(m.length);for(let N=0,G=0;N<r;N++)ee[N*3]=G,le.set(J[N],G),ee[N*3+1]=G+=J[N].length;function Q(N){se.fill(1);for(let G=0;G<6;G++){const B=G%2?-1:1;for(let Z=B>0?0:se.length-1;Z>=0&&Z<se.length;Z+=B){if(!se[Z])continue;se[Z]=0;const W=Z*O,U=Math.min(g.length,W+O);for(let he=B>0?W:U-1;he>=W&&he<U;he+=B){const pe=m[he*2],ge=m[he*2+1],fe=N[pe]-N[ge],j=N[pe+1]-N[ge+1],ne=N[pe+2]-N[ge+2],ue=fe*fe+j*j+ne*ne,I=g[he];if(ue<=I*I)continue;const P=.49*(1-I/Math.sqrt(ue));N[pe]-=fe*P,N[pe+1]-=j*P,N[pe+2]-=ne*P,N[ge]+=fe*P,N[ge+1]+=j*P,N[ge+2]+=ne*P;for(let $=ee[pe],ie=ee[pe+1];$<ie;$++)se[le[$]]=1;for(let $=ee[ge],ie=ee[ge+1];$<ie;$++)se[le[$]]=1}}}}function q(N){T.fill(0);for(let G=0;G<d.length;G+=3){const B=d[G],Z=d[G+1],W=d[G+2],U=N[Z]-N[B],he=N[Z+1]-N[B+1],pe=N[Z+2]-N[B+2],ge=N[W]-N[B],fe=N[W+1]-N[B+1],j=N[W+2]-N[B+2],ne=he*j-pe*fe,ue=pe*ge-U*j,I=U*fe-he*ge;T[B]+=ne,T[B+1]+=ue,T[B+2]+=I,T[Z]+=ne,T[Z+1]+=ue,T[Z+2]+=I,T[W]+=ne,T[W+1]+=ue,T[W+2]+=I}}function re(){for(let N=0;N<E.length;N++){const G=E[N],B=T[G],Z=T[G+1],W=T[G+2],U=1/Math.sqrt(B*B+Z*Z+W*W+1e-20);T[G]=B*U,T[G+1]=Z*U,T[G+2]=W*U}}function ce(N,G){const B=v(.06,.51,G.sit+G.lie);for(let Z=0;Z<E.length;Z++){const W=E[Z],U=R[W/3]*(1-B*M[W/3])*(1-.53*p[W]*v(.208,.015,s[W+1]));N[W]+=T[W]*U,N[W+1]=Math.max(-.714,N[W+1]+T[W+1]*U),N[W+2]+=T[W+2]*U}}function ve(N,G,B,Z){for(let W=0;W<r;W++){const U=W*3,he=l[W],pe=W*4;B[pe]=N[U]=N[he],B[pe+1]=N[U+1]=N[he+1],B[pe+2]=N[U+2]=N[he+2],B[pe+Z+3]=p[he],B[pe+Z]=G[U]=T[he],B[pe+Z+1]=G[U+1]=T[he+1],B[pe+Z+2]=G[U+2]=T[he+2]}}return function(G,B,Z,W){const U=t.array;Q(U),X(U,W),Z(),b(U),q(U),re(),C(),ce(U,W),ve(U,n.array,G,B)}}function Jv(i){const e=i.attributes.position,t=i.index.array,n=new Map,o=[],s=new Map,r=[];for(let l=0;l<e.count;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=[c,h,u].map(d=>Math.round(d*1e5)).join("/");if(!n.has(f)){n.set(f,l);const d=Math.hypot((c-.109)/.042,(h-.356)/.044,(u-.912)/.057);d<1&&(s.set(l,new Set),r.push([l,.59*Math.min(1,(1-d)*3.3)]))}o.push(n.get(f))}for(let l=0;l<t.length;l+=3)for(let c=0;c<3;c++){const h=o[t[l+c]],u=o[t[l+(c+1)%3]];s.get(h)?.add(u),s.get(u)?.add(h)}for(let l=0;l<26;l++){const c=e.array.slice();for(const[h,u]of r){const f=s.get(h);for(let d=0;d<3;d++){let m=0;for(const g of f)m+=c[3*g+d];e.array[3*h+d]+=u*(m/f.size-c[3*h+d])}}}for(let l=0;l<o.length;l++)s.has(o[l])&&e.copyAt(l,e,o[l]);const a=(l,c,h)=>{let u=Math.max(0,Math.min(1,(h-l)/(c-l)));return u*u*(3-2*u)};for(let l=0;l<e.count;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=Math.abs(c);if(h<-.12&&u>-.56){const se=u>.1,J=a(-.12,-.32,h)*a(-.632,-.544,h)*a(.016,.071,f)*a(.09,.21,Math.abs(u-.08)),ee=se?.432+.055*a(-.182,-.491,h):-.282-.177*a(-.2,-.44,h),le=c-Math.sign(c)*(se?.138:.143),q=a(.085,.008,Math.abs(h-(se?-.514:-.435))),re=a(-.28,-.42,h)*a(-.614,-.551,h),ce=a(-.213,-.294,h)*a(-.385,-.309,h),ve=a(-.504,-.568,h)*a(-.654,-.582,h),N=.095+.084*re-.047*q-.058*ce+.076*ve,B=a(.012,-.05,u-ee)*(se?.007*ce-.004*re:.014*q-.009*re),Z=a(.016,-.052,u-ee)*ve;e.setXYZ(l,c-N*le*J,h+.004*Z,u-((N-.015)*(u-ee)+B)*J+.005*Z)}if(u<.495||h<.17)continue;const d=a(.495,.702,u)*a(.17,.295,h),m=a(.445,.31,h)*a(.028,.139,f),g=a(.894,.948,u)*a(.31,.373,h)*a(.53,.404,h),x=a(.51,.588,h)*a(.657,.577,h)*a(.163,.05,f)*a(.65,.81,u),p=a(.53,.687,h)*a(.07,.14,f),_=a(.351,.281,h)*a(.734,.894,u),y=a(.285,.411,h)*a(.475,.41,h)*a(.121,.192,f),b=a(.861,.918,u)*a(.46,.33,h),T=a(.092,.191,f)*a(.434,.324,h),w=a(.808,.921,u)*a(.106,.019,f)*a(.504,.413,h)*a(.338,.399,h),A=a(.424,.346,h)*a(.728,.903,u),R=f-.174-.21*(h-.611),M=.717+.605*(h-.615)-.41*R,S=a(-.044,-.001,u-M)*a(.091,.039,u-M)*a(.531,.59,h)*a(.717,.668,h)*a(.106,.157,f),E=Math.exp(-((R/.046)**2)),C=Math.exp(-(((R-.045+.12*(h-.613))/.012)**2)),L=h-.594+.24*R,D=Math.exp(-((L/.011)**2))+.6*Math.exp(-(((L-.03-.55*R)/.009)**2)),z=Math.exp(-(((R+.03-.16*(h-.61))/.009)**2)),H=Math.exp(-(((R-.005)/.026)**2+((L-.014)/.012)**2)),V=a(.071,.036,f)*a(.894,.929,u)*Math.exp(-(((h-.331+.118*f)/.005)**2)),X=Math.exp(-(((f-.046)/.035)**2+((h-.356-.17*f)/.022)**2))*a(.88,.924,u),O=S*(-.021*E+.015*C+.012*D+.015*z-.009*H)+.006*X-.0048*V;e.setXYZ(l,c*(1+d*(-.077*m-.091*T+.025*y+.034*p-.145*g)),h+.009*_+.017*p+.003*x+.004*g+.003*A,u+.007*g+.013*b-.001*_+.012*x-.012*p+.005*w+O)}$v(e),lv(i)}const qe=(i=0,e=0,t=0)=>new te(i,e,t),{sin:We,cos:pt,PI:Kn,abs:$e,max:Ve,min:ht,exp:_n,sqrt:hr,hypot:Qn}=Math,Fs=Kn*2,on=i=>Ve(0,ht(1,i)),it=(i,e,t)=>i+(e-i)*t;function F(i,e,t){let n=on((t-i)/(e-i));return n*n*(3-2*n)}const J0=-.711,yf=qe(1),gi=(i,e)=>i.applyAxisAngle(qe(0,1),e),ii=(i=0,e=0,t=0)=>new Mi().setFromEuler(new bi(i,e,t,"YXZ")),To=(i,e,t)=>i.clone().lerp(e,t),Qv=(i,e)=>new Mi().setFromUnitVectors(i.clone().normalize(),e.clone().normalize()),fo=.113,xi=18;function Ji(i){const e=new ot,t=i.clone();return{p:i,m:e,pos:t,set(n,o=ii(),s=qe(1,1,1)){t.copy(n),e.compose(n,o,s);const r=e.elements;for(let a=0;a<3;a++)r[a+12]-=r[a]*i.x+r[a+4]*i.y+r[a+8]*i.z},link(n,o,s){const r=s.p.clone().sub(i),a=o.clone().sub(n),l=Qv(r,a);this.set(n,l);const c=r.clone().normalize(),h=a.length()/r.length()-1,u=c.clone().applyQuaternion(l).multiplyScalar(h),f=new ot().set(u.x*c.x,u.x*c.y,u.x*c.z,-u.x*c.dot(i),u.y*c.x,u.y*c.y,u.y*c.z,-u.y*c.dot(i),u.z*c.x,u.z*c.y,u.z*c.z,-u.z*c.dot(i),0,0,0,0);for(let d=0;d<16;d++)e.elements[d]+=f.elements[d]}}}function ey(i,e,t,n,o,s){const c=.587/i.lounge,h=pt(i.lounge),u=We(i.lounge),f={c:h,s:u,dx:c*(1-h)+-.206*u,dz:.381-c*u- -.206*h},d={};function m(_){if(_<=-.206)return f;const y=(.381-_)/c;return d.c=pt(y),d.s=We(y),d.dx=c*(1-d.c)+_*d.s,d.dz=.381-c*d.s-_*d.c,d}const g=i.lounge*(.017+.023*i.tuckIn),x=(_,y)=>i.unweight*F(-.361,-.105,_)*F(.241,.067,_)*F(-.319,-.604,y)-g*F(-.458,-.165,_)*F(.372,.078,_)*F(-.561,-.074,y);function p(_){for(const R of e){const M=R.pos,v=R.m.elements,S=t.bones.includes(R)?-.206-1:M.z;if(S>=.381)continue;const{c:E,s:C,dx:L,dz:D}=m(S),z=x(S,M.y);M.set(E*M.x-C*M.z+L,M.y+z,C*M.x+E*M.z+D);for(let H=0;H<16;H+=4){const V=v[H],X=v[H+2];v[H]=V*E-X*C,v[H+2]=V*C+X*E}v[12]+=L,v[13]+=z,v[14]+=D}if(!_)return;const{position:y,normal:b,coatSite:T}=n.attributes,w=y.array,A=b.array;for(let R=0;R<y.count;R++){const M=R*3,v=R*4,S=w[M],E=w[M+2],C=T.array[R*2]>0?-.206-1:E;if(C>=.381)continue;const{c:L,s:D,dx:z,dz:H}=m(C);o[v]=w[M]=L*S-D*E+z,o[v+1]=w[M+1]+=x(C,w[M+1]),o[v+2]=w[M+2]=D*S+L*E+H;const V=1-S/c*F(-.206,-.206+.117,C)*F(.381,.381-.117,C),X=A[M],O=A[M+2]/V,se=v+2*s;o[se+3]=1-V,o[v+s]=A[M]=L*X-D*O,o[v+s+2]=A[M+2]=D*X+L*O;const J=o[se],ee=o[se+2]*V;o[se]=L*J-D*ee,o[se+2]=D*J+L*ee}}return{pelvis:f,apply:p}}function _f(i){const e=new wh([[-.427,.183],[-.552,.116],[-.584,-.018],[-.616,-.132],[-.686,-.257],[-.803,-.317],[-.877,-.306],[-.934,-.269]].map(([m,g])=>qe(0,g,m))),t=i??Array.from({length:xi+1},(m,g)=>Ji(e.getPointAt(g/xi))),n=t.map((m,g)=>e.getTangentAt(g/xi)),o=()=>({value:0,velocity:0}),s=t.map(()=>({bend:o(),turn:o(),wrap:o()}));function r(m,g,x,p){f&&(m.value=g);const _=m.value-g,y=m.velocity+x*_,b=_n(-x*p);return m.value=g+(_+y*p)*b,m.velocity=(m.velocity-y*x*p)*b,m.value}function a(m,g,x,p,_){let y=1/0,b=0;for(let w=0;w<xi;w++){const A=t[w].p,R=t[w+1].p,M=R.clone().sub(A),v=on(m.clone().sub(A).dot(M)/M.lengthSq()),S=To(A,R,v),E=m.distanceToSquared(S);E<y&&(b=w+v,y=E)}p[2*_]=x,p[2*_+1]=b/xi;const T=ht(xi-1,Math.floor(b));return g(t[T],x*(1-b+T)),g(t[T+1],x*(b-T)),To(n[T],n[T+1],b-T)}const l=o(),c=o(),h=o();let u=0,f=!0;function d(m,g,x,p,_){const{sit:y,lie:b,sleep:T,walk:w,alert:A,pleasure:R,annoy:M,lift:v,yawRate:S,tailFlick:E}=g;u+=x*(1.55+1.45*w+1.9*M);const C=on(y+b),L=R*.32+v*.38,D=.26+w*.073+L+A*.087-.39*g.crouch+.11*g.motion.arch+.214*g.motion.carry+(g.meet?.tail||0),z=it(on(D),.427,g.motion.raise)*(1-C),H=F(.08,.814,g.crouch),V=3.345+.159*pt(.71*u),X=g.hunt?g.hunt.wind+.26*g.hunt.load-.38*g.hunt.stroke:0,O=Ve(-1.87,ht(1.87,S)),se=r(l,O,10.31,x),J=$e(se)*.53,ee=g.toy&&g.hunt,le=ee?ee.kind?g.strikeSide:Math.sign(ee.line||0):0,Q=r(c,-(le||0)*(.38+.48*on(X)),4.94,x),q=r(h,F(.078,.74,$e(E))*C*(1-T),13.5,x),re=Fs*(g.motion.cycle-.28);let ce=t[0].p.clone().applyMatrix4(m.m);const ve=qe(1),N=qe();for(let G=0;G<=xi;G++){const B=G/xi,Z=s[G],W=F(.6-.14*g.motion.raise,1,B),U=1/(.022+.413*B*B*(1+.27*g.motion.waking)),he=it(C,r(Z.wrap,C,U,x),.86),pe=Ve(0,he-C),ge=1-he,fe=F(.015,.221,C-he)*F(.411,.908,B),j=.14*We(.93*u-B*3.7)+.071*pt(.47*u-B*4.5),ne=.16*pt(6.77*B+.35)-.113+.36*F(.73,1,B),ue=-.32+z*1.98+(.56-z*.8)*pt(5*B)-W*(.24+z*1.34)+(1-F(.37,.83,z))*ne+j*B+.27*w*(1-.74*W),I=.68+.061*g.crouch+.076*We(.86*u-1.7*B),P=.022+.245*w+.57*z-I*We(V*B)+.133*W+.45*j*B,$=(.157*y-.365)*(1-F(.158,.424,B))-.154+.11*W-.46*y*(1-F(.045,.285,B));let ie=it(it(ue,P,H),$,he)+(.1+.14*M)*We(u-B*4)*B*(1-.8*C);ie-=(1.27-.37*g.motion.waking)*pe*(.46+We(Kn*B));const xe=.21+g.motion.carry+.63*We(u*.65-B*2)*(.32+B*.61);let Y=it(xe*(1-.42*H)*(1-.47*J),.098+F(.035,.537+.023*y,B)*3.161+.312*W+.12*g.motion.settle*F(.45,.89,B)+.105*W*pt(.739*u)*(1-T),he);p&&(Y-=g.motion.lounge*F(.095,.755,B)*(.4+.42*W)),Y+=g.motion.shimmy*.29*(1-B),Y+=.17*We(u*1.3-B*3)*B*(1-.95*C)+W*(E*(1-.8*T)+.22*We(u*2-B*5)*(1-T)*(1-.68*C)),ie+=W*(.12*We(u*1.8)*(1-T)+.26*E)+M*.25*We(u*3-5*B),Y-=.13*pe*We(Kn*B);const we=pt(re+.69-.92*B),Me=ge*w*(1-.76*H);Y+=ge*B*(.217+.287*B)*(O*.63+se*.37)*(1-.51*H)-.137*Me*we,Y+=ge*H*Q*(.11+.607*We(2.39*B)),ie+=ge*H*Q*Q*.37*W,ie+=.25*Me*(pt(4.88*B+.19*We(.7*u))-.142*we),ie+=ge*H*X*(.59*W-.127*We(Kn*B)),ie+=ge*(.36*g.motion.coil*W-.18*g.motion.burst*We(Kn*B)+.25*g.motion.brake*(1-B));const De=g.motion.raise*(1-C)*on(1-1.11*pe),Se=on(De+1.374*(B-.48)*De*(1-De)),Pe=1.035+2.62*F(.014,.995,B)+.12*We(u-.7*B);ie=it(ie,Pe,Se),ie-=1.48*W*pe*We(Kn*g.motion.raise)*(1-C),Y=it(Y,.19*g.motion.lead+.22*We(u-1.81*B)+.14*E,Se),Y+=g.motion.lead*.39*We(Kn*De)*B,_&&(ie=it(ie,_.tail+(.325+_.curl)*B*B,_.focus),Y*=1-.86*_.focus);const Re=1-F(.008,.213,B);ie-=Re*(.87*Ve(0,ie-.31)+.19*ht(0,ie+.28)),Y*=1-.72*Re*(1-C),ie+=.547*fe+.344*W*q;const Oe=25-15*B,Te=r(Z.bend,ie,Oe,x),de=F(.061,.48,C-he)*F(.12,.58,B),Xe=r(Z.turn,Y,Oe*(1-.35*de),x);N.set(We(Xe)*pt(Te),We(Te),-pt(Xe)*pt(Te));const K=G<2?.056:.084,ze=J0+.069-.014*B-.004*C,Le=F(.63,.99,C)*F(.235,.45,B);if(N.y=it(N.y,ht(N.y,Ve(-.5,(ze-ce.y)/K+.006)),Le*(1-.92*W*q)*(1-.977*fe)),B>.314&&ce.z>-.667&&ce.y<m.pos.y+.27){const be=F(-.08,.35,ce.z),Fe=F(.073,-.324,ce.z),He=.319-.061*be+C*(.034+.052*Fe-.016*be)+.029*g.motion.settle,Qe=Math.sign(ce.x||1),nt=F(-.667,-.555,ce.z),ut=ht(.77,(He-$e(ce.x))/K);N.x+=Qe*nt*Ve(0,ut-Qe*N.x)}if(N.normalize(),p&&B>.625){const{c:be,s:Fe,dx:He,dz:Qe}=p,nt=He+be*ce.x-Fe*ce.z,ut=Qe+Fe*ce.x+be*ce.z,Lt=be*N.x-Fe*N.z,Je=Fe*N.x+be*N.z,kt=(.34-nt)/K;let Zt=kt;for(let Nt=1;Nt<xi-G;Nt++)Zt=Ve(Zt,kt/(1+Nt)-.093*Nt);const Gt=Zt-Lt;if(ut>-.03&&Gt>-.16&&Je>-.56){const Nt=F(.08,.336,Fe)*F(-.03,.17,ut)*F(-.56,.11,Je),mn=Qn(Lt,Je),un=Gt>.16?Gt:(Gt+.16)**2/.64,xt=Math.asin(Ve(-1,ht(.72,(Lt+un)/Ve(.001,mn)))),Qt=it(Math.atan2(Lt,Je),xt,Nt);N.x=mn*(We(Qt)*be+pt(Qt)*Fe),N.z=mn*(pt(Qt)*be-We(Qt)*Fe)}}if(ce.y<ze+.352){let be=(ze-ce.y)/K;for(let Qe=1;Qe<=ht(6,xi-G);Qe++){const nt=.01344*Qe*(Qe+1)*.5;be=Ve(be,(ze-.014*Qe/xi-ce.y-nt)/(K+.084*Qe))}const Fe=.29*(1-F(.57,.96,C)),He=Fe-$e(N.y-be);if(He>0&&(be=Ve(be,N.y)+He*He/(4*Fe)),N.y<be){N.y=ht(1,be);const Qe=hr((1-N.y*N.y)/Ve(1e-5,N.x**2+N.z**2));N.x*=Qe,N.z*=Qe}}if(y>.72&&G>=7){const be=F(.72,.992,y);N.y=it(N.y,Ve(-.54,ht(.54,(ze-ce.y)/K)),be);const Fe=hr((1-N.y*N.y)/Ve(1e-10,N.x**2+N.z**2));N.x*=Fe,N.z*=Fe}g.tailBounds&&kv(g,ce,N,K),ve.addScaledVector(N,-ve.dot(N)).normalize();const Ue=new ot().makeBasis(yf,yf.clone().cross(n[G]),n[G].clone().negate()),Ce=new ot().makeBasis(ve,ve.clone().cross(N),N.clone().negate());t[G].set(ce,new Mi().setFromRotationMatrix(Ce.multiply(Ue.transpose()))),ce.addScaledVector(N,K)}f=!1}return{weight:a,update:d,bones:t}}const ty=4.008,ny=.537+fo,Yl=.048,bf=.252,ur=i=>F(.298,.987,i.sit);function Xc(i,e,t){const n=i*(e?.138:.143),o=t??(e?[[.47,.083],[.439,-.22],[.488,-.535],[.537,-.647]]:[[-.325,.068],[-.28,-.199],[-.469,-.435],[-.405,-.645]]).map(([O,se])=>Ji(qe(n,se,O))),[s,r,a,l]=o,c={reach:0,press:0,curl:0,release:0},h=l.p.clone(),u=l.p.clone(),f=l.p.clone(),d=qe(),m=qe(),g=qe(),x=qe();let p=0,_=!1,y=1,b=1,T=0,w=0,A=0,R=!1,M=!1,v=0,S=0,E=0,C=0,L=0,D=0,z=0;const H=O=>Math.atan2(We(O),pt(O));function V(O,se,J){const ee=F(e?-.145:-.093,e?-.298:-.3,O.y),le=F(e?-.463:-.328,e?-.582:-.49,O.y),Q=F(-.558,-.646,O.y-.24*(O.z-(e?.537:-.405)));se(s,J*(1-ee)),se(r,J*(ee-le)),se(a,J*(le-Q)),se(l,J*Q)}function X(O,se,J,ee,le,Q){const q=O.padLimit??4.008,re=e?fo:-fo,{walk:ce,lie:ve,sit:N,stretch:G,step:B,heading:Z,pos:W}=O;Q&&(M=R=!1,y=b=1,C=0,p=e&&O.mode==="sit"&&N>.8?1:0);const{cycle:U,cadence:he}=O.motion,pe=(i===1?0:.5)+(e?.23:0),ge=(U-pe+2)%1,fe=(e?.611:.599)-.041*O.motion.pivot-.024*F(.7,1.7,$e(B));let j=0;const ne=l.p.clone();ne.z+=re;const ue=O.motion,I=ue.paws[(i>0?2:0)+(e?0:1)],P=i===ue.restSide?.465:0,$=P&&p?.088*p*F(.451,.652,ve)*F(.936,.652,ve):0,ie=e?ht(1,ve+(ue.wristFold??ue.waking)+$):ve+N,xe=I.fromRest||0,Y=F(P+.044,P+.485,ie),we=it(Y,1,xe),Me=F(P,P+.529,ie),De=e?(1-xe)*Y*(1-I.extend)+(I.remaining||0):we,Se=e&&i===ue.restSide?De:0;ne.z+=i*(e?.026:-.029)*(1-we)*(e?1-I.extend:1),ne.z+=I.z+(e?De*.298-.209*Se:we*.454),e&&(ne.x-=ue.restSide*(.024*De+.061*Se));const Pe=F(.014,.687,O.sleep),Re=Se*Pe,Oe=e?De-Se:0;ne.z+=.158*Re+.042*(Se-Re)-.032*Oe;const Te=e&&O.deckTuck||0;ne.z-=Te*(.218*Oe+.112*Se+.046*p*(1-we)),ne.x-=i*(.024*Oe+.026*Re),ne.y+=Se*.029*We(Kn*Pe),ne.x+=i*I.extend*(e?.027:0),ne.y+=I.lift,ne.x+=i*(e?.032*De:.031*we),ne.y+=(e?.077*(1-xe):.061)*We(Kn*Me);const de=I.knead,Xe=de?.ahead||0;if(e){const Ke=i===ue.restSide,mt=O.mode==="nap"||O.mode==="lie",Ot=ee.foot.pos.y-ee.foot.p.y<.001,Tt=!I.lift&&!I.extend&&l.pos.y-l.p.y<.001,tn=O.mode==="sit"&&N>(Ke?.385:.667)&&Ot&&Tt;if(we===1&&!xe?p=O.mode==="sit"?1:0:tn||p&&(mt||O.mode==="sit")?p=ht(1,p+J/.176):!mt&&O.mode!=="sit"&&N<(Ke?.771:.992)&&(p=Ve(0,p-J/.173)),p){const st=F(.087,.913,p)*(1-we);ne.z-=(.205+(Ke?.027:-.019))*st,ne.x-=i*(Ke?.015:.004)*st,ne.y+=.062*We(Kn*F(0,1,p))*(1-we)}Object.assign(c,de),ne.x+=i*(.043*Se-.019*Oe)*Xe,ne.y+=.064*de.lift-.004*c.press,ne.z+=(.113+.104*Se)*Xe}const K=Ke=>gi(Ke,Z).add(W),ze=Ke=>(Ke.x=Ve(-q,ht(q,Ke.x)),Ke.z=Ve(-q,ht(q,Ke.z)),Ke),Le=!O.leap&&!p&&ue.gait>0&&Me<.017&&ue.reach<.018&&I.lift<1e-4;if(Q&&Le){const Ke=fe*.5-ht(ge,fe);ne.z+=Ve(-.44,ht(.44,B*Ke/Ve(1,he)))}if(!Le||!M){ne.x=Ve(.061,ht(.446,ne.x*i))*i;const Ke=pt(Z),mt=We(Z),Ot=(tn,st)=>$e(st)<.001?2:(q-Math.sign(st)*tn)/$e(st),Tt=ne.z>=0?1:-1;ne.z=Tt*ht($e(ne.z),Ot(W.x+Ke*ne.x,Tt*mt),Ot(W.z-mt*ne.x,Tt*Ke))}if(M&&!Le&&(g.copy(R?x:h).sub(W),gi(g,-Z).sub(ne),C=H(L-Z),_=e&&ue.gatherPads,y=ue.gatherPads&&!e&&i===ue.lead?-1.16:0),!Le)h.copy(K(ne.clone())),L=Z,M=!1,R=!1;else if(!M){const Ke=K(ne.clone());(Q||h.distanceToSquared(Ke)>.008||h.y>l.p.y+.001)&&(h.copy(ze(Ke)),L=Z),h.y=l.p.y,M=!0}const Ue=gi(h.clone().sub(W),-Z),be=i*Ue.x<-.016||i*Ue.x>.385||Ue.z<l.p.z+re-.393||$e(H(Z-L))>.485?.505:fe,Fe=!e&&O.mode==="walk"&&ie>=.019;if(Le&&ge>.48&&(R||!Fe&&ge>=be&&(Q||ge<.777)&&ue.gait>.395)){const Ke=!R;Ke&&(R=!0,v=Q?be:Ve(be,ge-J*he),u.copy(h),D=L),j=on((ge-v)/(1-v)),Ke||O.mode==="play"||O.mode==="stretch"?A=O.targetStep:A+=Ve(-J*26,ht(J*26,O.targetStep-A));const mt=F(.33,1.25,$e(A)),Ot=(1-ge+.485*fe)/it(he,Ve(1.34,O.pace),mt),Tt=F(.14,1.68,$e(O.yawRate))*(1-mt*.53),tn=it(B,A,.68-.48*ue.turnOut),st=Math.sign(ue.bearing)*ht(.69,$e(ue.bearing)*1.06,Ot*.82*Ve($e(O.yawRate),1.28)),yt=it(Ve(-.68,ht(.68,O.yawRate*ht(Ot,.52-.27*mt))),st,ue.turnOut),Et=tn*Ot;d.copy(l.p),d.z+=re+i*(e?.026:-.029)*(1-ce),d.x*=1-.155*ce+.66*Tt+(e?.166*ue.turnOut:0),d.z-=i*Math.sign(O.yawRate)*Tt*(e?.126:.095),gi(d,Z+yt).add(W),d.x+=Et*We(Z+yt*.5),d.z+=Et*pt(Z+yt*.5);const nn=Ke?1:F(.81,.32,j)*(1-_n(-24*J)),Kt=gi(d.clone().sub(ee.planted),-Z-yt),On=F(e?.498:.385,e?.253:.155,$e(Kt.z));if(Kt.x+=i*ht(.11+.31*F(1.67,.68,$e(O.yawRate)),Ve(0,.182-i*Kt.x))*On,f.lerp(gi(Kt,Z+yt).add(ee.planted),nn),e&&O.toy){const Uo=O.toy.x-f.x,Uh=O.toy.z-f.z,ic=We(Z+yt),sc=pt(Z+yt),Nh=Uo*ic+Uh*sc,Fh=Ve(0,.29-Nh)*F(.402,.204,$e(Uo*sc-Uh*ic))*F(-.45,-.17,Nh);f.x-=ic*Fh,f.z-=sc*Fh}const Tn=ee.planted,Bn=f.x-Tn.x,si=f.z-Tn.z,Lr=hr(Bn*Bn+si*si),Ir=e?.244:.226;if(Lr<Ir){const Uo=Ir/Ve(1e-4,Lr)-1;f.x+=Bn*Uo,f.z+=si*Uo}ze(f),z+=H(Z+yt-z)*nn;const Dr=u.distanceTo(f)+.073*$e(H(z-D)),ad=ht(e?.124:.103,.022+Dr*.118)+.024*Tt+.038*ue.burst;S=it(S,ad*F(.001,.008,Dr),nn);const zr=F(.037,.957,j),Dh=zr+.22*zr*(1-zr)*(1-2*zr);h.lerpVectors(u,f,Dh);const Do=f.x-u.x,zo=f.z-u.z,tc=Tn.x-u.x,nc=Tn.z-u.z,Ur=on((tc*Do+nc*zo)/Ve(1e-5,Do*Do+zo*zo)),zh=(tc-Ur*Do)**2+(nc-Ur*zo)**2,cd=i*((Ur*Do-tc)*pt(Z)-(Ur*zo-nc)*We(Z)),ld=ht(.224,Ve(0,.227-cd))*F(.109,.049,zh);E=it(E,ld,nn),S=Ve(S,.16*F(.061,.017,zh)),L=D+H(z-D)*Dh}else R&&(h.copy(f),L=z,R=!1),j=0;const He=We(Kn*j)*(1.19-.42*j),Qe=He*F(.02,.113,S),nt=F(.009,.103,He*S),ut=Qe*F(.848,.447,j),Lt=F(.604,.795,j)*F(.97,.828,j)*F(.035,.089,S),Je=Le?gi(h.clone().sub(W),-Z):ne;if(!Le&&y<1&&(_&&O.mode==="stretch"?y=I.extend:y=ht(1,y+J/.173),Je.addScaledVector(g,1-F(.041,.946,y)),!_||O.mode!=="stretch")){const Ke=ue.gatherPads?.041*F(.002,.043,g.length()):.046*F(.011,.086,g.length());Je.y+=Ke*We(Kn*Ve(0,y))*F(.118,.014,g.y)}if(Je.y+=He*S,Je.x+=i*.018*He*F(.007,.04,He*S),He){const Ke=e?ht(.218,Ve(0,.157-i*Je.x))*F(.15,.68,O.crouch):0,mt=ht(Ve(E,Ke),Ve(0,.339-i*Je.x));Je.x+=i*mt*He*He*(1.82-.82*He)*F(.006,.06,S)}const kt=Le?H(L-Z):C*(1-F(0,1,y));if(e&&O.toy&&j>0){const Ke=gi(O.toy.clone().sub(h),-Z),mt=Qn(Ke.x,Ke.z),Ot=Ve(0,.225-mt)*F(.001,.014,He*S)/Ve(.001,mt);Je.x-=Ke.x*Ot,Je.z-=Ke.z*Ot}Le&&R&&K(x.copy(Je));const Zt=e&&O.toy&&i===O.strikeSide&&(O.swat||O.pawLift);if(Zt)Je.y=it(Je.y,l.p.y,O.swat)+O.pawLift,Je.x=it(Je.x,O.reachX,O.swat),Je.z=it(Je.z,O.reachZ,O.swat),m.copy(Je),T=O.pawLift,w=O.swat,b=O.swat>.012||O.pawLift>.004?0:1;else if(b<1){b=ht(1,b+J/.19);const Ke=.047*We(Kn*b)*F(.035,.23,Je.distanceTo(m));Je.lerp(m,1-F(0,1,b)),Je.y+=Ke}const Gt=e&&(i===O.meet?.paw?.side?O.meet.paw:O.meet?.brace);if(Gt){const{weight:Ke,x:mt,y:Ot,z:Tt}=Gt;Je.x=it(Je.x,mt,Ke),Je.y=it(Je.y,Ot-.727,Ke),Je.z=it(Je.z,Tt,Ke)}const Nt=le?.pad?.(e,i);Nt&&(Je.x+=Nt.x??0,Je.y+=Nt.y,Je.z+=Nt.z),e&&(ue.frontPads??=[qe(),qe()],K(ue.frontPads[i>0?1:0].copy(Je)));const mn=Zt?1:1-F(0,1,b),un=mn*T,xt=F(.15,1.21,O.crouch)*(1-on(ve+G+ue.waking)),Qt=e?F(.8,.05,ce+ve+G+xt+ue.waking):0,xn=Je.z-l.p.z-re,Ct=s.p.clone().applyMatrix4(se.m);Ct.x+=(Je.x-n)*.31*ce*(e?1-.81*xt:1);const Mn=F(.001,.119,ge)*F(.336,.153,ge),en=F(.29,.521,ge)*F(.773,.553,ge);if(Ct.y+=ce*((e?.024:.021)*pt(Fs*(ge-.35))-.021-.028*Mn+.021*en),Ct.z+=ce*(xn*(e?.412:.22)+.026*We(Fs*(ge+.154))),Ct.x+=i*(e?.014*ve:.011*(ve+N)+.023*ue.burst*F(.31,.093,xn)),e){const Ke=ur(O),mt=i*Ke*ue.seatLoad;Ct.y-=Ke*(Yl+.0135+.011*ue.offerChin)+.008*mt,Ct.x-=.021*Ke*ue.seatLoad,Ct.z-=.022*Ke*ue.offerChin-.009*mt,Ct.y+=I.lift*.22+i*.025*ue.shift+.35*un,Ct.z+=.056*I.extend+.049*mn*w+.042*ut,Ct.y+=.031*Qe+.028*de.lift-.012*c.release-.017*c.press,Ct.z+=.04*Xe}else Ct.z-=.058*I.extend;const rt=Je.clone(),qn=it(on(ve+N),we,.51),Ai=We(Kn*we),jn=e?0:F(.02,.632,ie)*(1-we),Cn=e?0:F(.926,.428,ie)*F(.077,.757,we);e?rt.x+=i*(.011*De+.089*Se-.008*Re):rt.x+=.028*ue.settle+i*(.045*Ai-.008*(ve+N));const k=(e?.612*nt*ut-.088*Lt:nt*Qe*(.847-1.09*j))+(Nt?.roll??0)+(Gt?.flex??0),ye=k*.619,Ee=on(ve+G+.69*ue.waking);rt.z+=e?it(-.049*pt(ye)+.115*We(ye),-.153,Ee):it(-.08,-.258,qn)-.048*ve-.078*ce*He,rt.y+=e?it(.124*pt(ye)+.049*We(ye),.015,Ee):it(.25,-.005,qn);const Ae=ce*(en-.45*Mn);if(e)rt.x+=i*(.031*(Se-Re)+.023*Oe),rt.z+=.009*Ae-.021*xt*ut,rt.z+=.052*Se-.043*Re-.073*I.lift-.28*un,rt.z+=Te*(.054*Oe+.038*Se),rt.y-=.023*xt+.21*un,rt.x+=i*(.012*xt+(.16-.21*F(.112,.317,i*Je.x))*un-.008*Qt),rt.y+=.007*De-.007*Re-.009*Oe,rt.y-=.018*G+.022*ve,rt.z-=(.011+.045*Se)*Xe,rt.x+=i*(.017-.069*Se)*Xe,rt.y+=.026*c.curl-.003*c.release-.024*de.lift;else{const Ke=ur(O);rt.x+=i*.024*Ke,rt.z+=.008*Ke+.072*jn-.036*Cn,rt.y+=.061*Cn+.003*jn,rt.z+=.139*I.extend+.053*Ae+.024*Qe,rt.y-=.022*I.extend+.021*Mn*ce+.025*Qe}const _e=e?ce*F(.018,-.15,i*Je.x)*F(.003,.069,He*S):0;let Ie=0;if(ce>.025){const Ke=gi(ee.planted.clone().sub(W),-Z),mt=Je.z-Ke.z,Ot=F(.199,-.009,i*(Je.x-Ke.x))*F(.418,.244,$e(mt))*F(.025,.46,ce);Ie=Ot*(F(-.158,.158,mt)*2-1),e?(rt.x+=i*(.043*Ot+.071*_e+.097*xt*F(.027,-.143,i*Je.x)),rt.z+=.039*Ie):(rt.x+=i*(.061*Ot+.089*F(.067,-.131,i*Je.x)*F(.025,.48,ce)),rt.z+=.045*Ie)}if(le&&e){const Ke=F(.628,.428,rt.distanceTo(Ct))*(le.brace??le.focus);Ct.y+=.131*Ke,Ct.x+=i*.061*Ke}const ke=e?.367:.297,Be=e?.356:.363,Ne=rt.clone().sub(Ct),Ye=Ve(1e-4,Ne.length()),Ze=on((ke*ke-Be*Be+Ye*Ye)/(2*Ye*Ye)),et=ke*ke-Ze*Ze*Ye*Ye,lt=hr(.5*(et+hr(et*et+16e-6))),gt=qe(0,Ne.z,-Ne.y).normalize();if(gt.z<0&&gt.negate(),e){const Ke=F(.17,.051,i*rt.x),mt=ce*F(.242,.478,xn)*F(.228,.083,i*Je.x),Ot=(.091+.097*F(.07,-.093,i*rt.x)+.33*mt)*xt+(.39+1.27*Ke)*un;gt.applyAxisAngle(Ne.clone().normalize(),i*Ot)}const dt=To(Ct,rt,Ze).addScaledVector(gt,lt*(e?-1:1));dt.x+=i*(.019*Qt+.03*_e);const zt=on(ve+(e?G+.68*ue.waking:N)),vt=e?qe(n*(1.2+.159*ve),-.611+.063*G,.276+.253*G+.2*G*I.z-.043*Se+.052*Re):qe(n*1.17+.047*ue.settle,-.322-.119*ve+.017*ue.settle*i,-.031+.088*N);if(!e){const Ke=ur(O),mt=.58+.42*i*ue.restSide;vt.x+=i*(.036+.031*mt)*Ke,vt.z+=(.083+.015*mt)*Ke,vt.y-=(.028+.015*mt)*Ke}if(vt.z+=re+.034*Oe+.017*(Se-Re),vt.z-=Te*(.084*Oe+.057*Se),e){const Ke=F(.11,.86,G)*F(.06,.58,xn);vt.lerp(To(Ct,rt,.487).add(qe(0,-.021,0)),Ke)}if(ce>.001){const Ke=F(.112,-.077,i*Je.x);dt.x+=i*Ke*(e?.108:.079)*F(.011,.35,ce),dt.z+=.041*Ie}e&&(vt.z+=.069*Xe,vt.y+=.022*de.lift);const at=e?F(.371,.748,ue.waking)*F(.001,.339,I.extend):0,qt=Ve(xe,at)*F(.026,.288,ue.reach);if(dt.lerp(vt,zt*(1-.34*jn)*(1-qt)),dt.y=Ve(dt.y,-.61),jn){const Ke=dt.distanceTo(rt);dt.lerp(rt,.86*jn*Ve(0,1-Be/Ke))}if(e&&zt<1&&(ce||xt||mn)){const Ke=dt.distanceTo(rt),mt=dt.distanceTo(Ct),Ot=Je.z-dt.z,Tt=Math.atan2(Ot,dt.y-Je.y),tn=Math.atan2(Je.z-rt.z,rt.y-Je.y),st=F(.015,.27,ce+xt+mn)*(1-zt),yt=F(.107,.312,Ot)*st*(.43+.19*F(.06,.29,xn)),Et=tn+yt*Ve(0,ht(1.32,Tt)-tn),nn=Qn(rt.z-Je.z,rt.y-Je.y);rt.y=Je.y+nn*pt(Et),rt.z=Je.z-nn*We(Et),yt&&(dt.sub(rt).setLength(Ke).add(rt),dt.sub(Ct).setLength(mt).add(Ct))}e||(dt.x+=i*.031*Ai),s.link(Ct,dt,r),r.link(dt,rt,a),a.link(rt,Je,l);const Pt=1-Xe,Sn=.137*c.release-.074*c.reach+.019*c.press;l.set(Je,ii(k+I.flex+.16*Se*Pt+1.06*un-.119*Re+Sn,kt+i*(.05+zt*.09)-ue.restSide*(1.06*Se-.197*Re-.3*Oe)*Pt,i*(.27*Se-.09*Re-.169*Oe)*Pt))}return{bones:o,weight:V,solve:X,side:i,fore:e,foot:l,planted:h,knead:c}}function W_(i){const e=i.geometry,t=Zv(e);Jv(e);const n=iv(e),o=Mv(e),s=e.attributes.position.count,{articulate:r,toeOcclusion:a}=Gv(e),l=j=>{const ne=new Uint8Array(s).fill(246);return ne.set(t(j)),a(ne)},c=e.attributes.position,h=e.attributes.normal,u=c.clone(),f=h.clone(),d=c.count,m=xf(u.array),g=qe(),x=Ji(qe(0,.04,-.31)),p=Ji(qe(0,.04,.04)),_=Ji(qe(0,.04,.41)),y=Ji(qe(0,.24,.586)),b=Ji(qe(0,.417,.692)),T=[-1,1].map(j=>Ji(qe(.193*j,.613,.73))),w=[-1,1].map(j=>Ji(qe(.152*j,.686,.72))),A=[-1,1].flatMap(j=>[Xc(j,!0),Xc(j,!1)]),R=_f(),M=[x,p,_,y,b,...T,...w,...R.bones,...A.flatMap(j=>j.bones)],v=new Uint8Array(d*8),S=new Float32Array(d*8),E=new Uint8Array(d),C=new Float32Array(d*3),L=qe(),D=new Float32Array(d*2);for(let j=0;j<d;j++){const ne=L.fromBufferAttribute(u,j),{x:ue,y:I,z:P}=ne,$=$e(ue),ie=(Zt,Gt)=>{if(Gt<1e-6)return;const Nt=j*8+E[j]++;if(E[j]>8)throw Error("too many skeletal influences");v[Nt]=M.indexOf(Zt),S[Nt]=Gt};let xe=F(-.44,-.556,P)*F(.098,.056,$);I<-.22&&$>.06&&(xe=0),P<-.558&&(xe=1),xe*=Ve(F(.046,.115,I),F(-.478,-.513,P));const Y=xe?R.weight(ne,ie,xe,D,j):null;let we=F(.12,-.265,I)*F(.065,.295,$e(P-.054))*F(.015,.13,$+F(-.25,-.36,I)*.095);I<-.36&&(we=1),we>0&&A[(ue>0?2:0)+(P>.08?0:1)].weight(ne,ie,we*(1-xe));const Me=(1-xe)*(1-we),De=F(.547,.76,P)*F(.44,.311,I),Se=F(.273-.094*De,.416+.014*De,I+.64*(P-.611)),Pe=F(.043,.281,I+.67*(P-.585)),Re=F(.51,.594,I+.23*($-.126))*F(.068,.136,$),Oe=F(.02,.39,P),Te=F(.041,-.307,P),de=F(.521,.695,I+.103*($-.161))*F(.056,.217,$-.14*(I-.616))*F(.834,.739,P-.6*(I-.605)),Xe=F(.635,.734,I-.13*($-.187)),K=Se*Me*de;ie(T[ue>0?1:0],K*(1-Xe)),ie(w[ue>0?1:0],K*Xe),ie(b,(1-de)*Se*Me),ie(y,Pe*(1-Se)*Me);const ze=(1-Pe)*(1-Se)*Me;ie(_,Oe*ze),ie(x,Te*ze),ie(p,(1-Oe-Te)*ze);const Le=F(.55,.83,P)*F(.16,.36,I),Ue=F(.24,.63,P)*F(.46,.12,I),Ce=qe(ue*.32,-.34-.53*F(.25,-.15,I),-1);Ce.lerp(qe(.21*ue,-1,-.24),Ue),Ce.lerp(qe(0,-1,.04),we),Ce.lerp(qe(0,-.37,1),F(-.558,-.678,I));const be=qe(ue*5.4,(I-.43)*6.8,-.36).normalize(),Fe=F(.41,.53,I);be.lerp(qe(ue*3.8,Fe*1.23-.28,-.63),F(.39,.5,I));const He=F(1.98,.96,Qn(($-.086)/.043,(I-.468-.19*($-.086))/.03))*F(.77,.858,P);be.lerp(qe(Math.sign(ue)*.86,it(-.47,.44,F(.43,.5,I)),-.55),He);const Qe=F(.837,.915,P)*F(.313,.35,I)*F(.412,.376,I);if(Qe){const Zt=F(.003,.053,$),Gt=F(.34,.383,I+.003*We(414*ue));be.lerp(qe(Math.sign(ue)*(.42+.55*Zt),-.71+.46*Zt+.41*Gt,-.48),Qe)}const nt=F(.061,.134,$)*F(.323,.399,I)*F(.47,.419,I)*F(.71,.817,P);be.lerp(qe(Math.sign(ue)*.88,.045+1.23*($-.086),-.89),nt),Ce.lerp(be,Le);const ut=$-.19-.19*(I-.617);Ce.lerp(qe((.16-ut*6)*Math.sign(ue),.9,-.24),Re);const Lt=U0(ue,I),Je=F0(Lt,I,P,f.getZ(j),Math.sign(ue)*f.getX(j)),kt=We(103*(I+.39*Lt)+.47*We(ue*113+26*I));if(Ce.lerp(qe(-Math.sign(ue)*.95,.054+.287*kt,.49+.12*kt),F(.08,.61,Je)),Re){const Zt=N0(ue,I,P,f.getZ(j));Ce.lerp(qe(.89*Math.sign(ue),-.286+.135*kt,.104),F(.024,.58,Zt))}if(P<-.423&&P>-.5){const Zt=F(.087,.021,Qn(ue,I-.017));Ce.lerp(qe(ue+.22*(I-.017),I-.017-.22*ue,-.003).normalize(),Zt)}Y&&Ce.lerp(Y,xe),Ce.normalize().toArray(C,3*j)}e.setAttribute("bindPoint",u),o.paint(D),e.setAttribute("coatSite",new Ht(D,2));const z=Cv(e,A),H=Kv(e,A),V=Tv(e,A),X=Pv(e,A),O=sv(u,n),se=av(i,n),J=.0068,ee=new ot().makeTranslation(0,J,0),le={m:new ot},Q=[];for(let j=0;j<d;j++){const ne=$e(u.getX(j)),ue=u.getY(j),I=u.getZ(j),P=F(.451,.399,ue)*F(.161,.068,ne),$=F(.237,.298,ue)*F(.731,.897,I),ie=D[2*j]<0?F(.011,.025,D[2*j+1]):1,xe=F(.887,.949,I)*F(.053,.022,ne),Y=F(.349,.397,ue)*F(.445,.404,ue),we=F(.342,.36,ue)*F(.382,.362,ue)*F(.018,.006,ne),Me=P*$*ie*(J+.0028*F(.325,.301,ue)+xe*(.0036*Y-.0037*we));Me>0&&Q.push({k:3*j,amount:Me})}const q=cf(e),re=uv(e),ce=Rv(e,R),ve=Lv(e,b,x,p,_,A,R),N=512,G=Math.ceil(d/N),B=N*G*4,Z=new Float32Array(B*4),W=new Fi(Z,N,G*4,Xn,In);function U(j,ne,ue){const I=c.array,P=h.array,$=ue.shape(j),ie=f.array,xe=.172*Ve(0,j.jaw);for(let Y=0;Y<d;Y++){let we=0,Me=0,De=0,Se=0,Pe=0,Re=0,Oe=0,Te=0,de=0,Xe=0,K=0,ze=0;for(let He=Y*8,Qe=He+E[Y];He<Qe;He++){const nt=M[v[He]].m.elements,ut=S[He];we+=nt[0]*ut,Me+=nt[1]*ut,De+=nt[2]*ut,Se+=nt[4]*ut,Pe+=nt[5]*ut,Re+=nt[6]*ut,Oe+=nt[8]*ut,Te+=nt[9]*ut,de+=nt[10]*ut,Xe+=nt[12]*ut,K+=nt[13]*ut,ze+=nt[14]*ut}const Le=Y*3,Ue=Y*4;let Ce=$[Le],be=$[Le+1],Fe=$[Le+2];if(O[Y]){const He=xe*O[Y],Qe=be-.369,nt=Fe-.766;be=.369+Qe*pt(He)-nt*We(He),Fe=.766+nt*pt(He)+Qe*We(He)}I[Le]=Ce*we+be*Se+Fe*Oe+Xe,I[Le+1]=Ve(J0-.006,Ce*Me+be*Pe+Fe*Te+K),I[Le+2]=Ce*De+be*Re+Fe*de+ze,Ce=ie[Le],be=ie[Le+1],Fe=ie[Le+2],P[Le]=Ce*we+be*Se+Fe*Oe,P[Le+1]=Ce*Me+be*Pe+Fe*Te,P[Le+2]=Ce*De+be*Re+Fe*de,Ce=C[Le],be=C[Le+1],Fe=C[Le+2],Z[Ue+2*B]=Ce*we+be*Se+Fe*Oe,Z[Ue+2*B+1]=Ce*Me+be*Pe+Fe*Te,Z[Ue+2*B+2]=Ce*De+be*Re+Fe*de,Z[Ue+2*B+3]=0}V(j),z(j),X(j),ue.brush.press(j),H(Z,B,()=>{re(j,b),o.pose(j,b);const Y=b.m.elements;for(const{k:we,amount:Me}of Q)I[we]+=Y[4]*Me,I[we+1]+=Y[5]*Me,I[we+2]+=Y[6]*Me},j),le.m.multiplyMatrices(b.m,ee),se(j,le),r(j,A,Z,B),ce(j,Z,B),ne?.apply(!0),ve(Z),c.needsUpdate=h.needsUpdate=W.needsUpdate=!0}e.boundingSphere=new Ti(qe(),2.9);const he={lastRoot:qe(),lastTime:void 0,shape:m,tail:R,brush:q};function pe(){const j={lastRoot:qe(),lastTime:void 0,shape:xf(u.array),legs:A.map(ue=>Xc(ue.side,ue.fore,ue.bones)),tail:_f(R.bones),brush:cf(e)},ne=A.map(ue=>ue.foot.p.clone());return{brush:j.brush,pose(ue,I,P){for(let $=0;$<A.length;$++)A[$]=j.legs[$],A[$].foot.pos.copy(ne[$]);ge(ue,I,P,j);for(let $=0;$<A.length;$++)ne[$].copy(A[$].foot.pos)}}}function ge(j,ne,ue=!0,I=he){const{lastRoot:P,lastTime:$}=I,{time:ie,sit:xe,lie:Y,sleep:we,walk:Me,stretch:De,phase:Se,breath:Pe,lift:Re}=j,Oe=j.resident&&$!==void 0&&(ie-$>ne+.05||ie<$||P.distanceToSquared(j.pos)>.25);if(Oe)for(const Ne of A)gi(Ne.planted.copy(Ne.foot.p),j.heading).add(j.pos);I.lastTime=ie,P.copy(j.pos);const Te=j.leap?Iv(j.leap):j.defense?Dv(j):j.litter?Fv(j):j.meet?.hop?zv(j.meet.hop):j.meet?.body;g.setScalar(1.05+.114*F(2.3,.5,j.age??5));const de=j.motion,Xe=Se*Fs,K=Me*We(Xe)*.031,ze=Fs*(de.cycle-.52),Le=Fs*(de.cycle-.28),Ue=Me*(1-.45*F(1.4,2.7,de.cadence)),Ce=Ue*pt(ze),be=Ue*pt(Le),Fe=Ve(-1,ht(1,j.yawRate*.475))*Me,He=Ue*We(ze-.52),Qe=.032*de.weight+.034*de.offset+(j.meet?.tilt||0),nt=de.inspect*(.87+.13*We(ie*14)),ut=de.listen*(1-.57*Me),Lt=.088*(1-Y)*(1-De)*(1-de.waking),Je=Pe*.012,kt=de.shimmy,Zt=.086*de.drive-.058*de.draw+.063*de.burst-.033*de.coil+(j.meet?.thrust||0),Gt=.045*de.drive+.021*de.draw+.033*de.coil+.091*de.brake,Nt=.045*de.burst-.074*de.coil-.012*de.brake,mn=de.restSide*ur(j),un=Te?.sideStep??0;x.set(qe(un-.01*mn+.067*kt+.034*be-.04*de.shift+.052*de.settle-Qe*.52,.04+Lt*(1-xe)+.194*de.raise-.078*de.trail-.532*xe-.54*Y-.113*j.crouch-.017*de.draw+Nt+.018*Ue*pt(2*Le)+Re*.115+(Te?.hipY??0),-.31-fo+xe*.201+.076*Y-.036*de.raise-.089*de.trail+.038*de.follow-.026*de.burst-.029*de.coil+.042*de.brake+(Te?.hipZ??0)),ii((Te?.hipPitch??Te?.pitch??0)+.49*de.raise-.23*de.trail-xe*.49+Re*.116,-K*1.5-.085*de.settle-.096*kt-.019*mn,.014*mn+.092*de.settle-.92*Qe-.126*kt));const xt=ur(j),Qt=xt*F(.48,1.63,$e(j.yaw)),xn=Qt*Math.sign(j.yaw),Ct=de.seatLoad*xt,Mn=de.offerChin*xt,en=.082*Ct+.023*de.pressSide*xt,rt=.018*xt+.054*Mn+.027*$e(Ct),qn=j.deckTuck||0,Ai=.04+Lt+(Yl-.019)*xt+Je-.453*Y-.036*we*Y-.297*de.waking-.379*De-.023*de.brace+.024*de.arch-.086*nt*(1-.24*xt)-.179*j.crouch+.014*Ue*pt(2*ze)-qn*(.036*xt+.013*Y),jn=.41+fo-bf*xt-.049*xe-.001*Y-.092*De-.024*de.brace+.075*de.forward+.049*nt-qn*(.031*xt+.072*Y);_.set(qe(un+.039*Ce-.009*kt+.055*de.shift+Qe+.019*ut+.04*Fe+.017*de.rollIn+.029*de.leanOn+en+.029*xn,Ai+(Te?.chestY??0)-Gt+.015*de.advance+.012*Mn-.023*$e(Ct),jn+(Te?.chestZ??0)+Zt+.029*de.advance+rt),ii((Te?.chestPitch??Te?.pitch??0)+.057*de.drive-.068*Mn-xe*.38-.077*xt+De*.66-.12*de.arch,K*1.4-.094*de.rollIn+.112*ut+.095*Fe+.033*kt+.171*Ct+.142*xn,j.lean*.074-.153*Ct-.059*de.rollIn-.082*de.shift-Qe+.071*de.settle-.049*de.leanOn-.078*Fe+.061*He),qe(1+Pe*.025,1+Je,1));const Cn=To(x.pos,_.pos,.48);Cn.y+=Te?.arch??0,Cn.y+=.066*xe+.078*de.arch-.067*de.raise+.047*Y+.036*Re+.045*j.crouch,Cn.y+=.055*de.coil-.061*de.burst+.069*de.brake,Cn.z-=.019*xe+.014*xt,Cn.y-=.032*xt,Cn.x-=.049*de.settle+.031*Ct+.011*mn,Cn.y+=.012*xt,Cn.z-=.013*xt,p.set(Cn,ii((Te?.pitch??0)-.6*xe+.08*xt+.73*De-.16*de.trail+.103*Re,.062*xn,0),qe(1+Je+.104*xe+.051*xt+.104*Y,1+Je+.082*xe+.047*xt+.187*Y,1.26-.205*xe-.073*Y));const k=qe(.53*K+.086*Fe+j.lean*.087+.058*de.shift+Qe+.069*ut,.417+Lt+.041*xe-.564*Y-.362*de.waking-.598*de.bow-.145*nt+.036*$e(de.interest)+.036*de.arch-.263*we-.23*j.crouch+Je*.79-.024*Me+.022*Me*We(2*Xe)+j.chin*.055+j.nudge*.023,.692+fo-.102*xe+.047*Y+.078*de.waking+.118*de.reach-.205*de.bow+.071*de.forward+.056*nt-.045*$e(ut)+.031*we+.042*j.crouch+j.nudge*.043),ye=xt-Qt;k.y+=(Yl+.028)*xt-(.045-.022*de.interest)*ye,k.z-=xt*(bf+.046)-.042*ye,k.y-=qn*(.112*xt+.036*Y),k.z-=qn*(.031*xt+.113*Y),k.x+=.009*de.leanOn+.86*en+.075*xn,k.z-=.13*Qt;const Ee=F(.052,.475,j.pitch)*Qt;k.x+=.06*Ee*Math.sign(j.yaw),k.y+=.024*Qt+.065*Ee,k.y-=.014*$e(Ct),k.z+=.86*rt,k.z+=.014*de.advance,k.y-=.63*Gt+.009*de.follow,k.z+=.78*Zt+.024*de.follow;const Ae=(j.drawBack||0)*(1-de.drive*.31)*(1-Y);k.z-=.065*Ae,k.y-=.021*Ae;const _e=ii(j.pitch-j.chin*.19+.24*we+.027*De+.039*Me*We(Xe*2-.48),j.yaw,-j.lean*.24+j.roll-.136*de.tilt);Te&&(k.x+=un*.86,k.y+=Te.headY,k.z+=Te.headZ,_e.slerp(ii(Te.gaze),Te.focus));const Ie=F(.42,.993,we)*Y;if(k.x+=.021*de.restSide*Ie,k.y-=(.009+.757*Je)*Ie,k.z-=.023*Ie,j.meet?.head){const{head:Ne,yaw:Ye,pitch:Ze}=j.meet,et=ii(Ze,Ye,Ne.roll),lt=qe(Ne.lateral,Ne.up,Ne.forward).multiply(g).applyQuaternion(et);k.lerp(qe(Ne.x,Ne.y-.727,Ne.z).sub(lt),Ne.weight),_e.slerp(et,Ne.weight)}b.set(k,_e,g),Y&&(de.muzzle??=qe(),gi(de.muzzle.set(0,.344+J,.849).applyMatrix4(b.m),j.heading).add(j.pos),de.muzzle.y+=i.parent?.position.y??.727);const ke=ii(j.pitch*.35+.24*we+.58*De-.18*xe,j.yaw*.41+.092*xn,-j.lean*.11+.39*j.roll);Te&&ke.slerp(ii(.61*Te.pitch+.39*Te.gaze),Te.focus),y.set(To(_.pos,k,.54),ke);for(let Ne=0;Ne<2;Ne++){const Ye=T[Ne],Ze=w[Ne],et=Ne?1:-1,lt=j.ears[Ne],{swivel:gt,fold:dt,bend:zt}=typeof lt=="number"?{swivel:.81*lt,fold:lt,bend:0}:lt,vt=_e.clone().multiply(ii(-.068*gt-.198*dt,et*gt,et*(.12*gt-.61*dt)));Te?.fold&&vt.multiply(ii(-.236*Te.fold,et*.61*Te.fold,-et*.56*Te.fold)),Ye.set(Ye.p.clone().applyMatrix4(b.m),vt,g),Ze.set(Ze.p.clone().applyMatrix4(Ye.m),vt.multiply(ii(-zt*.88-.068*dt,0,-et*(zt+.131*dt))),g)}for(const[Ne,Ye]of A.entries())Ye.solve(j,Ye.fore?_:x,ne,A[Ne^2],Te,Oe);const Be=Y&&de.lounge?ey(de,M,R,e,Z,B):null;I.tail.update(x,j,ne,Be?.pelvis,Te),ue?U(j,Be,I):(ce(j),Be?.apply(!1))}function fe(j){const{a:ne,b:ue,c:I}=j.face,P=i.worldToLocal(j.point.clone()),$=qe();ci.getBarycoord(P,qe().fromBufferAttribute(c,ne),qe().fromBufferAttribute(c,ue),qe().fromBufferAttribute(c,I),$);const ie=Y=>qe().fromBufferAttribute(Y,ne).multiplyScalar($.x).addScaledVector(qe().fromBufferAttribute(Y,ue),$.y).addScaledVector(qe().fromBufferAttribute(Y,I),$.z),xe=$.x*D[2*ne]+$.y*D[2*ue]+$.z*D[2*I];return{point:P,rest:ie(u),tail:xe>.5,current:()=>ie(c),normal:()=>ie(h).normalize()}}return{resident:pe,surface:e,brush:q,lips:n,toeOcclusion:l,texture:W,rows:G,pose:ge,legs:A,tail:R,head:b,hip:x,chest:_,bindHit:fe,rest:u,normal:f,strand:C}}function X_(i){const{index:e,attributes:t,boundingSphere:n}=i.geometry,o=t.position,s=144,r=[],a=new Int32Array(o.count);for(let m=0;m<e.count;m+=s){const g=Math.min(m+s,e.count),x=[];for(let p=m;p<g;p++){const _=e.getX(p);a[_]!==m+1&&(a[_]=m+1,x.push(_))}r.push({start:m,vertices:x,box:new Si})}const l=new Ft().setIndex(e);l.attributes=t,l.boundingSphere=n;const c=new Jt(l,i.material),h=new Ao,u=new ot,f=new te;let d=-1;return m=>{if(!m.layers.test(i.layers))return;if(d!==o.version){for(const{vertices:p,box:_}of r){_.makeEmpty();for(let y=0;y<p.length;y++)_.expandByPoint(f.fromBufferAttribute(o,p[y]));_.expandByScalar(1e-8)}d=o.version}c.matrixWorld.copy(i.matrixWorld),c.material=i.material,h.copy(m.ray).applyMatrix4(u.copy(i.matrixWorld).invert());const g=[];for(const{start:p,box:_}of r)h.intersectsBox(_)&&(l.setDrawRange(p,s),c.raycast(m,g));if(!g.length)return;const x=g.sort((p,_)=>p.distance-_.distance)[0];return x.object=i,x}}const iy=10.1,$l=11*.3048/.27,Qi=i=>(i-406)/25,es=i=>(i-1698)/25,sy=.019,oy=[[Qi(371),es(1707),11.32,14.64,14340547,"border"],[Qi(955),es(1115),12.12,10.95],[Qi(966),es(1412),8.22,8.75,15005422],[Qi(954),es(2104),12.02,10.2],[Qi(921),es(1809),6.52,7.61,14805482],[Qi(331),es(594),8.12,10.4,7434092,"mesh"],[Qi(541),es(647),2.79,7.63,12893360,"border"]];function q_(i,e,t){let n=t;for(const[o,s,r,a]of oy){const l=Math.max(0,Math.abs(i-o)-r*.5),c=Math.max(0,Math.abs(e-s)-a*.5),h=t*t-l*l-c*c;h>0&&(n=Math.max(n,sy+Math.sqrt(h)))}return n}const Yo=(i,e,t,n)=>({x0:Qi(i),x1:Qi(t),z0:es(e),z1:es(n)});function ry(i,e){if(i==="frost")return{low:3.42,top:10.14};const t=i==="entry"?0:i==="counter"?3.52:i==="clerestory"?7.23:i==="window"||i==="arch"?1.11:.07,n=["arch","entry","french"].includes(i)?$l-.28:10.95;return{low:t,top:n}}function j_(){const i=[],e=[],t=[],n=[],o=[];function s(u,...f){e.push({name:u,...Yo(...f)})}s("Office",193,425,473,756),s("Entry",473,538,620,756),s("Kitchen",193,756,620,1160),s("Dining room",193,1160,620,1444),s("Living room",193,1444,620,1969),s("Garage",620,396,1125,959),s("Bathroom",620,1182,784,1567),s("Bedroom",620,959,1125,1266),s("Kids’ room",784,1266,1125,1567),s("Hall",620,1567,930,1670),s("Kids’ room",930,1567,1125,1670),s("Laundry",620,1670,784,1852),s("Playroom",784,1670,1125,1969),s("Master bedroom",620,1852,784,1969),s("Master bedroom",620,1969,1125,2327),s("Master bathroom",620,2327,899,2576),s("Toilet",899,2327,1027,2421),s("Closet",899,2421,1125,2576),s("Closet",1027,2327,1125,2421);function r(u,f,d,m,g,x){let p=d;function _(y,b,T){if(b<=y)return;const A={...u?Yo(f-5,y,f+5,b):Yo(y,f-5,b,f+5),vertical:u,outer:g,kind:T,height:$l};T!=="door"&&i.push(A),T!=="wall"&&t.push(A)}for(const[y,b,T="door"]of x)_(p,y,"wall"),_(y,b,T),p=b;_(p,m,"wall")}const a=(u,f,d,m=[],g=!1)=>r(!1,u,f,d,g,m),l=(u,f,d,m=[],g=!1)=>r(!0,u,f,d,g,m);a(425,188,478,[[267,403,"arch"]],!0),l(473,425,756,[[550,731]]),a(538,473,620,[[484,609,"entry"]],!0),a(756,193,473),l(344,756,821),l(473,756,821),l(193,425,1969,[[985,1085,"counter"],[1198,1394,"window"]],!0),a(1444,193,620,[[245,596]]),a(1969,188,620,[[232,489,"french"],[507,601,"french"]],!0),a(396,615,1130,[[673,1072,"overhead"]],!0),l(620,396,959,[[759,851]]),a(959,620,1125),l(717,959,1060,[[969,1051]]),a(1060,620,784),l(620,1060,1567),a(1182,620,784),l(784,1060,1567,[[1090,1172]]),a(1266,784,1125),a(1567,620,930,[[680,765],[807,897]]),l(930,1567,1670),a(1670,620,1125,[[676,766],[807,897]]),l(620,1670,1969,[[1865,1955]]),l(784,1670,1969),a(1852,620,784),a(1969,620,1125,[[640,725]]),l(620,1969,2576,[[2114,2270,"window"],[2421,2552,"frost"]],!0),a(2327,620,1125,[[742,835]]),l(899,2327,2576,[[2336,2415],[2430,2512]]),l(1027,2327,2421),a(2421,899,1027),a(2576,615,1130,[],!0),l(1125,396,2576,[[595,730,"clerestory"],[1010,1108,"window"],[1320,1470,"window"],[1744,1884,"window"]],!0);function c(u,f,d,m,g,x,p=0){const _={kind:u,...Yo(f,d,m,g),height:x,turn:p};n.push(_),o.push(_)}c("desk",242,455,432,523,2.85),c("officeSeat",280,574,345,639,3.75,2),c("tree",201,704,242,745,6.8),c("officeLamp",202,669,224,692,5.94),c("entryBench",577,621,614,733,1.71,-1),c("pantry",350,763,467,821,$l),c("kitchen",199,762,260,1148,3.42,1),c("sink",260,1087,471,1148,3.42,2),c("island",346,907,449,990,3.47),c("dinner",263,1248,397,1324,2.9);for(const u of[299,361])c("chair",u-24,1202,u+24,1248,3.1),u===299&&c("chair",u-24,1324,u+24,1373,3.1,2);return c("chair",215,1262,263,1311,3.1,1),c("chair",397,1262,445,1311,3.1,-1),c("console",578,1227,614,1340,3.1,-1),c("sofa",409,1569,495,1761,3.08,-1),c("chaise",320,1761,495,1849,3.08,-1),c("table",412,1503,479,1569,1.08),c("tower",201,1481,265,1548,5.46,1),c("floorLamp",207,1556,233,1582,6.25),c("media",199,1614,245,1812,2.35,1),c("christmasTree",270,1880,348,1957,10.85),c("modelY",779,457,977,896,6.04),c("rack",629,492,684,724,7.15,1),n.push({kind:"litter",...Yo(630,414,694,481),height:.61,turn:1}),c("worktop",1063,628,1119,952,3.52,-1),c("rack",1064,449,1117,561,7.16,-1),c("bed",879,1058,1043,1258,2.34,2),c("stand",822,1212,872,1256,2.38,2),c("stand",1050,1212,1100,1256,2.38,2),c("tree",1055,971,1117,1027,6.42),c("wardrobe",628,1067,679,1175,8.91,1),c("kidBed",908,1274,1026,1476,2.1),c("stand",1032,1274,1083,1325,2.15),c("shelf",791,1302,839,1442,4.2,1),c("tower",1045,1488,1118,1560,5.9,-1),c("shower",627,1190,778,1283,8),c("vanity",627,1360,680,1498,3.29,1),c("wc",627,1294,697,1343,3,1),c("laundry",627,1765,776,1846,4.03,2),c("tower",1040,1879,1114,1951,6.51,-1),c("lowShelf",790,1747,838,1841,3.15,1),c("tent",1021,1759,1114,1852,5.53,1),c("basket",862,1902,916,1958,1.63),c("bed",861,1979,1047,2191,2.44),c("stand",804,1979,855,2022,2.34),c("stand",1053,1979,1104,2022,2.34),c("dresser",887,2276,1013,2317,2.87,2),c("tree",1043,2255,1110,2313,7.56),c("suiteDesk",628,2125,680,2260,2.85,1),c("suiteChair",702,2155,748,2201,3.65,-1),c("tower",627,2267,697,2320,6.11,1),c("ladder",845,2302,882,2321,6.8,2),c("rainShower",626,2333,721,2570,9.4,1),c("doubleVanity",722,2516,891,2570,3.37,2),c("wc",955,2350,1020,2398,3,-1),c("wardrobe",906,2527,1068,2569,9,2),c("wardrobe",1068,2335,1117,2569,9,-1),{walls:i,openings:t,obstacles:n,rooms:e,roomAt:(u,f)=>e.find(d=>u>=d.x0&&u<=d.x1&&f>=d.z0&&f<=d.z1)??null,furnishings:o}}function Y_(i){const e=new vh(i,i,cs);return e.minFilter=e.magFilter=Dt,e.compareFunction=lh,new hn(i,i,{depthTexture:e,minFilter:Xt,magFilter:Xt})}function $_(i){const{sun:e,walls:t}=i,n=i.openings.filter(h=>h.kind==="door"),o=t.filter(h=>h.outer&&h.kind!=="overhead"&&h.kind!=="wall").map(h=>{const{low:u,top:f}=ry(h.kind,h.vertical?h.z1-h.z0:h.x1-h.x0),d=h.vertical?h.z1-h.z0:h.x1-h.x0;return{w:h,low:u,top:f,area:d*(f-u),x:(h.x0+h.x1)*.5,z:(h.z0+h.z1)*.5}}),s=e.position.clone().sub(e.target.position).normalize(),r={sunDepth:{value:null},sunMatrix:{value:e.shadow.matrix},litRoom:{value:0},key:{value:s}};function a(h,u,f){const d=u-h.x,m=f-h.z;for(const g of t){const x=g.vertical?((g.x0+g.x1)*.5-h.x)/d:((g.z0+g.z1)*.5-h.z)/m;if(!(x>0&&x<1-1e-6))continue;const p=g.vertical?h.z+m*x:h.x+d*x;if(g.vertical?p>=g.z0&&p<=g.z1:p>=g.x0&&p<=g.x1)return!1}return!0}function l(h,u,f){const d=h.vertical?f.x:f.z,m=(h.vertical?(h.x0+h.x1)*.5-u.x:(h.z0+h.z1)*.5-u.z)/d;if(!(m>0))return-1;const g=h.vertical?u.z+m*f.z:u.x+m*f.x;return(h.vertical?g>h.z0&&g<h.z1:g>h.x0&&g<h.x1)?m:-1}function c(){const h=new te(0,1,0),u=new te,f=new te,d={value:0},m={...r,skyAxis:{value:h},skyWeight:d};let g=-1/0,x=0;function p(_,y){if(y-g<.033&&y>=g)return x;const b=g>y?1:1-Math.exp(-12*(y-g));g=y;let T=0,w=0;u.set(0,1e-4,0);for(const{w:A,low:R,top:M,area:v,x:S,z:E}of o){f.set(S-_.x,(R+M)*.5-_.y,E-_.z);const C=f.length();if(C>31)continue;const L=Math.abs(A.vertical?f.x:f.z)/C;if(L<.02)continue;const D=l(A,_,s);if(D>0){const H=_.y+D*s.y;H>R&&H<M&&a(_,_.x+D*s.x,_.z+D*s.z)&&!n.some(V=>{const X=l(V,_,s);return X>0&&X<D&&_.y+X*s.y>iy})&&(w=1)}if(!a(_,S,E))continue;const z=L*v/(C*C+.24*v);T+=z,u.addScaledVector(f,z/C)}return h.lerp(u.normalize(),b).normalize(),d.value+=(Math.min(1.15,T*.69)-d.value)*b,x+=(w-x)*b,x}return{uniforms:m,update:p}}return{uniforms:r,daylight:c,refresh(){r.sunDepth.value=e.shadow.map?.depthTexture,r.litRoom.value=+!!r.sunDepth.value}}}const Q0=`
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
`,Hn=768;function ay(i,e,t){const n=new ui,o=new ph,s=new Ge(t.z/-t.x,t.y/-t.x),r=new Map,a=new Si;for(const g of e){if(!g.castShadow||g.material.transparent)continue;g.updateWorldMatrix(!0,!1);const x=g.geometry;if(x.boundingBox||x.computeBoundingBox(),a.copy(x.boundingBox).applyMatrix4(g.matrixWorld),a.min.x>-4.05||a.max.y<.1)continue;const p=g.material.alphaTest>0?g.material.map:null;r.has(p)||r.set(p,new Vt({uniforms:{slope:{value:s},mask:{value:p}},side:dn,toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:`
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
     }`}));const _=new Jt(x,r.get(p));_.matrix.copy(g.matrixWorld),_.matrixAutoUpdate=!1,_.frustumCulled=!1,n.add(_)}const l=new hn(Hn,Hn,{depthBuffer:!1}),c=new Uint8Array(Hn*Hn*4),h=i.getRenderTarget();n.background=new ft(16777215);try{i.setRenderTarget(l),i.render(n,o),i.readRenderTargetPixels(l,0,0,Hn,Hn,c)}finally{i.setRenderTarget(h),l.dispose();for(const g of r.values())g.dispose()}const u=new Uint8Array(Hn*Hn),f=new Uint8Array(u.length);for(let g=0;g<u.length;g++)u[g]=c[g*4];const d=(g,x,p)=>{for(let _=0;_<Hn;_++){let y=0;const b=_*Hn;for(let T=-p;T<Hn;T++)y+=g[b+Math.min(Hn-1,T+p)],T>p&&(y-=g[b+T-p-1]),T>=0&&(x[_+T*Hn]=Math.round(y/(p+1+Math.min(T,p))))}};for(const g of[7,8,8])d(u,f,g),d(f,u,g+3);const m=new Fi(u,Hn,Hn,Bs);return m.minFilter=m.magFilter=Dt,m.needsUpdate=!0,m}function wf(i,e,t){const{width:n,height:o,data:s}=i.image,r=Math.min(n-1.001,Math.max(0,n*e-.5)),a=Math.min(o-1.001,Math.max(0,o*t-.5)),l=Math.floor(a)*n+Math.floor(r),c=h=>Ni.lerp(s[h],s[h+1],r%1);return Ni.lerp(c(l),c(l+n),a%1)/255}function cy(i,e){const t=i.windowMap.value;if(!t)return 1;const n=e.z-(e.x+7.96)*2.21/8,o=e.y+(e.x+7.96)*6.26/8,s=(n+5)*.1,r=o*.1,a=i.canopyShift.value,l=wf(i.canopyMap.value,s+.1*a.x*(.92+.13*n),r+.1*a.y*(.92+.13*o));return wf(t,s,r)*(1-.94*l)}function Z_(i,e,t,n){const o=new hn(512,512,{type:pn,generateMipmaps:!0,minFilter:Fn,magFilter:Dt}),s=new wi(-7,7,7,-7,.01,3);return s.position.y=2,s.up.set(0,0,-1),s.lookAt(0,0,0),s.layers.set(7),i.traverse(r=>{(r.isLight||r.material===e||r.material===t)&&r.layers.enable(7)}),{texture:o.texture,update(r){const a=r.getRenderTarget();try{n.update(r),r.setRenderTarget(o),r.render(i,s)}finally{r.setRenderTarget(a)}}}}const ly=`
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
`,La=64,ga=384;function hy(i,e=!0){const t=()=>new hn(La,La,{depthBuffer:!1,type:pn,minFilter:Dt,magFilter:Dt});let n=t(),o=t();const s={lastRoom:{value:n.texture},thisRoom:{value:o.texture},exposureStep:{value:1}},r=new ui,a=new wi(-1,1,1,-1,.1,2),l=new te,c=[];for(let g=0;g<ga;g++){const x=1-(g+.5)*2/ga,p=Math.sqrt(1-x*x),_=g*2.39996323;c.push(Math.cos(_)*p,x,Math.sin(_)*p,0)}const h=new Fi(new Float32Array(c),ga,1,Xn,In);h.needsUpdate=!0;const u=new Vt({defines:e?{SUNROOM:1}:{},uniforms:{room:{value:i},at:{value:l},rays:{value:h}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform samplerCube room;
   uniform sampler2D rays;
   uniform vec3 at;
   void main(){
    vec2 st=(gl_FragCoord.xy-.5)/${La-1}.*2.-1.;
    vec3 n=vec3(st,1.-abs(st.x)-abs(st.y));
    n.xy-=sign(st)*max(0.,-n.z);
    n=normalize(n);
    vec3 sum=vec3(0.);
    float sky=0.,glass=0.,total=0.;
    for(int i=0;i<${ga};i++){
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
   }`}),f=new Jt(new Co(2,2),u);f.frustumCulled=!1,r.add(f);let d=-1,m=!1;return{uniforms:s,update(g,x,p){if(p){const _=g.getRenderTarget(),y=n;n=o,o=y,l.copy(p);try{g.setRenderTarget(o),g.render(r,a)}finally{g.setRenderTarget(_)}s.lastRoom.value=n.texture,s.thisRoom.value=o.texture,d>=0&&(m=!0),d=x}s.exposureStep.value=m?Ni.smoothstep(x-d,0,.386):1}}}const ed=`
uniform sampler2D lastRoom,thisRoom;
uniform float exposureStep;
vec4 irradiance(vec3 n){
 vec2 p=n.xy/max(.0001,dot(abs(n),vec3(1.)));
 if(n.z<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
 vec2 uv=.5+p*(.5-.5/${La}.);
 return mix(textureLod(lastRoom,uv,0.),textureLod(thisRoom,uv,0.),exposureStep);
}
`,Zl=ly+ed+`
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
`,sn=192,td=sn/16;function uy(i,e){const t=new Uint8Array(sn*sn*sn*4),n=new Uint8Array(sn*sn*sn),o=[],s=new te(8,.25,8),r=e.clone().normalize(),a=new te,l=a.clone(),c=a.clone(),h=a.clone();for(const m of i){const{material:g,geometry:x}=m;if(!m.castShadow||g.transparent)continue;m.updateWorldMatrix(!0,!1);const p=x.attributes.position,_=x.index?.array,y=g.vertexColors&&x.attributes.color,b=g.color.clone();g.name.includes("leaves")?b.setRGB(.07,.16,.034):g.name.includes("pot")?b.setRGB(.24,.088,.04):g.name.includes("sofa")||g.name.includes("chair")?b.setRGB(.135,.078,.042):g.name.includes("table")?b.setRGB(.27,.125,.055):g.map&&b.multiply(new ft().fromArray(g.userData.meanAlbedo??[.29,.19,.123]));const T=g.alphaTest>0?86:255,w=(A,R)=>A.fromBufferAttribute(p,_?_[R]:R).applyMatrix4(m.matrixWorld).add(s).multiplyScalar(td);for(let A=0,R=_?.length??p.count;A<R;A+=3){w(a,A),w(l,A+1),w(c,A+2),l.sub(a),c.sub(a);const M=h.crossVectors(l,c).normalize().dot(r),v=Math.round(255*(g.side===dn?Math.abs(M):Math.max(0,M))),S=_?_[A]:A,E=T*Math.min(.92,b.r*(y?y.getX(S):1)),C=T*Math.min(.92,b.g*(y?y.getY(S):1)),L=T*Math.min(.92,b.b*(y?y.getZ(S):1)),D=Math.max(1,Math.ceil(1.4*l.length())),z=Math.max(1,Math.ceil(1.4*c.length()));for(let H=0;H<=D;H++){const V=H/D,X=a.x+V*l.x,O=a.y+V*l.y,se=a.z+V*l.z;for(let J=0;J<=(1-V)*z;J++){const ee=J/z,le=Math.floor(X+c.x*ee),Q=Math.floor(O+c.y*ee),q=Math.floor(se+c.z*ee);if(le<0||le>=sn||Q<0||Q>=sn||q<0||q>=sn)continue;const re=4*(le+sn*(Q+sn*q));if(!t[re+3])o.push(re);else if(n[re>>2]>v)continue;n[re>>2]=v,t[re]=E,t[re+1]=C,t[re+2]=L,t[re+3]=T}}}}const u=r.y/-r.x,f=r.z/-r.x;for(const m of o){const g=m/4%sn,x=Math.floor(m/(4*sn))%sn,p=Math.floor(m/(4*sn*sn));let _=n[m>>2]/255;for(let y=2;_>.03&&y<=g;y++){const b=Math.round(x+u*y),T=Math.round(p+f*y);if(b>=sn||T<0||T>=sn){_=0;break}const w=t[4*(g-y+sn*(b+sn*T))+3];_*=1-w/255}t[m]*=.22+.78*_,t[m+1]*=.22+.68*_,t[m+2]*=.22+.59*_}const d=new fh(t,sn,sn,sn);return d.minFilter=Fn,d.magFilter=Dt,d.generateMipmaps=!0,d.needsUpdate=!0,d}function fy(){const e=document.createElement("canvas");e.width=e.height=768;const t=e.getContext("2d");let n=9314;const o=()=>(n=Math.imul(n,48271)>>>0)/4294967296;t.scale(768/10,768/10),t.translate(5,0),t.strokeStyle=t.fillStyle="white",t.lineCap="round";function s(u,f,d,m,g){const x=u+m*Math.cos(d),p=f+m*Math.sin(d);if(t.lineWidth=.035*m+.006*g,t.beginPath(),t.moveTo(u,f),t.quadraticCurveTo((u+x)*.5,(f+p)*.5+.091*m,x,p),t.stroke(),g<2)for(let _=0;_<11;_++){const y=o()*2*Math.PI,b=.047+.083*o(),T=.356*Math.sqrt(o());t.beginPath(),t.ellipse(x+T*Math.cos(y),p+T*Math.sin(y),b,b*(.3+.36*o()),y,0,2*Math.PI),t.fill()}g&&(s(x,p,d+.13+.51*o(),m*(.55+.22*o()),g-1),s(x,p,d-.12-.62*o(),m*(.58+.17*o()),g-1))}s(-5.11,4.08,.69,1.58,5),s(-5.12,7.39,.22,1.21,4),s(5.23,3.16,2.41,1.86,5),s(3.51,10.21,-2.18,1.38,5);const r=t.getImageData(0,0,768,768).data,a=new Uint8Array(768*768),l=new Uint8Array(a.length);for(let u=0;u<a.length;u++)a[u]=r[u*4+3];function c(u,f,d){for(let m=0;m<768;m++){const g=m*768;let x=0;for(let p=-d;p<768;p++)x+=u[g+Math.min(p+d,767)],p>d&&(x-=u[g+p-d-1]),p>=0&&(f[m+768*p]=x/(d+1+Math.min(d,p)))}}for(const u of[4,4,5])c(a,l,u),c(l,a,u);const h=new Fi(a,768,768,Bs);return h.minFilter=h.magFilter=Dt,h.needsUpdate=!0,h}const Pr=`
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
`,dy=Pr+`
 varying vec3 chamber;
 uniform highp sampler3D daylight;
 // Accumulate the nearest solid angles first. Each doubling of a cone's
 // diameter spans twice as many voxels across a thin sheet of material.
 vec4 gatherRoom(vec3 p,vec3 axis){
  vec4 light=vec4(0.);
  float radius=1.25;
  for(int i=0;i<6;i++){
   vec3 q=p+axis*radius;
   vec4 cell=textureLod(daylight,q/${sn}.,max(0.,log2(radius)-1.54));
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
  vec3 coord=(p+vec3(8.,.25,8.))*${td}.+n*1.1;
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
`;function K_(i,e,t){const n={windowMap:{value:null},windowReady:{value:0},canopyMap:{value:fy()},canopyShift:{value:new Ge}},o=new fh(new Uint8Array(4),1,1,1);o.needsUpdate=!0;const s=[],r=new Set,a={value:o},l=c=>{c.traverse(h=>{if(!h.isMesh||!h.material.isMeshStandardMaterial)return;s.push(h);const u=h.material;if(r.has(u))return;r.add(u);const f=u.onBeforeCompile,d=u.customProgramCacheKey();u.customProgramCacheKey=()=>d+"-room",u.onBeforeCompile=function(m,g){f.call(this,m,g),m.uniforms.daylight=a,Object.assign(m.uniforms,n),m.vertexShader=`varying vec3 chamber;
`+m.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     chamber=(modelMatrix*vec4(transformed,1.)).xyz;
    `),m.fragmentShader=dy+m.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)}})};for(const c of i.children)l(c);return{register:l,uniforms:n,bake(){a.value=uy(s,e.position),o.dispose(),n.windowMap.value=ay(t,s,e.position),n.windowReady.value=1},wind(c){n.canopyShift.value.set(.98+.041*Math.sin(.46*c)+.018*Math.sin(1.27*c),-.32+.027*Math.sin(c*.63+.24))}}}function py(i,e){const t=new Jf(384,{type:pn,generateMipmaps:!0,minFilter:Fn}),n=hy(t.texture),o=new Zf(.032,36,t);let s=-1,r=-1;const a=new te(100,100,100),l=new te;return{tex:t.texture,uniforms:n.uniforms,capture(c,h,u){n.update(c,h.time),l.set(0,.474,.83).applyMatrix4(u);const f=e.children.length;if(s>=0&&h.time-s<.45||r===f&&h.time>2.2&&l.distanceToSquared(a)<.57)return;o.position.copy(l);const d=i.visible,m=c.shadowMap.autoUpdate;try{i.visible=!1,c.shadowMap.autoUpdate=!1,o.update(c,e)}finally{i.visible=d,c.shadowMap.autoUpdate=m}n.update(c,h.time,l),s=h.time,r=f,a.copy(l)}}}const my=`
 centroid varying vec3 at,worldPoint;
 void main(){
  at=position;worldPoint=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
 }`,xy=ed+`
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
 mat2 yaw=turn(side*gaze.x-${Qa-G0}-gaze.z);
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
}`;function J_(i,e,t,n,o,s,r=[1,1,1]){const a=new Rr(.0515,192,144),l=a.attributes.position;for(let x=0;x<l.count;x++){if(l.getZ(x)<=0)continue;const p=Math.max(0,1-(l.getX(x)**2+l.getY(x)**2)/.0398**2);l.setZ(x,l.getZ(x)+.0034*p*p)}a.computeVertexNormals();const c=o??py(i.parent,t),h=[-1,1].map(x=>{const p=new Fi(new Float32Array(514),257,1,Eo,In);p.minFilter=p.magFilter=Xt;const _={...s?.uniforms??n,...c.uniforms,rimTex:{value:p},side:{value:x},nasalShift:{value:0},blink:{value:0},dilation:{value:.34},gaze:{value:new te},orient:{value:new bt},irisTone:{value:new te(...r)},irisTex:{value:e},room:{value:c.tex}},y=new Vt({uniforms:_,vertexShader:my,defines:s?{HOUSE:1}:{},fragmentShader:(s?Q0:Pr)+xy}),b=new Jt(a,y);return b.name="Cornea and anterior chamber",b.position.set(Rh*x,Ga,Ha-.0018*x),b.rotation.y=x*Qa,b.scale.x=x,b.updateMatrix(),i.add(b),{side:x,ball:b,u:_}}),u=new ot,f=new te,d=new te;let m=0;function g(x,p,_){c.capture(_,x,p);const y=Math.max(0,Math.min(.1,x.time-m));f.setFromMatrixColumn(p,2).normalize();const b=Math.max(0,s?f.dot(s.uniforms.key.value):-.78*f.x+.618*f.y-.19*f.z);d.set(0,Ga,Ha+.051).applyMatrix4(p);const T=s?s.update(d,x.time):cy(n,d),w=Math.max(.23*x.alert,.157*(x.attention??0))+.12*(x.hunt?.load||0),A=Math.max(0,s?s.uniforms.skyWeight.value*f.dot(s.uniforms.skyAxis.value):-.893*f.x+.447*f.y),R=.31*A+(.23+.46*T)*b,M=.418*R/(R+.366),v=Math.min(.9,.491+w*(1-.25*A)+.028*x.pleasure-M+.01*x.breath);for(const{u:S,side:E,ball:C}of h){u.multiplyMatrices(p,C.matrix),f.setFromMatrixColumn(u,2),S.orient.value.setFromMatrix4(u).multiplyScalar(1/f.length());const L=v<S.dilation.value?5.9:2.7;S.dilation.value+=(v-S.dilation.value)*(1-Math.exp(-y*L)),S.blink.value=q0(x,E),S.nasalShift.value=X0(S.blink.value);const D=S.rimTex.value;for(let z=0;z<=256;z++){const[H,V]=j0(z/128-1,S.blink.value,E,x.gazeY);D.image.data[z*2]=H,D.image.data[z*2+1]=V}D.needsUpdate=!0,S.gaze.value.set(x.gazeX*V0,x.gazeY*W0(x.track)-H0,x.vergence??0)}m=x.time}return Object.assign(g,{room:c.uniforms})}function gy(i,e,t,n){const o=e.geometry,s=1536,r=new hn(s,s,{type:pn,format:Eo,minFilter:Fn,magFilter:Dt,generateMipmaps:!0}),a=new wi(-1.88,1.88,1.88,-1.88,.1,5.3),l=new ui;l.background=new ft(16777215);const c=`
  void main(){
   float d=gl_FragCoord.z*2.-1.;
   gl_FragColor=vec4(d,d*d,0.,1.);
  }`;function h(M,v){const S=new Vt({uniforms:t,vertexShader:v,fragmentShader:c,side:dn,toneMapped:!1}),E=new Jt(M,S);return E.frustumCulled=!1,l.add(E),E}const u="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";h(i.geometry,u);const f=i.getObjectByName("Tongue curl"),d=h(f.geometry,u);d.matrixAutoUpdate=!1;const m=new Za;for(const[M,v]of Object.entries(o.attributes))m.setAttribute(M,v);m.setIndex(o.index),m.instanceCount=Math.min(368e3,o.instanceCount);const x=(M=>n.slice(0,n.indexOf(" vec4 view="))+`
    vec4 v=modelViewMatrix*vec4(h,1.);
    vec3 t=mat3(modelViewMatrix)*tangent;
    v.xy+=normalize(vec2(-t.y,t.x)+vec2(.0001))*position.x*${M};
    gl_Position=projectionMatrix*v;
  }`)(".00125*(1.-.8*u)");h(m,x);const p=new ot,_=new Jt(new Co(2,2),new Vt({vertexShader:"void main(){gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"void main(){discard;}",colorWrite:!1,depthWrite:!1,side:dn}));_.name="Groom shadow",_.frustumCulled=!1,_.castShadow=!0,_.customDepthMaterial=new Vt({uniforms:{front:{value:r.texture},fromLight:{value:p}},vertexShader:`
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
   }`}),i.add(_);const y=new hn(s,s,{depthBuffer:!1,type:pn,format:Xn,magFilter:Dt,minFilter:Fn,generateMipmaps:!0}),b=new ui;b.background=new ft(0);const T=new Vt({uniforms:t,side:dn,depthWrite:!1,depthTest:!1,blending:qa,blendEquation:vs,blendSrc:ks,blendDst:ks,transparent:!0,toneMapped:!1,vertexShader:x,fragmentShader:`
    uniform sampler2D opticalMap;
    void main(){
     vec2 uv=gl_FragCoord.xy/vec2(textureSize(opticalMap,0));
     float front=textureLod(opticalMap,uv,0.).x;
     float x=(gl_FragCoord.z*2.-1.-front)*2.6;
     // Integrals of density up to 2, 7, 16 and 38 mm in model units.
     gl_FragColor=clamp((vec4(.0074,.026,.059,.141)-x)/vec4(.0074,.0186,.033,.082),0.,1.);
    }`});T.forceSinglePass=!0;const w=new Jt(m,T);w.frustumCulled=!1,b.add(w),t.deepMap={value:y.texture};const A=new ot,R=new ot;return t.opticalMap={value:r.texture},t.lightSpace={value:R},M=>{d.visible=f.visible,d.visible&&(d.matrix.copy(f.matrix),d.matrixWorldNeedsUpdate=!0),A.copy(i.parent.matrix).invert(),a.position.copy(t.sun.value).transformDirection(A).multiplyScalar(2.7),a.lookAt(0,0,0),a.updateMatrixWorld(),R.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),p.copy(R).invert();const v=M.getRenderTarget();try{M.setRenderTarget(r),M.render(l,a),M.setRenderTarget(y),M.render(b,a)}finally{M.setRenderTarget(v)}}}const Ch=`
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
`,Ri=()=>new te;function vy(i,e){const t=Ri(),n=Ri(),o=Ri(),s=Ri(),r=Ri(),a=Ri(),l=[Ri(),Ri(),Ri()],c=Ri().set(0,1,0);let h=0,u=1,f=0;const d=i.legs.filter(p=>p.fore),m=[.066,.066,.099];function g(p,_){const y=i.head.m.elements;t.set(y[1],y[5],y[9]),u=t.length(),t.multiplyScalar(1/u),h=(y[13]+.706)/u,f=2;for(let b=0;b<2;b++){const T=d[b].foot;l[b].copy(T.p).add(n.set(0,-.004,.031)).applyMatrix4(T.m).applyMatrix4(_)}if(p.toy){const b=l[f++];b.copy(p.toy).sub(p.pos).applyAxisAngle(c,-p.heading),b.y-=.727,b.applyMatrix4(_)}}function x(p,_,y,b){a.fromBufferAttribute(p,y);const T=b*e;let w=a.dot(t)+h<T?1:0;for(let A=0;A<f;A++)l[A].distanceToSquared(a)<(T+m[A])**2&&(w|=2<<A);if(w)for(let A=0;A<9;A++){let R=12e-6,M=0;for(let E=1;E<=e;E++){if(n.fromBufferAttribute(p,y+2*E),w&1){const C=-(n.dot(t)+h);C>R&&(s.copy(t),R=C,M=E)}for(let C=0;C<f;C++){if(!(w&2<<C))continue;o.subVectors(n,l[C]);const L=m[C]/u-o.length();L>R&&(s.copy(o).normalize(),R=L,M=E)}}if(!M)break;let v=0;for(let E=0;E<M;E++){const C=(E+.5)/M;r.fromBufferAttribute(_,y+2*E),v+=b*C*(2-C)*Math.max(.055,1-r.dot(s)**2)}const S=Math.min(.69,R*1.005/v);n.copy(a);for(let E=0;E<=e;E++){const C=y+2*E,L=Math.min(1,(E+.5)/M);r.fromBufferAttribute(_,C).addScaledVector(s,S*L*(2-L)).normalize();for(let D=C;D<C+2;D++)p.setXYZ(D,n.x,n.y,n.z),_.setXYZ(D,r.x,r.y,r.z);n.addScaledVector(r,b)}}}return{prepare:g,bend:x}}const ec=[];for(const i of[-1,1])for(let e=0;e<4;e++)for(let t=0;t<4;t++){const n=e*4+t+.23*i,o=.03+.0138*t+.0034*(e%2)+.0029*Math.sin(15*n),s=.343+.009*e+.0028*Math.cos(9*n)+(.11+.037*e)*(o-.049)-2.7*(o-.051)**2;ec.push({x:i*o,y:s,row:e,k:t,side:i})}function yy(){const t=new Uint8Array(131072);for(const{x:o,y:s,k:r,row:a}of ec){const l=(o+.128)*2e3,c=(s-.28)*2e3,h=4.9+.48*r+.85*Math.sin(a*13+r+.13*o);for(let u=Math.floor(c)-17;u<=c+17;u++)for(let f=Math.floor(l)-17;f<=l+17;f++){const d=((f+.5-l)**2+.81*(u+.5-c)**2)/(h*h);t[u*512+f]=Math.max(t[u*512+f],Math.round(177*Math.exp(-d)+76*Math.exp(-d*.34)))}}const n=new Fi(t,512,256,Bs);return n.magFilter=n.minFilter=Dt,n.needsUpdate=!0,n}function _y(i,e,t,n,o){if(t<.884||e<.321||e>.405||Math.abs(i)>.117)return 1;let s=0,r=0,a=0;for(const l of ec){const c=(i-l.x)*l.side;if(c<-.015||c>.022)continue;const h=e-l.y-(.12+.038*l.row)*c;if(Math.abs(h)>.015)continue;const u=.0039+42e-5*l.k,f=(c/u)**2+(h/.0036)**2,d=Math.exp(-f*1.33),m=Math.exp(-((Math.sqrt(f)-1.42)**2)*2.5),g=Math.exp(-(((c-.003)/.009)**2+(h/.0043)**2));s+=h*195*g,r+=d,a+=m}return n[o]+=.59*Math.sign(i)*s,n[o+2]+=.43*a-.81*r,1-.72*r+.16*a}function by(i){const e=new Jt(i.surface,new _s({side:dn})),t=new c1(qe(),qe(0,0,-1)),n=qe(),o=i.surface.attributes.position;return(s,r)=>{t.ray.origin.set(s,r,1.1);const a=s+","+r;let l=i.follicles?.get(a);l||(l=t.intersectObject(e,!1)[0],i.follicles?.set(a,{face:l.face,barycoord:l.barycoord}));const{a:c,b:h,c:u}=l.face,f=l.barycoord;return(d,m)=>d.fromBufferAttribute(o,c).multiplyScalar(f.x).addScaledVector(n.fromBufferAttribute(o,h),f.y).addScaledVector(n.fromBufferAttribute(o,u),f.z).applyMatrix4(m)}}function Q_(i,e,t={}){const n=[],o=[],s=[],r=by(e),a=41,l=vy(e,a),c=[-1,1].flatMap(w=>[0,1,2,3].map(A=>({side:w,k:A,row:4,x:w*(.063+.012*A+.006*pt(A*4.53+w)),y:.528+.006*A+.006*We(7*A+w)})));for(const{side:w,k:A,row:R,x:M,y:v}of[...ec,...c]){const S=R===4,E=R*4+A,C=We(E*39.35+w),L=pt(73*E+.57*w),D=pt(45.67*E+1.03*w+.27*C),z=S?.099+.019*A+.022*L:(.193+.037*A+.033*C+.034*D)*((w<0?[3,8,13]:[1,7,12]).includes(E)?.61:1),H=S?.37+.28*L:.443-.096*A+.142*L+.062*C,V=S?1.16-.135*A+.16*D:-.321+.187*R+.09*C+.083*L,X=S?.46+.16*L:.29+.128*C+.058*A,O=S?.212+.121*C:.748+.248*L+.193*D+.099*(3-R),se=o.length/4;n.push({side:w,anchor:r(M,v),length:z,f:se,brow:S,azimuth:H,elevation:V,sweep:X,droop:O,a:C,b:L,c:D});const J=E===7?.28:(S?.511:.69)+.17*C+.061*D,ee=(S?.412:.69+.059*A)+.13*L+.069*D;for(let le=0;le<=a;le++){const Q=le/a;for(let re of[-1,1])o.push(re,Q,J*(.32+.68*F(.014,.147,Q)),ee*(.65+.35*F(0,.075,Q)));const q=se+le*2;le<a&&s.push(q,q+1,q+2,q+2,q+1,q+3)}}const h=new Ft;h.setIndex(s);const u=new Ht(new Float32Array(o.length/4*3),3),f=u.clone();h.setAttribute("position",u),h.setAttribute("axis",f),h.setAttribute("widthColor",new St(o,4));const d=Object.assign(t,{skull:{value:e.head.m},height:{value:1}}),m=new Vt({side:dn,transparent:!0,depthWrite:!0,uniforms:d,defines:t.skyAxis?{HOUSE:1}:{},vertexShader:(t.skyAxis?Q0:Ch+Pr)+`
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
 }`});m.forceSinglePass=!0;const g=new Jt(h,m);g.frustumCulled=!1,g.renderOrder=5,i.add(g);const x=new Ge,p=new ot,_=qe();let y=0,b=0,T=-1;return(w,A)=>{p.copy(e.head.m).invert(),l.prepare(w,p);const R=T<0?1:w.time-T;y+=(w.yaw-y)*(1-_n(-R*15)),b+=(w.pitch-b)*(1-_n(-R*17)),T=w.time,m.uniforms.height.value=A.getDrawingBufferSize(x).y;for(const{side:M,anchor:v,length:S,f:E,brow:C,azimuth:L,elevation:D,sweep:z,droop:H,a:V,b:X,c:O}of n){v(_,p);const se=M<0?w.face.left:w.face.right,J=.363*w.face.reach-.19*w.sleep+.063*w.face.lift-.18*w.annoy+.028*w.breath+.076*w.face.scent,ee=(C?.22:1)*(J-.48*se+.11*w.swat),le=.064*w.chin-.082*w.sleep+.027*We(w.time*2+V*.4)*w.walk+.12*se,Q=S/a;let q=_.x,re=_.y,ce=_.z-.0012;for(let ve=0;ve<=a;ve++){const N=ve/a,G=N*N,B=(.012*X+.032*G)*We(N*(6.17+2.91*V)+O*4.7),Z=L+ee-z*(.77*N+.23*G)+B-M*.34*Math.tanh((y-w.yaw)*2.54)*G,W=D+le-H*(.35*N+.65*G)+.63*B+.26*Math.tanh((b-w.pitch)*2.61)*G,U=M*pt(W)*pt(Z),he=We(W),pe=pt(W)*We(Z);for(let ge=0;ge<2;ge++)u.setXYZ(E+2*ve+ge,q,re,ce),f.setXYZ(E+2*ve+ge,U,he,pe);q+=Q*U,re+=Q*he,ce+=Q*pe}C||l.bend(u,f,E,Q)}u.needsUpdate=f.needsUpdate=!0}}function wy(i){const{rest:e,texture:t,rows:n}=i,o=t.image.data,s=n*512*4,{min:r,max:a,floor:l,sqrt:c}=Math,h=[],u=[];for(let A=0;A<e.count;A++){const R=e.getY(A),M=e.getZ(A);M<-.536||(R<-.352&&h.push(4*A),R>-.293&&R<.143&&M<.751&&u.push(4*A))}const f=new Float32Array(4*e.count),d=32,m=d*d,g=new Int32Array(d*m),x=new Int32Array(g.length),p=new Float32Array(h.length*6),_=new Int32Array(h.length),y=16*(m+d+1),b=1/Math.sqrt(183);let T=!1;function w(A){const R=r(1,1.51*a(A.lie,A.sit,A.stretch*.63));if(T&&f.fill(0),T=R>.001,!!T){g.fill(0);for(let M=0;M<h.length;M++){const v=h[M],S=y+l(9*o[v])+d*l(9*o[v+1])+m*l(9*o[v+2]);_[M]=S,g[S]+=6}for(let M=0,v=0;M<g.length;M++)v+=g[M],g[M]=x[M]=v;for(let M=0;M<h.length;M++){const v=h[M],S=g[_[M]]-=6;p[S]=o[v],p[S+1]=o[v+1],p[S+2]=o[v+2],p[S+3]=o[v+s],p[S+4]=o[v+s+1],p[S+5]=o[v+s+2]}for(const M of u){if(o[M+1]>-.14)continue;const v=M+s,S=v+s,E=o[v],C=o[v+1],L=o[v+2],D=o[S],z=o[S+1],H=o[S+2],V=.044-.016*a(0,-e.getY(M/4)*3),X=.645*V-V*(E*D+C*z+L*H),O=o[M]+X*E+V*D,se=o[M+1]+X*C+V*z,J=o[M+2]+X*L+V*H;let ee=0,le=0,Q=0,q=1e-4,re=0,ce=0;const ve=l(9*(O+b)),N=l(9*(se+b))*d,G=l(9*(J+b))*m;for(let U=l(9*(O-b));U<=ve;U++)for(let he=l(9*(se-b))*d;he<=N;he+=d)for(let pe=l(9*(J-b))*m;pe<=G;pe+=m){const ge=y+U+he+pe;for(let fe=g[ge],j=x[ge];fe<j;fe+=6){const ne=O-p[fe],ue=se-p[fe+1],I=J-p[fe+2],P=1-183*(ne*ne+ue*ue+I*I);if(P<=0)continue;const $=p[fe+3],ie=p[fe+4],xe=p[fe+5],Y=.66-.69*(E*$+C*ie+L*xe),we=ne*$+ue*ie+I*xe,Me=1.06+18*we;if(Y<=0||Me<=0)continue;const De=P*P*r(1,Y,Me);ee+=$*De,le+=ie*De,Q+=xe*De,q+=De,ce+=we*De,re=a(re,De)}}if(re===0)continue;const B=r(0,E*ee+C*le+L*Q),Z=r(1,a(0,(.023-ce/q)*22)),W=.306*R*Z*Z*(3-2*Z)*re/a(.48*q,c(ee*ee+le*le+Q*Q));ee-=.84*B*E,le-=.84*B*C,Q-=.84*B*L,f[M]=ee*W,f[M+1]=le*W,f[M+2]=Q*W}}}return{force:f,update:w}}const Kl=.023,Wa=96,Jl=8,Ql=12,Mf=`
 const float cell=${Kl};
 const vec3 box=vec3(${Wa}.,${Wa*2}.,${Jl*Ql}.);
 const vec2 tiles=vec2(${Jl}.,${Ql}.);
 vec3 layer(vec3 p){return (p.xzy-vec3(0.,0.,.31))/cell+.5*box;}
 vec2 coord(vec2 base,float slice){
  return (base+vec2(mod(slice,tiles.x),floor(slice/tiles.x)))/tiles;
 }
`;function My(i,e,t,n,o,s){const r=new hn(Wa*Jl,Wa*2*Ql,{type:pn,depthBuffer:!1,minFilter:Dt,magFilter:Dt}),a=new hn(512,t.rows.value,{type:pn,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new ui,c=new ui,h=new wi(-1,1,1,-1,.01,1),u=new Ft,f=new Ft;for(const y in e.attributes)u.setAttribute(y,e.attributes[y]);for(const y of["position","normal"])f.setAttribute(y,i.geometry.attributes[y]);const d=Math.floor(u.attributes.position.count/7);u.setIndex(new Ht(Uint32Array.from({length:d},(y,b)=>b*7),1));const m={depthWrite:!1,depthTest:!1,toneMapped:!1};for(const y of[0,1]){const b=new Es(u,new Vt({...m,transparent:!0,blending:qa,blendSrc:ks,blendDst:ks,uniforms:{...t,worldFromBody:{value:s.matrix},next:{value:y},mass:{value:o/(d*Kl*Kl)}},vertexShader:Mf+`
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
    }`}));b.frustumCulled=!1,l.add(b)}const g=38,x=Array.from({length:g},(y,b)=>{const T=1-2*(b+.5)/g,w=Math.sqrt(1-T*T),A=b*2.399963+.171;return new te(w*Math.cos(A),T,w*Math.sin(A))}),p=new Es(f,new Vt({...m,uniforms:{field:{value:r.texture},dirs:{value:x},worldFromBody:{value:s.matrix}},vertexShader:Mf+`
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
   }`,fragmentShader:"varying vec4 returned;void main(){gl_FragColor=returned;}"}));p.frustumCulled=!1,c.add(p),t.coatBounce={value:a.texture};const _=new ft;return y=>{const b=y.getRenderTarget(),T=y.getClearAlpha();y.getClearColor(_);try{y.setClearColor(0,0),y.setRenderTarget(r),y.render(l,h),y.setRenderTarget(a),y.render(c,h)}finally{y.setClearColor(_,T),y.setRenderTarget(b)}}}const Xa=224,eh=.0089,th=16,nd=`
 const vec3 cells=vec3(${Xa}.,${Xa*2}.,${th**2}.);
 const float pitch=${eh};
 vec3 voxel(vec3 p){
  return (p.xzy-vec3(0.,0.,.319))/pitch+cells*.5;
 }
 vec2 tile(float z){
  return vec2(mod(z,16.),floor(z/16.));
 }
`,Sy=nd+`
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
`;function Ty(i,e,t,n,o,s){const r=new hn(Xa*th,Xa*th*2,{format:Bs,type:pn,depthBuffer:!1,minFilter:Dt,magFilter:Dt}),a=new hn(2048,Math.ceil(e.instanceCount/2048),{depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new wi(-1,1,1,-1,0,1),c=n.slice(0,n.indexOf(" vec4 view=")),h=new Ft;for(const x of["home","tri","bc","gene","lock","part","swath","rate"]){const p=e.attributes[x];p.stride=p.itemSize,h.setAttribute(x,new Ar(p,p.stride,0,p.normalized))}h.setAttribute("position",h.getAttribute("home"));const u=(x,p)=>{const _=new ui;_.background=new ft(0);for(const y of x){const b=new Es(h,new Vt({...p,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{...p.uniforms,zSlice:{value:y}}}));b.frustumCulled=!1,_.add(b)}return _},f={...t,toRoom:{value:s.matrix},mass:{value:o/(eh*eh*e.instanceCount)}},d=u([0,1],{uniforms:f,transparent:!0,blending:qa,blendSrc:ks,blendDst:ks,vertexShader:nd+`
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
   }`}),m=u([0],{uniforms:{...f,densityMap:{value:r.texture}},vertexShader:Sy+`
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
  }`,fragmentShader:"varying vec4 illumination;void main(){gl_FragColor=illumination;}"});t.coatVolume={value:a.texture};const g=My(i,h,t,c,o,s);return(x,p)=>{const _=x.getRenderTarget();try{(p<0||p===1)&&(x.setRenderTarget(r),x.render(d,l),x.setRenderTarget(a),x.render(m,l)),(p<0||p===3)&&g(x)}finally{x.setRenderTarget(_)}}}function Ey(i){const{home:e}=i.attributes,t=i.instanceCount,n=new Uint32Array(1<<19),o=new Float32Array(t),s=new Uint32Array(t);for(let c=0;c<t;c++){const h=Math.floor((e.getX(c)+.5)*64)&63,u=Math.floor((e.getY(c)+1)*32)&63,f=Math.floor((e.getZ(c)+2)*32)&127;s[c]=u<<13|f<<6|h}const r=(c,h)=>{n.fill(0);for(let u=c;u<h;u++)n[s[u]]++;for(let u=0,f=c;u<n.length;u++){const d=n[u];n[u]=f,f+=d}for(let u=c;u<h;u++)o[n[s[u]]++]=u},a=Math.min(t,368e3);r(0,a),r(a,t);const l=new Float32Array(t*4);for(const c of Object.values(i.attributes)){if(!c.isInstancedBufferAttribute)continue;const{array:h,itemSize:u}=c;for(let f=0,d=0;f<t;f++){let m=o[f]*u;for(let g=0;g<u;g++)l[d++]=h[m++]}h.set(l.subarray(0,t*u))}i.setAttribute("rank",new Wn(o,1))}const Ay="vec3(.147,.053,.049)",Ph=`
${nv}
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
const vec3 lipInterior=${Ay};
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
}`;function Ry(i,e,t){const o=Math.ceil(e.instanceCount/2048),s=new hn(2048,o,{type:pn,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),r=new Za;r.setAttribute("position",new St([0,0,0],3)),r.setAttribute("home",e.getAttribute("home")),r.setAttribute("st",e.getAttribute("st")),r.setAttribute("auricle",e.getAttribute("auricle")),r.instanceCount=e.instanceCount;const a=new Vt({uniforms:{maskTex:t.maskTex,follicles:t.follicles,jaw:{value:0},size:{value:new Ge(2048,o)}},toneMapped:!1,depthWrite:!1,depthTest:!1,vertexShader:Ph+`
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
   void main(){gl_FragColor=dye;}`}),l=new ui,c=new wi,h=new Es(r,a);h.frustumCulled=!1,l.add(h),t.coatAtlas={value:s.texture};let u=!1;return i.domElement.addEventListener("webglcontextrestored",()=>{u=!1}),()=>{if(u)return;const f=i.getRenderTarget();try{i.setRenderTarget(s),i.render(l,c),u=!0}finally{i.setRenderTarget(f)}}}function Cy(i){const{rest:e,normal:t}=i;let n=7439637;const o=()=>(n=Math.imul(n,16807)>>>0)/4294967296,s=Array.from({length:128},()=>[]);function r(a,l,c,h,u,f,d){let m=1/0,g=-1;for(let E=0;E<e.count;E++){const C=e.getX(E)-a,L=e.getY(E)-l,D=e.getZ(E)-c,z=C*C+L*L+D*D;z<m&&t.getX(E)*a+t.getY(E)*l>.08&&(m=z,g=E)}if(g<0||m>.009)return;a=e.getX(g),l=e.getY(g),c=e.getZ(g);const x=t.getX(g),p=t.getY(g),_=t.getZ(g),y=-h*p-_,b=-x*y,T=-h-p*y,w=-1-_*y,A=1/Math.hypot(b,T,w),R=(p*w-_*T)*A,M=(_*b-x*w)*A,v=(x*T-p*b)*A,S=(o()-.5)*.66-Math.sign(a)*.344;for(let E=0;E<u;E++){const C=(E-(u-1)*.5)*f,L=C*.038,D=.052*f*(o()-.5)+C*.014,z=c+L*w*A+D*v,H=(.0074+.0061*o())*f,V=f*(.058+.063*o()),X=(o()-.5)*10,O={x:a+L*b*A+D*R,y:l+L*T*A+D*M,z,ax:b*A,ay:T*A,az:w*A,bx:R,by:M,bz:v,angle:S+C*.092+.36*(o()-.5),curve:X,span:V,width:H,level:d*(.62+.56*o()),phase:o()*6.283,fork:(E+u)%3},se=a<0?0:64;for(let J=0;J<64;J++){const ee=J*.02-.51-z;Math.abs(ee)<V*1.21+.018&&s[se+J].push(O)}}}for(const a of[-1,1])r(.146*a,.177,.374+.032*a,.38,5,1.08,.81),r(.201*a,.104,.294-.027*a,.53,4,.9,.84),r(.23*a,.013,.241+.025*a,.87,3,.8,.97),r(.156*a,.184,.146+.025*a,.42,3,.83,.64),r(.209*a,.092,.011+.019*a,.74,4,1.13,.83),r(.211*a,-.017,.097-.021*a,1.06,4,.96,.86),r(.216*a,-.112,-.032+.03*a,.64,3,.81,.76),r(.19*a,.148,-.087-.013*a,.41,2,.85,.59),r(.216*a,.026,-.184+.011*a,.28,4,.95,1.03),r(.207*a,-.105,-.23+.034*a,.97,4,.77,.79),r(.183*a,.136,.531-.01*a,1.36,3,1.13,.81),r(.202*a,.033,.466+.028*a,1.74,4,.91,.73),r(.119*a,.205,.245+.042*a,.24,4,1.03,1.08),r(.143*a,.196,.018-.013*a,.27,3,1.24,.912),r(.205*a,.092,.177+.04*a,.83,5,1.3,.96),r(.205*a,.043,-.112-.034*a,.44,4,1.39,.9),r(.202*a,-.077,.183-.03*a,1.17,5,1.09,.864),r(.203*a,.058,-.286+.025*a,.63,3,1.18,.81),r(.182*a,.117,.415-.034*a,.91,3,1.17,.84);return function(l,c,h,u){if(l.z<-.395||l.z>.69||l.y<-.245||l.y>.309||Math.abs(l.x)<.046)return;const f=s[(l.x<0?0:64)+Math.floor((l.z+.52)*50)];let d=0,m=0,g=0;for(const x of f){const p=l.x-x.x,_=l.y-x.y,y=l.z-x.z,b=(p*p+_*_+y*y)/(x.span*x.span);if(b>1)continue;const T=p*x.bx+_*x.by+y*x.bz,w=p*x.ax+_*x.ay+y*x.az+T*(x.angle+x.curve*T);if(Math.abs(w)>4*x.width)continue;const A=x.phase+87*T,R=(w+.78*c)/x.width+.33*Math.sin(A)+.21*Math.sin(2.31*A),M=x.level*(1-b)**1.47*(.83+.32*Math.sin(T*138-x.phase)),v=R+(x.fork===1?1:-1)*(4.8*T/x.span+.32*x.fork),S=M*Math.exp(-R*R),E=M*Math.exp(-.62*(R+1.62)**2),C=x.fork?M*Math.exp(-v*v):0;d+=.9*E-.92*S-.4*C,m+=2.19*R*S-.35*E+v*C,g+=S*Math.sin(A)+.39*E*Math.cos(A)+.67*C}h[u]=Math.max(-1,Math.min(1,d)),h[u+1]=Math.max(-1,Math.min(1,m)),h[u+2]=Math.max(-1,Math.min(1,g))}}function Py(i){const e=Cy(i),t=i.strand,n=i.normal.array,o=new Float32Array(65536*4);let s=85997;for(let T=0;T<o.length;T++)s=Math.imul(1664525,s)+1013904223>>>0,o[T]=s/4294967296-.5;let r=0,a=0,l=0,c=0,h=0,u=0;function f(T,w,A){const R=Math.floor(T),M=Math.floor(w),v=Math.floor(A);let S=5,E=5,C=0;for(let D=0;D<8;D++){const z=R+(D&1),H=M+(D>>1&1),V=v+(D>>2),X=(z*29287+H*8017+V*22067&65535)*4,O=z-T+o[X]*.81,se=H-w+o[X+1]*.81,J=V-A+o[X+2]*.81,ee=O*O+se*se+J*J;ee<S?(E=S,S=ee,C=X,c=O*r+se*a+J*l):ee<E&&(E=ee)}const L=Math.min(1,Math.sqrt(E)-Math.sqrt(S));h=.95*o[C+3]+.91*L-.29,u=o[C+1]+o[C]*.37}const d=[];function m(T,w,A,R,M,v,S,E,C,L,D=0){const z=1/Math.hypot(R,M,v),H=d.length*9+256;d.push({x:T,y:w,z:A,dx:R*z,dy:M*z,dz:v*z,span:S*.917,depth:E,w:C*.91,curve:L,bank:D,seed:6*o[H],hinge:o[H+2]*.052})}m(-.052,.212,.778,.34,-1,.32,.123,.95,.011,2.36,.042),m(.054,.237,.778,-.22,-1,.44,.118,.79,.009,-1.94,-.136),m(.037,.19,.77,-.36,-1,.21,.111,.95,.012,-1.79,.15),m(-.023,.161,.773,.33,-1,.039,.083,.77,.008,-2.7,.14),m(-.099,.13,.736,-.15,-1,-.32,.098,.69,.011,1.8),m(.079,.137,.742,-.59,-1,.11,.124,.88,.01,-1.92,.071),m(.009,.097,.758,-.34,-1,-.23,.092,.67,.011,-.87,.219);for(const T of[-1,1]){const w=T;m(.156*w,.217+.023*w,.676,.29*w,-1,-.41,.105,.77,.012,2.18,.21),m(.174*w,.173-.019*w,.662,.21*w,-1,-.63,.104,.7,.011,1.28,-.22),m(.186*w,.146-.016*w,.638,.14*w,-1,-.82,.086,.57,.009,-1.13,.13),m(.216*w,.168,.433,.11*w,-.59,-1,.166,.83,.012,1.4),m(.212*w,.126+.02*w,.395,.23*w,-.59,-1,.094,.69,.009,2.7),m(.222*w,.055,.345-.012*w,.13*w,-.24,-1,.124,.63,.013,-.51),m(.232*w,-.02,.386,.11*w,-.12,-1,.106,.72,.011,-1.06),m(.217*w,.183,.236+.019*w,-.24*w,-.78,-1,.146,.52,.016,1.8),m(.209*w,.138,.201,-.33*w,-.69,-1,.098,.5,.011,1.86),m(.187*w,.207,.083,.09*w,-.91,-1,.112,.47,.01,-1.21),m(.211*w,.046,.175+.03*w,.12*w,-.51,-1,.101,.48,.015,-1.32),m(.2*w,-.019,.13,.28*w,-.54,-1,.128,.56,.011,-2.52),m(.196*w,-.043,.066+.021*w,.16*w,-.67,-1,.113,.48,.009,-.91),m(.182*w,-.084,-.048,.19*w,-.39,-1,.152,.78,.014,-2.05,.12),m(.203*w,-.021,-.125,.71*w,-.25,-1,.167,.92,.014,-2.37,.18),m(.219*w,.064,-.184,.17*w,-.47,-1,.096,.68,.009,-1.14),m(.216*w,-.07,-.229,-.11*w,-1,-.29,.106,.49,.012,1.39),m(.2*w,-.173,-.25,-.11*w,-1,-.51,.089,.61,.01,-1.2),m(.24*w,-.096,.487,.26*w,-1,-.05,.105,.7,.011,1.97),m(.215*w,-.155,.423,.21*w,-1,-.21,.081,.53,.009,2.64);for(let A=0;A<31;A++){const R=T===1?0:311,M=R+A*7,v=.077+o[M]*.377,S=.175+o[M+1]*.932,E=w*(.222-.59*v*v);m(E,v,S,o[M+2]*.63,-.56+o[M+3],-1,.056+.057*o[M+4],.39+.38*o[M+5],.008+.005*o[M+6],5*o[M+7])}}const g=Array.from({length:96},()=>[]);for(const T of d)for(let w=0;w<48;w++){const A=w*.03-.52;A>T.z+T.span||A+.03<T.z-T.span||(T.x+T.span>0&&g[w].push(T),T.x-T.span<0&&g[w+48].push(T))}const x=[[-.079,.676,.098,.128,.64],[-.064,.741,.071,.108,.71],[-.049,.693,.112,.087,.83],[-.04,.635,.067,-.049,.65],[-.031,.747,.082,.094,.76],[-.022,.684,.101,.018,.75],[-.008,.725,.113,-.029,.95],[.004,.673,.088,-.103,.55],[.011,.743,.065,.041,.72],[.023,.699,.121,-.091,.8],[.039,.671,.084,-.132,.87],[.047,.743,.077,-.032,.63],[.057,.688,.083,-.142,.95],[.062,.765,.063,-.117,.53],[.079,.724,.082,-.179,.69],[.088,.655,.068,-.279,.58]];function p(T,w,A,R){let M=0,v=0;const S=Math.min(1,(A.y-.516)/.068),E=A.x+.0034*Math.sin(38*A.z+29*A.x)+.0014*Math.sin(89*A.z+117*A.x)+.58*R,C=A.z-.41*(A.y-.612);for(const[L,D,z,H,V]of x){const X=(C-D)/z;if(Math.abs(X)>=1)continue;const O=(E-L-H*(C-D))/.0045;if(Math.abs(O)>3.8)continue;const se=(.93+.24*Math.sin(147*L))*S*V*(1-X*X)**1.36,J=Math.exp(-O*O);M+=se*(.48*Math.exp(-((O-1.41)**2)*.76)-J),v-=se*1.63*O*J}T[w]=Math.max(-.84,Math.min(.78,M)),T[w+1]=.19*M,T[w+2]=Math.max(-.88,Math.min(.88,v))}const _=[[.085,.427,.056,-.044,.69],[.127,.412,.074,.12,.85],[.175,.395,.055,.063,.83],[.101,.377,.061,.087,.67],[.16,.361,.085,.245,.92],[.097,.348,.062,-.046,.65],[.155,.324,.079,.256,.73],[.094,.305,.074,-.029,.48]];function y(T,w,A,R){const M=Math.sign(A.x),v=.79*Math.abs(A.x)+.68*(.918-A.z),S=A.y-.002*M+.001*Math.sin(119*v-38*A.y+M)+.64*R;let E=0,C=0;for(const[L,D,z,H,V]of _){const X=v-L,O=X/z;if(Math.abs(O)>=1)continue;const se=(S-D-H*X-1.24*X*X+.0014*Math.cos(84*v+D*271+M))/.0048;if(Math.abs(se)>4)continue;const J=.274*V*(1-O*O)**1.23*(.77+.28*Math.sin(63*X+230*D+M)),ee=Math.exp(-.92*se*se);E+=J*(.86*Math.exp(-.6*(se-1.33)**2)-.93*ee),C+=J*se*ee*2.4}T[w]=E,T[w+1]=-.24*E,T[w+2]=M*C}function b(T,w,A,R){const{x:M,y:v,z:S}=A;if(v>.516&&Math.abs(M)<.129&&S>.474&&S<.933)return p(T,w,A,R);if(v>.273&&v<.47&&Math.abs(M)>.029&&S>.709)return y(T,w,A,R);if(v<-.325||v>.321||S<-.432||S>.801)return;let E=0,C=0,L=0;for(const D of g[Math.floor((S+.52)/.03)+(M>=0?0:48)]){const z=M-D.x,H=v-D.y,V=S-D.z,X=z*z+H*H+V*V;if(X>=D.span*D.span)continue;const O=z*D.dx+H*D.dy+V*D.dz,se=z*r+H*a+V*l,J=O+D.curve*se*se+D.bank*se+R;if(Math.abs(J)>D.w*4.8)continue;const ee=D.seed+se*71,le=.37*Math.sin(ee)+.214*Math.sin(181*se+ee)+.21*Math.sin(39*se-ee*.34),Q=J/D.w+le;if(Math.abs(Q)>4.2)continue;const q=D.depth*(1-X/(D.span*D.span))**1.36*(.82+.23*Math.sin(126*se-D.seed)),re=Q+(se-D.hinge)*(3.6+D.seed*1.38)/D.span-1.1;if(Math.abs(re)<3.8){const G=q*Math.exp(-re*re*.82);E-=.53*G,L+=re*G}const ce=q*Math.exp(-Q*Q*.94),ve=q*Math.exp(-((Q-1.58)**2)*.5);E+=.73*ve-1.07*ce;const N=1.87*Q*q*Math.exp(-.71*Q*Q);C+=N,L+=N*(D.dx*r+D.dy*a+D.dz*l)}T[w]=Math.min(.94,Math.max(-1,E)),T[w+1]=Math.min(.93,Math.max(-.93,C)),T[w+2]=Math.min(.68,Math.max(-.68,L))}return function(w,A,R,M,v,S,E,C){let L=0,D=0,z=0,H=0,V=0,X=0;for(let U=0;U<3;U++){const he=M[A+U]*3,pe=v[A+U];H+=n[he]*pe,V+=n[he+1]*pe,X+=n[he+2]*pe,L+=t[he]*pe,D+=t[he+1]*pe,z+=t[he+2]*pe}const O=V*z-X*D,se=X*L-H*z,J=H*D-V*L,ee=1/Math.sqrt(.019+O*O+se*se+J*J);r=O*ee,a=se*ee,l=J*ee;const le=R.x+.011*Math.sin(21*R.z+15*R.y),Q=R.y+.008*Math.cos(31*R.x-16*R.z),q=R.z+.018*Math.sin(17*R.y+21*R.x+4.7*R.z),re=Math.max(0,Math.min(1,(.042-S)/.029));f(22*le+72,24*Q+61,q*18.1);const ce=u,ve=h,N=c;f(78*le,92*Q,65*q);const G=c,B=u,Z=h;f(183*le,209*Q,q*154),w[A]=(.293*N+.207*G)*(1-re)+(.206*G+.152*c)*re,w[A+1]=(.84*ce+.48*B)*(1-re)+(.66*B+.56*u)*re,w[A+2]=(.32*ve+.7*Z+.41*h)*(1-re)+(.39*Z+.62*h)*re;const W=.004*ce+.0032*B+.0015*u;b(E,A,R,W),e(R,W,C,A)}}function Ly(i,e,t){const r=new hn(3072,3072,{format:Eo,type:pn,generateMipmaps:!0,minFilter:Fn,magFilter:Dt}),a=new hn(512,t,{depthBuffer:!1,minFilter:Xt,magFilter:Xt}),l=new wi(-1,1,1,-1,.1,5),c=new ui,h=new ui,u=[],f=[],d=[];for(let p=0;p<16;p++){const _=1-(p+.5)*2/16,y=Math.sqrt(1-_*_),b=p*2.399963+.71,T=new te(Math.cos(b)*y,_,Math.sin(b)*y),w=new wi(-1.83,1.83,1.83,-1.83,.15,4.85);w.position.copy(T).multiplyScalar(2.5),w.lookAt(0,0,0),w.updateMatrixWorld();const A=new ot().multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);f.push(A),d.push(T),u.push(w)}const m=new Jt(i.geometry,new Vt({side:dn,toneMapped:!1,vertexShader:`void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`void main(){
    float z=gl_FragCoord.z*2.-1.;
    gl_FragColor=vec4(z,z*z,0.,1.);
  }`}));m.frustumCulled=!1,c.add(m);const g=new Ft;g.setAttribute("position",i.geometry.attributes.position),g.setAttribute("normal",i.geometry.attributes.normal);const x=new Es(g,new Vt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{depthAtlas:{value:r.texture},views:{value:f},dirs:{value:d}},vertexShader:`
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
   void main(){gl_FragColor=access;}`}));return x.frustumCulled=!1,h.add(x),e.hemisphere={value:a.texture},p=>{const _=p.getRenderTarget(),y=p.autoClear,b=p.getClearColor(new ft),T=p.getClearAlpha();try{p.autoClear=!1,r.viewport.set(0,0,4*768,4*768),p.setRenderTarget(r),p.setClearColor(16777215,1),p.clear();for(let w=0;w<16;w++)r.texture.generateMipmaps=w===15,r.viewport.set(w%4*768,Math.floor(w/4)*768,768,768),p.setRenderTarget(r),p.render(c,u[w]);p.setRenderTarget(a),p.clear(),p.render(h,l)}finally{p.setRenderTarget(_),p.setClearColor(b,T),p.autoClear=y}}}const id=1.155;function Iy(i,e){const t=.398-.005*(i/.029)**2-.0021*Math.exp(-((i/.006)**2)),n=Math.min(1,Math.max(0,(i+.002)/.03)),o=.362+.02*n*n*(3-2*n);return Math.min(e-o,t-e,.0318-i-.39*Math.abs(.39-e))}const Dy=`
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
 float x=${id}*abs(p.x),y=p.y;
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
`,zy=` vec3 comb=guide-n*dot(n,guide);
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
`,Lh=`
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
`,Ih=L0+Ph+Ch+Pr+Zl+`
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
${zy}`,Sf=`
 vec3 side=normalize(cross(view.xyz,strand));
 float pixel=-2.*view.z/(screenHeight*projectionMatrix[1][1]);
 float shortCoat=1.-smoothstep(.012,.046,length0);
 float width=mix(.000255,.000155,shortCoat)*(.88+seed*.23+.16*top+.36*down);
 float taper=1.-smoothstep(visibleRoots*.91,visibleRoots,rank);
 float radius=max(width,pixel*.349)*taper*smoothstep(.00009,.00046,length0);
 view.xyz+=side*position.x*radius*(1.-.92*u);
 gl_Position=projectionMatrix*view;
`,Uy=`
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
`,Ny=`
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
`;function Fy(i){const e=new Za,t=new Float32Array(256*21),n=new Uint16Array(256*15);for(let o=0;o<256;o++){t.set(i.attributes.position.array,21*o);for(let s=0;s<15;s++)n[15*o+s]=o*7+i.index.getX(s)}return e.setAttribute("position",new Ht(t,3)),e.setIndex(new Ht(n,1)),e.instanceCount=Math.ceil(i.instanceCount/256),e}const ky=`
 uniform highp sampler2D envelope;
 flat out highp uvec4 knots[4];
`+Ih.replace("vec3 p=origin.xyz;",`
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
  ${Lh}
  ${Sf.slice(0,Sf.indexOf(" view.xyz+="))}
  vec2 dx=side.xy*radius*(1.-.92*u);
  knots[i]=uvec4(floatBitsToUint(view.xyz),packHalf2x16(dx*1024.));
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(textureExtent)-1.,0.,1.);
 gl_PointSize=1.;
}
`;function Oy(i,e,t,n){const o=Math.ceil(e.instanceCount/2048),s=new hn(2048,o,{type:pn,count:4,depthBuffer:!1,minFilter:Xt,magFilter:Xt});t.envelope={value:null};const r=new Ft;for(const b of["home","tri","bc","st","gene","ao","rank","lock","part","swath"]){const T=e.getAttribute(b);T.stride=T.itemSize,r.setAttribute(b,new Ar(T,T.stride,0,T.normalized))}r.setAttribute("position",r.getAttribute("home"));const a=`
 varying vec3 tones[4];
 `+Ih.replace("centroid varying vec3 tint;","vec3 tint;").replace("float u=position.y;","float u;")+`
 float homeLoft=loft;
 const float knot[4]=float[4](0.,.36,.71,1.);
 for(int i=0;i<4;i++){
  u=knot[i];loft=homeLoft;
  ${Lh}
  ${Uy.replaceAll("gl_InstanceID","gl_VertexID")}
  tones[i]=tint;
 }
 ivec2 texel=ivec2(gl_VertexID%2048,gl_VertexID/2048);
 gl_Position=vec4((vec2(texel)+.5)*2./vec2(2048.,${o}.)-1.,0.,1.);
 gl_PointSize=1.;
}`,l=new Vt({uniforms:t,vertexShader:a,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
 `}),c=new hn(2048,o,{type:cs,format:Ya,count:4,depthBuffer:!1,minFilter:Xt,magFilter:Xt}),h=new Ft;for(const[b,T]of Object.entries(r.attributes))h.setAttribute(b,T);const u=new Es(h,new Vt({uniforms:t,vertexShader:ky.replaceAll("textureExtent","2048.,"+o+"."),glslVersion:Nl,fragmentShader:`
   flat in highp uvec4 knots[4];
   layout(location=0) out highp uvec4 a;
   layout(location=1) out highp uvec4 b;
   layout(location=2) out highp uvec4 c;
   layout(location=3) out highp uvec4 d;
   void main(){a=knots[0];b=knots[1];c=knots[2];d=knots[3];}
  `,depthTest:!1,depthWrite:!1,toneMapped:!1}));u.frustumCulled=!1,u.matrixAutoUpdate=!1;const f=new ui;f.add(u);for(let b=0;b<4;b++)t["knots"+b]={value:c.textures[b]};t.endRoot={value:e.instanceCount};const d=4,m=new Uint32Array(e.instanceCount);let g=0;const x=[];for(let b=0;b<d;b++){x.push(g);for(let T=b;T<m.length;T+=d)m[g++]=T}x.push(g),r.setIndex(new Ht(m,1));const p=new Es(r,l);p.matrixAutoUpdate=!1,p.frustumCulled=!1;const _=new ui;_.add(p);for(let b=0;b<4;b++)t["tone"+b]={value:s.textures[b]};let y=-1;return n.domElement.addEventListener("webglcontextrestored",()=>{y=-1}),(b,T)=>{i.updateWorldMatrix(!0,!1),p.matrix.copy(i.matrixWorld),p.matrixWorldNeedsUpdate=!0;const w=n.getRenderTarget(),A=n.autoClear;y<0||T>.25?r.setDrawRange(0,e.instanceCount):r.setDrawRange(x[y],x[y+1]-x[y]),y=(y+1)%d;try{u.matrix.copy(p.matrix),u.matrixWorldNeedsUpdate=!0,n.autoClear=!1,n.setRenderTarget(c),n.render(f,b),n.setRenderTarget(s),n.render(_,b)}finally{n.autoClear=A,n.setRenderTarget(w)}}}const By=`
centroid varying vec3 tint;

void main(){
 gl_FragColor=vec4(tint,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Vy(i){return()=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),i=(i^i>>>16)>>>0,i/4294967296)}function Hy(i,e,t){const{rest:n}=e,o=cv(i.geometry,n);t=e.toeOcclusion?.(t)??t;for(let s=0;s<n.count;s++){const r=F(.734,.815,n.getZ(s))*F(.277,.379,n.getY(s));t[s]=Math.round(it(t[s],246,Ve(r,.91*o[2*s])))}return i.geometry.setAttribute("rootAO",new Dp(t,1,!0)),{shell:o,shade:t}}function Gy(i){const e=Vy(63121471);for(let t=0;t<i;t++)e(),e(),e(),e()>=.36&&e(),e(),e(),e(),e();return e}function Wy(i,e,t,n,o=0){const{rest:s}=e,{shell:r,shade:a}=Hy(i,e,t),l=Py(e),c=Gy(o),h=i.geometry,u=h.index.array,f=h.attributes.coatSite.array,d=new Za,m=new Float32Array(2*n),g=new Float32Array(3*n),x=new Float32Array(n),p=new Float32Array(3*n),_=new Float32Array(3*n),y=new Float32Array(n*3),b=new Float32Array(3*n),T=new Float32Array(3*n),w=new Float32Array(2*n),A=new Float32Array(4*n),R=qe(),M=qe(),v=qe(),S=qe();let E=0;const C=new Float32Array(u.length/3),L=C.slice(),D=new Float32Array(n);for(let z=0;z<u.length;z+=3){R.fromBufferAttribute(s,u[z]),M.fromBufferAttribute(s,u[z+1]),v.fromBufferAttribute(s,u[z+2]);const H=$e(R.x+M.x+v.x)/3,V=(R.y+M.y+v.y)/3,X=(R.z+M.z+v.z)/3,O=M.sub(R).cross(v.sub(R)).length(),se=F(.083,.036,Qn(H-.088,(V-.474)*1.23))*F(.778,.839,X),J=F(.176,.314,V)*F(.543,.831,X),le=1+3.25*(F(.53,.595,V)*F(.098,.154,H))+1.1*F(-.53,-.627,V)+1.2*F(-.47,-.59,X)+6.2*J+16*se;L[z/3]=1/le,E+=O*le,C[z/3]=E}for(let z=0;z<n;z++){let H=0,V=C.length-1,X=c()*E;for(;H<V;){const ie=V+H>>1;C[ie]<X?H=ie+1:V=ie}D[z]=L[H];const O=H*3;let se=c(),J=c();se+J>1&&(se=1-se,J=1-J);const ee=z*2;S.setScalar(0);for(let ie=0;ie<3;ie++){let xe=u[O+ie],Y=ie===0?se:ie===1?J:1-se-J;x[z]+=a[xe]*Y/255,b[3*z+ie]=xe,T[3*z+ie]=Y,S.addScaledVector(R.fromBufferAttribute(s,xe),Y),m[ee]+=Y*r[2*xe],m[ee+1]+=Y*r[2*xe+1],w[ee]+=Y*f[2*xe],w[ee+1]+=Y*f[2*xe+1]}S.toArray(y,3*z);const{x:le,y:Q,z:q}=S,re=F(-.485,-.57,q)*F(.138,.05,$e(le)),ce=F(.623,.87,q)*F(.156,.34,Q),ve=F(.49,.613,Q)*F(.074,.143,$e(le)),N=F(.17,.54,q)*F(.845,.639,q)*F(-.345,.126,Q),G=F(-.111,-.498,Q),B=c()<.36,Z=B?-1:c()**7;let W=.055+.009*N-.032*G;W*=1-.077*G*F(-.647,-.543,Q),W=it(W,.049-.009*w[ee+1],re),W=it(W,.0095,F(-.558,-.627,Q)*F(.005,.054,q-(q>0?.537:-.405))),q<-.426&&q>-.496&&w[ee]<.1&&(W*=it(.043,1,F(.016,.063,Qn(le,(Q-.017)*1.23)))),W=it(W,.0081,ce),W=it(W,.0175,F(.467,.585,Q)*F(.54,.689,q));const U=F(.518,.612,Q)*F(.496,.615,q)*F(.151,.073,$e(le));if(W=it(W,.0215,U),W=it(W,.009,ve),ve>0){const ie=m[ee];W*=1-.68*ie*F(.002,.022,.225-$e(le));const xe=U0(le,Q);let Y=0,we=0;for(let Le=0;Le<3;Le++)Y+=e.normal.getZ(b[3*z+Le])*T[3*z+Le],we+=e.normal.getX(b[3*z+Le])*T[3*z+Le];const Me=F(.652,.693,q)*F(.145,.187,$e(le))*F(-.04,.49,Y),De=F0(xe,Q,q,Y,Math.sign(le)*we),Se=Q+.42*xe+.005*We(129*le+41*Q)+.002*We(274*le),Pe=_n(-(((Se-.586)/.014)**2))+.62*_n(-(((Se-.611)/.009)**2))+.81*_n(-(((Se-.63)/.013)**2))+.48*_n(-(((Se-.658)/.012)**2));W+=De*(.004+Pe*(B?.004:.011+.064*Z));const Re=N0(le,Q,q,Y),Oe=We(101*Q-45*$e(le)+.71*We(178*Q+22*le)),Te=F(.02,.06,-xe);W+=Re*Te*(.726+.106*Oe)*(B?.004:.019+.048*Z);const de=Se-.59+.18*($e(le)-.19)+.002*We(87*le),Xe=Me*F(.212,.18,$e(le))*_n(-((de/.009)**2));W+=Xe*(.006+.023*Z);const K=Q-.561+.32*($e(le)-.186)+.003*We(213*le+36*Q),ze=Me*_n(-((K/.013)**2))*F(.134,.2,$e(le));W+=ze*(B?.003:.017+.028*Z)}W=it(W,.019,F(.52,.731,q)*F(.255,.442,Q)*F(.115,.19,$e(le))*(1-ve));const he=F(.704,.874,q)*F(.209,.292,Q)*F(.381,.326,Q);W=it(W,.014+.004*F(.337,.294,Q),he);const pe=F(.68,.809,q)*F(.93,.853,q)*F(.19,.254,Q)*F(.367,.304,Q);W*=1-.055*pe;const ge=F(.514,.707,q)*F(.874,.765,q)*F(.071,.205,Q)*F(.42,.286,Q);W=it(W,.032,ge*.87*(1-.26*pe));const fe=F(.505,.701,q)*F(.868,.754,q)*F(-.02,.13,Q)*F(.327,.236,Q);W=it(W,.041,fe*.82);const j=F(.038,.117,$e(le))*F(.72,.844,q)*F(.264,.34,Q)*F(.475,.4,Q);if(W+=j*(.0025+.008*Z),q>.765){const ie=$e(le),xe=ie*id,Y=Iy(xe,Q),we=F(.389,.401,Q),Me=we*(63e-5*We(1203*le)+32e-5*We(1901*le+656*Q));W*=1-F(-.008,8e-4+.0012*we,Y+Me);const De=yi(ie),Se=Q-De,Pe=F(.86,.919,q)*F(.409,.372,Q)*F(.309,.342,Q),Re=.47*We(989*le+423*Q)+.31*We(1807*le-1408*Q)+.22*We(3022*le+2629*Q);W*=1-Pe*(.246-.194*Re-.255*Ve(0,Z));const Oe=F(.002,-.004,Se)*F(.043,.016,ie),Te=F(.0039+.0019*Re+.00242*Oe,48e-5+88e-5*Oe,$e(Se))*F(.056,.029,ie),de=F(.0046+86e-5*Re,.0013,ie)*F(.334,.344,Q)*F(.38,.365,Q);if(W*=1-.997*F(.869,.913,q)*Ve(Te,de),w[ee]<0){const K=$e(w[ee+1])+41e-5*We(Q*549+le*1882)+32e-5*We(le*679+q*546)+29e-5*We(789*le+927*Q),ze=F(.466,.485,Q-.147*(ie-.084)),Ue=F(.001,.0027,K)*F(.0084,.003,K)*ze*(.001+.004*Z)*(.63+.31*We(962*le)+.27*We(Q*653+le*461));W=it(.0032,W,F(.001,.013,K))*F(53e-5,.0021,K)+Ue,w[ee]<=-1&&(W=0)}}l(_,3*z,S,b,T,W,p,g),W*=_y(le,Q,q,_,3*z);const ne=c(),ue=_[3*z+1],P=.48+.3*F(.01,.059,W)+.22*re,$=B?.52+.24*c():.979+P*(.159*(c()-.5)+.192*Z+.116*ue+.219*_[3*z+2]);A[4*z]=ne,A[4*z+1]=W*$,A[4*z+2]=(c()+c()-1)*.075+.052*ue,A[4*z+3]=Z}return d.setAttribute("rate",new Wn(D,1)),d.setAttribute("auricle",new Wn(m,2)),d.setAttribute("part",new Wn(p,3)),d.setAttribute("swath",new Wn(g,3)),d.setAttribute("lock",new Wn(_,3)),d.setAttribute("ao",new Wn(x,1)),d.setAttribute("home",new Wn(y,3)),d.setAttribute("tri",new Wn(b,3)),d.setAttribute("bc",new Wn(T,3)),d.setAttribute("st",new Wn(w,2)),d.setAttribute("gene",new Wn(A,4)),d.setAttribute("position",new St([-1,0,0,1,0,0,-1,.36,0,1,.36,0,-1,.71,0,1,.71,0,0,1,0],3)),d.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),d.instanceCount=n,{h:d,total:E}}function eb(i,e,t,n,o,s,r){const{rest:a,rows:l,texture:c}=e,h=innerWidth<640?129e4:223e4,{h:u,total:f}=Wy(i,e,o,h);Ey(u);const d=new Vt({vertexShader:Ny,fragmentShader:By,side:dn,uniforms:{...t.canopy,...r,floorMap:{value:t.floorProbe.texture},foldState:{value:qe()},jaw:{value:0},maskTex:{value:n},follicles:{value:yy()},frames:{value:c},rows:{value:l},sun:{value:t.sun.position},screenHeight:{value:1},visibleRoots:{value:h}}}),m=new Jt(Fy(u),d);m.frustumCulled=!1,i.add(m);const g=ev(i,d.uniforms),x=Ry(s,u,d.uniforms),p=Ly(i,d.uniforms,l),_=Ih+Lh,y=gy(i,{geometry:u},d.uniforms,_),b=Ty(i,u,d.uniforms,_,f*.5,i.parent);i.material=new Vt({uniforms:d.uniforms,vertexShader:Ch+Pr+Zl+`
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
   }`,fragmentShader:L0+Ph+Zl+Dy+`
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
   }`});const T=Oy(i,u,d.uniforms,s),w=l*512*4*3,A=c.image.data,R=new Float32Array(a.count*3),M=new Float32Array(a.count*3),v=M.slice(),S=new Float32Array(a.count);for(let V=0;V<a.count;V++){const X=a.getZ(V),O=a.getY(V),se=F(.56,.822,X)*F(.17,.331,O),J=F(-.12,-.61,O);S[V]=(.108+.054*F(-.39,-.68,X))*(1-.97*se)*(1-.89*J)}let E=-1;s.domElement.addEventListener("webglcontextrestored",()=>{E=-1});let C=!1;const L=new Ge,{delta:D,pull:z}=e.brush,H=wy(e);return function(X,O,se,J){d.uniforms.envelope.value=J,g(),d.uniforms.jaw.value=X.jaw,d.uniforms.foldState.value.set(.63*X.lie+.42*X.sit-.26*X.stretch,.3+.25*X.sit+.24*X.lie+.42*X.sleep+.46*X.pitch-.3*X.chin,.47*X.yaw),d.uniforms.screenHeight.value=s.getDrawingBufferSize(L).y;const ee=se.position.distanceTo(i.parent.position);d.uniforms.visibleRoots.value=Math.round(h*it(1,.74,F(5.5,8.5,ee)));const le=X.contact?.current(),Q=1/Ve(1e-8,D.lengthSq()),q=X.contact?.pressure??1,re=48-14*q,ce=_n(-O*24),ve=_n(-O*3.9),N=_n(-O*24),G=_n(-O*11),B=1/Ve(.005,O);H.update(X);const Z=i.parent.matrix.elements;for(let W=0;W<a.count;W++){const U=W*4,he=W*3,pe=U+w;let ge=0,fe=0,j=0,ne=0;if(le){fe=A[U]-le.x,j=A[U+1]-le.y,ne=A[U+2]-le.z;const de=ht(1,Ve(0,-(fe*D.x+j*D.y+ne*D.z)*Q));fe+=de*D.x,j+=de*D.y,ne+=de*D.z;const Xe=fe*fe+j*j+ne*ne;if(Xe*re<1){const K=U+l*512*4,ze=A[K]*fe+A[K+1]*j+A[K+2]*ne,Le=1-F(.03,.089,ze);ge=Ve(0,1-re*Xe)*(1-.24*de)*Le*q}}const ue=A[U],I=A[U+2],P=Z[0]*ue+Z[8]*I+Z[12],$=A[U+1],ie=Z[2]*ue+Z[10]*I+Z[14],xe=(P-M[he])*B-v[he],Y=($-M[he+1])*B-v[he+1],we=(ie-M[he+2])*B-v[he+2];M[he]=P,M[he+1]=$,M[he+2]=ie,C&&(v[he]+=xe*(1-G),v[he+1]+=Y*(1-G),v[he+2]+=we*(1-G));const Me=C?-S[W]*(1-ge)/Math.sqrt(1+.42*(xe*xe+Y*Y+we*we)):0,De=(xe*Z[0]+we*Z[2])*Me,Se=Y*Me,Pe=(xe*Z[8]+we*Z[10])*Me,Re=Ve(ge*ge,A[pe+3]*ve),Oe=ge?24:it(24,4.8,ht(1,Re*2.72)),Te=ge?ce:Re>1e-4?_n(-Oe*O):N;for(let de=0;de<3;de++){const Xe=(de===0?De:de===1?Se:Pe)+H.force[U+de]+ge*ge*((de===0?z.x+fe*6.6:de===1?z.y+j*6.6:z.z+ne*6.6)-A[U+l*512*4+de]*.584),K=A[pe+de]-Xe,ze=R[he+de]+K*Oe;A[pe+de]=Xe+(K+ze*O)*Te,R[he+de]=(R[he+de]-ze*O*Oe)*Te}A[pe+3]=Re}C=!0,x(),E<=0&&p(s),y(s),b(s,E),E=(E+1)%4,T(se,O)}}const $o=new te;function ri(i,e,t,n,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),l=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();const c=.5*r/(r+a),h=1-$o.angleTo(i)/l;return Math.sign($o[t])===1?h*c:a/(r+a)+c+c*(1-h)}class sd extends Ro{constructor(e=1,t=1,n=1,o=2,s=.1){const r=o*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:o,radius:s},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new te,c=new te,h=new te(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new te,x=.5/r;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[_+0]=ri(g,c,"z","y",s,n),d[_+1]=1-ri(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[_+0]=1-ri(g,c,"z","y",s,n),d[_+1]=1-ri(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[_+0]=1-ri(g,c,"x","z",s,e),d[_+1]=ri(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[_+0]=1-ri(g,c,"x","z",s,e),d[_+1]=1-ri(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[_+0]=1-ri(g,c,"x","y",s,e),d[_+1]=1-ri(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[_+0]=ri(g,c,"x","y",s,e),d[_+1]=1-ri(g,c,"y","x",s,t);break}}static fromJSON(e){return new sd(e.width,e.height,e.depth,e.segments,e.radius)}}class tb extends Wm{constructor(e){super(e),this.type=pn}parse(e){const r=function(R,M){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(R,M,v){M=M||1024;let E=R.pos,C=-1,L=0,D="",z=String.fromCharCode.apply(null,new Uint16Array(R.subarray(E,E+128)));for(;0>(C=z.indexOf(`
`))&&L<M&&E<R.byteLength;)D+=z,L+=z.length,E+=128,z+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(E,E+128)));return-1<C?(R.pos+=L+C+1,D+z.slice(0,C)):!1},f=function(R){const M=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let D,z;for((R.pos>=R.byteLength||!(D=u(R)))&&r(1,"no header found"),(z=D.match(M))||r(3,"bad initial token"),L.valid|=1,L.programtype=z[1],L.string+=D+`
`;D=u(R),D!==!1;){if(L.string+=D+`
`,D.charAt(0)==="#"){L.comments+=D+`
`;continue}if((z=D.match(v))&&(L.gamma=parseFloat(z[1])),(z=D.match(S))&&(L.exposure=parseFloat(z[1])),(z=D.match(E))&&(L.valid|=2,L.format=z[1]),(z=D.match(C))&&(L.valid|=4,L.height=parseInt(z[1],10),L.width=parseInt(z[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||r(3,"missing format specifier"),L.valid&4||r(3,"missing image size specifier"),L},d=function(R,M,v){const S=M;if(S<8||S>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);S!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");const E=new Uint8Array(4*M*v);E.length||r(4,"unable to allocate buffer space");let C=0,L=0;const D=4*S,z=new Uint8Array(4),H=new Uint8Array(D);let V=v;for(;V>0&&L<R.byteLength;){L+4>R.byteLength&&r(1),z[0]=R[L++],z[1]=R[L++],z[2]=R[L++],z[3]=R[L++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=S)&&r(3,"bad rgbe scanline format");let X=0,O;for(;X<D&&L<R.byteLength;){O=R[L++];const J=O>128;if(J&&(O-=128),(O===0||X+O>D)&&r(3,"bad scanline data"),J){const ee=R[L++];for(let le=0;le<O;le++)H[X++]=ee}else H.set(R.subarray(L,L+O),X),X+=O,L+=O}const se=S;for(let J=0;J<se;J++){let ee=0;E[C]=H[J+ee],ee+=S,E[C+1]=H[J+ee],ee+=S,E[C+2]=H[J+ee],ee+=S,E[C+3]=H[J+ee],C+=4}V--}return E},m=function(R,M,v,S){const E=R[M+3],C=Math.pow(2,E-128)/255;v[S+0]=R[M+0]*C,v[S+1]=R[M+1]*C,v[S+2]=R[M+2]*C,v[S+3]=1},g=function(R,M,v,S){const E=R[M+3],C=Math.pow(2,E-128)/255;v[S+0]=Wr.toHalfFloat(Math.min(R[M+0]*C,65504)),v[S+1]=Wr.toHalfFloat(Math.min(R[M+1]*C,65504)),v[S+2]=Wr.toHalfFloat(Math.min(R[M+2]*C,65504)),v[S+3]=Wr.toHalfFloat(1)},x=new Uint8Array(e);x.pos=0;const p=f(x),_=p.width,y=p.height,b=d(x.subarray(x.pos),_,y);let T,w,A;switch(this.type){case In:A=b.length/4;const R=new Float32Array(A*4);for(let v=0;v<A;v++)m(b,v*4,R,v*4);T=R,w=In;break;case pn:A=b.length/4;const M=new Uint16Array(A*4);for(let v=0;v<A;v++)g(b,v*4,M,v*4);T=M,w=pn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:y,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,o){function s(r,a){switch(r.type){case In:case pn:r.colorSpace=kn,r.minFilter=Dt,r.magFilter=Dt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,s,n,o)}}function nb(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,l=new Ft;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Tf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<r[h].length;++g)d.push(r[h][g][f]);const m=Tf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Tf(i){let e,t,n,o=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),a=new Ht(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const g=h.getComponent(f,m);a.setComponent(f+u,m,g)}}else r.set(h.array,l);l+=h.count*t}return o!==void 0&&(a.gpuType=o),a}function Ef(i,e){if(e===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zl||e===Hf){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,o=[];if(e===zl)for(let r=1;r<=n;r++)o.push(t.getX(0)),o.push(t.getX(r)),o.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(o.push(t.getX(r)),o.push(t.getX(r+1)),o.push(t.getX(r+2))):(o.push(t.getX(r+2)),o.push(t.getX(r+1)),o.push(t.getX(r)));o.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(o),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class ib extends Hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $y(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new Yy(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new s_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new l_(t)})}load(e,t,n,o){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=cr.extractUrlBase(e);r=cr.resolveURL(c,this.path)}else r=cr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){o?o(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Sh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,o){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===od){try{r[It.KHR_BINARY_GLTF]=new h_(e)}catch(u){o&&o(u);return}s=JSON.parse(r[It.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new M_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case It.KHR_MATERIALS_UNLIT:r[u]=new jy;break;case It.KHR_DRACO_MESH_COMPRESSION:r[u]=new u_(s,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:r[u]=new f_;break;case It.KHR_MESH_QUANTIZATION:r[u]=new d_;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,o)}parseAsync(e,t){const n=this;return new Promise(function(o,s){n.parse(e,t,o,s)})}}function Xy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class qy{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,o=t.length;n<o;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let o=t.cache.get(n);if(o)return o;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new ft(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],kn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Km(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $m(h),c.distance=u;break;case"spot":c=new jm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),o=Promise.resolve(c),t.cache.add(n,o),o}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class jy{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return _s}extendParams(e,t,n){const o=[];e.color=new ft(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],kn),e.opacity=r[3]}s.baseColorTexture!==void 0&&o.push(n.assignTexture(e,"map",s.baseColorTexture,Rn))}return Promise.all(o)}}class Yy{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class $y{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(s)}}class Zy{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ky{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class Jy{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ft(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=o.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Rn)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Qy{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class e_{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ft().setRGB(a[0],a[1],a[2],kn),Promise.all(s)}}class t_{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=o.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class n_{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new ft().setRGB(a[0],a[1],a[2],kn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Rn)),Promise.all(s)}}class i_{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class s_{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,o=n.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const s=[],r=o.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class o_{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,o=n.textures[e];if(!o.extensions||!o.extensions[this.name])return null;const s=o.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class r_{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=o.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class a_{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=o.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class c_{constructor(e){this.name=It.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const o=n.extensions[this.name],s=this.parser.getDependency("buffer",o.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=o.byteOffset||0,c=o.byteLength||0,h=o.count,u=o.byteStride,f=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,o.mode,o.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,o.mode,o.filter),d})})}else return null}}class l_{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const o=t.meshes[n.mesh];for(const c of o.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const g=new ot,x=new te,p=new Mi,_=new te(1,1,1),y=new qp(m.geometry,m.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,g.compose(x,p,_));for(const b in l)if(b==="_COLOR_0"){const T=l[b];y.instanceColor=new Wn(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);rn.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const od="glTF",Zo=12,Af={JSON:1313821514,BIN:5130562};class h_{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-Zo,s=new DataView(e,Zo);let r=0;for(;r<o;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===Af.JSON){const c=new Uint8Array(e,Zo+r,a);this.content=n.decode(c)}else if(l===Af.BIN){const c=Zo+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class u_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,o=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=nh[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=nh[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[e.attributes[h]],d=po[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){o.decodeDracoFile(h,function(d){for(const m in d.attributes){const g=d.attributes[m],x=l[m];x!==void 0&&(g.normalized=x)}u(d)},a,c,kn,f)})})}}class f_{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class d_{constructor(){this.name=It.KHR_MESH_QUANTIZATION}}class rd extends Cr{constructor(e,t,n,o){super(e,t,n,o)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o*3+o;for(let r=0;r!==o;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,o){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=o-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,g=m-c,x=-2*d+3*f,p=d-f,_=1-x,y=p-f+u;for(let b=0;b!==a;b++){const T=r[g+b+a],w=r[g+b+l]*h,A=r[m+b+a],R=r[m+b]*h;s[b]=_*T+y*w+x*A+p*R}return s}}const p_=new Mi;class m_ extends rd{interpolate_(e,t,n,o){const s=super.interpolate_(e,t,n,o);return p_.fromArray(s).normalize().toArray(s),s}}const ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rf={9728:Xt,9729:Dt,9984:Uf,9985:_a,9986:Ko,9987:Fn},Cf={33071:li,33648:Da,10497:vo},qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},x_={CUBICSPLINE:void 0,LINEAR:gr,STEP:xr},jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Mh({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:as})),i.DefaultMaterial}function Ds(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v_(i,e,t){let n=!1,o=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(o=!0),u.COLOR_0!==void 0&&(s=!0),n&&o&&s)break}if(!n&&!o&&!s)return Promise.resolve(i);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(f)}if(o){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),o&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function y_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,o=t.length;n<o;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function __(i){let e;const t=i.extensions&&i.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yc(t.attributes):e=i.indices+":"+Yc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,o=i.targets.length;n<o;n++)e+=":"+Yc(i.targets[n]);return e}function Yc(i){let e="";const t=Object.keys(i).sort();for(let n=0,o=t.length;n<o;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ih(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function b_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const w_=new ot;class M_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,o=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);o=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&o<17||s&&r<98?this.textureLoader=new Xm(this.options.manager):this.textureLoader=new T0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,o=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][o.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:o.asset,parser:n,userData:{}};return Ds(s,a,o),Pi(a,o),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let o=0,s=t.length;o<s;o++){const r=t[o].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let o=0,s=e.length;o<s;o++){const r=e[o];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const o=n.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(n,o),o.name+="_instance_"+e.uses[t]++,o}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const o=e(t[n]);if(o)return o}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let o=0;o<t.length;o++){const s=e(t[o]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let o=this.cache.get(n);if(!o){switch(e){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":o=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!o)throw new Error("Unknown type: "+e);break}this.cache.add(n,o)}return o}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,o=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(s,r){n.load(cr.resolveURL(t.uri,o.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const o=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+o)})}loadAccessor(e){const t=this,n=this.json,o=this.json.accessors[e];if(o.bufferView===void 0&&o.sparse===void 0){const r=qc[o.type],a=po[o.componentType],l=o.normalized===!0,c=new a(o.count*r);return Promise.resolve(new Ht(c,r,l))}const s=[];return o.bufferView!==void 0?s.push(this.getDependency("bufferView",o.bufferView)):s.push(null),o.sparse!==void 0&&(s.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=qc[o.type],c=po[o.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=o.byteOffset||0,d=o.bufferView!==void 0?n.bufferViews[o.bufferView].byteStride:void 0,m=o.normalized===!0;let g,x;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+p+":"+o.count;let y=t.cache.get(_);y||(g=new c(a,p*d,o.count*d/h),y=new Vp(g,d/h),t.cache.add(_,y)),x=new Ar(y,l,f%d/h,m)}else a===null?g=new c(o.count*l):g=new c(a,f,o.count*l),x=new Ht(g,l,m);if(o.sparse!==void 0){const p=qc.SCALAR,_=po[o.sparse.indices.componentType],y=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,T=new _(r[1],y,o.sparse.count*p),w=new c(r[2],b,o.sparse.count*l);a!==null&&(x=new Ht(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let A=0,R=T.length;A<R;A++){const M=T[A];if(x.setX(M,w[A*l]),l>=2&&x.setY(M,w[A*l+1]),l>=3&&x.setZ(M,w[A*l+2]),l>=4&&x.setW(M,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const o=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[r.sampler]||{};return h.magFilter=Rf[f.magFilter]||Dt,h.minFilter=Rf[f.minFilter]||Fn,h.wrapS=Cf[f.wrapS]||vo,h.wrapT=Cf[f.wrapT]||vo,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==Dt,o.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,o=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=o.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){const x=new yn(g);x.needsUpdate=!0,f(x)}),t.load(cr.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Pi(u,r),u.userData.mimeType=r.mimeType||b_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,o){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[It.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return o!==void 0&&(r.colorSpace=o),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const o=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new t0,zi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new e0,zi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(o||s||r){let a="ClonedMaterial:"+n.uuid+":";o&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),o&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Mh}loadMaterial(e){const t=this,n=this.json,o=this.extensions,s=n.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[It.KHR_MATERIALS_UNLIT]){const u=o[It.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new ft(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],kn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Rn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=dn);const h=s.alphaMode||jc.OPAQUE;if(h===jc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==_s&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ge(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==_s&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==_s){const u=s.emissiveFactor;a.emissive=new ft().setRGB(u[0],u[1],u[2],kn)}return s.emissiveTexture!==void 0&&r!==_s&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Rn)),Promise.all(c).then(function(){const u=new r(a);return s.name&&(u.name=s.name),Pi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ds(o,u,s),u})}createUniqueName(e){const t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,o=this.primitiveCache;function s(a){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Pf(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=__(c),u=o[h];if(u)r.push(u.promise);else{let f;c.extensions&&c.extensions[It.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Pf(new Ft,c,t),o[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,o=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?g_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const g=h[d],x=r[d];let p;const _=c[d];if(x.mode===ai.TRIANGLES||x.mode===ai.TRIANGLE_STRIP||x.mode===ai.TRIANGLE_FAN||x.mode===void 0)p=s.isSkinnedMesh===!0?new Gp(g,_):new Jt(g,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===ai.TRIANGLE_STRIP?p.geometry=Ef(p.geometry,Hf):x.mode===ai.TRIANGLE_FAN&&(p.geometry=Ef(p.geometry,zl));else if(x.mode===ai.LINES)p=new Zp(g,_);else if(x.mode===ai.LINE_STRIP)p=new gh(g,_);else if(x.mode===ai.LINE_LOOP)p=new Kp(g,_);else if(x.mode===ai.POINTS)p=new Es(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&y_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Pi(p,s),x.extensions&&Ds(o,p,x),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Ds(o,u[0],s),u[0];const f=new bs;s.extensions&&Ds(o,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],o=n[n.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jn(Ni.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):n.type==="orthographic"&&(t=new wi(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let o=0,s=t.joints.length;o<s;o++)n.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(o){const s=o.pop(),r=o,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const f=new ot;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mh(a,l)})}loadAnimation(e){const t=this.json,n=this,o=t.animations[e],s=o.name?o.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,f=o.channels.length;u<f;u++){const d=o.channels[u],m=o.samplers[d.sampler],g=d.target,x=g.node,p=o.parameters!==void 0?o.parameters[m.input]:m.input,_=o.parameters!==void 0?o.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(g))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],g=u[3],x=u[4],p=[];for(let y=0,b=f.length;y<b;y++){const T=f[y],w=d[y],A=m[y],R=g[y],M=x[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const v=n._createAnimationTracks(T,w,A,R,M);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}const _=new km(s,void 0,p);return Pi(_,o),_})}createNodeMesh(e){const t=this.json,n=this,o=t.nodes[e];return o.mesh===void 0?null:n.getDependency("mesh",o.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,o.mesh,s);return o.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=o.weights.length;l<c;l++)a.morphTargetInfluences[l]=o.weights[l]}),r})}loadNode(e){const t=this.json,n=this,o=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=o.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=o.skin===void 0?Promise.resolve(null):n.getDependency("skin",o.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,w_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,o=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?o.createUniqueName(s.name):"",a=[],l=o._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(o.getDependency("camera",s.camera).then(function(c){return o._getNodeRef(o.cameraCache,s.camera,c)})),o._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Qf:c.length>1?h=new bs:c.length===1?h=c[0]:h=new rn,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Pi(h,s),s.extensions&&Ds(n,h,s),s.matrix!==void 0){const u=new ot;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!o.associations.has(h))o.associations.set(h,{});else if(s.mesh!==void 0&&o.meshCache.refs[s.mesh]>1){const u=o.associations.get(h);o.associations.set(h,{...u})}return o.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],o=this,s=new bs;n.name&&(s.name=o.createUniqueName(n.name)),Pi(s,n),n.extensions&&Ds(t,s,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(o.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of o.associations)(f instanceof zi||f instanceof yn)&&u.set(f,d);return h.traverse(f=>{const d=o.associations.get(f);d!=null&&u.set(f,d)}),u};return o.associations=c(s),s})}_createAnimationTracks(e,t,n,o,s){const r=[],a=e.name?e.name:e.uuid,l=[];ms[s.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ms[s.path]){case ms.weights:c=wo;break;case ms.rotation:c=Mo;break;case ms.translation:case ms.scale:c=So;break;default:switch(n.itemSize){case 1:c=wo;break;case 2:case 3:default:c=So;break}break}const h=o.interpolation!==void 0?x_[o.interpolation]:gr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+ms[s.path],t.array,u,h);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ih(t.constructor),o=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)o[s]=t[s]*n;t=o}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const o=this instanceof Mo?m_:rd;return new o(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function S_(i,e,t){const n=e.attributes,o=new Si;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(o.set(new te(l[0],l[1],l[2]),new te(c[0],c[1],c[2])),a.normalized){const h=ih(po[a.componentType]);o.min.multiplyScalar(h),o.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new te,l=new te;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const g=ih(po[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(a)}i.boundingBox=o;const r=new Ti;o.getCenter(r.center),r.radius=o.min.distanceTo(o.max)/2,i.boundingSphere=r}function Pf(i,e,t){const n=e.attributes,o=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(const r in n){const a=nh[r]||r.toLowerCase();a in i.attributes||o.push(s(n[r],a))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});o.push(r)}return Ut.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ut.workingColorSpace}" not supported.`),Pi(i,e),S_(i,e,t),Promise.all(o).then(function(){return e.targets!==void 0?v_(i,e.targets,t):i})}const Mt=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},va=()=>Math.random()<.5?-1:1;function T_(i,e){const t=e.paws[0].knead={},n=e.paws[2].knead={};let o=[],s=-1,r=-1,a=0,l=0;function c(h,u,f,d){const m=u===0?.89:u===s?.85:u%2?.967:1,g=d*m,x=(b,T,w,A)=>Mt(b,T,f)*Mt(A,w,f);h.reach=g*x(.052,.268,.389,.584),h.press=g*x(.354,.768,1.065,1.53);const p=u>1?1:0,_=u+2<=s?1:0,y=(b,T,w,A,R,M,v)=>d*(b+(T-b)*Mt(A,R,f)-(T-w)*Mt(M,v,f));h.curl=d*.71*p*Mt(.285,0,f)+y(0,m,.71*_,1.039,1.59,1.805,2),h.release=g*x(1.415,1.658,1.729,1.997),h.lift=y(.745*p,m,0,.015,.166,.229,.443)+d*_*.745*Mt(1.421,1.978,f)+.58*h.release*(1-_),h.ahead=y(.51*p,m,.51*_,.057,.368,1.521,1.924)}return c(t,0,0,0),c(n,0,0,0),(h,u,f)=>{const d=i.time;u&&(l=d+.39);const m=i.mode==="lie"&&i.lie>.94&&i.sleep<.18&&!i.toy&&i.annoy<.24;if(!o.length&&m&&u&&f&&d>a&&i.pleasure>.394){r=e.restSide,s=3+Math.floor(4*Math.random());const _=.438+.113*Math.random();o.push(d);for(let y=0;y<=s+1;y++)o.push(o[y]+_*(.96+.165*Math.random()+(y===s?.156:0)))}let g=0,x=0;if(o.length){let _=0;for(;_<o.length-2&&d>o[_+1];)_++;const y=Math.min(1,(d-o[_])/(o[_+1]-o[_]));(!m||d>l)&&(s=Math.min(s,_+1));const b=Mt(.72,.952,i.lie)*Mt(.47,.188,i.sleep)*Mt(.44,.236,i.annoy),T=_%2?-r:r;for(let w=0;w<2;w++){const A=_-w,R=(w?-T:T)>0?n:t;A<0||A>s||(c(R,A,y+w,b),R===t?g=b:x=b)}(d>=o[s+2]||!b)&&(o=[],a=d+.727+Math.random()*1.452)}g||c(t,0,0,0),x||c(n,0,0,0);const p=(_,y,b)=>e[_]+=(y-e[_])*(1-Math.exp(-h*b));p("leanOn",n.press-t.press+.31*(t.lift-n.lift),11.8),p("advance",n.ahead+t.ahead,7.48),i.knead+=(Math.max(g,x)-i.knead)*(1-Math.exp(-h*9))}}function E_(i){const e=i.padLimit??ty,t=i.padLimit?e-.548:3.46,n=i.motion={bearing:0,turnOut:0,cycle:0,backStep:0,bowTurn:0,gatherPads:!1,lineUp:0,leadYaw:0,cadence:1,gait:0,pivot:0,brace:0,lead:1,waking:0,shift:0,arch:0,reach:0,raise:0,bow:0,squint:0,forward:0,tilt:0,trail:0,listen:0,inspect:0,settle:0,pressSide:0,offerChin:0,seatLoad:0,tuckIn:0,lounge:0,unweight:0,leanOn:0,advance:0,tip:0,interest:0,weight:0,carry:0,restSide:1,offset:0,shimmy:0,runOut:0,coil:0,burst:0,brake:0,draw:0,drive:0,follow:0,rollIn:0},o=n.paws=Array.from({length:4},()=>({z:0,lift:0,flex:0,extend:0,fromRest:0,remaining:0}));let s=null,r=1,a=0,l=.49,c=.04,h=.49,u=0,f=0,d=0,m=0,g=0,x=0,p=0,_=.446,y=null;function b(le){u=i.lie,f=i.time,s=i.time+Math.max(n.gait?1.3:0,.47*Math.max(i.sit,i.walk,.8*i.lie)+.32*i.sleep),r=.895+.112*Math.random(),p=.493+.19*u+.21*i.sleep+.28*(Math.random()-.5),_=.555+.046*Math.random()+.079*u,l=.485+.026*Math.random(),c=.031+.026*Math.random();const Q=i.heading+i.yawRate/12,q=Math.sin(Q),re=Math.cos(Q),ce=(G,B,Z)=>Math.abs(B)<.001?10:(e-.175*Math.abs(Z)-Math.sign(B)*G)/Math.abs(B),ve=Math.min(ce(i.pos.x,q,re),ce(i.pos.z,re,q))-i.step/14,N=ny+l+.195+c-ve;if(d=N>.015?Math.min(1.13,N+.043):0,m=0,!d&&le&&Math.max(Math.abs(i.pos.x),Math.abs(i.pos.z))<2.03&&n.reach<.04){const G=Math.atan2(le.x-i.pos.x,le.z-i.pos.z)-Q,B=Math.atan2(Math.sin(G),Math.cos(G)),Z=Math.abs(B)<.055?n.restSide:Math.sign(B),W=.854-Math.abs(B)+.054*(Math.random()-.5);W>.203&&(m=-Z*W,x=i.time+Math.max(n.gait?1.493:.155,.606*i.sit+.984*i.lie+.23*i.sleep),g=.396+.437*W,s=x+g+.538)}return d&&(x=Math.max(s,i.time+.77*i.sit+1.16*i.lie+.24*i.sleep),g=.39+.86*d,s=x+g+.655),h=l,a=0,y=null,i.stretch<.1&&(n.lead=m?-Math.sign(m):u>.65?n.restSide:va()),s+(3.94+p)/r}function T(le){if(!y){const G=Math.max(n.bow,n.reach,n.trail,n.waking),B=o[0].lift>o[2].lift?-1:o[2].lift>0?1:n.lead,Z=n.waking>0&&n.waking<=.497?-n.restSide:B;y={progress:0,load:.49*G,duration:.176+.392*G,first:Z,from:{...n},stretch:i.stretch,pads:o.map(W=>({...W}))}}const Q=y;Q.progress=Math.min(1,Q.progress+le/Q.duration);const q=Q.progress,re=1-Mt(.08,.965,q);for(const G of["bow","arch","brace","raise","reach","tilt","shift","squint","waking","forward","trail"])n[G]=Q.from[G]*re;i.stretch=Q.stretch*re;const ce=.107*Q.stretch,ve=.085*Q.stretch,N=Q.from.waking;if(N>0&&Q.from.reach>0){const G=N>.497?.497:0;n.wristFold=(N-G)*Mt(.441+ce,0,q)+G*Mt(.939,.492+ve,q)}for(let G=0;G<4;G++){const B=Q.pads[G],Z=o[G],W=(G<2?-1:1)===Q.first,U=G%2===0?W:!W,he=G%2===0,pe=U?q:q-(he?.492+ve:.43),ge=U?ce:-ve,fe=1-Mt(.037,he?.407+ge:.519,pe),j=he?.449+ge:.556,ne=Math.abs(B.z)+.241*B.remaining,ue=he?Mt(0,.29,ne):Mt(.025,.58,ne),I=pe>=j?0:Math.sin(Math.PI*Mt(0,j,pe))*ue;Z.z=B.z*fe,Z.extend=B.extend*fe,Z.fromRest=B.fromRest*fe,Z.remaining=B.remaining*fe,Z.flex=B.flex*fe+.24*I;const P=he?Math.max(.72*Mt(.05,.68,N),.55*B.fromRest):0;Z.lift=B.lift*fe+.111*I*(1-P)}q===1&&(s=null,y=null)}function w(le){if(n.backStep=n.bowTurn=n.lineUp=n.leadYaw=0,n.gatherPads=!1,n.wristFold=null,i.mode!=="stretch"){s!==null&&T(le);return}if(m&&i.time<s+.881){const pe=ge=>Mt(x,x+g,ge);n.bowTurn=m*(pe(i.time)-pe(i.time-le))/le,n.leadYaw=.736*m*(1-pe(i.time)),n.lineUp=Mt(x-.31,x+.059,i.time)*(1-Mt(s+.473,s+.881,i.time))}if(d&&i.time>=x&&i.time<s){const pe=ge=>Mt(x,x+g,ge);n.backStep=-d*(pe(i.time)-pe(i.time-le))/le}const Q=(i.time-s)*r,q=Q-p*Mt(1.22,2.156+p,Q),re=(pe,ge)=>Mt(pe,ge,q),ce=(pe,ge,fe,j)=>re(pe,ge)*(1-re(fe,j)),ve=Mt(0,.21,i.time-f),N=(pe,ge,fe)=>{const j=pe[ge]+(fe-pe[ge])*ve;pe[ge]=Math.abs(j)<1e-5?0:j},G=(pe,ge)=>N(n,pe,ge);if(q<2.06){const pe=(ge,fe)=>Math.abs(fe)<.001?l:(t-Math.sign(fe)*ge)/Math.abs(fe);h=Math.max(0,Math.min(l,pe(i.pos.x,Math.sin(i.heading)),pe(i.pos.z,Math.cos(i.heading))))}const B=h*re(2.06,3.12),W=Math.max(Math.abs(i.pos.x+Math.sin(i.heading)*(B-a)),Math.abs(i.pos.z+Math.cos(i.heading)*(B-a)))<t+.01?B-a:0;i.pos.x+=Math.sin(i.heading)*W,i.pos.z+=Math.cos(i.heading)*W,a=B;const U=ce(0,.21,.42,.67),he=ce(.4,.65,.89,1.16);G("shift",n.lead*(-U+he+.52*ce(1,1.38,1.55,1.9)-.46*ce(1.56,1.9,1.99,2.23)-.72*ce(2.25,2.65,3.28,3.75))),G("brace",ce(.25,.7,.89,1.295)*.47+ce(1.28,1.61,1.79,2.19)+.19*ce(2.29,2.61,2.73,3.01)),G("arch",ce(.04,.32,.41,.86)*.34+ce(2.39,3.16,3.2,3.86)),G("reach",ce(.08,.86,2.63,3.3)),G("raise",ce(.136,1.462,1.964,3.457)),G("bow",ce(.18,1.38,2.014,3.12)-.051*ce(1.415,1.685,1.727,1.963)),G("waking",d||m?0:u*(1-i.lie)*(1-re(.23,1.175))),G("squint",ce(.66,1.18,2.2,2.72)),G("forward",.311*ce(1.326,1.733,1.845,2.184)+ce(1.73,2.47,2.72,3.42)+.22*u*ce(1.29,1.49,1.54,1.8)),G("tilt",n.lead*ce(.57,1.39,2.19,2.81)),G("trail",ce(2.39,2.99,3.2,3.81)),N(i,"stretch",ce(.158,1.23,2.066,3.007));for(let pe=0;pe<4;pe++){const ge=o[pe],fe=pe%2===0,j=(pe<2?-1:1)===n.lead;if(fe){const ne=j?0:_,ue=re(.157+ne,.589+ne),I=ce(.089+ne,.301+ne,.339+ne,.64+ne),P=l+.195+(j?c:-c),$=j?2.228:2.761,ie=re($+.051,$+.428),xe=ce($,$+.195,$+.239,$+.496);N(ge,"z",ue*P-B-(P-h)*ie);const Y=1-u*(.42-.149*Mt(.13,.53,ue));N(ge,"lift",I*(j?.107:.088)*Y+(.035+.101*(P-h))*xe),N(ge,"flex",I*.29-ce(.33+ne,.47+ne,.529+ne,.65+ne)*.157+xe*.178),N(ge,"extend",ue*(1-ie)),ge.fromRest=m||d?0:Mt(.55,.9,u)*Mt(.268,.457,n.reach)*(1-re(1.29,1.58)),ge.remaining=ge.fromRest*(1-ge.extend)}else{const ne=j?.68:0,ue=ce(2.43+ne,2.66+ne,2.74+ne,2.998+ne),I=j?ce(2.974,3.11,3.17,3.36):0;N(ge,"z",h*re(2.504+ne,2.936+ne)-B),N(ge,"lift",.112*ue+.057*I),N(ge,"flex",ue*.4+.64*I),N(ge,"extend",j?n.trail:0)}}}let A="stand",R=0,M=0,v=0,S=0,E=0,C=1.1,L=2.1,D=.7,z=.5,H=2.84,V=0,X=0,O=.64;const se=()=>i.lie+i.sit+Math.max(i.stretch,n.reach,n.waking,n.trail,y?.load||0);function J(le){const Q=Math.abs(i.step),q=Math.abs(i.yawRate);n.pivot+=(Mt(.35,1.62,q)-n.pivot)*(1-Math.exp(-le*8));const re=(Q>.038||q>.017||Math.abs(i.targetStep)>.065)&&se()<.37;if(re&&!n.gait){const G=n.turnOut?n.bearing:i.yawRate;n.cycle=(G>0?.5:0)+(q>.046?.198:0)*(1-n.turnOut)+.18*n.turnOut,i.hunt&&n.coil>.52&&q<.35&&(n.cycle=i.strikeSide>0?.284:.784)}const ce=(i.hunt?.chase||0)*Mt(.12,1.67,Math.max(Q,.74*i.targetStep));n.runOut=i.hunt?ce*Mt(1.23,2.88,Q):Math.max(0,n.runOut-3.73*le),i.pace+=i.hunt?ce*(.48+.656*Mt(.29,2.82,Q)):n.runOut*1.06;const ve=q*1.315,N=1.65*Mt(.39,.082,Q+.53*q);if(n.cadence=Math.max(i.pace,Math.min(2.46,ve),N),n.gait=re?1.52:Math.max(0,n.gait-le*n.cadence),i.mode==="stretch"&&m&&i.time>x+g){n.gatherPads=i.time<s+.57;const G=Math.max(0,s-i.time);n.gait=Math.min(n.gait,G*1.49)}n.gait&&(n.cycle=(n.cycle+le*n.cadence)%1)}function ee(le,Q,q,re){const ce=i.time,ve=i.mode==="lie"||i.mode==="nap",N=ve||i.mode==="sit";if(A!==i.mode){A=i.mode;const Re=N&&n.gait?.57:0,Oe=N&&ve?0:.19*i.sleep+.087*i.lie;v=ce+Re+Oe,M=i.lie,R=i.sit+M,N&&R<.12&&n.waking<.025&&(n.restSide=va(),O=.65+.34*Math.random())}const G=ce-v,B=Mt(.04+(ve?.36*(1-R):0),ve?1.29:.729,G),Z=Mt(N?.042:.26*M,N?.978:.726+.229*M,G),W=R+((N?1:0)-R)*Z;i.lie=Math.min(W,M+((ve?1:0)-M)*B),i.sit=W-i.lie;const U=(Re,Oe,Te)=>n[Re]+=(Oe-n[Re])*(1-Math.exp(-le*Te)),he=i.toy?Mt(.6,.049,i.lie+i.sit+i.stretch):0,pe=i.meet?.crouch??he*(i.crouch+.45*i.walk+.18);if(S+=(pe-S)*(1-Math.exp(-le*(pe>S?15:8))),i.crouch=S,i.hunt?.wind)E=Math.max(-11,Math.min(11,(i.wiggle-n.shimmy)/le)),n.shimmy=i.wiggle;else if(n.shimmy||E){const Oe=Math.exp(-21*le),Te=E+21*n.shimmy;n.shimmy=(n.shimmy+Te*le)*Oe,E=(E-21*Te*le)*Oe,Math.abs(n.shimmy)+Math.abs(E)<1e-4&&(n.shimmy=E=0)}const ge=i.hunt,fe=ge?.launch||0,j=(ge?.chase||0)*Mt(.035,.63,i.step-i.targetStep)*Mt(.44,1.26,i.step);U("coil",ge?.coil||0,26),U("burst",fe,fe>n.burst?25:11),U("brake",j,j>n.brake?25:9);const ne=he*(ge?.kind==="pat"?.46:ge?.kind==="hook"?.84:1),ue=ne*(.29*i.swat+.71*(ge?.stroke||0)),I=ne*(.49*(ge?.wind||0)+.74*(ge?.load||0)*(1-i.swat));U("draw",I,16),U("drive",ue,ue>n.drive?25:10.8),U("follow",n.drive-.52*n.draw,9.4),U("rollIn",(i.strikeSide||0)*ue,21);const P=(1-i.walk)*(1-n.reach)*(1-i.sleep)*Math.max(0,1-S);ce>H&&(H=ce+2.05+Math.random()*4.7,V=va()*(.3+.7*Math.random())),ce>C&&(C=ce+2.18+Math.random()*4.6,X=Math.random()*1.12-.54),ce>L+D&&(L=ce+.72+Math.random()*4.91,D=.42+Math.random()*.58,z=va()*(.42+Math.random()*.69));const $=Mt(0,1,(ce-L)/D);n.tip=z*Math.sin($*Math.PI*2.7)*Math.sin($*Math.PI),U("carry",X*(1-he)+.36*i.yawRate*he,1.61),U("settle",n.restSide*O*i.lie,3.8),U("tuckIn",Mt(.018,.93,i.sleep),4.82),n.lounge=i.lie*Mt(.089,.36,i.lie)*(.755+.307*n.tuckIn+.082*(O-.64)),n.unweight=.031*Math.sin(Math.PI*i.lie)+.014*i.lie*Math.sin(Math.PI*n.tuckIn);const ie=-(i.strikeSide||0)*he*Math.min(1,i.swat+i.pawLift*5+(i.hunt?.load||0)*.64);U("weight",V*P*(1-i.lie)+ie,ie?14:3.5);const xe=Mt(.76,.99,i.sit)*P,Y=xe*(1-i.annoy),we=Y*i.lean,Me=Y*(.68*i.chin+.32*i.nudge);U("pressSide",we,Math.abs(we)>Math.abs(n.pressSide)?9:4.6),U("offerChin",Me,Me>n.offerChin?7.1:4.4);const De=xe*(.61*n.pressSide+.24*n.listen+.385*n.restSide*O+.254*n.weight);U("seatLoad",De,5.4),U("interest",Q*P,7.5);const Se=(.27*i.walk+.59*re)*(1-he)*(1-i.sleep)*(1-i.lie);U("inspect",Math.min(1,q*P+he*(.51+.28*S+.17*(i.hunt?.stroke||0))+Se),he?11:6.9),U("listen",i.yaw*(1-i.sleep),4.11);const Pe=(Re,Oe)=>Math.sin(Math.PI*Mt(Oe,Oe+.48,Re));n.offset=n.restSide*(Pe(W,0)-Pe(W,.49)+Pe(i.lie,0)-Pe(i.lie,.49))}return{begin:b,bow:w,body:ee,folded:se,stepCycle:J,knead:T_(i,n)}}const ir=(i,e,t,n)=>it(i,e,1-_n(-t*n)),co=i=>Math.atan2(We(i),pt(i)),Wt=(i,e)=>it(i,e,Math.random()),A_="juniper-v3-bond";function R_(i){const{x:e,y:t,z:n}=i.rest;return i.tail?"tail":t<-.3?"paws":t>.54?"ears":n>.82&&t<.395?"chin":n>.59&&t>.2?"cheek":n<-.22&&t>.07?"rump":n>.375+.19*$e(e)&&t<.14+.35*(n-.62)?"chest":t<-.122&&n<.293&&n>-.238?"belly":"back"}const Ia=.057,C_=.147,P_=.075,ya=i=>Math.atan2(-i.y,Qn(i.x,i.z))+Math.asin(ht(.2,Ia/i.range));function L_(i){const e=qe(),t=qe(),n=qe(),o=qe(),s=[qe(-7.8,2.7,3.2),qe(-6.5,1.8,-2.91),qe(-4.8,1,-5.7),qe(.8,1.7,-6),qe(5.5,1.25,2.7),qe(-4,.42,6.6),qe(6.61,.57,-3.86),qe(.6,2.16,6.7),qe(3.46,.06,3.6),qe(-1.8,.06,2.65)],r={yaw:0,pitch:0,roll:0};let a=!0,l=Wt(3.9,6.1),c=-10,h=-10,u=0,f=!1,d=0,m=Wt(1.2,2.13),g=-10,x=0,p=0,_=0,y=-10;function b(R,M){const v=i.traits.scale||1,S=(R.x-i.pos.x)/v,E=(R.z-i.pos.z)/v,C=pt(i.heading),L=We(i.heading),D=S*C-E*L-(M?.x??0),z=S*L+E*C-(M?.z??.805),H=(R.y-(i.elevation||0))/v-.727-(M?.y??.505),V=Qn(D,z),X=Math.atan2(D,it(Ve(.27,z),z,F(.28,.68,V)));return{x:D,y:H,z,yaw:X,pitch:Math.atan2(Ia-H,Ve(.12,V)),range:Qn(H,V)}}function T(R,M,v,S,E){const C=i.time;C<=E||S?e.copy(R):e.lerp(R,1-_n(-12*E)),(!v||S)&&(h=-1,l=Ve(l,C+2.34));const L=b(e,M);let D=!1;if(C>l){const ee=s.filter(le=>{const Q=b(le,M),q=Qn(Q.yaw-i.yaw,Q.pitch-i.pitch);return $e(Q.yaw)<1.24&&q>.36&&q<1.51});if(f=ee.length===0||Math.random()<.26,f){const le=Wt(-.51,.51)+i.yaw*.39,Q=Wt(1.52,2.24),q=pt(i.heading),re=We(i.heading);t.set(i.pos.x+le*q+Q*re,.035,i.pos.z+Q*q-le*re)}else t.copy(ee[Math.floor(Math.random()*ee.length)]);n.copy(t),f?(n.x+=.19*pt(i.heading),n.z-=.19*We(i.heading)):(n.y+=Wt(.27,.84),n.z+=Wt(-.43,.54)),D=!0,c=C,u=Wt(.061,.144),h=C+Wt(1.22,2.95),l=h+Wt(2.8,6.4),d=Wt(.31,.94)*-Math.sign(b(t,M).yaw)}const z=C<h,H=C-c,V=h-C,X=F(.65,.98,i.sit)*(1-F(.11,.52,L.pitch));a=$e(L.yaw)<(a?1.68+.82*X:1.42+.85*X)||S;const O=a;if(!v||!O||z||S)g=-1,m=Ve(m,C+.59);else if(C>m&&i.blink<.49){const ee=$e(L.yaw)>.58?-Math.sign(L.yaw):Math.random()<.5?-1:1;x=ee*Wt(.046,.174),p=Wt(-.029,.214),_=ee*Wt(.17,.54),y=C,g=C+Wt(.51,1.39),m=g+Wt(1.37,3.04)}const se=C<g;if(se){const ee=F(.253,.331,C-y)*F(.05,.294,g-C),le=F(4.4,1.1,L.range);L.yaw+=x*(.76+.42*le-.36*ee),L.pitch+=p*(.77+.43*le-.24*ee)}return z&&o.lerpVectors(t,n,F(.61,f?1.39:.77,H)),{aim:z?b(o,M):O?L:{yaw:0,pitch:.13},cue:D,active:z,person:O,hold:z&&H<u||se&&C-y<.079,interest:z?d*F(.13,.53,H)*F(0,.41,V):C<g?_:0,inspect:z&&f?F(.15,.72,H)*F(0,.46,V):0}}function w(R,M,v,S){const E=i[R]-M,C=(R==="yaw"?6.4:5.5)*(i.toy||i.walk>.05?1:.58+.42*i.alert),L=Ve(-C*2.18/v,ht(C*2.18/v,E)),D=r[R]+v*L,z=_n(-v*S);r[R]=(r[R]-v*D*S)*z,i[R]+=(L+D*S)*z-L}function A(R,M,v,S,E,C,L){const D=i.motion,z=i.sleep,H=F(.52,1.16,v),V=F(.68,.986,i.sit)*(1-F(.09,.54,v)),X=1.117-.39*H+.971*V,O=C||L||i.walk>.03?0:D.interest*(1-z),se=Ve(-X,ht(X,M*.94-.044*O)),J=L&&C?F(.38,.88,v)*(1-F(.08,.67,i.lie+i.sit)):0;i.track=ir(i.track??0,J,15,R),i.drawBack=ir(i.drawBack??0,J*F(.7,1.27,v),8.6,R);const ee=i.track*(.12+.044*(i.hunt?.wind||0)),le=Ve(-.485,ht(L?1.202-.108*i.track:C?.829:.721,v*.94-.039*$e(O)-ee)),Q=i.toy?22:13+6*i.alert-2.3*i.nudge,q=i.walk*.039*We(Fs*i.phase*2-.48);S||(w("yaw",it(se,.29*D.settle,z),Q,R),w("pitch",it(le-.6*q+.009*i.breath,.042,z),Q*.87,R));const re=V*F(.81,1.91,$e(i.yaw))*Math.sign(i.yaw),ce=.155*D.interest-.144*D.settle*z+.054*D.weight+.03*D.listen-.182*re;w("roll",ce-.035*i.yawRate+.026*i.alert,10.3,R);const ve=(1-z)*(1-F(.75,1,i.blink)),N=(j,ne,ue)=>i[j]=ir(i[j],ve*Ve(-1,ht(1,ne/ue)),39,R);let G=M-i.yaw,B=v-i.pitch-q;if(!C&&E>0&&!L){const j=E*pt(v);C={x:j*We(M),y:Ia-E*We(v),z:j*pt(M)}}let W=0;if(C){const{x:j,y:ne,z:ue}=C,I=i.pitch+q-i.chin*.19+.24*i.sleep+.027*i.stretch,P=i.roll-.24*i.lean-.136*D.tilt,$=j*pt(i.yaw)-ue*We(i.yaw),ie=j*We(i.yaw)+ue*pt(i.yaw),xe=ne*pt(I)+ie*We(I),Y=$*pt(P)+xe*We(P),we=xe*pt(P)-$*We(P)-Ia,Me=ie*pt(I)-ne*We(I)-C_,De=F(.018,.127,Me);W=De,G=it(G,Math.atan2(Y,Ve(.096,Me)),De),B=it(B,Math.atan2(-we,Ve(.096,Qn(Y,Me))),De),E=Qn(Y,we,Me)}N("gazeX",G,V0);const U=Ve(i.track,W);N("gazeY",B+H0*U,W0(i.track));const he=Math.atan2(P_,Ve(.05,E)),pe=G0*U,ge=E>0?ht(.093+.03*i.track,he):0,fe=pe+ge*(1-.65*F(.47,.985,$e(i.gazeX)));i.vergence=ir(i.vergence,fe*(1-z),18,R)}return{notice:T,locate:b,turn:A}}function I_(i){const e=[-1,1].map(n=>({side:n,pose:{swivel:0,fold:.06,bend:0},speed:{swivel:0,fold:0,bend:0},at:-1,duration:1,power:0}));i.ears=e.map(n=>n.pose);function t(n,o,s,r,a){const l=n.pose[o]-s,c=n.speed[o],h=c+r*l,u=_n(-r*a);n.speed[o]=(c-r*h*a)*u,n.pose[o]=s+(l+h*a)*u}return(n,o,s,r,a,l,c)=>{const h=i.time,u=i.contact?.rest;if(o){const f=e[($e(s)>.15?s:i.motion.restSide)>0?1:0],d=on($e(s));f.at=h,f.power=.075+.464*d,f.duration=.32+.34*d}for(const f of e){const d=(h-f.at)/f.duration,m=f.power*F(0,.17,d)*F(1,.38,d),g=r&&a===f.side,x=g&&u&&i.zone==="ears"?F(.532,.665,u.y)*F(.065,.138,u.x*f.side)*F(.857,.784,u.z):0,p=x*.59+(g&&i.zone==="cheek"?.087:0),_=i.sleep*(1-.28*f.side*i.motion.restSide),y=Ve(c*.55,i.annoy*.76)*(g?1:.94),b=ht(.81,.067*(1-l)+.145*_+Ve(y,p)),T=Ve(-.5,ht(1,s*f.side)),w=r?0:.54*T*(1-i.sleep),A=g&&i.zone==="back"?.31:0,R=-.055-.065*l+.07*f.side*i.motion.listen+.26*_,M=Ve(w,m,A,x*.29,y*.66),v=Ve(-.17,ht(.54,R+M+.36*ht(0,w)));t(f,"swivel",v,v>f.pose.swivel?32:15,n),t(f,"fold",b,b>f.pose.fold?25:13,n);const S=.033*b+.121*x-.012*f.speed.fold-.009*f.speed.swivel;t(f,"bend",S,30,n)}}}function sb(i,e=A_,t=3.46){let n=0;try{n=on((+localStorage.getItem(e)||0)/100)*100}catch{}const o={curiosity:.84,confidence:.71,sociability:.82,sensitivity:.57,preferences:{tail:-.88,paws:-.22,belly:-.53,chest:.66,chin:1,ears:.85,cheek:1,rump:.7,back:.58}},s={time:0,mode:"stand",heading:0,pos:qe(),targetStep:0,step:0,pace:1.17,phase:0,sit:0,lie:0,sleep:0,stretch:0,walk:0,chin:0,jaw:0,lick:0,lickSide:1,lean:0,nudge:0,lift:0,alert:0,attention:0,soften:0,pleasure:0,annoy:0,roll:0,yaw:0,pitch:0,blink:0,ears:[],gazeX:0,gazeY:0,track:0,drawBack:0,vergence:0,yawRate:0,tailFlick:0,knead:0,breath:0,bond:n,traits:o,zone:"",swat:0,wiggle:0,crouch:0,pawLift:0,hunt:null,toy:null,look:null,label:"Taking it all in",purr:0,contact:null,strikeSide:void 0,reachX:void 0,reachZ:void 0};let r=Wt(10,15),a=Wt(1.4,2.6),l=.431,c=-10,h=!1,u=-20,f=-20,d=-20,m=0,g=0,x=null,p=0,_=1/0,y=-20,b=!1,T=1,w=!1,A=.965,R=2.93,M=-10,v=0,S=0,E=0,C=null,L=null,D,z="stand",H=0,V="stand",X=0,O=1,se=-10,J=0,ee=-10,le=Math.floor(n),Q=0,q=0;const re=qe(),ce=vv(s);t>3.46&&(s.padLimit=t+.548);const ve=E_(s),N=L_(s),G=I_(s);for(const fe of[s,s.motion,s.face,...s.motion.paws])for(const[j,ne]of Object.entries(fe))Number.isInteger(ne)&&(fe[j]=.5,fe[j]=ne);function B(fe,j,ne="stand"){if(fe==="stretch"&&s.mode===fe)return;const ue=s.time;if(_=1/0,D=null,H=ue,M=-10,E=0,C=fe==="sit"&&s.hunt?.watch?{ball:s.toy,until:ue+.51+.21*s.hunt.rest}:null,fe==="play"?(h=!1,s.purr=0):(s.toy=s.hunt=null,s.swat=s.wiggle=s.crouch=s.pawLift=0),fe==="walk"){T=Wt(.79,1.11),D=j||qe(Wt(-2.82,2.82),0,Wt(-2.7,2.7)),!j&&D.distanceTo(s.pos)<1.72&&(D=s.pos.clone().negate().add(qe(.95,0,.5))),D.x=Ve(-t,ht(t,D.x)),D.z=Ve(-t,ht(t,D.z));const I=D.x-s.pos.x,P=D.z-s.pos.z;v=co(Math.atan2(I,P)-s.heading),S=.51*F(.15,.92,s.walk)*F(1.96,.57,$e(v)),z=ne,X=1}fe==="stretch"?(V=ne,r=ve.begin(ne==="stand"?L:null)):r=ue+(fe==="nap"?Wt(38,64):fe==="lie"?Wt(20,32):Wt(11,23)),s.mode=fe}function Z(fe){const j=qe(fe.x,0,fe.z).sub(s.pos),ne=j.length();ne>2.5?B("walk",s.pos.clone().addScaledVector(j,1-1.68/ne),"sit"):ne>1.28?B("walk",s.pos.clone().addScaledVector(j,.56/ne),"sit"):B("sit"),C=null,ee=s.time,X=1,w=!0,s.annoy*=.55}function W(fe,j){if(s.contact=fe,!fe){x&&g>.64&&s.pleasure>.41&&s.annoy<.17&&s.zone==="cheek"&&(a=s.time+Wt(.52,.83),l=Wt(1.1,1.57),b=!0),x&&p>1.27&&s.pleasure>.57&&s.annoy<.1&&s.time-y>12&&(s.zone==="cheek"||s.zone==="chin")&&s.time-f<.37&&(_=s.time+.232,s.lickSide=O),x=null,s.time-u>.6&&(g=0,J=0);return}_=1/0;const ne=fe.rest,ue=R_(fe),I=x?ht(.24,x.distanceTo(ne)):0,P=I/Ve(j,.01),$=x&&ue==="back"&&ne.z>x.z+.009&&ne.z-x.z>I*.6,ie=o.preferences[ue];if(s.time-u>.22&&(d=s.time,m=0,p=0),m||(Q=s.yaw,q=s.pitch,O=$e(ne.x)>.028?Math.sign(ne.x):Math.sign(s.yaw)||1),(!x||re.distanceToSquared(ne)>.005**2)&&(re.copy(ne),f=s.time,d=s.time),m+=j,(s.mode==="walk"||s.mode==="play")&&m>.18&&s.annoy<.48&&s.time-se>1&&B("stand"),ie>0&&P<5&&s.time-f<.33&&(h=!0,g+=j,ue==="chin"||ue==="cheek"?p+=j:p=0,s.bond=ht(100,s.bond+j*(.5+I*15)*ie),Math.floor(s.bond)>le)){le=Math.floor(s.bond);try{localStorage.setItem(e,le.toFixed(0))}catch{}}s.zone=ue;const xe=Ve(0,ie),Y=j*(s.time-f<.26?1:.12);s.pleasure=on(s.pleasure+xe*Y*.85),J=Ve(0,J+($?I*1.8:-j*.38)),J>.33&&s.time-se>1.2&&(se=s.time,J=0,s.annoy=on(s.annoy+.21)),s.annoy=on(s.annoy+Y*(-ht(0,ie)*.81+(P>6?.12:0))-.16*xe*j),s.annoy>.78&&s.mode!=="walk"&&(B("walk",s.pos.clone().multiplyScalar(-.6).add(qe(-Math.sign(ne.x||1)*1.63,0,.45)),"sit"),se=s.time),$e(ne.x)>.078&&(O=Math.sign(ne.x)),x=ne.clone()}function U(fe,j=0){const ne=$e(s.yawRate),ue=Ve(0,$e(fe)-j*ne);return F(1.65,.16,ue)*(1-.7*F(.46,1.74,ne-j*3))}function he(fe,j,ne,ue){return ht(j+ne*F(.54,2.47,$e(fe)),$e(fe)*ue)}function pe(fe,j){return F(3.38,2.76,Ve($e(s.pos.x),$e(s.pos.z)))*F(.45,1.39,$e(j))*$e(fe)*.12}function ge(fe,j,ne,ue=0){const I=s.time+=fe;L=j,s.contact&&(u=I);const P=I-u,$=P<.1,ie=s.zone==="cheek"||s.zone==="ears"||s.zone==="chin",xe=P<.24&&o.preferences[s.zone]>0,Y=F(.33,.06,I-f),we=g>.48&&xe,Me=(Ie,ke,Be)=>s[Ie]=ir(s[Ie],ke,Be,fe);s.contact&&s.mode==="nap"&&f>H&&Y>0&&m>.84&&B("lie"),P<.48&&s.mode!=="walk"&&s.mode!=="stretch"&&(r=Ve(r,I+6)),I>=r&&s.mode!=="walk"&&(!s.resident||s.mode==="stretch")&&(s.mode==="stretch"?B(V):s.mode==="lie"?B(Math.random()>.55?"nap":"stretch",null,"walk"):s.mode==="nap"?B("stretch",null,"walk"):s.mode==="sit"?B(Math.random()<.6?"lie":"walk",null,"lie"):s.mode==="stand"&&B(Math.random()<.54?"sit":"walk",null,"sit"));const De=I-H;ve.bow(fe);const Se=s.motion,Pe=!s.toy&&!D&&s.mode!=="stretch"&&s.mode!=="nap"&&s.sleep<.2;(!Pe||ue>.03||s.walk>.12)&&(_=1/0),I>=_&&(y=_,_=1/0);const Re=(I-y)/.531;s.lick=Re>0&&Re<1?Re:0,s.jaw=Ve(ue,.49*F(0,.237,Re)*F(1,.754,Re));const Oe=I-(s.look?.time??-10),Te=Pe&&Oe<1.14&&P>.32?N.locate(s.look.p,ne):null,de=Te&&$e(Te.yaw)<1.47&&s.look.time>u+.16;C&&($||de||I>=C.until)&&(C=null);const Xe=Pe&&!C&&De>.8&&I>M&&P>.65&&!de,K=N.notice(j,ne,Xe,I-ee<2.47,fe),ze=I<M&&!de&&P>.63,Le=ze?F(0,.62,M-I):E,Ue=de?F(.83,.37,Te.range)*F(.08,.49,Oe)*F(1.12,.68,Oe):0;ve.body(fe,K.interest-(de?.57*Te.yaw*Ue:0),K.inspect+(de?.52*F(-.14,.47,Te.pitch)*Ue:0),Le),Me("sleep",s.mode==="nap"?F(.95,2.8,De):0,s.mode==="nap"?2.6:5);let{yaw:Ce,pitch:be}=K.aim,Fe=(Pe||I-ee<2.47)&&!ze&&!C?K.aim.range:0,He=null;ze&&(Ce=it(Ce,v*.09,Le),be=it(be,.49,Le));let Qe=0,nt=0,ut=0;const Lt=ve.folded();if(Se.bearing=Se.turnOut=0,D){let Ie=D.clone().sub(s.pos),ke=Ie.length();const Be=co(Math.atan2(Ie.x,Ie.z)-s.heading);if(ke<.09)B(z),I-ee>3&&s.mode!=="sit"&&s.annoy<.32&&(M=I+Wt(.83,1.36));else{Se.bearing=Be,Se.turnOut=F(.07,.377,$e(Be))*F(1.93,1.41,$e(v))*(1-S/.51);const Ne=F(it(.38,.175,Se.turnOut),.04,Lt)*F(.18,.52,De+S);nt=Math.sign(Be)*he(Be,1.59,.63,3.59)*Ne;const Ye=ht(1.61*T*(s.stride??1),ke*3.75),Ze=F(.2,.89,ke)*pe(nt,Be);if(Qe=Ye*U(Be)*Ne+Ze,ut=Ye*U(Be,.244)*F(.057,.403,De+S)*F(.48,.07,Lt)+Ze,I-ee>2.47)E=F(1.8,.33,ke)*F(.85,.26,$e(Be)),Ce=Be*.87+.09*v*E,be=.223+.26*E+.073*F(.81,.12,De);else{const et=I-ee,gt=F(.76,1.09,et)*F(1.87,1.33,et)*Ne*F(.075,.325,ke)*F(1.65,.31,$e(Be));be=it(be,.34+.1*F(1.63,.41,ke),gt*.77),Ce=it(Ce,Be*.84-.109*Se.restSide,gt*.75)}}}const Je=s.toy||C?.ball;if(Je){const Ie=Je.clone().sub(s.pos),ke=Qn(Ie.x,Ie.z),Be=co(Math.atan2(Ie.x,Ie.z)-s.heading);if(s.toy){const Ze=s.hunt,et=Ze.drive*F(.48,.06,Lt)*(1-F(.05,.42,s.swat)),lt=Be-Ze.line*F(2.02,1.09,ke);if(nt=Math.sign(lt)*he(lt,1.65,.71,3.81)*et*F(.044,.29,$e(lt)),ke<Ze.reach-.05||ke>Ze.reach+.024){const gt=ht(Ze.speed,Ve(-.57,(ke-Ze.reach)*(4.1+2.61*Ze.chase)))*et,dt=F(Ze.reach+.081,Ze.reach+.71,ke)*pe(nt,lt);Qe=gt*U(lt)+dt,ut=gt*U(lt,.244)+dt}(!Ze.watch||s.swat>.07)&&(X=1)}const Ne=N.locate(Je,ne),Ye=F(1.72,.74,$e(Be));Ce=it(Be*.65,Ne.yaw,Ye),be=it(.39,ya(Ne),Ye),Ye>.65&&(He=Ne)}if((C||s.mode==="nap")&&Se.frontPads){const Ie=C?s.strikeSide:-Se.restSide,ke=C?.55:.71,Be=Se.frontPads[Ie>0?1:0],Ne=qe(Be.x+ke*We(s.heading),.05,Be.z+ke*pt(s.heading));if(C){const Ye=F(.088,.429,De);Ne.lerp(C.ball,1-Ye*.53),K.person&&Ne.lerp(j,F(.229,0,C.until-I)),He=N.locate(Ne,ne),Ce=He.yaw,be=ya(He)}else{const Ye=F(.36,1.41,De),Ze=N.locate(Ne,ne);Ce=it(Ce,Ze.yaw,Ye*.73),be=it(be,ya(Ze),Ye*.8),Fe=it(K.aim.range||0,Ze.range,Ye)}}if(Se.bowTurn&&(nt=Se.bowTurn,Qe=.162*$e(nt)),Se.lineUp&&(Ce=it(Ce,Se.leadYaw,Se.lineUp),be=it(be,.46,Se.lineUp)),Se.backStep&&(Qe=Se.backStep,Ce=0,be=.38),s.meet){const Ie=co(s.meet.heading-s.heading),ke=F(.46,.05,Lt);Se.bearing=Ie,Se.turnOut=F(.12,.68,$e(Ie)),nt=Ve(-3.3,ht(3.3,Ie*4.8))*ke,Qe=s.meet.speed*ke*F(1.16,.22,$e(Ie)),ut=0}if(s.targetStep=ut||Qe,!s.toy&&Se.runOut&&(nt*=F(.52,.025,Se.runOut)),s.perchTurn!=null?(s.yawRate=s.perchTurn,s.perchTurn=null):Me("yawRate",nt,12),s.heading=co(s.heading+s.yawRate*fe),Se.backStep)s.step=Se.backStep;else{const Ie=s.hunt?.chase||0;Me("step",Qe,Qe<s.step?14+3*Ie:6.4+6*Ie)}s.pos.x+=We(s.heading)*s.step*fe,s.pos.z+=pt(s.heading)*s.step*fe,Se.backStep&&(s.pos.x=Ve(-t,ht(t,s.pos.x)),s.pos.z=Ve(-t,ht(t,s.pos.z))),s.pace=.938+.587*on($e(s.step)/1.7)+.122*on($e(s.yawRate))+.027*We(I*2.9),Me("walk",on($e(s.step)*2+$e(s.yawRate)*.63),9),ve.stepCycle(fe),s.phase=Se.cycle,i.rotation.y=s.heading,i.position.x=s.pos.x,i.position.z=s.pos.z,s.pleasure=Ve(0,s.pleasure-fe*($?.04:.119)),s.annoy=Ve(0,s.annoy-fe*($?.02:.136)),X=Ve(0,X-fe*.67);const kt=F(1.12,.41,I-se);Me("alert",Ve(X,kt,s.annoy),9),de&&(Ce=Te.yaw,be=it(Te.pitch,ya(Te),F(.185,.29,Te.range)),He=Te);const Zt=K.cue||w||(s.toy||D)&&De<=fe+1e-5;G(fe,Zt,co(Ce-s.yaw),$,O,X,kt),w=!1,Zt&&(c=I);const Gt=F(1.32,.197,I-c),Nt=s.hunt?s.hunt.watch?.58:.8+.2*s.hunt.wind:0,mn=de?.44+.41*Ue:K.active?.24:0,un=Ve(Gt,mn,Nt,$e(Se.interest)*.69,s.alert);Me("attention",un*(1-s.sleep),un>s.attention?18:3.4),I>a+l&&(a=I+Wt(2.1,5.8),b=Xe&&K.person&&(s.lie>.7||s.pleasure>.44)&&Math.random()<.47,l=b?Wt(.98,1.52):Wt(.369,.462));const xt=Nt||s.walk>.41||s.alert>.48||s.sleep>.47||Gt>.53;xt&&b&&I>=a&&(s.soften=s.blink,b=!1,l=.398,a=I+1.62),xt&&I-a<fe&&(a=Ve(a,I+.72));const Qt=(I-a)/l,xn=b?.4*F(0,.18,Qt)*F(.49,.238,Qt)+F(.27,.49,Qt)*F(1,.643,Qt):F(0,.234,Qt)*F(1,.552,Qt),Ct=I-d,Mn=ie&&g>.36&&s.annoy<.22?F(.26,.82,Ct)*F(1.62,.95,Ct)*F(.72,.19,P):0,en=ie&&xe?F(.08,.62,m)*F(1.22,.66,m):0,rt=ie?on((xe?.19+Y*.41:0)+Mn*.77+en*.43):0;Me("nudge",rt,6),Me("lean",rt*O*(s.zone==="chin"?.22:1),8),Me("chin",s.zone==="chin"?F(.84,.34,P):.18*rt+.54*en+.37*Mn,7),Me("lift",xe&&s.zone==="rump"?(.55+.45*Y)*(1-s.lie-s.sit):0,5.6),ve.knead(fe,xe&&Y>.14,we&&kt<.1),Me("purr",h?(.85+.15*s.bond/100)*s.pleasure*(1-s.annoy)*(1-kt):0,2.4);const qn=(1-s.sleep)*(.039*s.sit+s.lie*(.096+.027*We(.94*I)-.016*s.breath))*(1-.88*s.attention),jn=F(.5,.087,s.attention)*F(.23,.91,De)*(.062*s.sit+.087*s.lie)*F(1.27,3.6,I-c),Cn=F(.83,.18,P),k=.29*F(.09,.43,Re)*F(.91,.5,Re)+.157*s.pleasure+rt*.87+(we?.18:0)+qn+.22*s.pleasure*Cn+jn,ye=s.mode==="nap"?Ve(s.sleep,F(.89,2.42,De)):s.sleep,Ee=Ve(ye,on(Ve(k,Se.squint*1.03))*(1-s.alert)*(1-.75*s.walk));Me("soften",Ee,Ee>s.soften?14:xt?16:8.4),s.blink=s.soften+(1-s.soften)*xn,A+=fe*(1+.41*s.walk+.22*s.alert)/R,A>=1&&(A-=1,R=Wt(2.59,3.22)),s.breath=2*F(0,.39,A)*F(.954,.39,A)-1+s.purr*.06*We(I*42);const Ae=s.hunt?(s.strikeSide||0)*(.65*s.hunt.wind-.47*s.hunt.stroke):0;s.tailFlick=.53*kt*We(I*13)+.68*s.annoy*We(I*8)+Ae+Se.tip*(1-.87*s.sleep);const _e=F(.62,.11,P);if(_e>0){let Ie=Q,ke=q;if(ie){const Be=s.zone==="ears",Ne=s.zone==="chin";Ie-=O*(Ne?.051:Be?.18:.19+.24*en+.13*Mn),ke+=Be?.157:Ne?-.125:-.097*rt}else if(s.zone==="chest"){const Be=F(.092,.67,m);ke-=Be*(.089+.048*Y),Ie*=1-.31*Be}else s.zone==="paws"?(Ie=O*.36,ke=.68):(Ie=it(Q,O*1.19,s.zone==="back"?.36:.78),ke=it(q,.22,.51));Ce=it(Ce,Ie,_e),be=it(be,ke,_e)}if(kt>.2&&(Ce=O*.96,be=.1),Ce=it(Ce,.11*Se.tilt,Se.reach),be=it(be,.28-.146*Se.forward-.072*Se.brace,Se.bow),(_e>.12||kt>.2||Se.bow>.1||Se.lineUp>.1)&&(He=null,Fe=0),s.meet){const Ie=s.meet;if(Ce=Ie.yaw,be=Ie.pitch,He=null,Fe=0,s.blink=Ve(s.blink,Ie.blink||0),s.lick=Ie.lick||0,Ie.lick&&(s.jaw=Ve(s.jaw,.48*F(.03,.28,Ie.lick)*F(.95,.61,Ie.lick))),s.tailFlick+=Ie.flick||0,Ie.fold)for(const ke of s.ears)ke.fold=Ve(ke.fold,Ie.fold)}N.turn(fe,Ce,be,K.hold,Fe,He,Je),ce(fe,Ue),s.label=s.annoy>.55?"Needs a little space":kt>.25?"On alert":s.toy?s.hunt.watch?"Watching the yarn":s.hunt.stroke>.91?"Got it!":s.walk>.5?"Chasing the yarn":"Ready to pounce":s.mode==="walk"?"Exploring":s.sleep>.71?"Fast asleep":s.mode==="stretch"?"Big stretch":Mn>.23?"Asking for more":s.lift>.29?"Arching her back":s.chin>.54?"Chin scratches":s.knead>.45?"Making biscuits":s.purr>.25?"Purring":s.mode==="nap"?"Drifting off":s.mode==="lie"?"Lounging":s.mode==="sit"?"Sitting pretty":K.active?"Listening":"Taking it all in"}return Object.assign(s,{mode:"lie",lie:1,yaw:.93,pitch:-.269,roll:.045}),s.motion.listen=s.yaw,{s,tick:ge,act:B,call:Z,touch:W}}const D_='<a href="./credits/">Credits</a>',z_={play:"M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM4 6q7 3 8 12M6 4q7 3 9 12M5 14l4-4M12 8l4-4m-2 7 4-4M10 18q3 4 7 2t5 0",call:"M4 11c1-4 3-5 6-5l3-3 1 4q3 1 3 4l3 1-2 3h-4l-3 6H5V11zm14-5 2-2m0 5 2-1",walk:"M7 9c-3 0-4-7-1-7s4 7 1 7zm10 5c3 0 4-7 1-7s-4 7-1 7zM6 12h3v3H6zm9 5h3v3h-3z",sit:"M8 19h9v-8l-4-3-1-5-3 3-5-1 1 6c3 1 3 4 3 8Zm4 0v-5m5 5c6 2 5-5 3-6",lie:"M3 18h17c3-6-2-9-8-7L9 8 5 9 2 7l1 8 5 1 2-2m0 4h8",stretch:"m2 18 6-1 5-10c2-3 5-1 6 2l1 9h-4l-2-5-5 5H2Zm17-9q4-2 2-5M5 14l-2-3 5 1",nap:"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM14 5h6l-6 6h6",focus:"M2 8V3h6m8 0h6v5m0 8v5h-6m-8 0H2v-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",mute:"M4 9h4l5-4v14l-5-4H4zm13 1 5 5m0-5-5 5",audio:"M3 9h4l5-4v14l-5-4H3zm13 0q3 3 0 6m3-9q6 6 0 12",help:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14m0 3v.2"},Lf=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+z_[i]+'"/></svg>';function ob(i,e,t,n,o){const s=f=>document.getElementById(f);function r(f,d,m,g){let x=document.createElement("button");return x.innerHTML=Lf(d)+(f==="actions"?"<span>"+m+"</span>":""),x.title=m,x.setAttribute("aria-label",m),x.onclick=()=>g(x),x.id=d,s(f).append(x),x}let a=s("guide");a.innerHTML="<strong>In the sunroom</strong>"+[["Stroke Maddie","Move over her fur"],["Orbit","Drag the room"],["Zoom","Scroll or pinch"],["Walk around","W A S D"],["Pan","Right-drag"],["Move up or down","E / Q"],["Send her over","Double-tap the rug"],["Find Maddie","Space"]].map(([f,d])=>"<div>"+f+"<kbd>"+d+"</kbd></div>").join("")+'<a href="./">Back to the house</a>'+D_,i.robot||r("options","focus","Find Maddie",e);const l=r("options","audio","Sound",()=>{n.toggle(),h()});let c;function h(){c=n.on,l.innerHTML=Lf(c?"audio":"mute"),l.title=c?"Mute sound":"Turn on sound",l.setAttribute("aria-label",l.title)}if(h(),r("options","help","Controls",f=>{a.hidden=!a.hidden,f.setAttribute("aria-pressed",!a.hidden)}),document.addEventListener("pointerdown",f=>{f.target.closest("#guide,#help")||(a.hidden=!0,s("help").setAttribute("aria-pressed",!1))}),r("actions","call","Call",()=>{t(),n.reply(i.s)}),r("actions","play",i.robot?"Send toy":"Play",o),i.robot)r("actions","focus","Follow",e);else for(let[f,d]of Object.entries({walk:"Walk",sit:"Sit",lie:"Lie down",stretch:"Stretch",nap:"Nap"}))r("actions",f,d,()=>{i.act(i.s.mode===f?"stand":f),e(!1)});let u="";return()=>{c!==n.on&&h();const f=i.s;if(f.label!==s("state").textContent&&(s("state").textContent=f.label),!i.robot&&f.mode!==u){for(const d of s("actions").children)d.setAttribute("aria-pressed",d.id===f.mode);u=f.mode}}}function rb(i){let e;const t="juniper-v3-sound";let n=!0;try{n=localStorage.getItem(t)!=="off"}catch{}let o,s,r,a,l,c,h,u=-20;const f={},d=["purr","greeting","fur1","fur2","fur3","paw1","paw2","paw3","tap","roll"];let m,g,x,p=0,_=-1,y=-1,b=-1,T=0,w=!1,A=-1;const R=new Map;let M=1,v=0;const S=new Float32Array(4);function E(J,ee){const le=o.currentTime;ee.gain.setTargetAtTime(0,le,.009),J.stop(le+.05)}function C(){m&&(E(m.voice,m.amp),m=null)}function L(J,ee,le,Q,q,re){const ce=J.contact?.rest;if(ce&&x?p+=Math.min(.1,ce.distanceTo(x)):p=0,x=ce,p>.032&&J.time-_>.31){const N=Math.min(1,p*4.2);M=(M+1+ +(Math.random()<.5))%3,se("fur"+(M+1),Q*(.13+.07*N),0,.88+.3*N),_=J.time,p=0}for(let N=0;N<4;N++){const G=ee[N],B=G.foot.pos.y-G.foot.p.y;if(S[N]=Math.max(S[N],B),S[N]>.044&&B<.012){const Z=Math.min(1,S[N]/.146)*(G.fore?1:.64);if(S[N]=0,J.time-y<.08)continue;v=(v+1+ +(Math.random()<.5))%3,se("paw"+(v+1),Q*(.008+Z*(.014+.029*Math.min(1,Math.abs(J.step)))),0,.9+Math.random()*.21),y=J.time}}if(w&&J.mode!=="play")for(const[N,{name:G,amp:B}]of R)G==="tap"&&E(N,B);w=J.mode==="play",b!==le.tap&&(b=le.tap,C(),w&&b>=re&&se("tap",q*(.038+.094*le.force),0,.81+le.force*.14+.17*Math.random()));const ve=w?le.rolling:0;if(ve<.035){C();return}if(ve>.04&&!m&&g){const N=o.createBufferSource(),G=o.createGain();N.buffer=g,N.connect(G),G.gain.value=0,G.connect(l),N.onended=()=>{N.disconnect(),G.disconnect()},m={voice:N,amp:G,rate:.91+.17*Math.random()},N.start()}if(m){const N=o.currentTime,G=Math.min(1,ve*.62);m.voice.playbackRate.setTargetAtTime(m.rate*(.74+G*.42),N,.06),m.amp.gain.setTargetAtTime(q*.047*G,N,.034)}}const D=d.map(J=>fetch("/cat-home-simulator/assets/sound/"+J+".wav").then(ee=>{if(!ee.ok)throw Error("Missing recording "+J);return ee.arrayBuffer()}).catch(ee=>(console.error(ee),null)));function z(){o=new AudioContext,s=o.createGain(),s.gain.value=0,s.connect(o.destination),r=o.createStereoPanner(),r.connect(s),l=o.createStereoPanner();const J=o.createBiquadFilter();J.type="lowpass",J.frequency.value=2750,J.Q.value=-3,l.connect(J),J.connect(s),a=o.createBiquadFilter(),a.type="lowpass",a.frequency.value=1640,a.Q.value=-3,a.connect(r),d.forEach((ee,le)=>{f[ee]=D[le].then(Q=>Q&&o.decodeAudioData(Q))}),i&&(e=i({ctx:o,bus:s,audio:f,note:se,fade:E})),f.purr.then(ee=>{h=ee}).catch(console.error),f.roll.then(ee=>{g=ee}).catch(console.error),X(),o.addEventListener("statechange",()=>{o.state==="running"&&X()})}function H(){c&&(E(c.voice,c.amp),c=null)}function V(J,ee){const le=o.currentTime;if(ee<.002){if(!c)return;if(ee=0,le-c.last>.86){H();return}}if(!c){if(!h)return;const Q=o.createBufferSource(),q=o.createGain();Q.buffer=h,Q.loop=!0,q.gain.value=0,Q.connect(q),q.connect(r),Q.onended=()=>{Q.disconnect(),q.disconnect()},Q.start(0,J%h.duration),c={voice:Q,amp:q,last:le,level:0}}ee>0&&(c.last=le),Math.abs(ee-c.level)>5e-4&&(c.amp.gain.setTargetAtTime(ee,le,.12),c.level=ee)}function X(){if(!o)return;const J=o.currentTime,ee=n&&!document.hidden;if(s.gain.setTargetAtTime(ee?1:0,J,.018),!ee){T++,A=-1,e?.reset(),H(),C();for(const[le,{amp:Q}]of R)E(le,Q);R.clear(),x=null,S.fill(0)}}function O(){!n||document.hidden||(o||z(),o.state!=="running"&&o.resume().catch(console.error))}function se(J,ee,le=0,Q=1,q,re){if(!o||!f[J])return;const ce=o.currentTime+le,ve=T;f[J].then(N=>{if(!N||!n||document.hidden||ve!==T||o.currentTime-ce>.6||!q&&J==="tap"&&!w)return;if(!q&&(J==="tap"||J==="greeting")){for(const W of R.values())if(W.name===J)return}const G=o.createBufferSource(),B=o.createGain();G.buffer=N,G.playbackRate.value=Q,B.gain.value=ee,G.connect(B),B.connect(q??(J==="tap"?l:J.startsWith("paw")?a:r)),R.set(G,{amp:B,name:J}),G.onended=()=>{R.delete(G),G.disconnect(),B.disconnect()};const Z=Math.max(ce,o.currentTime);G.start(Z),re?.(Z),!q&&J==="greeting"&&(A=Z)}).catch(console.error)}for(const J of["pointerdown","touchend","keydown","click"])window.addEventListener(J,ee=>{ee.target.closest?.("#audio")||O()},!0);return document.addEventListener("visibilitychange",()=>{!document.hidden&&o&&O(),X()}),n&&z(),{get on(){return n},get audible(){return n&&o?.state==="running"},get jaw(){if(A<0||!n||!o||o.state!=="running")return 0;const J=o.currentTime-A;if(J<-.054||J>.359)return 0;const ee=Math.min(1,(J+.054)/.178,(.359-J)/.235);return ee*ee*(3-2*ee)},toggle(){n=!n;try{localStorage.setItem(t,n?"on":"off")}catch{}n&&(O(),i||se("greeting",.54,.045)),X()},reply(J){if(!(!n||document.hidden||J.annoy>.42)){if(e)return e.reply(J);J.time-u<8||(u=J.time,se("greeting",.54,.18))}},updateRoom(){n&&!document.hidden&&o?.state==="running"&&e?.update()},update(J,ee,le,Q,q,re){if(!o||!n||document.hidden)return;const ce=o.currentTime,ve=Math.max(1,-ee.z),N=Math.max(1,-q.z);o.state==="running"&&L(J,le,Q,Math.min(1,3.9/ve),Math.min(1,3.9/N),re),l.pan.setTargetAtTime(Math.max(-.78,Math.min(.78,q.x*1.55/N)),ce,.045);const G=J.contact&&J.traits.preferences[J.zone]>0?Math.min(.4,.22+J.pleasure*.4):0,B=J.mode==="nap"?.135*J.sleep:0,Z=Math.min(.94,.87*J.purr+G+B)*Math.min(1,3.9/ve);J.mode==="play"?H():o.state==="running"&&V(J.time,Z);const W=Math.max(-.72,Math.min(.72,ee.x/ve*1.4));r.pan.setTargetAtTime(W,ce,.08)}}}export{Jm as $,Ni as A,Ft as B,ft as C,dn as D,bi as E,St as F,bs as G,pn as H,Kd as I,Ha as J,Ga as K,Fn as L,Jt as M,Xt as N,wi as O,Co as P,Mi as Q,Xn as R,Rr as S,N_ as T,Yf as U,te as V,hn as W,Rh as X,it as Y,vh as Z,Jc as _,Mh as a,rn as a$,Ht as a0,Fi as a1,vo as a2,Dt as a3,tb as a4,sl as a5,s0 as a6,nb as a7,wh as a8,b0 as a9,X_ as aA,Eu as aB,m0 as aC,iy as aD,$l as aE,Qi as aF,es as aG,Oh as aH,g0 as aI,j_ as aJ,_s as aK,ry as aL,cs as aM,q_ as aN,sy as aO,_0 as aP,cm as aQ,_h as aR,r0 as aS,F_ as aT,v0 as aU,oy as aV,fh as aW,Y_ as aX,Bt as aY,qp as aZ,x0 as a_,$e as aa,i0 as ab,h0 as ac,y0 as ad,Es as ae,sd as af,Ro as ag,At as ah,ib as ai,Xm as aj,k_ as ak,Km as al,K_ as am,Z_ as an,Rn as ao,Si as ap,V_ as aq,fd as ar,zd as as,H_ as at,W_ as au,sb as av,eb as aw,rb as ax,ob as ay,c1 as az,ui as b,Nv as b0,G_ as b1,Wn as b2,Za as b3,xh as b4,Hy as b5,yy as b6,Ry as b7,Ph as b8,Dy as b9,zy as ba,Lh as bb,Ay as bc,ed as bd,Q0 as be,yn as bf,$_ as bg,In as bh,av as bi,Ti as bj,Jf as bk,Zf as bl,hy as bm,Hm as bn,D_ as bo,Vt as c,ot as d,Eo as e,Bs as f,as as g,qe as h,on as i,We as j,Kn as k,_n as l,Ve as m,ht as n,pt as o,Jn as p,J_ as q,B_ as r,F as s,Fs as t,U_ as u,O_ as v,Q_ as w,Ge as x,Ao as y,zs as z};
