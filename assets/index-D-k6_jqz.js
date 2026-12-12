(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,ee=33778,F=33779,te=35840,I=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,L=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,R=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,z=2301,je=2302,Me=2303,Ne=2400,B=2401,Pe=2402,V=3200,Fe=`srgb`,Ie=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=35048,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in qe||(qe[t]=!0,H(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ct(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lt(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ut(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ft.copy(this).projectOnVector(e),this.sub(ft)}reflect(e){return this.sub(ft.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ft=new G,pt=new dt,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mt=new K,ht=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gt=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _t(){let e={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var vt=_t();function yt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xt,St=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xt===void 0&&(xt=Ge(`canvas`)),xt.width=e.width,xt.height=e.height;let t=xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yt(t[e]/255)*255):t[e]=yt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ct=0,wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tt(r[t].image)):e.push(Tt(r[t]))}else e=Tt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?St.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Et=0,Dt=new G,Ot=class e extends $e{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=rt(),this.name=``,this.source=new wt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dt).x}get height(){return this.source.getSize(Dt).y}get depth(){return this.source.getSize(Dt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=300,Ot.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},At=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ot({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},jt=class extends At{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mt=class extends Ot{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nt=class extends Ot{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Pt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ft.setFromMatrixColumn(e,0).length(),i=1/Ft.setFromMatrixColumn(e,1).length(),a=1/Ft.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lt,e,Rt)}lookAt(e,t,n){let r=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),zt.crossVectors(n,Vt),zt.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),zt.crossVectors(n,Vt)),zt.normalize(),Bt.crossVectors(Vt,zt),r[0]=zt.x,r[4]=Bt.x,r[8]=Vt.x,r[1]=zt.y,r[5]=Bt.y,r[9]=Vt.y,r[2]=zt.z,r[6]=Bt.z,r[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ft.set(r[0],r[1],r[2]).length(),o=Ft.set(r[4],r[5],r[6]).length(),s=Ft.set(r[8],r[9],r[10]).length();i<0&&(a=-a),It.copy(this);let c=1/a,l=1/o,u=1/s;return It.elements[0]*=c,It.elements[1]*=c,It.elements[2]*=c,It.elements[4]*=l,It.elements[5]*=l,It.elements[6]*=l,It.elements[8]*=u,It.elements[9]*=u,It.elements[10]*=u,t.setFromRotationMatrix(It),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ft=new G,It=new Pt,Lt=new G(0,0,0),Rt=new G(1,1,1),zt=new G,Bt=new G,Vt=new G,Ht=new Pt,Ut=new dt,Wt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ht.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ht,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ut.setFromEuler(this),this.setFromQuaternion(Ut,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER=`XYZ`;var Gt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Kt=0,qt=new G,Jt=new dt,Yt=new Pt,Xt=new G,Zt=new G,Qt=new G,$t=new dt,en=new G(1,0,0),tn=new G(0,1,0),nn=new G(0,0,1),rn={type:`added`},an={type:`removed`},on={type:`childadded`,child:null},sn={type:`childremoved`,child:null},cn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Wt,r=new dt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new K}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.multiply(Jt),this}rotateOnWorldAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.premultiply(Jt),this}rotateX(e){return this.rotateOnAxis(en,e)}rotateY(e){return this.rotateOnAxis(tn,e)}rotateZ(e){return this.rotateOnAxis(nn,e)}translateOnAxis(e,t){return qt.copy(e).applyQuaternion(this.quaternion),this.position.add(qt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(en,e)}translateY(e){return this.translateOnAxis(tn,e)}translateZ(e){return this.translateOnAxis(nn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xt.copy(e):Xt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yt.lookAt(Zt,Xt,this.up):Yt.lookAt(Xt,Zt,this.up),this.quaternion.setFromRotationMatrix(Yt),r&&(Yt.extractRotation(r.matrixWorld),Jt.setFromRotationMatrix(Yt),this.quaternion.premultiply(Jt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,e,Qt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,$t,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};cn.DEFAULT_UP=new G(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},un={type:`move`},dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pn={h:0,s:0,l:0},mn={h:0,s:0,l:0};function hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vt.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hn(i,r,e+1/3),this.g=hn(i,r,e),this.b=hn(i,r,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=fn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}copyLinearToSRGB(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return vt.workingToColorSpace(gn.copy(this),e),Math.round(it(gn.r*255,0,255))*65536+Math.round(it(gn.g*255,0,255))*256+Math.round(it(gn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,i=gn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Fe){vt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(mn);let n=ot(pn.h,mn.h,t),r=ot(pn.s,mn.s,t),i=ot(pn.l,mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new q;q.NAMES=fn;var _n=class extends cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vn=new G,yn=new G,bn=new G,xn=new G,Sn=new G,Cn=new G,wn=new G,Tn=new G,En=new G,Dn=new G,On=new kt,kn=new kt,An=new kt,jn=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vn.subVectors(e,t),r.cross(vn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vn.subVectors(r,t),yn.subVectors(n,t),bn.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(yn),s=vn.dot(bn),c=yn.dot(yn),l=yn.dot(bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xn)!==null&&xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xn.x),s.addScaledVector(a,xn.y),s.addScaledVector(o,xn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return On.setScalar(0),kn.setScalar(0),An.setScalar(0),On.fromBufferAttribute(e,t),kn.fromBufferAttribute(e,n),An.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(On,i.x),a.addScaledVector(kn,i.y),a.addScaledVector(An,i.z),a}static isFrontFacing(e,t,n,r){return vn.subVectors(n,t),yn.subVectors(e,t),vn.cross(yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),vn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Sn.subVectors(r,n),Cn.subVectors(i,n),Tn.subVectors(e,n);let s=Sn.dot(Tn),c=Cn.dot(Tn);if(s<=0&&c<=0)return t.copy(n);En.subVectors(e,r);let l=Sn.dot(En),u=Cn.dot(En);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Sn,a);Dn.subVectors(e,i);let f=Sn.dot(Dn),p=Cn.dot(Dn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Sn,a).addScaledVector(Cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Pn):Pn.fromBufferAttribute(r,t),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Fn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Fn.copy(e.boundingBox)),Fn.applyMatrix4(e.matrixWorld),this.union(Fn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hn),Un.subVectors(this.max,Hn),In.subVectors(e.a,Hn),Ln.subVectors(e.b,Hn),Rn.subVectors(e.c,Hn),zn.subVectors(Ln,In),Bn.subVectors(Rn,Ln),Vn.subVectors(In,Rn);let t=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-Vn.z,Vn.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,Vn.z,0,-Vn.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-Vn.y,Vn.x,0];return!Kn(t,In,Ln,Rn,Un)||(t=[1,0,0,0,1,0,0,0,1],!Kn(t,In,Ln,Rn,Un))?!1:(Wn.crossVectors(zn,Bn),t=[Wn.x,Wn.y,Wn.z],Kn(t,In,Ln,Rn,Un))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new G,new G,new G,new G,new G,new G,new G,new G],Pn=new G,Fn=new Mn,In=new G,Ln=new G,Rn=new G,zn=new G,Bn=new G,Vn=new G,Hn=new G,Un=new G,Wn=new G,Gn=new G;function Kn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Gn.fromArray(e,a);let o=i.x*Math.abs(Gn.x)+i.y*Math.abs(Gn.y)+i.z*Math.abs(Gn.z),s=t.dot(Gn),c=n.dot(Gn),l=r.dot(Gn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var qn=new G,Jn=new W,Yn=0,Xn=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix3(e),this.setXY(t,Jn.x,Jn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.array):Math.round(e*t)}},Zn=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qn=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$n=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},er=new Mn,tr=new G,nr=new G,rr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(nr)),this.expandByPoint(tr.copy(e.center).sub(nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ir=0,ar=new Pt,or=new cn,sr=new G,cr=new Mn,lr=new Mn,ur=new G,dr=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ue(e)?Qn:Zn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ar.makeRotationFromQuaternion(e),this.applyMatrix4(ar),this}rotateX(e){return ar.makeRotationX(e),this.applyMatrix4(ar),this}rotateY(e){return ar.makeRotationY(e),this.applyMatrix4(ar),this}rotateZ(e){return ar.makeRotationZ(e),this.applyMatrix4(ar),this}translate(e,t,n){return ar.makeTranslation(e,t,n),this.applyMatrix4(ar),this}scale(e,t,n){return ar.makeScale(e,t,n),this.applyMatrix4(ar),this}lookAt(e){return or.lookAt(e),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new $n(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,cr.min),this.boundingBox.expandByPoint(ur),ur.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(cr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(cr.min,lr.min),cr.expandByPoint(ur),ur.addVectors(cr.max,lr.max),cr.expandByPoint(ur)):(cr.expandByPoint(lr.min),cr.expandByPoint(lr.max))}cr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ur.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ur));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ur.fromBufferAttribute(a,t),o&&(sr.fromBufferAttribute(e,t),ur.add(sr)),r=Math.max(r,n.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ur.fromBufferAttribute(e,t),ur.normalize(),e.setXYZ(t,ur.x,ur.y,ur.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Xn(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Be,this.updateRanges=[],this.version=0,this.uuid=rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var mr=new G,hr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ct(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Je(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Je(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.data.array):Math.round(e*t)}},gr=new G,_r=new G,vr=new K,yr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gr.subVectors(n,t).cross(_r.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vr.getNormalMatrix(e),r=this.coplanarPoint(gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},br=0,xr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sr=class extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,wr=new G,Tr=new G,Er=new G,Dr=new W,Or=new W,kr=new Pt,Ar=new G,jr=new G,Mr=new G,Nr=new W,Pr=new W,Fr=new W,Ir=class extends cn{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type=`Sprite`,Cr===void 0){Cr=new dr;let e=new fr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute(`position`,new hr(e,3,0,!1)),Cr.setAttribute(`uv`,new hr(e,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Tr.setFromMatrixScale(this.matrixWorld),kr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Er.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Lr(Ar.set(-.5,-.5,0),Er,a,Tr,r,i),Lr(jr.set(.5,-.5,0),Er,a,Tr,r,i),Lr(Mr.set(.5,.5,0),Er,a,Tr,r,i),Nr.set(0,0),Pr.set(1,0),Fr.set(1,1);let o=e.ray.intersectTriangle(Ar,jr,Mr,!1,wr);if(o===null&&(Lr(jr.set(-.5,.5,0),Er,a,Tr,r,i),Pr.set(0,1),o=e.ray.intersectTriangle(Ar,Mr,jr,!1,wr),o===null))return;let s=e.ray.origin.distanceTo(wr);s<e.near||s>e.far||t.push({distance:s,point:wr.clone(),uv:jn.getInterpolation(wr,Ar,jr,Mr,Nr,Pr,Fr,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Lr(e,t,n,r,i,a){Dr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Or.copy(Dr):(Or.x=a*Dr.x-i*Dr.y,Or.y=i*Dr.x+a*Dr.y),e.copy(t),e.x+=Or.x,e.y+=Or.y,e.applyMatrix4(kr)}var Rr=new G,zr=new G,Br=new G,Vr=new G,Hr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zr.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=Vr.dot(this.direction),s=-Vr.dot(Br),c=Vr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zr).addScaledVector(Br,d),f}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);let n=Rr.dot(this.direction),r=Rr.dot(Rr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,I=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*re-ae*ne,L=te*ae-I*ie,se=ne*I-re*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=F*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wr=new Pt,Gr=new Hr,Kr=new rr,qr=new G,Jr=new G,Yr=new G,Xr=new G,Zr=new G,Qr=new G,$r=new G,ei=new G,ti=class extends cn{constructor(e=new dr,t=new Ur){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Qr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Zr.fromBufferAttribute(s,e),a?Qr.addScaledVector(Zr,r):Qr.addScaledVector(Zr.sub(t),r))}t.add(Qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Gr.copy(e.ray).recast(e.near),Kr.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Kr,qr)===null||Gr.origin.distanceToSquared(qr)>(e.far-e.near)**2)||(Wr.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(Wr),(n.boundingBox===null||Gr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ni(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ei.copy(s),ei.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ei);return l<n.near||l>n.far?null:{distance:l,point:ei.clone(),object:e}}function ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Jr),e.getVertexPosition(c,Yr),e.getVertexPosition(l,Xr);let u=ni(e,t,n,r,Jr,Yr,Xr,$r);if(u){let e=new G;jn.getBarycoord($r,Jr,Yr,Xr,e),i&&(u.uv=jn.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=jn.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=jn.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};jn.getNormal(Jr,Yr,Xr,t.normal),u.face=t,u.barycoord=e}return u}var ii=new kt,ai=new kt,oi=new kt,si=new kt,ci=new Pt,li=new G,ui=new rr,di=new Pt,fi=new Hr,pi=class extends ti{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new Pt,this.bindMatrixInverse=new Pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,li),this.boundingBox.expandByPoint(li)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,li),this.boundingSphere.expandByPoint(li)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(r),e.ray.intersectsSphere(ui)!==!1&&(di.copy(r).invert(),fi.copy(e.ray).applyMatrix4(di),(this.boundingBox===null||fi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ai.fromBufferAttribute(r.attributes.skinIndex,e),oi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ii.copy(t),t.set(0,0,0,0)):(ii.set(t.x,t.y,t.z,1),t.set(0,0,0)),ii.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=oi.getComponent(e);if(r!==0){let i=ai.getComponent(e);ci.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(si.copy(ii).applyMatrix4(ci),r)}}return t.isVector4&&(t.w=ii.w),t.applyMatrix4(this.bindMatrixInverse)}},mi=class extends cn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hi=class extends Ot{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=new Pt,_i=new Pt,vi=class e{constructor(e=[],t=[]){this.uuid=rt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Pt;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_i;gi.multiplyMatrices(i,t[r]),gi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new mi),this.bones.push(i),this.boneInverses.push(new Pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yi=class extends Xn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bi=new Pt,xi=new Pt,Si=[],Ci=new Mn,wi=new Pt,Ti=new ti,Ei=new rr,Di=class extends ti{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ci.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(Ci)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ei.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Ei)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ti.geometry=this.geometry,Ti.material=this.material,Ti.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ei.copy(this.boundingSphere),Ei.applyMatrix4(n),e.ray.intersectsSphere(Ei)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bi),xi.multiplyMatrices(n,bi),Ti.matrixWorld=xi,Ti.raycast(e,Si);for(let e=0,n=Si.length;e<n;e++){let n=Si[e];n.instanceId=i,n.object=this,t.push(n)}Si.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new rr,ki=new W(.5,.5),Ai=new G,ji=class{constructor(e=new yr,t=new yr,n=new yr,r=new yr,i=new yr,a=new yr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476+ki.distanceTo(e.center),Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ai.x=r.normal.x>0?e.max.x:e.min.x,Ai.y=r.normal.y>0?e.max.y:e.min.y,Ai.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ai)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=new Pt,Ni=class e{constructor(){this.coordinateSystem=He,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ji),n[e].setFromProjectionMatrix(Mi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ji),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Pi=class extends xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fi=new G,Ii=new G,Li=new Pt,Ri=new Hr,zi=new rr,Bi=new G,Vi=new G,Hi=class extends cn{constructor(e=new dr,t=new Pi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Fi.fromBufferAttribute(t,e-1),Ii.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Fi.distanceTo(Ii);e.setAttribute(`lineDistance`,new $n(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere),zi.applyMatrix4(r),zi.radius+=i,e.ray.intersectsSphere(zi)===!1)return;Li.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Li);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ui(this,e,Ri,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ui(this,e,Ri,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ui(this,e,Ri,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ui(this,e,Ri,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ui(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Fi.fromBufferAttribute(s,i),Ii.fromBufferAttribute(s,a),n.distanceSqToSegment(Fi,Ii,Bi,Vi)>r)return;Bi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Bi);if(!(c<t.near||c>t.far))return{distance:c,point:Vi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Wi=class extends Ot{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gi=class extends Ot{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ki=class extends Ot{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qi=class extends Ki{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ji=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yi=class e extends dr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new $n(c,3)),this.setAttribute(`normal`,new $n(l,3)),this.setAttribute(`uv`,new $n(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class e extends dr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new $n(a,3)),this.setAttribute(`normal`,new $n(o,3)),this.setAttribute(`uv`,new $n(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class e extends dr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new $n(u,3)),this.setAttribute(`normal`,new $n(d,3)),this.setAttribute(`uv`,new $n(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class e extends Zi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class e extends dr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new $n(i,3)),this.setAttribute(`normal`,new $n(i.slice(),3)),this.setAttribute(`uv`,new $n(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ea=class e extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ta=class e extends $i{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},na=class e extends dr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new $n(p,3)),this.setAttribute(`normal`,new $n(m,3)),this.setAttribute(`uv`,new $n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ra=class e extends dr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new $n(s,3)),this.setAttribute(`normal`,new $n(c,3)),this.setAttribute(`uv`,new $n(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class e extends dr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new $n(p,3)),this.setAttribute(`normal`,new $n(m,3)),this.setAttribute(`uv`,new $n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},aa=class e extends $i{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},oa=class e extends dr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new $n(c,3)),this.setAttribute(`normal`,new $n(l,3)),this.setAttribute(`uv`,new $n(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(la(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(la(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ca(e){let t={};for(let n=0;n<e.length;n++){let r=sa(e[n]);for(let e in r)t[e]=r[e]}return t}function la(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ua(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function da(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vt.workingColorSpace}var fa={clone:sa,merge:ca},pa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ma=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ha=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pa,this.fragmentShader=ma,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=ua(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ga=class extends ha{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_a=class extends xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},va=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=V,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ca=class extends Sa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case B:i=e,o=2*t-n;break;case Pe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case B:a=e,s=2*n-t;break;case Pe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wa=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ta=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends Sa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ka(n,t,g,y,r);i[p]=Da(x,o,_,b,m)}return i}};function Da(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Oa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ka(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Da(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Oa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Aa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xa(e.settings)&&(n.settings={inTangents:ba(e.settings.inTangents,Array),outTangents:ba(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case z:t=this.InterpolantFactoryMethodLinear;break;case je:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return z;case this.InterpolantFactoryMethodSmooth:return je;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xa(this.settings)&&(ja(this.settings.inTangents,e),ja(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xa(this.settings)&&(Ma(this.settings.inTangents,e),Ma(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ja(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ma(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Aa.prototype.ValueTypeName=``,Aa.prototype.TimeBufferType=Float32Array,Aa.prototype.ValueBufferType=Float32Array,Aa.prototype.DefaultInterpolation=z;var Na=class extends Aa{constructor(e,t,n){super(e,t,n)}};Na.prototype.ValueTypeName=`bool`,Na.prototype.ValueBufferType=Array,Na.prototype.DefaultInterpolation=Ae,Na.prototype.InterpolantFactoryMethodLinear=void 0,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName=`color`;var Fa=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName=`number`;var Ia=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},La=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName=`quaternion`,La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Aa{constructor(e,t,n){super(e,t,n)}};Ra.prototype.ValueTypeName=`string`,Ra.prototype.ValueBufferType=Array,Ra.prototype.DefaultInterpolation=Ae,Ra.prototype.InterpolantFactoryMethodLinear=void 0,Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Aa{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName=`vector`;var Ba=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Va=class extends Ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ha=new Pt,Ua=new G,Wa=new G,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ua.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ua),Wa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ha,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ka=new G,qa=new dt,Ja=new G,Ya=class extends cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,qa,Ja),Ja.x===1&&Ja.y===1&&Ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,qa,Ja.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ka,qa,Ja),Ja.x===1&&Ja.y===1&&Ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,qa,Ja.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xa=new G,Za=new W,Qa=new W,$a=class extends Ya{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z)}getViewSize(e,t){return this.getViewBounds(e,Za,Qa),t.subVectors(Qa,Za)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=class extends Ya{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},to=class extends Ga{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new to}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ro=-90,io=1,ao=class extends cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $a(ro,io,e,t);r.layers=this.layers,this.add(r);let i=new $a(ro,io,e,t);i.layers=this.layers,this.add(i);let a=new $a(ro,io,e,t);a.layers=this.layers,this.add(a);let o=new $a(ro,io,e,t);o.layers=this.layers,this.add(o);let s=new $a(ro,io,e,t);s.layers=this.layers,this.add(s);let c=new $a(ro,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oo=class extends $a{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},so=`\\[\\]\\.:\\/`,co=RegExp(`[\\[\\]\\.:\\/]`,`g`),lo=`[^\\[\\]\\.:\\/]`,uo=`[^`+so.replace(`\\.`,``)+`]`,fo=`((?:WC+[\\/:])*)`.replace(`WC`,lo),po=`(WCOD+)?`.replace(`WCOD`,uo),mo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lo),ho=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lo),go=RegExp(`^`+fo+po+mo+ho+`$`),_o=[`material`,`materials`,`bones`,`map`],vo=class{constructor(e,t,n){let r=n||yo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(co,``)}static parseTrackName(e){let t=go.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_o.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yo.Composite=vo,yo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yo.prototype.GetterByBindingType=[yo.prototype._getValue_direct,yo.prototype._getValue_array,yo.prototype._getValue_arrayElement,yo.prototype._getValue_toArray],yo.prototype.SetterByBindingTypeAndVersioning=[[yo.prototype._setValue_direct,yo.prototype._setValue_direct_setNeedsUpdate,yo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_array,yo.prototype._setValue_array_setNeedsUpdate,yo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_arrayElement,yo.prototype._setValue_arrayElement_setNeedsUpdate,yo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_fromArray,yo.prototype._setValue_fromArray_setNeedsUpdate,yo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bo=new Pt,xo=class{constructor(e,t,n=0,r=1/0){this.ray=new Hr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bo),this}intersectObject(e,t=!0,n=[]){return Co(e,this,n,t),n.sort(So),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Co(e[r],this,n,t);return n.sort(So),n}};function So(e,t){return e.distance-t.distance}function Co(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Co(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function wo(e,t,n,r){let i=To(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case re:return Math.max(e,16)*Math.max(t,8)/4;case te:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case L:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function To(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Eo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Do(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Oo={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},ko={basic:{uniforms:ca([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Oo.meshbasic_vert,fragmentShader:Oo.meshbasic_frag},lambert:{uniforms:ca([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Oo.meshlambert_vert,fragmentShader:Oo.meshlambert_frag},phong:{uniforms:ca([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oo.meshphong_vert,fragmentShader:Oo.meshphong_frag},standard:{uniforms:ca([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oo.meshphysical_vert,fragmentShader:Oo.meshphysical_frag},toon:{uniforms:ca([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:Oo.meshtoon_vert,fragmentShader:Oo.meshtoon_frag},matcap:{uniforms:ca([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Oo.meshmatcap_vert,fragmentShader:Oo.meshmatcap_frag},points:{uniforms:ca([J.points,J.fog]),vertexShader:Oo.points_vert,fragmentShader:Oo.points_frag},dashed:{uniforms:ca([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oo.linedashed_vert,fragmentShader:Oo.linedashed_frag},depth:{uniforms:ca([J.common,J.displacementmap]),vertexShader:Oo.depth_vert,fragmentShader:Oo.depth_frag},normal:{uniforms:ca([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Oo.meshnormal_vert,fragmentShader:Oo.meshnormal_frag},sprite:{uniforms:ca([J.sprite,J.fog]),vertexShader:Oo.sprite_vert,fragmentShader:Oo.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oo.background_vert,fragmentShader:Oo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Oo.backgroundCube_vert,fragmentShader:Oo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oo.cube_vert,fragmentShader:Oo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oo.equirect_vert,fragmentShader:Oo.equirect_frag},distance:{uniforms:ca([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oo.distance_vert,fragmentShader:Oo.distance_frag},shadow:{uniforms:ca([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Oo.shadow_vert,fragmentShader:Oo.shadow_frag}};ko.physical={uniforms:ca([ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Oo.meshphysical_vert,fragmentShader:Oo.meshphysical_frag};var Ao={r:0,b:0,g:0},jo=new Pt,Mo=new K;Mo.set(-1,0,0,0,1,0,0,0,1);function No(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ti(new Yi(1,1,1),new ha({name:`BackgroundCubeMaterial`,uniforms:sa(ko.backgroundCube.uniforms),vertexShader:ko.backgroundCube.vertexShader,fragmentShader:ko.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mo),l.material.toneMapped=vt.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ti(new na(2,2),new ha({name:`BackgroundMaterial`,uniforms:sa(ko.background.uniforms),vertexShader:ko.background.vertexShader,fragmentShader:ko.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vt.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ao,da(e)),n.buffers.color.setClear(Ao.r,Ao.g,Ao.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Po(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Fo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Io(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Lo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ro=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yi(5,5,5),i=new ha({name:`CubemapFromEquirect`,uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ti(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},zo=256,Bo=3,Vo=20,Ho=256,Uo=16,Wo=3,Go=new G,Ko=new q,qo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ao(1,10,null),this._boxMesh=new ti(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Go}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ko));let h=new ao(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=es(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zo,st(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?zo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jo(e,!1,!1),n=Math.log2(e)-Bo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=es()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$o()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xo(),this._integrationMaterial=Zo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Uo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Wo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ho*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Jo(e,t,n){return new Ro(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Ie,depthBuffer:n})}function Yo(e,t,n){return new ha({name:e,uniforms:t,vertexShader:Oo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Xo(){return Yo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ho}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zo(){return Yo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qo(){return Yo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $o(){return Yo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function es(){return Yo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ts(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ro(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new qo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new qo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ns(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Qn:Zn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function is(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function as(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function os(e,t,n){let r=new WeakMap,i=new kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Mt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ss(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var cs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ls(e,t,n,r,i,a){let o=new jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dr;u.setAttribute(`position`,new $n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new $n([0,2,0,0,2,0],2));let d=new ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ti(u,d),p=new eo(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new jt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new jt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ki(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var us=new Ot,ds=new Ki(1,1),fs=new qi(1),ps=new Mt,ms=new Nt,hs=new Wi,gs=[],_s=[],vs=new Float32Array(16),ys=new Float32Array(9),bs=new Float32Array(4);function xs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gs[i];if(a===void 0&&(a=new Float32Array(i),gs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ss(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ws(e,t){let n=_s[t];n===void 0&&(n=new Int32Array(t),_s[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ts(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2fv(this.addr,t),Cs(n,t)}}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ss(n,t))return;e.uniform3fv(this.addr,t),Cs(n,t)}}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4fv(this.addr,t),Cs(n,t)}}function ks(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;bs.set(r),e.uniformMatrix2fv(this.addr,!1,bs),Cs(n,r)}}function As(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;ys.set(r),e.uniformMatrix3fv(this.addr,!1,ys),Cs(n,r)}}function js(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;vs.set(r),e.uniformMatrix4fv(this.addr,!1,vs),Cs(n,r)}}function Ms(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2iv(this.addr,t),Cs(n,t)}}function Ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ss(n,t))return;e.uniform3iv(this.addr,t),Cs(n,t)}}function Fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4iv(this.addr,t),Cs(n,t)}}function Is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2uiv(this.addr,t),Cs(n,t)}}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ss(n,t))return;e.uniform3uiv(this.addr,t),Cs(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4uiv(this.addr,t),Cs(n,t)}}function Bs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Vs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Bs(ds):us,n.setTexture2D(t||a,i)}function Hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ms,i)}function Us(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Bs(fs):hs,n.setTextureCube(t||a,i)}function Ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ps,i)}function Gs(e){switch(e){case 5126:return Ts;case 35664:return Es;case 35665:return Ds;case 35666:return Os;case 35674:return ks;case 35675:return As;case 35676:return js;case 5124:case 35670:return Ms;case 35667:case 35671:return Ns;case 35668:case 35672:return Ps;case 35669:case 35673:return Fs;case 5125:return Is;case 36294:return Ls;case 36295:return Rs;case 36296:return zs;case 35678:case 36198:case 36298:case 36306:case 35682:return Vs;case 35679:case 36299:case 36307:return Hs;case 35680:case 36300:case 36308:case 36293:return Us;case 36289:case 36303:case 36311:case 36292:return Ws}}function Ks(e,t){e.uniform1fv(this.addr,t)}function qs(e,t){let n=xs(t,this.size,2);e.uniform2fv(this.addr,n)}function Js(e,t){let n=xs(t,this.size,3);e.uniform3fv(this.addr,n)}function Ys(e,t){let n=xs(t,this.size,4);e.uniform4fv(this.addr,n)}function Xs(e,t){let n=xs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Zs(e,t){let n=xs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qs(e,t){let n=xs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $s(e,t){e.uniform1iv(this.addr,t)}function ec(e,t){e.uniform2iv(this.addr,t)}function tc(e,t){e.uniform3iv(this.addr,t)}function nc(e,t){e.uniform4iv(this.addr,t)}function rc(e,t){e.uniform1uiv(this.addr,t)}function ic(e,t){e.uniform2uiv(this.addr,t)}function ac(e,t){e.uniform3uiv(this.addr,t)}function oc(e,t){e.uniform4uiv(this.addr,t)}function sc(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Bs(ds):us;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cc(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ms,a[e])}function lc(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Bs(fs):hs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uc(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ps,a[e])}function dc(e){switch(e){case 5126:return Ks;case 35664:return qs;case 35665:return Js;case 35666:return Ys;case 35674:return Xs;case 35675:return Zs;case 35676:return Qs;case 5124:case 35670:return $s;case 35667:case 35671:return ec;case 35668:case 35672:return tc;case 35669:case 35673:return nc;case 5125:return rc;case 36294:return ic;case 36295:return ac;case 36296:return oc;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gs(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dc(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function gc(e,t){e.seq.push(t),e.map[t.id]=t}function _c(e,t,n){let r=e.name,i=r.length;for(hc.lastIndex=0;;){let a=hc.exec(r),o=hc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gc(n,l===void 0?new fc(s,e,t):new pc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mc(s),gc(n,e)),n=e}}}var vc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_c(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bc=37297,xc=0;function Sc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cc=new K;function wc(e){vt._getMatrix(Cc,vt.workingColorSpace,e);let t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(vt.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sc(e.getShaderSource(t),r)}return i}function Ec(e,t){let n=wc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Dc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Oc(e,t){let n=Dc[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var kc=new G;function Ac(){return vt.getLuminanceCoefficients(kc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${kc.x.toFixed(4)}, ${kc.y.toFixed(4)}, ${kc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function jc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Pc).join(`
`)}function Mc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Nc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Pc(e){return e!==``}function Fc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ic(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(e){return e.replace(Lc,zc)}function zc(e,t){let n=Oo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Rc(n)}var Bc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(e){return e.replace(Bc,Hc)}function Hc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Uc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Wc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Gc(e){return Wc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Kc={302:`ENVMAP_MODE_REFRACTION`};function qc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Kc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Jc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Yc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Jc[e.combine]||`ENVMAP_BLENDING_NONE`}function Xc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Gc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=qc(n),d=Yc(n),f=jc(n),p=Mc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Pc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Pc).join(`
`),g.length>0&&(g+=`
`)):(h=[Uc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Pc).join(`
`),g=[Uc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Oo.tonemapping_pars_fragment,n.toneMapping===0?``:Oc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Oo.colorspace_pars_fragment,Ec(`linearToOutputTexel`,n.outputColorSpace),Ac(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Pc).join(`
`)),o=Rc(o),o=Fc(o,n),o=Ic(o,n),s=Rc(s),s=Fc(s,n),s=Ic(s,n),o=Vc(o),s=Vc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yc(i,i.VERTEX_SHADER,v),x=yc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tc(i,b,`vertex`),n=Tc(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vc(i,m),w=Nc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Zc=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=Zc++,this.code=e,this.usedTimes=0}};function el(e){return e===1030||e===37490||e===36285}function tl(e,t,n,r,i,a){let o=new Gt,s=new Qc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ko[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,R=le&&!!i.clearcoatRoughnessMap,ye=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?B.length-1:null,envMapSize:te?B[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&el(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:R,diffuseRoughness:ue,diffuseRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&vt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&vt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ko[t];n=fa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Xc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function nl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function rl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function il(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function al(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||rl),r.length>1&&r.sort(t||il),i.length>1&&i.sort(t||il)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ol(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new al,e.set(t,[i])):n>=r.length?(i=new al,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function sl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function cl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ll=0;function ul(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dl(e){let t=new sl,n=cl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Pt,o=new Pt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ul);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ll++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function fl(e){let t=new dl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function pl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fl(e),t.set(n,[a])):r>=i.length?(a=new fl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ml=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gl=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],_l=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],vl=new Pt,yl=new G,bl=new G;function xl(e,t,n){let r=new ji,a=new W,o=new W,c=new kt,l=new va,u=new ya,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:ml,fragmentShader:hl}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new dr;y.setAttribute(`position`,new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ti(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new jt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ki(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Ro(a.x),p.map.depthTexture=new qi(a.x,h)):(p.map=new jt(a.x,a.y),p.map.depthTexture=new Ki(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yl.setFromMatrixPosition(d.matrixWorld),e.position.copy(yl),bl.copy(e.position),bl.add(gl[t]),e.up.copy(_l[t]),e.lookAt(bl),e.updateMatrixWorld(),n.makeTranslation(-yl.x,-yl.y,-yl.z),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new jt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sl(e,t){function n(){let t=!1,n=new kt,r=null,i=new kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new kt().fromArray(I),ie=new kt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function R(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:R,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:V,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:Fe}}function Cl(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ge(`canvas`)}function O(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Le:vt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&Te(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ue={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},de={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ue[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ue[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ue[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,de[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,de[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,fe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&s===c&&he(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=me(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=vt.getPrimaries(vt.workingColorSpace),r=n.colorSpace===``?null:vt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Ee(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);pe(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ge(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=wo(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=wo(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=De(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=De(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r){if(n.image.length!==6)return;let i=me(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=vt.getPrimaries(vt.workingColorSpace),s=n.colorSpace===``?null:vt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ee(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h);pe(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=De(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function R(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ce(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?le(n.depthTexture,0):ce(n.depthTexture,0);let s=a.__webglTexture,c=Ce(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)be(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(n.__webglFramebuffer[0],t,0):be(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ye(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=le,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&R(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&xe(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,I),ee(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&we(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),pe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)R(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else R(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),pe(s,i),R(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),pe(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)R(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else R(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=R,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function wl(e,t){function n(n,r=``){let i,a=vt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Tl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,El=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ji(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ha({vertexShader:Tl,fragmentShader:El,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Dl,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new W,k=null,A=null,j=new $a;j.viewport=new kt;let M=new $a;M.viewport=new kt;let N=[j,M],P=new oo,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Ki(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new jt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new $a,o.layers.enable(n),o.viewport=new kt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ji,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let L=new Eo;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},kl=new Pt,Al=new K;Al.set(-1,0,0,0,1,0,0,0,1);function jl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,da(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(kl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Al),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ml(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Nl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pl=null;function Fl(){return Pl===null&&(Pl=new hi(Nl,16,16,A,_),Pl.name=`DFG_LUT`,Pl.minFilter=s,Pl.magFilter=s,Pl.wrapS=n,Pl.wrapT=n,Pl.generateMipmaps=!1,Pl.needsUpdate=!0),Pl}var Il=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Fe;let ae=0,oe=0,L=null,se=-1,ce=null,le=new kt,ue=new kt,de=null,fe=new q(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,R=new kt(0,0,me,he),ye=new kt(0,0,me,he),be=!1,xe=new ji,Se=new Ni,Ce=!1,we=!1,Te=new Pt,Ee=new G,De=new kt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?ge:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,Ie,Le,Re,ze,Be,Ve,Ue,We,Ge,qe,Ye,Xe,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),U(`WebGLRenderer: `+e.message),e}function it(){Me=new ns(z),Me.init(),tt=new wl(z,Me),Ne=new Io(z,Me,e,tt),B=new Sl(z,Me),Ne.reversedDepthBuffer&&m&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),Pe=new as(z),V=new nl,Ie=new Cl(z,Me,B,V,Ne,tt,Pe),Le=new ts(F),Re=new Do(z),nt=new Po(z,Re),ze=new rs(z,Re,Pe,nt),Be=new ss(z,ze,Re,nt,Pe),Qe=new os(z,Ne,Ie),qe=new Lo(V),Ve=new tl(F,Le,Me,Ne,nt,qe),Ue=new jl(F,V),We=new ol,Ge=new pl(Me),Xe=new No(F,Le,B,Be,x,s),Ye=new xl(F,Be,Ne),rt=new Ml(z,Pe,Ne,B),$e=new Fo(z,Me,Pe),et=new is(z,Me,Pe),Pe.programs=Ve.programs,F.capabilities=Ne,F.extensions=Me,F.properties=V,F.renderLists=We,F.shadowMap=Ye,F.state=B,F.info=Pe}S!==1009&&(ee=new ls(S,t.width,t.height,o,r,i));let at=new Ol(F,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){at.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),B.viewport(le.copy(R).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(ue.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Xe.dispose(),We.dispose(),Ge.dispose(),Ie.dispose(),V.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,K),at.removeEventListener(`sessionend`,mt),ht.stop()};function ot(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),te=!0}function st(){Je(`WebGLRenderer: Context Restored.`),te=!1;let e=Pe.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Pe.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){W(e),V.remove(e)}function W(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=Ge.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),Ce===!0&&qe.setGlobalState(this.clippingPlanes,t),I!==null&&Ye.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),A=P.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function K(){ht.stop()}function mt(){ht.start()}let ht=new Eo;ht.setAnimationLoop(pt),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){ft=e,at.setAnimationLoop(e),e===null?ht.stop():ht.start()},at.addEventListener(`sessionstart`,K),at.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=ee!==null&&(L===null||n)&&ee.begin(F,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,L),A=Ge.get(e,P.length),A.init(t),A.state.textureUnits=Ie.getTextureUnits(),P.push(A),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,He,t.reversedDepth),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),O=We.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,F.sortObjects)}gt(e,t,0,F.sortObjects),O.finish(),I!==null&&I.updateLights(A.state.lightsArray),F.sortObjects===!0&&O.sort(_e,ve),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Xe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&qe.beginShadows();let i=A.state.shadowsArray;if(Ye.render(i,e,t),Ce===!0&&qe.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);ke&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),ke&&Xe.render(e),_t(O,e,t)}L!==null&&oe===0&&(Ie.updateMultisampleRenderTarget(L),Ie.updateRenderTargetMipmap(L)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),nt.resetDefaultState(),se=-1,ce=null,P.pop(),P.length>0?(A=P[P.length-1],Ie.setTextureUnits(A.state.textureUnits),Ce===!0&&qe.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,I!==null&&I.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Be.update(e),a=e.material;a.visible&&O.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,De.z,s,t)}}else a.visible&&O.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ce===!0&&qe.setGlobalState(F.clippingPlanes,n),r&&B.viewport(le.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new jt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),pe=F.getClearAlpha(),pe<1&&F.setClearColor(0xffffff,.5),F.clear(),ke&&Xe.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ce===!0&&qe.setGlobalState(F.clippingPlanes,r),bt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ve.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Et(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?F.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=A.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Ie),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Ie),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Ie));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Fl()),w){if(E.setValue(z,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Ot(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,ge,he,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}vc.upload(z,Tt(v),O,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vc.upload(z,Tt(v),O,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,B.viewport(le),B.scissor(ue),B.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(R).multiplyScalar(ge).floor(),ue.copy(ye).multiplyScalar(ge).floor(),de=be;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(le),B.scissor(ue),B.setScissorTest(de),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Mt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ze(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,B.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}},Ll=.3,Rl=.3,zl=.42,Bl=.42,Vl=.5,Hl=[.2,.2,.08,.075,.08,.075,.105,.095,.105,.095],Ul=new dt().setFromAxisAngle(new G(1,0,0),Math.PI/4),Wl=()=>({aL:2,aR:2,lL:2,lR:2}),Gl=[null,null,`aL`,`aL`,`aR`,`aR`,`lL`,`lL`,`lR`,`lR`],Kl=[!1,!1,!1,!0,!1,!0,!1,!0,!1,!0],ql=e=>Gl[e],Jl=(e,t)=>!Gl[e]||t[Gl[e]]>=(Kl[e]?2:1);function Yl(e){let t=(e.lL===2)+(e.lR===2);if(t===2)return{mode:`walk`,speed:2.6};if(t===1)return{mode:`limp`,speed:1.5};let n=(e.aL>0)+(e.aR>0);return n?{mode:`crawl`,speed:.4+.3*n}:{mode:`wriggle`,speed:.45}}var Xl=e=>e.lL<2&&e.lR<2,Zl=[`fists`,`sword`,`hammer`,`spear`,`knife`,`axe`,`buzzer`,`bomb`];function Ql(e,t,n){let r=Gl[e]!==null,i=(e,t=!1,n=1)=>({dmg:Math.min(100,Math.round(e)),cut:t,push:n});switch(t){case`sword`:case`axe`:case`buzzer`:return n<1.7?null:r?i(10,!0,.6):i(e===0?30+n*10:14+n*6);case`spear`:return n<1.2?null:r?i(14,n>3,1.5):e===0?i(100):i(30+n*12,!1,2);case`hammer`:return n<1.5?null:r?i(14,n>2.8,3):i(12+n*(e===0?14:9),!1,4);case`knife`:return n<2.6?null:i(6+n*2,!1,.3);case`limb`:return n<1.8?null:i(6+n*3,!1,3);case`fists`:return n<1.8?null:i(4+n*2,!1,2);case`bomb`:case`slam`:return r?i(8,n>3,4):i(n*11,!1,5);default:return null}}function $l(e,t,n){let r={severed:null,died:!1,dmg:0};if(e.dead||!n||!Jl(t,e.limbs))return r;if(n.cut&&Gl[t]){let n=+!!Kl[t];e.limbs[Gl[t]]=n,r.severed={limb:Gl[t],level:n}}return r.dmg=n.dmg,e.hp=Math.max(0,e.hp-n.dmg),e.hp===0&&(e.dead=!0,r.died=!0),r}var eu=new G,tu=new G,nu=new G,ru=(e,t=0,n=1)=>e<t?t:e>n?n:e;function iu(e,t,n,r,i=new G,a=new G){eu.subVectors(t,e),tu.subVectors(r,n),nu.subVectors(e,n);let o=eu.lengthSq(),s=tu.lengthSq(),c=tu.dot(nu),l=0,u=0;if(o<=1e-9)u=s<=1e-9?0:ru(c/s);else{let e=eu.dot(nu);if(s<=1e-9)l=ru(-e/o);else{let t=eu.dot(tu),n=o*s-t*t;l=n>1e-9?ru((t*c-e*s)/n):0,u=(t*l+c)/s,u<0?(u=0,l=ru(-e/o)):u>1&&(u=1,l=ru((t-e)/o))}}return i.copy(e).addScaledVector(eu,l),a.copy(n).addScaledVector(tu,u),i.distanceTo(a)}function au(e,t,n,r,i,a){let o=Math.max(t.distanceTo(r),e.distanceTo(n)),s=Math.min(32,Math.max(1,Math.ceil(o/.04))),c=[],l=new Set,u=new G,d=new G,f=new G,p=new G;for(let o=0;o<=s;o++){let m=o/s;u.lerpVectors(e,n,m),d.lerpVectors(t,r,m);for(let e of a)if(!l.has(e.part)&&iu(u,d,e.a,e.b,f,p)<=e.r+i){l.add(e.part);let t=f.clone().sub(p);t.lengthSq()<1e-8&&t.set(0,0,1),c.push({part:e.part,point:p.clone().addScaledVector(t.normalize(),e.r),t:m})}}return c.sort((e,t)=>e.t-t.t)}var ou=new dt(0,1,0,0),su=new G(0,1,0),cu=new Pt,lu=new G,uu=new G,du=new G;function fu(e,t,n,r=new dt){return uu.subVectors(e,t),uu.lengthSq()<1e-8&&uu.set(0,1,0),uu.normalize(),du.copy(n).addScaledVector(uu,-n.dot(uu)),du.lengthSq()<1e-6&&du.set(0,0,1).addScaledVector(uu,-uu.z),du.lengthSq()<1e-6&&du.set(1,0,0),du.normalize(),lu.crossVectors(uu,du),r.setFromRotationMatrix(cu.makeBasis(lu,uu,du))}function pu(e,t,n,r,i,a=new G){let o=new G().subVectors(t,e),s=o.length();if(s<1e-4)return a.copy(e).addScaledVector(i,n);let c=Math.max(1,s/(n+r)/.999);n*=c,r*=c,o.divideScalar(s);let l=ru((n*n-r*r+s*s)/(2*s),-n,n),u=Math.sqrt(Math.max(0,n*n-l*l)),d=i.clone().addScaledVector(o,-i.dot(o));return d.lengthSq()<1e-6&&d.set(o.y,-o.x,0),a.copy(e).addScaledVector(o,l).addScaledVector(d.normalize(),u)}var mu=()=>({p:new G,yaw:0,phase:0,stride:0,head:{p:new G(0,1.6,0),q:new dt},hl:{p:new G(-.3,1,-.2),q:new dt},hr:{p:new G(.3,1,-.2),q:new dt}});function hu(){return Array.from({length:10},()=>({a:new G,b:new G,p:new G,q:new dt,sy:1}))}function gu(e,t,n=hu()){let r=new G(-Math.sin(e.yaw),0,-Math.cos(e.yaw)),i=new G().crossVectors(r,su),a=Xl(t),o=e.p.y,s=e.head.p,c=new G,l=new G;a?(c.copy(s).addScaledVector(r,-.14),c.y=Math.max(o+.22,s.y-.16),l.copy(c).addScaledVector(r,-.5),l.y=o+.18,l.sub(c).setLength(Vl).add(c)):(c.copy(s).addScaledVector(r,-.09),c.y=Math.max(o+Vl+.2,s.y-.2),l.copy(c).addScaledVector(r,-.04),l.y=c.y-Vl);let u=(e,t,r,i,a)=>{let o=n[e];o.a.copy(t),o.b.copy(r),o.p.copy(t),fu(t,r,i,o.q),o.sy=a?t.distanceTo(r)/a:1};u(1,c,l,r,0);let d=e.head.q;n[0].p.copy(s),n[0].q.copy(d).multiply(ou),n[0].sy=1,n[0].a.copy(s).y-=.03,n[0].b.copy(s).y+=.05;let f=n[1].q;for(let[t,n,a,o]of[[-1,e.hl,2,3],[1,e.hr,4,5]]){let e=new G(-t*.25,-.07,0).applyQuaternion(f).add(c),s=new G().addScaledVector(i,t*.7).addScaledVector(r,-.6);s.y=-.6;let l=pu(e,n.p,Ll,Rl,s);u(a,e,l,r,Ll),u(o,l,n.p,r,Rl)}for(let[t,n,i]of[[-1,6,7],[1,8,9]]){let s=new G(-t*.12,-.5,0).applyQuaternion(f).add(c),l=e.phase+(t>0?Math.PI:0),d=new G(s.x,o+.08,s.z);d.addScaledVector(r,Math.sin(l)*.22*e.stride),d.y+=Math.max(0,Math.cos(l))*.12*e.stride,a&&d.copy(s).addScaledVector(r,-.8).setY(o+.1);let p=pu(s,d,zl,Bl,a?su:r);u(n,s,p,r,zl),u(i,p,d,r,Bl)}return n}function _u(e,t){let n=[];for(let r=0;r<10;r++)Jl(r,t)&&n.push({part:r,a:e[r].a,b:e[r].b,r:Hl[r]});return n}var vu=[[256,0,256,128],[0,0,256,128],...[0,1,2,3,4,5,6,7].map(e=>[e%4*128,128+Math.floor(e/4)*64,128,64])],yu=[[.23,.46,.22],[.1,.68,.26],...[Ll,Rl,Ll,Rl].map(e=>[.1,e+.2,.11]),...[zl,Bl,zl,Bl].map(e=>[.11,e+.22,.14])],bu=(e,t)=>Math.abs(t)>=Math.abs(e)?t>=0?0:1:e>0?2:3;function xu(e,t,n,r,i){let[a,o,s]=yu[e];return[ru((t===0?n:t===1?-n:t===2?-i:i)/(2*s)+.5),ru((a-r)/o)]}function Su(e,t,n,r){let[i,a,o,s]=vu[e];return[i+(t+.03+n*.94)*o/4,a+r*s]}function Cu(e,t,n){let r=n.clone().sub(t.p).applyQuaternion(t.q.clone().invert());r.y/=t.sy||1;let i=bu(r.x,r.z),[a,o]=xu(e,i,r.x,r.y,r.z);return{part:e,face:i,u:Math.round(a*255),v:Math.round(o*255)}}function wu(e,t=0){let n=e=>Math.round(e*1e3)/1e3,r=[n(e.p.x),n(e.p.y),n(e.p.z),n(e.yaw)];for(let t of[`head`,`hl`,`hr`]){let{p:i,q:a}=e[t];r.push(n(i.x),n(i.y),n(i.z),n(a.x),n(a.y),n(a.z),n(a.w))}return r}function Tu(e,t=mu()){if(!Array.isArray(e)||e.length!==25||!e.every(e=>Number.isFinite(e)&&Math.abs(e)<500))return null;t.p.set(e[0],e[1],e[2]),t.yaw=e[3];let n=4;for(let r of[`head`,`hl`,`hr`])t[r].p.set(e[n],e[n+1],e[n+2]),t[r].q.set(e[n+3],e[n+4],e[n+5],e[n+6]).normalize(),n+=7;return t}var Eu=e=>String(e??``).replace(/[^A-Za-z0-9 _-]/g,``).trim().slice(0,12)||`Fighter`,Du=e=>String(e??``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,8),Ou=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n,ku=e=>Array.isArray(e)?e.slice(-600).filter(e=>Array.isArray(e)&&e.length===6&&Ou(e[0],0,9)&&Ou(e[1],0,3)&&e.slice(2).every(e=>Ou(e,0,255))):[];function Au(e){if(!e||typeof e!=`object`)return null;let t=e=>Ou(e,0,2)?e:2,n=e.limbs||{};return{name:Eu(e.name),color:Ou(e.color,0,7)?e.color:0,hp:Number.isFinite(e.hp)?ru(e.hp,0,100):100,dead:!!e.dead,limbs:{aL:t(n.aL),aR:t(n.aR),lL:t(n.lL),lR:t(n.lR)},left:Zl.includes(e.left)?e.left:`fists`,right:Zl.includes(e.right)?e.right:`fists`,kills:Ou(e.kills,0,9999)?e.kills:0}}function ju(e){if(!e||!Ou(e.part,0,9)||!Number.isFinite(e.speed)||!Zl.includes(e.weapon)&&e.weapon!==`limb`&&e.weapon!==`slam`)return null;let t=Array.isArray(e.dir)&&e.dir.length===3&&e.dir.every(Number.isFinite)?e.dir:[0,0,0];return{part:e.part,weapon:e.weapon,speed:ru(e.speed,0,12),dir:t.map(e=>ru(e,-1,1))}}var Mu=[`buzzer`,`bomb`,`limb`,`sword`,`hammer`,`spear`,`knife`,`axe`];function Nu(e){let t=e=>Array.isArray(e)&&e.length===3&&e.every(e=>Number.isFinite(e)&&Math.abs(e)<100);return!e||!Mu.includes(e.type)||!t(e.p)||!t(e.v)?null:{type:e.type,p:e.p,v:e.v,part:Ou(e.part,0,9)?e.part:3,color:Ou(e.color,0,7)?e.color:0}}function Pu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new dr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Fu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Fu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Fu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Xn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Iu=[0xe8453c,3112417,4177754,0xf2b90c,0x9b59e0,0xf57f20,1622729,0xf0679e],Lu=0xffd2a8,Ru=2828858,zu=0xffffff,Bu=0xffe14d,Vu=8014379;function Hu(e,t){let n=new q(t),r=e.index?e.toNonIndexed():e,i=new Float32Array(r.attributes.position.count*3);for(let e=0;e<i.length;e+=3)n.toArray(i,e);return r.setAttribute(`color`,new Xn(i,3)),r}var Uu=(e,t,n=0,r=0,i=0,a=1,o=1,s=1,c=10,l=7)=>Hu(new ia(e,c,l).scale(a,o,s).translate(n,r,i),t),Wu=(e,t,n,r,i,a=0,o=0,s=9)=>Hu(new Zi(e,t,n-r,s,1,!0).translate(a,(n+r)/2,o),i),Gu=(e,t,n,r,i,a,o)=>Hu(new Yi(e,t,n).translate(i,a,o),r),Ku=0xf2a38c,qu=0xffc928,Ju=0x9aa3c0,Yu=(e,t,n,r,i,a,o=0,s=10)=>Hu(new Qi(e,t,s).rotateZ(o).translate(r,i,a),n),Xu=(e,t,n,r=.01)=>Hu(new ia(e,14,6,0,Math.PI*2,0,Math.PI*t).translate(0,r,-.005),n),Zu=(e,t,n,r)=>Hu(new oa(e,t,5,20).rotateX(Math.PI/2).translate(0,r,0),n);function Qu(e,t,n){switch(e){case 0:return[Xu(.21,.38,t),Zu(.195,.022,n,.082),Gu(.04,.08,.2,Bu,0,.23,-.02)];case 1:return[Xu(.21,.36,Ju),Zu(.19,.025,t,.09),Yu(.045,.17,zu,.2,.17,0,-.7),Yu(.045,.17,zu,-.2,.17,0,.7)];case 2:return[Xu(.205,.34,t),Gu(.2,.022,.13,n,0,.1,.19),Uu(.03,zu,0,.215,0)];case 3:return[Hu(new Zi(.15,.135,.08,10,1,!0).translate(0,.19,0),qu),Hu(new Zi(.135,.15,.08,10,1,!0).translate(0,.19,0),0xc99400),...[0,1,2,3,4].map(e=>Yu(.035,.09,qu,Math.sin(e*1.257)*.135,.27,Math.cos(e*1.257)*.135)),Uu(.022,0xe8453c,0,.195,.147)];case 4:return[Zu(.19,.035,n,.1),Yu(.17,.34,t,0,.28,-.02),Uu(.022,Bu,.06,.24,.11),Uu(.018,Bu,-.08,.3,.05)];case 5:return[Zu(.185,.028,t,.095),Yu(.07,.12,t,0,.19,.02),Yu(.06,.14,t,.08,.18,-.04,-.5),Yu(.06,.14,t,-.08,.18,-.04,.5),Gu(.05,.04,.1,t,0,.09,-.22)];case 6:return[Xu(.208,.4,t),Zu(.2,.018,Ru,.07),Gu(.014,.09,.014,Ru,0,.24,0),Gu(.2,.012,.045,Bu,0,.285,0),Gu(.045,.012,.2,0xe8453c,0,.29,0)];default:return[Xu(.205,.33,n),Uu(.07,t,.13,.17,-.02),Uu(.07,t,-.13,.17,-.02),Uu(.035,zu,0,.19,.11)]}}function $u(e){let t=(e,t)=>Hu(e.translate(0,-.17,.176),t);return e%4==0?[t(new Xi(.065,5,Math.PI/2),zu)]:e%4==1?[t(new ra(.038,.065,14),zu)]:e%4==2?[Gu(.035,.13,.01,zu,0,-.17,.178),Gu(.13,.035,.01,zu,0,-.17,.178)]:[t(new Xi(.075,3,-Math.PI/2),Bu)]}function ed(e){let t=[.07,-.07],n=(e,t,n,r)=>Hu(new Yi(e,.017,.012).rotateZ(r).translate(t,n,.192),Ru),r=t.map(e=>Uu(.05,zu,e,.01,.163,1,1.15,.55));return e===0?[...r,...t.map(e=>Uu(.023,Ru,e*.93,.005,.191,1,1.2,.45)),...t.map(e=>Uu(.007,zu,e*.93+.008,.018,.202)),...t.map(e=>n(.065,e,.082,e>0?.16:-.16)),n(.05,0,-.092,0),n(.028,.033,-.083,.6),n(.028,-.033,-.083,-.6)]:e===1?[...r,...t.flatMap(e=>[n(.055,e,.028,e>0?.5:-.5),n(.055,e,-.008,e>0?-.5:.5)]),Uu(.034,Ru,0,-.096,.168,1,1.15,.5)]:[...r,...t.flatMap(e=>[n(.066,e,.01,.75),n(.066,e,.01,-.75)]),n(.085,0,-.09,.08),Uu(.026,0xe8607a,.025,-.112,.175,.8,1.2,.5)]}function td(e,t){let n=Iu[e],r=new q(n).multiplyScalar(.7).getHex();return[Uu(.052,n,t*.027,.008,.004,.75,1,1.15),...[0,1,2,3].map(e=>Uu(.022,e%2?n:r,-t*.006,-.032,-.04+e*.027,1.7,1,.75)),Uu(.022,n,-t*.018,.028,-.036,1,1,1.6),Uu(.045,Vu,t*.018,.012,.055,1,1,.7)]}var nd=10,rd=11,id=12,ad=id+3,od=new Map;function sd(e,t){let n=e*32+t;if(!od.has(n)){let r=Pu(t>=id?ed(t-id):td(e,t===rd?1:-1)),i=new Float32Array(r.attributes.position.count*2);for(let e=0;e<i.length;e+=2)i.set([256.25/512,1-.25/256],e);r.setAttribute(`uv`,new Xn(i,2)),od.set(n,r)}return od.get(n)}function cd(e,t){let n=Iu[t],r=new q(n).multiplyScalar(.6).getHex();switch(e){case 0:return[Uu(.19,Lu,0,0,0,1,1,1,14,10),Uu(.035,Lu,.19,-.02,0),Uu(.035,Lu,-.19,-.02,0),Uu(.028,Ku,0,-.045,.187),...Qu(t,n,r)];case 1:return[Uu(.2,n,0,-.13,0,1.12,.85,.82,14,9),Wu(.21,.165,-.13,-.43,n,0,0,14),Uu(.165,Ru,0,-.43,0,1,.6,.85),Hu(new oa(.17,.025,6,18).rotateX(Math.PI/2).scale(1,1,.85).translate(0,-.39,0),Vu),Gu(.07,.06,.03,Bu,0,-.39,.155),...$u(t),Wu(.06,.07,.07,-.02,Lu),Uu(.07,Bu,.245,-.07,0),Uu(.07,Bu,-.245,-.07,0),Uu(.088,Bu,.12,-.5,0),Uu(.088,Bu,-.12,-.5,0)];case 2:case 4:return[Uu(.092,r,0,-.01,0),Wu(.074,.058,0,-.29,n),Uu(.056,Bu,0,-.285,0)];case 3:case 5:return[Uu(.069,Lu,0,-.005,0),Wu(.068,.05,-.005,-.22,Lu),Wu(.068,.068,-.18,-.25,Vu),Uu(.052,Lu,0,-.265,0)];case 6:case 8:return[Uu(.098,Ru,0,0,0),Wu(.1,.08,0,-.42,Ru),Uu(.08,Bu,0,-.415,0)];default:return[Uu(.082,Ru,0,0,0),Wu(.082,.07,0,-.3,Ru),Wu(.1,.095,-.26,-.42,Vu),Uu(.105,Vu,0,-.42,.045,.95,.65,1.4),Wu(.108,.108,-.25,-.29,n)]}}function ld(e,t){let n=e.attributes.position,r=new Float32Array(n.count*2),i=new G,a=new G,o=new G,s=new G;for(let e=0;e<n.count;e+=3){i.fromBufferAttribute(n,e),a.fromBufferAttribute(n,e+1),o.fromBufferAttribute(n,e+2),s.subVectors(o,a).cross(i.clone().sub(a));let c=bu(s.x,s.z);[i,a,o].forEach((n,i)=>{let[a,o]=xu(t,c,n.x,n.y,n.z),[s,l]=Su(t,c,a,o);r.set([s/512,1-l/256],(e+i)*2)})}return e.setAttribute(`uv`,new Xn(r,2)),e}var ud=new Map,dd=new Map;function fd(e,t){let n=e*16+t;return ud.has(n)||ud.set(n,ld(Pu(cd(t,e)),t)),ud.get(n)}function pd(e){return dd.has(e)||dd.set(e,Pu(Array.from({length:ad},(t,n)=>{let r=(n<10?fd(e,n):sd(e,n)).clone(),i=r.attributes.position.count,a=new Uint16Array(i*4),o=new Float32Array(i*4);for(let e=0;e<i;e++)a[e*4]=n,o[e*4]=1;return r.setAttribute(`skinIndex`,new Xn(a,4)),r.setAttribute(`skinWeight`,new Xn(o,4)),r}))),dd.get(e)}var md={aL:[2,3],aR:[4,5],lL:[6,7],lR:[8,9]},hd=2,gd=class{constructor(e,{name:t=`Fighter`,color:n=0}={},r={}){this.scene=e,this.hooks=r,this.name=t,this.color=n,this.body={hp:100,limbs:Wl(),dead:!1},this.pose=mu(),this.skel=hu(),this.stamps=[],this.hidden=new Set,this.kills=0,this.blinkAt=Math.random()*3700,this.canvas=document.createElement(`canvas`),this.canvas.width=512*hd,this.canvas.height=256*hd,this.ctx=this.canvas.getContext(`2d`),this.texture=new Gi(this.canvas),this.texture.colorSpace=Fe,this.texture.generateMipmaps=!1,this.texture.minFilter=s,this.clearCanvas(),this.material=new _a({vertexColors:!0,map:this.texture}),this.mesh=new pi(pd(n),this.material),this.mesh.frustumCulled=!1,this.bones=Array.from({length:ad},()=>new mi),this.bones.forEach(e=>this.mesh.add(e)),this.mesh.bind(new vi(this.bones,this.bones.map(()=>new Pt)),new Pt),e.add(this.mesh),this.tagCanvas=document.createElement(`canvas`),this.tagCanvas.width=256,this.tagCanvas.height=64,this.tagTex=new Gi(this.tagCanvas),this.tag=new Ir(new Sr({map:this.tagTex,transparent:!0,depthWrite:!1})),this.tag.scale.set(.6,.15,1),e.add(this.tag),this.drawTag()}setLook(e,t){t!==this.color&&(this.color=t,this.mesh.geometry=pd(t),this.drawTag()),e!==this.name&&(this.name=e,this.drawTag())}drawTag(){let e=this.tagCanvas.getContext(`2d`);e.clearRect(0,0,256,64),e.fillStyle=`rgba(20,18,35,0.65)`,e.beginPath(),e.roundRect(4,4,248,56,16),e.fill(),e.font=`bold 30px system-ui,sans-serif`,e.textAlign=`center`,e.fillStyle=`#fff`,e.fillText(this.name+(this.kills?`  ★${this.kills}`:``),128,37),e.fillStyle=`#444`,e.fillRect(28,45,200,8),e.fillStyle=this.body.hp>40?`#5ee06a`:`#ff5a4d`,e.fillRect(28,45,2*this.body.hp,8),this.tagTex.needsUpdate=!0}clearCanvas(){this.ctx.fillStyle=`#fff`,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.texture.needsUpdate=!0}addStamps(e){let t=this.ctx;t.lineCap=`round`;for(let n of e){let[e,r,i,a,o,s]=n,c=Su(e,r,i/255,a/255),l=Su(e,r,o/255,s/255);for(let[e,n]of[[4.5,`#4a1a20`],[1.8,`#c2555a`]])t.strokeStyle=n,t.lineWidth=e,t.beginPath(),t.moveTo(c[0]*hd,c[1]*hd),t.lineTo(l[0]*hd+.01,l[1]*hd),t.stroke();this.stamps.push(n)}this.stamps.length>600&&this.stamps.splice(0,this.stamps.length-600),e.length&&(this.paintDirty=!0)}setStamps(e){this.stamps=[],this.clearCanvas(),this.addStamps(e)}makeChunk(e,t=!1){let n=this.skel[e[0]],r=n.a.clone().add(n.b).multiplyScalar(.5),i=new Pt,a=new G(1,1,1),o=[],s=(e,t,n,s=1)=>o.push(e.clone().applyMatrix4(i.compose(t.clone().sub(r),n,a.set(1,s,1))));for(let t of e){let e=this.skel[t];if(s(fd(this.color,t),e.p,e.q,e.sy),t===3||t===5){let e=t===3?this.pose.hl:this.pose.hr;s(sd(this.color,t===3?nd:rd),e.p,e.q.clone().multiply(Ul))}else t===0&&s(sd(this.color,id+2),e.p,e.q)}let c=Pu(o);t&&c.applyQuaternion(n.q.clone().invert());let l=new ti(c,this.material);return l.position.copy(r),l.userData={part:e[e.length-1],color:this.color},l}onSevered(e,t,n,r){let[i,a]=md[e],o=t===2?n===1?[a]:[i,a]:[i];this.hooks.chunk?.(this.makeChunk(o),this.skel[o[0]].a,r)}onDied(e){let t=this.body.limbs;for(let n=0;n<10;n++)n<=1&&Jl(n,t)&&this.hooks.chunk?.(this.makeChunk([n]),this.skel[n].a,e);for(let n in md)t[n]>0&&this.hooks.chunk?.(this.makeChunk(t[n]===2?md[n]:[md[n][0]]),this.skel[md[n][0]].a,e)}damage(e,t,n){let r={...this.body.limbs},i=$l(this.body,e,t);return i.severed&&this.onSevered(i.severed.limb,r[i.severed.limb],i.severed.level,n),i.died&&this.onDied(n),i.dmg&&(this.drawTag(),this.hurtUntil=performance.now()+900),i}setBody({hp:e,limbs:t,dead:n},r=new G(0,0,1)){let i=e!==this.body.hp;for(let e in t){let n=this.body.limbs[e],i=t[e];i<n?(this.body.limbs[e]=i,this.onSevered(e,n,i,r)):this.body.limbs[e]=i}let a=n&&!this.body.dead;this.body.hp=e,this.body.dead=n,a&&this.onDied(r),i&&(e<100&&(this.hurtUntil=performance.now()+900),this.drawTag())}revive(){this.body={hp:100,limbs:Wl(),dead:!1},this.drawTag()}update(){let e=performance.now();this.paintDirty&&e-(this.uploaded||0)>60&&(this.texture.needsUpdate=!0,this.paintDirty=!1,this.uploaded=e),gu(this.pose,this.body.limbs,this.skel);let t=!this.body.dead&&!this.invisible;this.mesh.visible=t,this.tag.visible=t&&!this.hidden.has(0);for(let e=0;e<10;e++){let t=this.bones[e],n=this.skel[e];t.position.copy(n.p),t.quaternion.copy(n.q),Jl(e,this.body.limbs)&&!this.hidden.has(e)?t.scale.set(1,n.sy,1):t.scale.setScalar(0)}for(let[e,t,n]of[[nd,3,this.pose.hl],[rd,5,this.pose.hr]]){let r=this.bones[e];r.position.copy(n.p),r.quaternion.copy(n.q).multiply(Ul),r.scale.setScalar(+!!Jl(t,this.body.limbs))}let n=+(e<(this.hurtUntil||0)||this.body.hp<=35);for(let e=0;e<3;e++){let t=this.bones[id+e];t.position.copy(this.skel[0].p),t.quaternion.copy(this.skel[0].q),t.scale.setScalar(+(e===n&&!this.hidden.has(0)))}n===0&&(e+this.blinkAt)%3700<110&&(this.bones[id].scale.y*=.82),this.tag.position.copy(this.pose.head.p).y+=.55}capsules(){return this.body.dead?[]:_u(this.skel,this.body.limbs)}dispose(){this.scene.remove(this.mesh,this.tag),setTimeout(()=>{this.material.dispose(),this.texture.dispose()},25e3),this.tag.material.dispose(),this.tagTex.dispose()}},_d=12.4,vd=new G(.5,.65,.35).normalize(),yd=[[-2,2,-2,2,.3],[-7.5,-5.5,-7.5,-5.5,.9],[5.5,7.5,-7.5,-5.5,.9],[-7.5,-5.5,5.5,7.5,.9],[5.5,7.5,5.5,7.5,.9],[-5.5,-4,-7,-6,.45],[4,5.5,6,7,.45]];function bd(e,t,n=0){let r=0;for(let[i,a,o,s,c]of yd)e>i&&e<a&&t>o&&t<s&&n>=c-.35&&c>r&&(r=c);return r}function xd(e,t=.2){for(let[n,r,i,a,o]of yd){if(e.y>=o-.35||e.x<=n-t||e.x>=r+t||e.z<=i-t||e.z>=a+t)continue;let s=e.x-(n+r)/2>0?r+t-e.x:n-t-e.x,c=e.z-(i+a)/2>0?a+t-e.z:i-t-e.z;Math.abs(s)<Math.abs(c)?e.x+=s:e.z+=c}let n=Math.hypot(e.x,e.z);n>12.4&&(e.x*=_d/n,e.z*=_d/n)}var Sd=7,Cd=()=>(Sd=Sd*16807%0x7fffffff)/0x7fffffff,wd=new q(1,.86,.66),Td=new q(.55,.65,.95),Ed=new q(.42,.34,.34),Dd=Array.from({length:8},(e,t)=>new G(Math.cos(t/8*Math.PI*2)*12.45,3.45,Math.sin(t/8*Math.PI*2)*12.45));function Od(e,t){for(let n=.08;n<3;n+=.08){let r=e+vd.x*n,i=vd.y*n,a=t+vd.z*n;if(i<1.55&&Math.hypot(r,a)>12.75)return!0;for(let[e,t,n,o,s]of yd)if(r>e&&r<t&&a>n&&a<o&&i<s)return!0}return!1}function kd(e,t,{ao:n=!0,emissive:r=!1}={}){let i=Hu(e,t);if(r)return i;i.computeVertexNormals();let a=i.attributes.position,o=i.attributes.normal,s=i.attributes.color,c=new q,l=new G;for(let e=0;e<a.count;e++){l.fromBufferAttribute(o,e),c.copy(Ed).lerp(Td,l.y*.5+.5).multiplyScalar(.75);let t=Math.max(0,l.dot(vd));n&&l.y>.5&&a.getY(e)<.05&&Math.hypot(a.getX(e),a.getZ(e))<13&&Od(a.getX(e),a.getZ(e))&&(t*=.25),c.r+=wd.r*t*.75,c.g+=wd.g*t*.75,c.b+=wd.b*t*.75;let r=1,i=a.getX(e),u=a.getY(e),d=a.getZ(e);if(n){if(l.y<.5)r*=.65+.35*Math.min(1,Math.max(0,u)/.8);else if(u<.05){for(let[e,t,n,a]of yd){let o=Math.hypot(Math.max(e-i,0,i-t),Math.max(n-d,0,d-a));o<.7&&(r*=.62+o/.7*.38)}r*=.72+.28*Math.min(1,Math.max(0,13-Math.hypot(i,d))/1.2)}}for(let e of Dd){let t=Math.max(0,1-Math.hypot(e.x-i,(e.y-u)*.6,e.z-d)/4.5);c.r+=t*t*.9,c.g+=t*t*.45,c.b+=t*t*.1}s.setXYZ(e,s.getX(e)*c.r*r,s.getY(e)*c.g*r,s.getZ(e)*c.b*r)}return i}function Ad(e){let t=[],n=(e,n,r)=>{let i=kd(e,n,r);i.deleteAttribute(`uv`),i.deleteAttribute(`normal`),t.push(i)},r=(e,t,r,i,a,o,s,c=0)=>n(new Yi(e,t,r).rotateY(c).translate(i,a,o),s),i=.8,a=[0xd9b98a,0xcfae7f,0xe0c293,0xc9a577];for(let e=-13.2;e<13.2;e+=i)for(let t=-13.2;t<13.2;t+=i){if(Math.hypot(e+i/2,t+i/2)>13.2)continue;let r=Math.hypot(e+i/2,t+i/2),o=r<3.6&&r>2.9?0xb8655a:a[Math.floor(Cd()*a.length)];n(new na(.78,.78,3,3).rotateX(-Math.PI/2).translate(e+i/2,0,t+i/2),o)}n(new Xi(13.4,48).rotateX(-Math.PI/2).translate(0,-.012,0),9072728),n(new ra(13.2,70,48,1).rotateX(-Math.PI/2).translate(0,-.02,0),7320915,{ao:!1}),n(new Xi(1.5,32).rotateX(-Math.PI/2).translate(0,.302,0),4865911,{ao:!1}),n(new Xi(1.25,5,Math.PI/2).rotateX(-Math.PI/2).translate(0,.304,0),0xffcf4a,{ao:!1}),n(new Xi(.55,5,-Math.PI/2).rotateX(-Math.PI/2).translate(0,.306,0),0xe8453c,{ao:!1});for(let[e,t,i,a,o]of yd){let s=t-e,c=a-i,l=(e+t)/2,u=(i+a)/2;n(new Yi(s,o-.08,c,3,3,3).translate(l,(o-.08)/2,u),o<.4?0xa9a3b5:0xb08862),r(s+.1,.08,c+.1,l,o-.04,u,o<.4?0xcfc9d8:9396802)}let o=Dd,s=[0xe8453c,3112417,4177754,0xf2b90c,0x9b59e0,0xf57f20,1622729,0xf0679e];for(let e=0;e<40;e++){let t=e/40*Math.PI*2,i=Math.cos(t)*13,a=Math.sin(t)*13,o=-t+Math.PI/2;if(n(new Yi(2.06,1.5,.5,2,3,1).rotateY(o).translate(i,.75,a),e%2?0xb7aec4:0xa79db5),r(2.1,.16,.64,i,1.55,a,0xd8d0e2,o),r(.7,.45,.6,i,1.83,a,0xb7aec4,o),e%5==0){let i=Math.cos(t)*13.3,a=Math.sin(t)*13.3,c=s[e/5%8];n(new Zi(.42,.55,4.2,8,4).translate(i,2.1,a),0x9d93ad),n(new Zi(.62,.42,.4,8).translate(i,4.4,a),0xd8d0e2),n(new Qi(.75,1.3,8).translate(i,5.25,a),c),r(1,1.7,.06,Math.cos(t)*12.72,2.3,Math.sin(t)*12.72,c,o),n(new Xi(.24,5).rotateY(o+Math.PI).translate(Math.cos(t)*12.68,2.45,Math.sin(t)*12.68),0xfff1c4,{emissive:!0}),r(.14,.4,.14,Math.cos(t)*12.6,3.15,Math.sin(t)*12.6,4863014,o)}}for(let e=0;e<8;e++){let t=e/8*Math.PI*2,r=(e+1)/8*Math.PI*2;for(let i=1;i<14;i++){let a=i/14,o=(Math.cos(t)*(1-a)+Math.cos(r)*a)*12.9,c=(Math.sin(t)*(1-a)+Math.sin(r)*a)*12.9,l=4.3-Math.sin(a*Math.PI)*.9,u=Math.atan2(-o,-c);n(new Xi(.24,3,-Math.PI/2).rotateY(u).translate(o,l-.2,c),s[(e+i)%8],{emissive:!0}),n(new Yi(.75,.025,.025).rotateZ(-Math.cos(a*Math.PI)*.22).rotateY(u).translate(o,l-.06,c),4863014,{emissive:!0})}}for(let e=0;e<20;e++){let t=(e+.5)/20*Math.PI*2,i=Math.cos(t)*12.25,a=Math.sin(t)*12.25,o=-t+Math.PI/2;if(e%4==0)for(let[e,r]of[[-.3,.8],[.3,.62]]){let o=i-Math.sin(t)*e,s=a+Math.cos(t)*e;n(new Zi(.25,.25,r,10,3).translate(o,r/2,s),0x9a6436);for(let e of[r*.22,r*.78])n(new Zi(.265,.265,.05,10,1,!0).translate(o,e,s),4934238)}else e%4==2?(r(.62,.62,.62,i,.31,a,0xb5854c,o+.2),r(.66,.08,.66,i,.31,a,8016432,o+.2),r(.4,.4,.4,i,.82,a,0xc2955a,o-.4)):e%4==1&&(n(new Zi(.34,.34,.8,12).rotateZ(Math.PI/2).rotateY(o).translate(i,.34,a),0xe8c558),r(.06,.72,.72,i,.34,a,0xa07c2c,o));let c=Math.cos(t)*12.7,l=Math.sin(t)*12.7;e%5!=2&&(n(new Xi(.34,10).rotateY(o+Math.PI).translate(c,1.02,l),s[e%8],{}),n(new Xi(.12,8).rotateY(o+Math.PI).translate(c*.999,1.02,l*.999),0xf4e6b0,{}))}for(let e=0;e<120;e++){let e=Cd()*Math.PI*2,t=9+Cd()*3.6,r=Math.cos(e)*t,i=Math.sin(e)*t;if(!yd.some(([e,t,n,a])=>r>e-.2&&r<t+.2&&i>n-.2&&i<a+.2)){for(let e=0;e<3;e++)n(new Qi(.035,.12+Cd()*.1,3).rotateZ((e-1)*.45).translate(r+(e-1)*.04,.07,i),Cd()<.5?8367686:0x9cbc55,{ao:!1});Cd()<.18&&n(new ta(.035).translate(r,.17,i),Cd()<.5?0xffe36b:0xff8fb0,{emissive:!0})}}for(let e=0;e<46;e++){let e=Cd()*Math.PI*2,t=16+Cd()*14,r=.8+Cd()*1.1,i=Math.cos(e)*t,a=Math.sin(e)*t;n(new Zi(.18*r,.26*r,1.4*r,6).translate(i,.7*r,a),8016438);let o=Cd()<.2?0xe9859a:4169047;for(let e=0;e<3;e++)n(new Qi((1.2-e*.28)*r,1.3*r,7).translate(i,(1.7+e*.72)*r,a),o)}for(let e=0;e<18;e++){let t=e/18*Math.PI*2+Cd()*.3,r=45+Cd()*12,i=9+Cd()*14,a=Math.cos(t)*r,o=Math.sin(t)*r;n(new Qi(i*.95,i,7).translate(a,i/2-.5,o),Cd()<.5?7177912:8297156,{ao:!1}),n(new Qi(i*.285,i*.3,7).translate(a,i*.85-.48,o),0xf4f7ff,{ao:!1})}for(let e=0;e<14;e++){let e=Cd()*Math.PI*2,t=30+Cd()*30,r=18+Cd()*12;for(let i=0;i<4;i++)n(new ea(1.5+Cd()*1.8,1).scale(1.3,.65,1).translate(Math.cos(e)*t+i*2.2,r+Cd(),Math.sin(e)*t),0xfff6ee,{emissive:!0})}let c=new ti(Pu(t.map(e=>e.index?e.toNonIndexed():e)),new Ur({vertexColors:!0}));c.matrixAutoUpdate=!1,e.add(c);let l=new ti(new ia(150,24,16),new ha({side:1,depthWrite:!1,uniforms:{sun:{value:vd}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`uniform vec3 sun; varying vec3 d; void main(){
        vec3 n = normalize(d); float h = max(n.y, 0.);
        vec3 c = mix(vec3(1.0,0.72,0.55), vec3(0.45,0.70,0.98), smoothstep(0.0,0.22,h));
        c = mix(c, vec3(0.16,0.30,0.72), smoothstep(0.25,0.95,h));
        float s = max(dot(n, sun), 0.);
        c += vec3(1.0,0.85,0.6) * (pow(s, 600.) * 1.5 + pow(s, 12.) * 0.22);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`}));l.renderOrder=-1,e.add(l),e.add(new Va(0xcfe0ff,9071189,2));let u=new no(0xffe2b8,1.9);u.position.copy(vd),e.add(u);let d=new Di(new Qi(.14,.42,6),new Ur({color:0xffa62b}),o.length);e.add(d);let f=new Pt,p=new G,m=new dt;return{update(e){o.forEach((t,n)=>d.setMatrixAt(n,f.compose(t,m,p.set(1+Math.sin(e*11+n)*.12,1+Math.sin(e*17+n*2)*.25,1)))),d.instanceMatrix.needsUpdate=!0}}}var jd=new Pt,Md=new dt,Nd=new Wt,Pd=new G,Fd=new q,Id=new Pt().makeScale(0,0,0);function Ld(e,t,n,r){let i=new Di(t,n,r);i.frustumCulled=!1;for(let e=0;e<r;e++)i.setMatrixAt(e,Id),i.setColorAt(e,Fd.set(0xffffff));return e.add(i),i}var Rd=class{constructor(e){this.parts=Array.from({length:260},()=>({p:new G,v:new G,life:0,size:1})),this.pm=Ld(e,new aa(.035),new Ur,this.parts.length),this.sm=Ld(e,new Xi(.2,9).rotateX(-Math.PI/2),new Ur({transparent:!0,opacity:.75,depthWrite:!1}),80),this.shadows=Ld(e,new Xi(.34,14).rotateX(-Math.PI/2),new Ur({color:0,transparent:!0,opacity:.28,depthWrite:!1}),16),this.next=0,this.nextSplat=0,this.ring=new ti(new ra(.85,1,32).rotateX(-Math.PI/2),new Ur({color:0xfff1b0,transparent:!0,depthWrite:!1})),this.ring.visible=!1,this.ringT=1,e.add(this.ring)}burst(e,t,n=14,r=2.5){for(let i=0;i<n;i++){let n=this.next++%this.parts.length,i=this.parts[n];i.p.copy(e),i.v.set(Math.random()-.5,Math.random()-.2,Math.random()-.5).multiplyScalar(r*2),i.life=.5+Math.random()*.6,i.size=.6+Math.random(),this.pm.setColorAt(n,Fd.set(Math.random()<.3?0xffe14d:t))}this.pm.instanceColor.needsUpdate=!0}splat(e,t,n,r=1){let i=this.nextSplat++%this.sm.count;this.sm.setMatrixAt(i,jd.compose(Pd.set(e,bd(e,t,5)+.006+i%20*1e-4,t),Md.setFromEuler(Nd.set(0,Math.random()*6,0)),new G(r,1,r*(.6+Math.random()*.6)))),this.sm.setColorAt(i,Fd.set(n)),this.sm.instanceMatrix.needsUpdate=!0,this.sm.instanceColor.needsUpdate=!0}shockwave(e){this.ring.position.copy(e).y+=.03,this.ringT=0,this.ring.visible=!0}update(e,t){for(let t=0;t<this.parts.length;t++){let n=this.parts[t];if(n.life<=0)continue;n.life-=e,n.v.y-=9*e,n.p.addScaledVector(n.v,e);let r=bd(n.p.x,n.p.z,n.p.y);n.p.y<r&&(n.p.y=r,n.v.set(0,0,0)),this.pm.setMatrixAt(t,n.life>0?jd.compose(n.p,Md.setFromEuler(Nd.set(n.life*9,n.life*7,0)),Pd.setScalar(n.size*Math.min(1,n.life*3))):Id)}this.pm.instanceMatrix.needsUpdate=!0,this.ringT<1&&(this.ringT+=e*2.5,this.ring.scale.setScalar(.3+this.ringT*2.4),this.ring.material.opacity=Math.max(0,1-this.ringT),this.ring.visible=this.ringT<1);let n=0;for(let e of t){if(n>=this.shadows.count||e.body.dead)continue;let t=e.pose.head.p;this.shadows.setMatrixAt(n++,jd.makeTranslation(t.x,bd(t.x,t.z,e.pose.p.y+.2)+.012,t.z))}for(;n<this.shadows.count;n++)this.shadows.setMatrixAt(n,Id);this.shadows.instanceMatrix.needsUpdate=!0}},zd=class{constructor(){this.ctx=null,this.musicOn=!0,this.listener=new G,this.right=new G(1,0,0)}setMusic(e){this.musicOn=e,this.music?.gain.setTargetAtTime(+!!e,this.ctx.currentTime,.2)}schedule(){let e=this.ctx;if(e.state!==`running`)return;this.nextNote<e.currentTime&&(this.nextNote=e.currentTime+.05);let t=[220,261.6,293.7,329.6,392,440,523.3],n=[4,-1,5,4,2,-1,3,-1,2,0,-1,2,3,-1,-1,-1,4,-1,6,5,4,-1,2,-1,3,2,-1,1,0,-1,-1,-1];for(;this.nextNote<e.currentTime+.6;){let r=this.beat++%n.length,i=this.nextNote-e.currentTime;if(n[r]>=0&&this.tone(this.music,`triangle`,t[n[r]],t[n[r]],.7,.045,i),r%8==0&&this.tone(this.music,`sine`,[110,87.3,98,110][r/8%4],[110,87.3,98,110][r/8%4],2.4,.07,i),Math.random()<.025)for(let e=0;e<3;e++)this.tone(this.music,`sine`,2600+e*250,3600,.09,.025,i+e*.13);this.nextNote+=.36}}start(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.loop(),this.music=this.ctx.createGain(),this.music.gain.value=+!!this.musicOn,this.music.connect(this.ctx.destination),this.beat=0,this.nextNote=0,setInterval(()=>this.schedule(),250)}this.ctx.resume()}loop(){let e=this.ctx.createBufferSource(),t=this.ctx.createBiquadFilter(),n=this.ctx.createGain();e.buffer=this.noise,e.loop=!0,t.type=`lowpass`,t.frequency.value=280,n.gain.value=.035,e.connect(t).connect(n).connect(this.ctx.destination),e.start()}out(e,t){let n=this.ctx.createGain(),r=this.ctx.createStereoPanner(),i=t;if(e){let t=e.distanceTo(this.listener);i*=1/(1+t*.25),r.pan.value=t>.1?Math.max(-.8,Math.min(.8,e.clone().sub(this.listener).dot(this.right)/t)):0}return n.gain.value=i,n.connect(r).connect(this.ctx.destination),n}tone(e,t,n,r,i,a=1,o=0){let s=this.ctx.currentTime+o,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=t,c.frequency.setValueAtTime(n,s),c.frequency.exponentialRampToValueAtTime(r,s+i),l.gain.setValueAtTime(a,s),l.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(e),c.start(s),c.stop(s+i)}hiss(e,t,n,r,i,a=1){let o=this.ctx.currentTime,s=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();s.buffer=this.noise,c.type=t,c.Q.value=1.4,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(r,o+i),l.gain.setValueAtTime(a,o),l.gain.exponentialRampToValueAtTime(.001,o+i),s.connect(c).connect(l).connect(e),s.start(o,Math.random()*.4,i)}play(e,t){if(!this.ctx)return;let n=this.out(t,.5);switch(e){case`swish`:this.hiss(n,`bandpass`,500,2600,.18,.5);break;case`slice`:this.hiss(n,`highpass`,6e3,1200,.2,.9),this.tone(n,`triangle`,900,140,.18,.6);break;case`pop`:this.tone(n,`sine`,220,900,.09,1),this.tone(n,`square`,160,60,.25,.4,.05);break;case`thunk`:this.tone(n,`sine`,160,45,.22,1.2),this.hiss(n,`lowpass`,900,200,.12,.8);break;case`clang`:for(let e of[620,1493,2310])this.tone(n,`triangle`,e,e*.98,.45,.35);break;case`scratch`:this.hiss(n,`bandpass`,3200,2400,.06,.35);break;case`boom`:this.tone(n,`sine`,120,28,.8,1.6),this.hiss(n,`lowpass`,2400,90,.7,1.4);break;case`zing`:this.tone(n,`sawtooth`,300,1500,.22,.3);break;case`spawn`:[392,523,659,784].forEach((e,t)=>this.tone(n,`triangle`,e,e,.2,.5,t*.08));break;case`click`:this.tone(n,`square`,700,500,.05,.3)}}},Bd=0xdfe6f5,Vd=0xffffff,Hd=9067060,Ud=3812173,Wd=0xf2b90c,Gd=7435663,Kd=(e,t,n,r,i=8)=>Hu(new Zi(e,e,t-n,i).rotateX(Math.PI/2).translate(0,0,(t+n)/2),r),qd=(e,t,n,r,i,a,o)=>Hu(new Yi(e,t,n).translate(i,a,o),r),Jd=(e,t,n,r,i=1)=>Hu(new Qi(e,t,4).rotateX(-Math.PI/2).scale(i,1,1).translate(0,0,n-t/2),r),Yd=(e,t,n,r,i)=>Hu(new ea(e,1).translate(n,r,i),t),Xd={sword:()=>[Kd(.022,.1,-.08,Ud),Yd(.035,Wd,0,0,.11),qd(.05,.22,.035,Wd,0,0,-.1),qd(.018,.085,.72,Bd,0,0,-.47),qd(.024,.02,.72,Vd,0,0,-.47),Jd(.06,.14,-.83,Bd,.2)],hammer:()=>[Kd(.026,.14,-.7,Hd),Kd(.032,.14,-.04,Ud),qd(.34,.2,.2,Gd,0,0,-.72),qd(.05,.23,.23,Wd,.17,0,-.72),qd(.05,.23,.23,Wd,-.17,0,-.72)],spear:()=>[Kd(.018,.4,-1.1,Hd),Kd(.025,.1,-.1,Ud),Kd(.03,-1.07,-1.14,Wd),Jd(.065,.26,-1.12,Bd,.35)],knife:()=>[Kd(.018,.07,-.05,Ud),qd(.03,.08,.02,Wd,0,0,-.06),qd(.012,.045,.16,Bd,0,0,-.15),Jd(.032,.09,-.23,Vd,.2)],axe:()=>[Kd(.024,.12,-.72,Hd),Kd(.03,.12,-.04,Ud),qd(.035,.2,.2,Gd,0,.09,-.6),Hu(new Zi(.2,.2,.022,14,1,!1,-.9,1.8).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,.08,-.6),Bd)],buzzer:()=>[Kd(.02,.06,-.06,Ud),qd(.11,.09,.3,0xe8453c,0,.03,-.14),qd(.2,.02,.04,Wd,0,.03,-.3),Kd(.05,-.02,-.12,Gd)],bomb:()=>[Yd(.1,2828858,0,0,-.06),Kd(.03,-.14,-.19,Wd),Yd(.022,0xff6a2b,0,.02,-.21)],disc:()=>[Hu(new Zi(.11,.11,.015,12),Bd),Hu(new Zi(.15,.15,.008,9),Vd),Yd(.03,0xe8453c,0,.01,0)]},Zd={fists:[.02,-.05,.075],sword:[-.14,-.95,.03],hammer:[-.64,-.8,.13],spear:[-.7,-1.38,.035],knife:[-.08,-.31,.012],axe:[-.52,-.72,.08],limb:[-.1,-.5,.09]},Qd={},$d=new _a({vertexColors:!0});function ef(e){return Qd[e]??=Pu(Xd[e]().map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e)))}var tf=new Set,nf={};function rf(e){let t=new cn;return Xd[e]&&(t.userData.kind=e,tf.add(t)),t}function af(e){for(let e in nf)nf[e].count=0;for(let t of tf){if(!t.parent){tf.delete(t);continue}if(!t.visible)continue;let n=t.userData.kind;nf[n]||(nf[n]=new Di(ef(n),$d,32),nf[n].frustumCulled=!1,nf[n].count=0,e.add(nf[n]));let r=nf[n];r.count>=32||(t.updateMatrix(),r.setMatrixAt(r.count++,t.matrix),r.instanceMatrix.needsUpdate=!0)}}function of(e,t){e.position.copy(t.p),e.quaternion.copy(t.q),e.userData.kind!==`buzzer`&&e.quaternion.multiply(Ul)}function sf(e,t,n=new G,r=new G){let[i,a]=Zd[e],o=t.q.clone().multiply(Ul);return n.set(0,0,i).applyQuaternion(o).add(t.p),r.set(0,0,a).applyQuaternion(o).add(t.p),{base:n,tip:r}}var cf=1024,lf=720;function uf(e,t,n,r,i={}){let a=document.createElement(`canvas`);a.width=e,a.height=t;let o=new Gi(a);o.colorSpace=Fe,o.generateMipmaps=!1,o.minFilter=s;let c=new ti(new na(n,r),new Ur({map:o,transparent:!0,...i}));return{canvas:a,ctx:a.getContext(`2d`),tex:o,mesh:c}}var df=class{constructor(e,t,n){this.info=t,this.act=n,Object.assign(this,uf(cf,lf,1.6,lf/cf*1.6,{depthTest:!1})),this.mesh.renderOrder=20,e.add(this.mesh),this.screen=`main`,this.typed=``,this.hover=-1,this.buttons=[]}get open(){return this.mesh.visible}show(e){let t=new G,n=new G;e.getWorldPosition(t),e.getWorldDirection(n),n.y=0,n.normalize(),this.mesh.position.copy(t).addScaledVector(n,1.7),this.mesh.position.y=Math.max(.6,t.y-.05),this.mesh.lookAt(t.x,this.mesh.position.y,t.z),this.mesh.visible=!0,this.screen=`main`,this.draw()}hide(){this.mesh.visible=!1}layout(){let e=this.info(),t=[],n=(e,n,r,i,a,o,s,c)=>t.push({x:e,y:n,w:r,h:i,label:a,action:o,value:s,on:c});return this.screen===`main`?(n(60,230,440,90,`Join PUBLIC room`,`join`,`PUBLIC`,e.code===`PUBLIC`),n(524,230,440,90,`New private room`,`private`),n(60,340,440,90,`Enter room code`,`keys`,`code`),n(524,340,440,90,`Change name`,`keys`,`name`),n(60,450,215,80,e.bots?`Bots: ON`:`Bots: OFF`,`bots`,null,e.bots),n(289,450,215,80,e.voice?`Mic: ON`:`Mic: OFF`,`voice`,null,e.voice),n(518,450,215,80,e.music?`Music: ON`:`Music: OFF`,`music`,null,e.music),n(747,450,217,80,e.vignette?`Comfort: ON`:`Comfort: OFF`,`vignette`,null,e.vignette),n(60,550,440,80,`Wipe my carvings`,`wipe`),n(524,550,440,80,e.code?`Leave room`:`Practice (offline)`,`leave`),n(312,642,400,68,`PLAY`,`close`,null,!0)):([...`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`].forEach((e,t)=>n(62+t%9*101,200+Math.floor(t/9)*92,92,82,e,`key`,e)),n(62,580,210,90,`Back`,`main`),n(290,580,210,90,`Delete`,`del`),this.screen===`name`&&n(518,580,210,90,`Space`,`key`,` `),n(746,580,216,90,`OK`,`ok`,null,!0)),t}draw(){let e=this.ctx,t=this.info();this.buttons=this.layout(),e.clearRect(0,0,cf,lf),e.fillStyle=`rgba(28,22,48,0.93)`,e.beginPath(),e.roundRect(4,4,1016,712,40),e.fill(),e.strokeStyle=`#ffcf4a`,e.lineWidth=8,e.stroke(),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#ffcf4a`,e.font=`900 76px system-ui,sans-serif`,e.fillText(this.screen===`main`?`LIMBFALL`:this.screen===`code`?`ROOM CODE`:`YOUR NAME`,cf/2,68),e.fillStyle=`#fff`,e.font=`bold 34px system-ui,sans-serif`,this.screen===`main`?(e.fillText(`You are ${t.name}`,cf/2,140),e.fillStyle=`#9ee7ff`,e.fillText(t.code?`Room ${t.code}  -  ${t.peers} other player${t.peers===1?``:`s`}${t.status?`  -  `+t.status:``}`:`Offline practice`,cf/2,188)):(e.font=`bold 56px ui-monospace,monospace`,e.fillText(this.typed+`_`,cf/2,150)),this.buttons.forEach((t,n)=>{e.fillStyle=n===this.hover?`#ff7a59`:t.on?`#2f9e6b`:`#4a3f77`,e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,18),e.fill(),e.fillStyle=`#fff`,e.font=`bold ${t.w<120?40:t.w<240?30:34}px system-ui,sans-serif`,e.fillText(t.label,t.x+t.w/2,t.y+t.h/2+2)}),this.tex.needsUpdate=!0}at(e){let t=e.x*cf,n=(1-e.y)*lf;return this.buttons.findIndex(e=>t>=e.x&&t<=e.x+e.w&&n>=e.y&&n<=e.y+e.h)}point(e){let t=e?this.at(e):-1;t!==this.hover&&(this.hover=t,this.draw())}click(e){let t=this.at(e);t>=0&&this.press(this.buttons[t])}press({action:e,value:t}){let n=this.screen===`code`?8:12;e===`keys`?(this.screen=t,this.typed=``):e===`key`?this.typed.length<n&&(this.typed+=t):e===`del`?this.typed=this.typed.slice(0,-1):e===`main`?this.screen=`main`:e===`ok`?(this.screen===`code`&&Du(this.typed)&&this.act(`join`,Du(this.typed)),this.screen===`name`&&this.typed.trim()&&this.act(`name`,Eu(this.typed)),this.screen=`main`):this.act(e,t),this.hover=-1,this.draw()}},ff=class{constructor(e){Object.assign(this,uf(512,128,.3,.075,{depthTest:!1})),this.mesh.position.set(0,-.43,-.9),this.mesh.renderOrder=15,e.add(this.mesh),this.key=``,this.show=0}tick(e,t,n){this.show-=e,this.mesh.visible=this.show>0||!!t||n<=35}set(e,t,n){let r=`${e}|${t}|${n}`;if(r===this.key)return;this.key=r,this.show=3.5;let i=this.ctx;i.clearRect(0,0,512,128),i.textAlign=`center`,i.fillStyle=`rgba(20,18,35,0.55)`,i.beginPath(),i.roundRect(56,6,400,30,15),i.fill(),i.fillStyle=e>40?`#5ee06a`:`#ff5a4d`,i.beginPath(),i.roundRect(60,10,Math.max(1,3.92*e),22,11),i.fill(),i.lineWidth=6,i.strokeStyle=`rgba(20,18,35,0.85)`,i.lineJoin=`round`;for(let[e,r,a]of[[t,76,36],[n,116,31]])i.font=`bold ${a}px system-ui,sans-serif`,i.strokeText(e,256,r,500),i.fillStyle=`#fff`,i.fillText(e,256,r,500);this.tex.needsUpdate=!0}};function pf(e){let t=new ha({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{amount:{value:0},tint:{value:new q(0,0,0)}},vertexShader:`varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`uniform float amount; uniform vec3 tint; varying vec2 p; void main(){ float r = length(p) / 0.3; float a = smoothstep(0.75 - amount*0.3, 1.35 - amount*0.3, r) * min(1.0, amount*1.4); if (a < 0.01) discard; gl_FragColor = vec4(tint, a); }`}),n=new ti(new na(2.4,2.4),t);return n.position.z=-.3,n.renderOrder=10,n.visible=!1,n.frustumCulled=!1,e.add(n),{mesh:n,uniforms:t.uniforms}}var mf=new TextEncoder,hf=new TextDecoder,gf=`Trystero`,_f=`trystero`,vf=(e,t)=>`${_f}:${e}:v${t}`,yf=Symbol.for(`${_f}.socketInitialFailure`),bf=Symbol.for(`${_f}.slot`),Y=e=>Error(`${gf}: ${e}`),xf=e=>{throw Y(e)},Sf=JSON.stringify,Cf=e=>{try{return JSON.parse(e)}catch{throw Y(`failed to parse JSON (${e.length} bytes)`)}},wf=e=>mf.encode(e),Tf=(e,t)=>mf.encodeInto(e,t),Ef=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);r<128?t+=1:r<2048?t+=2:r>=55296&&r<=56319&&n+1<e.length&&(e.charCodeAt(n+1)&64512)==56320?(t+=4,n++):t+=3}return t},Df=e=>hf.decode(e),Of={alphabet:`base64url`,omitPadding:!0},kf={alphabet:`base64url`},Af=Uint8Array.prototype.toBase64,jf=Uint8Array.fromBase64,Mf=typeof Af==`function`?e=>Af.call(e,Of):e=>{let t=``;for(let n=0;n<e.byteLength;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)},Nf=typeof jf==`function`?e=>jf(e,kf):e=>{let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t+`=`.repeat((4-t.length%4)%4)),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r},Pf=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,Ff=/^[A-Za-z0-9_-]+$/,If=e=>{let t=0n;for(let n of e)t=t<<8n|BigInt(n);return t},Lf=(e,t)=>{if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0},Rf=e=>{let t=wf(e),n=0x811c9dc5;for(let e=0;e<t.byteLength;e++)n=Math.imul(n^t[e],16777619);return n^=n>>>16,n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),(n^n>>>16)>>>0},zf=(e=4096)=>{let t=new Map;return{get size(){return t.size},get:e=>{if(!t.has(e))return;let n=t.get(e);return t.delete(e),t.set(e,n),n},has:e=>t.has(e),set:(n,r)=>{if(t.has(n))t.delete(n);else if(t.size>=e){let e=t.keys().next().value;e!==void 0&&t.delete(e)}t.set(n,r)},delete:e=>t.delete(e),clear:()=>t.clear(),keys:()=>[...t.keys()],entries:()=>[...t.entries()]}},Bf=()=>{},Vf=(e,t)=>console.error(`${gf} ${e} error:`,t),Hf=(e,t)=>{let n=new Set,r=0,i=(t,n)=>{try{let r=t(...n);r&&typeof r.then==`function`&&Promise.resolve(r).catch(t=>Vf(e,t))}catch(t){Vf(e,t)}};return[(a,o,s)=>{if(typeof a!=`function`)throw Y(`${e.endsWith(`handler`)?e:`${e} handler`} must be a function`);let c=o?.signal;if(c?.aborted)return Bf;let l=!!o?.once,u=c?new AbortController:null,d,f=()=>{switch(d.phase){case`closed`:return;case`replaying`:{let e=d.abortCleanup;d={phase:`closed`},e?.abort();return}case`live`:{let{entry:e,abortCleanup:r}=d;d={phase:`closed`},r?.abort(),n.delete(e)&&n.size===0&&t?.(!1);return}default:xf(d)}},p=[(...e)=>{d.phase===`live`&&(l&&f(),i(a,e))},f],m=()=>{switch(d.phase){case`replaying`:{if(d.epoch!==r){f();return}let e=n.size===0;d={phase:`live`,entry:p,abortCleanup:d.abortCleanup},n.add(p),e&&t?.(!0);return}case`live`:case`closed`:return;default:xf(d)}};if(d={phase:`replaying`,epoch:r,abortCleanup:u},u&&c&&c.addEventListener(`abort`,f,{once:!0,signal:u.signal}),o?.replay&&s){let e=()=>d;for(let t of s()){let n=e();if(n.phase!==`replaying`||n.epoch!==r){f();break}l&&f(),i(a,t)}}return m(),f},(...e)=>{for(let t of Array.from(n))t[0](...e)},()=>{r++;for(let e of Array.from(n))e[1]()},()=>n.size>0]},Uf=(e,t)=>{let n=null;return[(r,i)=>{if(typeof r!=`function`)throw Y(`${e} handler must be a function`);let a=i?.signal;if(a?.aborted)return Bf;if(n)throw Y(`${e} handler already registered; unsubscribe first`);let o=!!i?.once,s=a?new AbortController:null,c=!0,l=()=>{c&&(c=!1,s?.abort(),n?.[1]===l&&(n=null,t?.(null)))},u=((...e)=>{if(c)return o&&l(),r(...e)});return n=[u,l],s&&a&&a.addEventListener(`abort`,l,{once:!0,signal:s.signal}),t?.(u),l},()=>n?.[0]??null,()=>n?.[1]()]},Wf=(e,t)=>{for(let n of t){let t=e[n];Object.defineProperty(e,n,{get:()=>t,set:()=>{throw TypeError(`${gf}: ${n} is a method; call ${n}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return e},Gf=`__${_f}Auth`,Kf=(e,t)=>e<t?-1:+(e>t),qf=e=>console.warn(`${gf}: ${e}`),Jf=e=>qf(`no peer with id ${e} found`),Yf=()=>qf(`roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity`),Xf=(e,t)=>console.error(`${gf} ${e} error:`,t),Zf=e=>Xf(`action handler`,e),Qf=`peer disconnected`,$f=Y(Qf),ep=`peer banned`,tp=Y(ep),np=(e,t)=>({code:`banned`,message:e?`${ep}: ${e}`:ep,...e===void 0?{}:{reason:e},...t?{peerId:t}:{}}),rp=Y(`peer left room`),ip=Y(`room left`),ap=`room full`,op=Y(ap),sp=`operation aborted`,cp=`insufficient authority`,lp=Y(`invalid ECDSA P-256 public key`),up=e=>Y(`${e} must be a positive safe integer`),dp=e=>Y(`${e} requires roles() in joinRoom config`),fp=dp(`self-certifying room ID`),pp=e=>Y(`action type "${e}" cannot be redefined`),mp=e=>`invalid action ${e}`,hp=e=>`no active peer with id ${e}`,gp=e=>Y(`${e} is required`),{floor:_p}=Math,vp=(e,t)=>Array(e).fill(void 0).map(t),yp=248,bp=e=>{if(e<=0)return``;let t=new Uint8Array(Math.ceil(e*1.15)+4),n=``;for(;n.length<e;){crypto.getRandomValues(t);for(let r=0;r<t.byteLength&&n.length<e;r++){let e=t[r];e<yp&&(n+=Pf[e%62])}}return n},xp=Promise.all.bind(Promise),Sp=typeof window<`u`,Cp=Object.entries,wp=Object.fromEntries,Tp=Object.keys,Ep=Object.values,X=()=>{},Dp=`candidate`,Op=e=>(e!=null&&clearTimeout(e),null),kp=e=>{e?.unref?.()},Ap=(e,t)=>e instanceof Error&&e.message?e.message:typeof e==`string`&&e?e:Sf(e??t),jp=(e,t)=>e instanceof Error?e:Y(Ap(e,t)),Mp=(...e)=>Sf(e),Np=(e,t)=>{let n=[...e],r=(Math.trunc(t)||1)>>>0,i=()=>{r=r+0x6d2b79f5>>>0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},a=n.length;for(;a;){let e=_p(i()*a--),t=n[a];n[a]=n[e],n[e]=t}return n},Pp=(e,t=2**53-1)=>Rf(e)%t,Fp=new WeakSet,Ip=e=>(Fp.add(e),e),Lp=e=>Ip(Y(e)),Rp=RegExp(`^[0-9A-Za-z]{22}$`),zp=RegExp(`^(.+)~([0-9A-Za-z]{22})$`),Bp=e=>{let t=zp.exec(e);return t?.[1]&&t[2]?[t[1],t[2]]:[e,null]},Vp=(e,t)=>`${Bp(e)[0]}~${t}`,Hp=e=>{if(typeof Blob<`u`&&e instanceof Blob)return[2,e];if(e instanceof ArrayBuffer||ArrayBuffer.isView(e))return[2,e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)];let t=typeof e==`string`;return[+!t,wf(t?e:Sf(e))]},Up=(e,t)=>e.some(({urls:e})=>[e].flat().some(e=>t.test(e))),Wp=e=>!(!e||typeof e!=`object`||Array.isArray(e)),Gp=e=>typeof e==`string`&&e.length>0,Kp=e=>typeof e==`number`&&Number.isSafeInteger(e)&&e>0,qp=e=>typeof e==`string`&&e.length>=64&&e.length<=128,Jp=e=>Wp(e)&&e.v===1&&Gp(e.certId)&&Gp(e.issuerPubKey)&&Gp(e.subUserId)&&Gp(e.appId)&&Gp(e.roomId)&&Array.isArray(e.roles)&&e.roles.length>0&&e.roles.every(Gp)&&Kp(e.seq)&&Kp(e.iat)&&qp(e.sig),Yp=(e,t,n=3e4)=>{let r=zf(e);return[e=>{let i=Date.now(),a=r.get(e);return(!a||i-a[1]>n)&&(a=[0,i],r.set(e,a)),++a[0]>=t},e=>{r.delete(e)},e=>{let i=r.get(e);return!!(i&&Date.now()-i[1]<=n&&i[0]>=t)}]},Xp=2,Zp=1500,Qp=15e3,$p=32,em=1e4,tm=e=>e===void 0||typeof e==`string`&&e.length<=512,nm=(e,t)=>{let n=(0x811c9dc5^t)>>>0;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619)>>>0;return n},rm=e=>e.phase===`in-flight`||e.phase===`completed`,im=({fanout:e=Xp,pullTimeoutMs:t=Zp,periodicIntervalMs:n=Qp,maxPages:r=$p,canSync:i=()=>!0,getDirectPeers:a,isPeerSendable:o,sendPull:s})=>{let c=crypto.getRandomValues(new Uint32Array(1))[0],l=new Map,u=`active`,d=0,f=()=>{let e=0;for(let t of l.values())t.phase===`completed`&&e++;return e},p=()=>{let e=0;for(let t of l.values())rm(t)&&e++;return e},m=()=>{for(let e of l.values())if(e.phase===`in-flight`)return!0;return!1},h=e=>{let t=l.get(e);if(t)switch(t.phase){case`in-flight`:Op(t.timer),l.delete(e);return;case`completed`:case`cooldown`:l.delete(e);return;default:xf(t)}},g=(e,t)=>{let n=l.get(e);return n?.phase===`cooldown`?t>=n.until?(l.delete(e),!1):!0:!1},_=(e=!0)=>{let t=Date.now();return a().filter(n=>o(n)&&(!e||!g(n,t))).map(e=>[e,nm(e,c)]).sort((e,t)=>e[1]-t[1]||Kf(e[0],t[0])).map(([e])=>e)},v=(t,n)=>{let r=l.get(t);u!==`closed`&&r?.phase===`in-flight`&&r.pullId===n&&(Op(r.timer),o(t)?l.set(t,{phase:`cooldown`,until:Date.now()+em}):l.delete(t),f()<e&&x())},y=(e,n)=>{let r=setTimeout(()=>v(e,n),t);return kp(r),r},b=(e,t,n=0,a=!1)=>{if(u===`closed`||!i()||n>=r||!o(e))return h(e),!1;let c=l.get(e);c?.phase===`in-flight`&&Op(c.timer);let d=Symbol(),f=y(e,d);return l.set(e,{phase:`in-flight`,pullId:d,timer:f,pages:n+1,staleDigest:a}),Promise.resolve().then(()=>s(e,t)).catch(()=>v(e,d)),!0},x=()=>{if(u===`closed`||!i())return;let t=p();for(let n of _()){if(t>=e)break;!l.has(n)&&b(n)&&t++}},S=(e,t=!1)=>{if(u===`closed`||!i())return;let n=l.get(e);if(!n)b(e);else switch(n.phase){case`in-flight`:t&&!n.staleDigest&&l.set(e,{...n,staleDigest:!0});return;case`completed`:t&&b(e);return;case`cooldown`:b(e);return;default:xf(n)}},C=(e,t)=>{let n=l.get(e);u!==`closed`&&n?.phase===`in-flight`&&(t&&n.pages<r?b(e,t,n.pages,n.staleDigest):(Op(n.timer),n.staleDigest?(l.delete(e),b(e)):l.set(e,{phase:`completed`})))},w=(e,t=!1)=>{if(u===`closed`)return;let n=l.get(e);n?.phase===`in-flight`?n.staleDigest||l.set(e,{...n,staleDigest:!0}):l.delete(e),t&&S(e,!0),x()},T=t=>{h(t),u!==`closed`&&f()<e&&x()},E=()=>{u===`active`&&a().length!==0&&(u=`repull-queued`,queueMicrotask(()=>{if(u===`repull-queued`&&(u=`active`,i())){for(let[e,t]of l)switch(t.phase){case`completed`:l.delete(e);break;case`in-flight`:t.staleDigest||l.set(e,{...t,staleDigest:!0});break;case`cooldown`:break;default:xf(t)}x()}}))},D=n>0?setInterval(()=>{if(u===`closed`||!i()||m())return;let e=_();if(e.length===0&&(e=_(!1)),e.length===0)return;let t=e[d++%e.length];b(t)},n):void 0;return kp(D),{pullPeer:S,onSyncPage:C,onPeerJoined:w,onPeerDisconnected:T,scheduleRepull:E,isPullInFlight:e=>l.get(e)?.phase===`in-flight`,destroy:()=>{u=`closed`,D!==void 0&&clearInterval(D);for(let e of l.values())e.phase===`in-flight`&&Op(e.timer);l.clear()}}},am={name:`ECDSA`,namedCurve:`P-256`},om={name:`ECDSA`,hash:`SHA-256`},sm=`AES-GCM`,cm=12,lm=`HMAC`,um=6e5,dm=new Uint8Array(32),fm=wf(vf(`room-aes`,3)),pm=wf(vf(`room-hmac`,3)),mm=zf(4096),hm=zf(64),gm=115792089210356248762697446949407573529996955224135760342422259061068512044369n,_m=gm>>1n,vm=e=>{if(e.byteLength!==64)return e;let t=If(e.subarray(32,64));if(t<=_m)return e;let n=e.slice(),r=gm-t;for(let e=63;e>=32;e--)n[e]=Number(r&255n),r>>=8n;return n},ym=e=>{if(e.byteLength!==64)return!1;let t=If(e.subarray(0,32)),n=If(e.subarray(32,64));return t>0n&&t<gm&&n>0n&&n<=_m},bm=async e=>new Uint8Array(await crypto.subtle.digest(`SHA-256`,typeof e==`string`?wf(e):e)),xm=async(e,t)=>vm(new Uint8Array(await crypto.subtle.sign(om,e,t))),Sm=(e,t,n)=>crypto.subtle.verify(om,e,t,n),Cm=async e=>{let t=mm.get(e);if(t!==void 0)return t;let n=Mf(await bm(e));return mm.set(e,n),n},wm=(e,t,n)=>{let r=Sf([e,t,n]),i=hm.get(r);if(i)return i;let a=(async()=>{let[r,i]=await Promise.all([crypto.subtle.importKey(`raw`,wf(e),`PBKDF2`,!1,[`deriveBits`]),bm(Sf([vf(`pbkdf2-master`,3),t,n]))]),a=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,salt:i,iterations:um,hash:`SHA-256`},r,256));try{let e=await crypto.subtle.importKey(`raw`,a,`HKDF`,!1,[`deriveKey`]),[t,n]=await Promise.all([crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:dm,info:fm},e,{name:sm,length:256},!1,[`encrypt`,`decrypt`]),crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:dm,info:pm},e,{name:lm,hash:`SHA-256`,length:256},!1,[`sign`,`verify`])]);return{aesKey:t,hmacKey:n}}finally{a.fill(0)}})();return a.catch(()=>{hm.delete(r)}),hm.set(r,a),a},Tm=async(e,t,n)=>{if(!e){let e=await bm(Sf([vf(`room-aes`,3),t,n]));return crypto.subtle.importKey(`raw`,e,{name:sm},!1,[`encrypt`,`decrypt`])}return(await wm(e,t,n)).aesKey},Em=(e,t)=>t===void 0?{name:sm,iv:e}:{name:sm,iv:e,additionalData:wf(t)},Dm=async(e,t,n)=>{let r=crypto.getRandomValues(new Uint8Array(cm)),i=new Uint8Array(await crypto.subtle.encrypt(Em(r,n),await e,wf(t))),a=new Uint8Array(cm+i.byteLength);return a.set(r,0),a.set(i,cm),Mf(a)},Om=async(e,t,n)=>{if(typeof t!=`string`||!Ff.test(t))throw Y(`invalid ciphertext`);let r=Nf(t);if(r.byteLength<28||Mf(r)!==t)throw Y(`invalid ciphertext`);return Df(await crypto.subtle.decrypt(Em(r.subarray(0,cm),n),await e,r.subarray(cm)))},km=`${_f}:user_identity:v1:`,Am=`${_f}_identity_v1`,jm=`identities`,Mm=e=>Y(`IndexedDB ${e} failed`),Nm=wf(vf(`idb-key-probe`,1)),Pm=e=>({userId:e.userId,signPubJwk:e.signPubJwk,sign:t=>xm(e.privateKey,t)}),Fm=()=>new Promise((e,t)=>{let n=indexedDB.open(Am,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(jm)||e.createObjectStore(jm)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error??Mm(`open`))}),Im=(e,t)=>new Promise((n,r)=>{let i=e.transaction(jm,`readonly`).objectStore(jm).get(t);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Mm(`get`))}),Lm=(e,t,n)=>new Promise((r,i)=>{let a=e.transaction(jm,`readwrite`),o,s=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`staged`,value:e};return;case`done`:return;default:xf(o)}},c=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`done`},i(e instanceof Error?e:a.error??Mm(n));return;case`done`:return;default:xf(o)}};o={phase:`pending`},a.oncomplete=()=>{switch(o.phase){case`staged`:{let{value:e}=o;o={phase:`done`},r(e);return}case`pending`:o={phase:`done`},i(Mm(n));return;case`done`:return;default:xf(o)}},a.onabort=()=>c(a.error),a.onerror=e=>c(e?.target?.error??a.error);try{t(a.objectStore(jm),s)}catch(e){c(e)}}),Rm=(e,t,n)=>Lm(e,(e,r)=>{r(n),e.put(n,t)},`put`),zm=(e,t,n)=>Lm(e,(e,r)=>{let i=e.get(t);i.onsuccess=()=>{let a=i.result;a===void 0?(r([n,!1]),e.add(n,t)):r([a,!0])}},`add`),Bm=async(e,t,n)=>{if(!e||typeof e!=`object`||!e.userId||!e.signPubJwk||!e.privateKey||!await t(e.userId,e.signPubJwk))return!1;try{return await n(await xm(e.privateKey,Nm),Nm,e.signPubJwk)}catch{return!1}},Vm=async(e,t)=>{let n=`${km}${e}`,r=async()=>{let e=await Fm();try{return await t(e)}finally{e.close()}},i=typeof navigator<`u`?navigator.locks:void 0;return typeof i?.request==`function`?i.request(n,r):r()},Hm=(e,t,n,r)=>Vm(e,async i=>{let a=async a=>await Bm(a,n,r)?a:Rm(i,e,await t()),o=await Im(i,e);if(o!==void 0)return Pm(await a(o));let[s,c]=await zm(i,e,await t());return Pm(c?await a(s):s)}),Um=62n,Wm=4096,Gm=2097152,Km=8192,qm=wf(vf(`identity-self-test`,1)),Jm=Y(`invalid custom user identity; userId does not match signPubJwk`),Ym=Y(`invalid custom user identity; use "local", "none", loader, or importUserIdentity()`),Xm=Y(`invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature`),Zm=(e,t)=>{let n=Um**BigInt(t),r=If(e)%n,i=``;for(let e=0;e<t;e++)i=Pf[Number(r%Um)]+i,r/=Um;return i},Qm=e=>{let t,n;if(typeof e==`string`){if(e.length!==87||e[43]!==`.`)return null;t=e.slice(0,43),n=e.slice(44)}else{if(!e||typeof e!=`object`||e.d!==void 0||e.kty&&e.kty!==`EC`||e.crv&&e.crv!==`P-256`||typeof e.x!=`string`||typeof e.y!=`string`||!e.x||!e.y)return null;t=e.x,n=e.y}try{let e=Nf(t),r=Nf(n);if(e.byteLength!==32||r.byteLength!==32||Mf(e)!==t||Mf(r)!==n)return null;let i=new Uint8Array(65);return i[0]=4,i.set(e,1),i.set(r,33),i}catch{return null}},$m=(e=``,t=``,n=`P-256`,r=`EC`)=>({crv:n,kty:r,x:e,y:t}),eh=e=>{if(typeof e==`object`&&e){let t=ih.get(e);if(t)return t.compactPub}return Qm(e)?typeof e==`string`?e:`${e.x}.${e.y}`:null},th=e=>{let t=eh(e);if(!t)throw lp;return t},nh=e=>typeof e==`string`&&Qm(e)?$m(e.slice(0,43),e.slice(44)):null,rh=zf(),ih=new WeakMap,ah=new Map,oh=e=>{if(typeof e==`object`&&e){let t=ih.get(e);if(t)return t}let t=eh(e);return t?rh.get(t):void 0},sh=(e,t)=>{if(typeof e==`object`&&e){let t=ih.get(e);if(t)return Promise.resolve(t)}let n=Qm(e);if(!n)return Promise.resolve(null);let r=typeof e==`string`?e.slice(0,43):e.x,i=typeof e==`string`?e.slice(44):e.y,a=`${r}.${i}`,o=rh.get(a);if(o)return Promise.resolve(o);let s=ah.get(a);if(s)return s;let c=(async()=>{try{let[e,o,s]=await Promise.all([t?Promise.resolve(t):crypto.subtle.importKey(`raw`,n,am,!1,[`verify`]),bm(`${vf(`pid`,1)}:${a}`),bm(`${vf(`uid`,1)}:${a}`)]),c=Object.freeze($m(r,i)),l={compactPub:a,cleanJwk:c,verifyKey:e,peerId:Zm(o,20),userId:Zm(s,22)};return ih.set(c,l),rh.set(a,l),l}catch{return null}finally{ah.delete(a)}})();return ah.set(a,c),c},ch=e=>typeof e==`string`&&Rp.test(e),lh=(()=>{let e=new Map,t=0;return{get:t=>{let n=e.get(t);return n!==void 0&&(e.delete(t),e.set(t,n)),n},set:(n,r)=>{let i=e.get(n);for(i!==void 0&&(t-=i.byteLength,e.delete(n));e.size>=Km||e.size>0&&t+r.byteLength>Gm;){let n=e.keys().next().value;if(n===void 0)break;let r=e.get(n);r&&(t-=r.byteLength),e.delete(n)}e.set(n,r),t+=r.byteLength}}})(),uh=new Map,dh=(e,t,n)=>{if(!e||e.byteLength!==64)return!1;let r=oh(n);if(r&&t.byteLength<=Wm){let n=lh.get(`${r.compactPub}:${Mf(e)}`);if(n)return Lf(n,t)}return fh(e,t,n,r)},fh=async(e,t,n,r)=>{let i=r??await sh(n);if(!i)return!1;if(t.byteLength>Wm){if(!ym(e))return!1;try{return await Sm(i.verifyKey,e,t)}catch{return!1}}let a=`${i.compactPub}:${Mf(e)}`,o=lh.get(a);if(o)return Lf(o,t);if(!ym(e))return!1;let s=uh.get(a);if(s&&Lf(s[0],t))return s[1];let c=t.slice(),l=Sm(i.verifyKey,e,c).then(e=>e?(lh.set(a,c),uh.get(a)?.[1]===l&&uh.delete(a),!0):(uh.get(a)?.[1]===l&&uh.delete(a),!1),()=>(uh.get(a)?.[1]===l&&uh.delete(a),!1));return uh.set(a,[c,l]),l},ph=(e,t,n)=>{let r=oh(t);return r?r[n]===e:sh(t).then(t=>!!(t&&t[n]===e))},mh=(e,t)=>!!(e&&typeof e==`string`)&&ph(e,t,`peerId`),hh=(e,t)=>ch(e)&&ph(e,t,`userId`),gh=async e=>{let t=await crypto.subtle.generateKey(am,e,[`sign`,`verify`]),n=await crypto.subtle.exportKey(`jwk`,e?t.privateKey:t.publicKey),r=await sh($m(n.x,n.y),t.publicKey);if(!r)throw lp;return[t,n,r]},_h=`__default__`,vh=8,yh=e=>e||_h,bh=new Map,xh=zf(),Sh=zf(),Ch=e=>{let t=bh.get(e);return t||(t={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},bh.set(e,t)),t},wh=(e,t)=>{let n=e.opTail.catch(X).then(t);return e.opTail=n.catch(X),n},Th=0,Eh=()=>`c${++Th}`,Dh=(e,t=``,n=Ch(e).epoch)=>`${t}\0${n}\0${e}`,Oh=()=>gh(!1).then(([e,,t])=>({peerId:t.peerId,signPrivateKey:e.privateKey,signPublicKey:e.publicKey,signPubJwk:t.cleanJwk,sign:t=>xm(e.privateKey,t)})),kh=(e,t)=>{let n=Dh(yh(e),t),r=xh.get(n);if(r)return r;let i=Oh();return i.catch(()=>{xh.get(n)===i&&xh.delete(n)}),xh.set(n,i),i},Ah=new WeakMap,jh=new WeakSet,Mh=async()=>{let[e,,t]=await gh(!1);return{userId:t.userId,signPubJwk:t.cleanJwk,privateKey:e.privateKey}},Nh=()=>Mh().then(e=>{let t=Pm(e);return jh.add(t),t}),Ph=e=>!!(e&&typeof e==`object`&&typeof e.userId==`string`&&ch(e.userId)&&e.signPubJwk&&Qm(e.signPubJwk)&&typeof e.sign==`function`),Fh=(e,t,n=e.signPubJwk)=>{let r=jh.has(e),i={userId:e.userId,signPubJwk:n,sign:r?e.sign:async t=>vm(new Uint8Array(await e.sign(t))),persistence:t},a=Ah.get(e);return a!==void 0&&Ah.set(i,a),r&&jh.add(i),i},Ih=async e=>{if(!Ph(e))throw Ym;let t=await sh(e.signPubJwk);if(!t||t.userId!==e.userId)throw Jm;if(!jh.has(e)){let n;try{n=new Uint8Array(await e.sign(qm.slice()))}catch(e){throw Y(`custom user identity sign() failed startup check: ${e instanceof Error?e.message:String(e)}`)}let r=vm(n);if(r.byteLength!==64||!await Sm(t.verifyKey,r,qm))throw Xm}return Fh(e,e.persistence??`custom`,t.cleanJwk)},Lh=()=>{try{return typeof globalThis<`u`&&`indexedDB`in globalThis&&!!globalThis.indexedDB}catch{return!1}},Rh=e=>e===`none`||(e===void 0||e===`local`)&&!Lh(),zh=e=>{let t=e?.identity;if(t!==void 0&&t!==`none`&&t!==`local`&&typeof t!=`function`){if(Ph(t)){let e=oh(t.signPubJwk);if(e&&e.userId!==t.userId)throw Jm}else throw Ym}},Bh=(e,t=``,n=Ch(e).epoch)=>{let r=Dh(e,t,n),i=Sh.get(r);if(i)return i;let a=Nh().then(e=>Fh(e,`none`));return a.catch(()=>{Sh.get(r)===a&&Sh.delete(r)}),Sh.set(r,a),a},Vh=Y(`identity epoch superseded by clearUserIdentity`),Hh=(e,t,n)=>{let r=wh(t,async()=>{if(t.epoch!==n)throw Vh;let r=await Hm(e,Mh,hh,dh);return jh.add(r),Fh(r,`local`)}).finally(()=>{t.inFlightLoad?.promise===r&&(t.inFlightLoad=null)});return t.inFlightLoad={epoch:n,promise:r},r},Uh=async(e,t,n,r)=>{let i=n?.identity;if(typeof i==`function`)return Ih(await i({appId:e,roomId:t}));if(i!==void 0&&i!==`none`&&i!==`local`)return Ih(i);let a=yh(e),o=Ch(a);if((i===`none`||i===`local`?i:Lh()?`local`:`none`)===`none`)return Bh(a,r,o.epoch);if(!Lh())return qf(`IndexedDB unavailable; falling back to identity: 'none'`),Bh(a,r,o.epoch);for(let e=0;e<vh;e++){let e=o.epoch,t=o.inFlightLoad?.epoch===e?o.inFlightLoad.promise:Hh(a,o,e);try{let n=await t;if(o.epoch===e)return n}catch{if(o.epoch!==e)continue;return qf(`IndexedDB unavailable; falling back to identity: 'none'`),Bh(a,r,e)}}return Bh(a,r,o.epoch)},Wh=[0,0],Gh=6e4,Kh=1e4,qh=5e3,Jh=64,Yh=(e,t,n=1)=>Sf([vf(e,n),...t]),Xh=e=>Array.isArray(e)&&e.length===2&&Kp(e[0])&&typeof e[1]==`number`&&Number.isSafeInteger(e[1])&&e[1]>=0,Zh=(e,t)=>e[0]-t[0]||e[1]-t[1],Qh=async(e,t)=>{let n=wf(t);return Mf(typeof e==`function`?vm(await e(n)):await xm(e,n))},$h=(e,t,n)=>{try{let r=dh(Nf(n),wf(t),e);return typeof r==`boolean`?r:r.catch(()=>!1)}catch{return!1}},eg=(e,t=1/0)=>{let n=new Set,r=(e,t)=>{if(t>Jh)return null;if(e===null||typeof e==`boolean`)return String(e);if(typeof e==`number`)return Number.isFinite(e)?Sf(e):null;if(typeof e==`string`)return Sf(e);if(typeof e!=`object`)return null;let i=e;if(n.has(i))return null;let a=Array.isArray(i);if(!a){let e=Object.getPrototypeOf(i);if(e!==Object.prototype&&e!==null)return null}n.add(i);try{if(a){let e=[];for(let n=0;n<i.length;n++){let a=r(i[n],t+1);if(a===null)return null;e.push(a)}return`[${e.join(`,`)}]`}let e=i,n=Tp(e).sort(),o=[];for(let i=0;i<n.length;i++){let a=n[i],s=e[a];if(s===void 0)continue;let c=r(s,t+1);if(c===null)return null;o.push(`${Sf(a)}:${c}`)}return`{${o.join(`,`)}}`}finally{n.delete(i)}},i=r(e,0);if(i===null)return 0;let a=Ef(i);return a>t?1:[i,a]},tg=e=>{let t=eg(e);if(!Array.isArray(t))throw Y(`value must be valid finite JSON`);return t[0]},ng=(e=0)=>{let t=e,n=0;return{peek:()=>t,observe:(e,r=qh)=>{let i=Math.min(e,Date.now()+r);i>t&&(t=i,n=0)},next:(e=0)=>{let r=Date.now(),i=Math.max(r,t+1,e),a=r+qh;return i<=a?t=i:a>t&&(t=a),n=0,i},nextHlc:(e,r=Wh,i=Kh)=>{let a=Date.now(),o=Math.max(a,t,r[0]);if(o>a+i)throw Y(`state clock skew exceeded for "${e}"`);let s=o>t&&o>r[0]?0:Math.max(o===t?n:-1,o===r[0]?r[1]:-1)+1,c=a+qh;return o<=c?(t=o,n=s):c>t&&(t=c,n=0),[o,s]}}},rg=(e,t,n=512)=>{let r=zf(n);return{consume:(n,i=1)=>{let a=Date.now(),o=r.get(n);if(!o)return t<i?!1:(r.set(n,[t-i,a]),!0);let s=Math.max(0,a-o[1])/1e3;return s>0&&(o[0]=Math.min(t,o[0]+s*e),o[1]=a),o[0]<i?!1:(o[0]-=i,!0)},delete:e=>{r.delete(e)},clear:()=>{r.clear()}}},{min:ig}=Math,ag=3333,og=6e4,sg=Y(`relay socket closed`),cg=zf(256),lg=e=>e.phase===`connecting`||e.phase===`open`,ug=e=>e.phase===`backoff-wait`||e.phase===`parked-offline`,dg=new Set,fg=new WeakMap,pg=e=>!!e.isClosed,mg=`auto`,hg=!1,gg=null,_g=(e,t,n,r=!1)=>e.relayConfig?.urls||(r?Np(t,Pp(e.appId)):t).slice(0,e.relayConfig?.redundancy??n),vg=()=>{hg=!0,dg.forEach(e=>e[0]())},yg=()=>{hg=!1,cg.clear(),dg.forEach(e=>e[1]())},bg=()=>{if(gg||typeof addEventListener!=`function`)return;let e=new AbortController,{signal:t}=e;addEventListener(`online`,yg,{signal:t}),addEventListener(`offline`,vg,{signal:t}),typeof document<`u`&&typeof document.addEventListener==`function`&&document.addEventListener(`visibilitychange`,()=>{!hg&&document.visibilityState===`visible`&&yg()},{signal:t}),gg=()=>e.abort()},xg=e=>{e.onopen=e.onclose=e.onmessage=null,e.close()},Sg=(e,t,n)=>{let r={url:e,isClosed:!1,send:X},i=new Set,a={phase:`parked-offline`,didOpen:!1},o=e=>{i.forEach(t=>t(e)),i.clear()},s=()=>{let{promise:e,resolve:t,reject:n}=Promise.withResolvers();return e.catch(X),Object.defineProperty(e,yf,{value:()=>a.phase===`open`||a.phase===`closed`||hg?Promise.resolve(null):a.phase===`backoff-wait`&&a.attemptFailure?Promise.resolve(a.attemptFailure):new Promise(e=>{i.add(e)}),enumerable:!1,configurable:!0}),{promise:e,resolve:t,reject:n}},c=s();r.ready=c.promise;let l=()=>{c=s(),r.ready=c.promise};mg===`auto`&&bg();let u=e=>e.phase===`open`||e.didOpen,d=()=>{switch(a.phase){case`closed`:case`connecting`:case`open`:return;case`backoff-wait`:if(clearTimeout(a.timer),hg){a={phase:`parked-offline`,didOpen:a.didOpen};return}break;case`parked-offline`:if(hg)return;break;default:xf(a)}let i=a.didOpen,s=new WebSocket(e);r.socket=s,r.url=s.url??e,a={phase:`connecting`,socket:s,didOpen:i},s.onclose=()=>{if(!lg(a)||a.socket!==s)return;let t=a.phase===`open`,n=u(a);if(r.send=X,t&&l(),hg){a={phase:`parked-offline`,didOpen:n},t||o(null);return}let i=t?null:Y(`failed to connect to relay ${r.url}`);i&&o(i);let c=cg.get(e)??ag;cg.set(e,c);let f=setTimeout(d,Math.random()*c);cg.set(e,ig(c*2,og)),a={phase:`backoff-wait`,didOpen:n,timer:f,attemptFailure:i}},s.onmessage=e=>{try{t(String(e.data))}catch{}},s.onopen=()=>{if(a.phase!==`connecting`||a.socket!==s)return;let t=a.didOpen;a={phase:`open`,socket:s},o(null),c.resolve(r),cg.set(e,ag),t&&n?.()},r.send=e=>{s.readyState===1&&s.send(e)}},f=[()=>{switch(a.phase){case`closed`:case`parked-offline`:return;case`backoff-wait`:clearTimeout(a.timer),a={phase:`parked-offline`,didOpen:a.didOpen},o(null);return;case`connecting`:case`open`:{let e=a.phase===`open`,t=u(a),n=a.socket;r.send=X,a={phase:`parked-offline`,didOpen:t},e&&l(),o(null),xg(n);return}default:xf(a)}},()=>{a.phase!==`closed`&&(cg.set(e,ag),ug(a)&&d())}];return dg.add(f),fg.set(r,()=>{!hg&&ug(a)&&f[1]()}),r.close=()=>{if(a.phase===`closed`)return;let t=a;switch(r.isClosed=!0,r.send=X,a={phase:`closed`},o(null),c.reject(sg),dg.delete(f),fg.delete(r),cg.delete(e),t.phase){case`parked-offline`:break;case`backoff-wait`:clearTimeout(t.timer);break;case`connecting`:case`open`:xg(t.socket);break;default:xf(t)}},hg||d(),r},Cg=()=>{let e=new WeakMap;return{forRelay:t=>{let n=e.get(t);return n||(n=Object.create(null),e.set(t,n)),n}}},wg=new WeakMap,Tg=e=>{if(e&&typeof e==`object`){let t=wg.get(e);t&&(wg.delete(e),t())}},Eg=(e,t,n)=>{let r=new Map,i=new WeakMap,a=new WeakMap,o=new WeakSet,s=n??pg,c=e=>{let t=i.get(e);t!==void 0&&r.get(t)===e&&r.delete(t)};return{register:(e,t)=>{let n=r.get(e);return n&&s(n)&&(c(n),a.delete(n),n=void 0),n?fg.get(n)?.():(n=t(),r.set(e,n),i.set(n,e)),n},lease:(e,n)=>{fg.get(e)?.(),a.set(e,(a.get(e)??0)+1);let r=Promise.resolve(n).then(e=>e);r.catch(X);let i=n[yf];typeof i==`function`&&Object.defineProperty(r,yf,{value:i,enumerable:!1,configurable:!0});let l=!1;return wg.set(r,()=>{if(l)return;l=!0;let n=a.get(e);!n||n<=0||(n>1?a.set(e,n-1):(a.delete(e),c(e),!o.has(e)&&!s(e)&&(o.add(e),t?.(e))))}),r},evict:c,getSockets:()=>wp([...r.entries()].flatMap(([t,n])=>{let r=s(n)?void 0:e(n);return r?[[t,r]]:[]}))}},Dg=16384,Og=65536,kg=17408,Ag=1e4,jg=12e4,Mg=0,Ng=1,Pg=2,Fg=3,Ig=4,Lg=5,Rg=64,zg=36,Bg=48,Vg=6,Hg=14,Ug=Dg-Hg,Wg=Og-Hg,Gg=256*1024**2,Kg=1024**2,qg=1024,Jg=64,Yg=128,Xg=8,Zg=32,Qg=`payload exceeds receiver size limit`,$g=mp(`payload`),e_=0,t_=1,n_=2,r_={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},i_=e=>e.phase===`failed`||e.phase===`done`,a_=(e,t)=>{let n=Object.assign(Y(t),{kind:e});return e===`aborted`&&(n.name=`AbortError`),n},o_=e=>{if(e?.aborted)throw a_(`aborted`,sp)},s_=e=>new DataView(e.buffer,e.byteOffset,e.byteLength),c_=(e,t,n=Vg)=>{let r=new Uint8Array(n);return r[0]=3,r[1]=e,s_(r).setUint32(2,t),r},l_=(e,t,n)=>{let r=()=>{let i=jg-(Date.now()-e());if(i>0){let e=setTimeout(r,i);kp(e),n(e)}else t()},i=setTimeout(r,jg);return kp(i),i},u_=e=>Df(e.subarray(2,34)).replaceAll(`\0`,``),d_=(e,t)=>{let n;try{n=e()}catch{return t(!1)}return typeof n==`boolean`?t(n):Promise.resolve(n).then(e=>t(e===!0),()=>t(!1))},f_=(e,t,n)=>t===n_?n?e.slice():e:t===t_?Cf(Df(e)):Df(e),p_=(e,t,n,r)=>{try{e.onProgress(t,n,r)}catch(e){Xf(`progress handler`,e)}},m_=(e,t,n,r)=>{p_(e,1,n,r);try{e.receiver?.(t,n,r)}catch(e){Zf(e)}},h_=({resolveTransport:e,getPeerIds:t,canReceiveFromPeer:n,onPeerError:r,broadcastInline:i,checkAborted:a=o_,onUnknownType:o,maxReceiveBytes:s=Gg})=>{if(!Number.isSafeInteger(s)||s<=0)throw up(`maxReceiveBytes`);let c=new Map,l=new Map,u=new Map,d=new Map,f=new Map,p=new Map,m=new Set,h=new Map,g=new WeakSet,_=null,v=0,y=0,b=0,x=0,S=!1,C=!1,w=()=>a_(`disconnected`,Qf),T=mp(`frame`),E=e=>e.state.phase!==`closed`,D=e=>Math.min(s,e?.maxPayloadBytes??s),O=()=>{S&&(C=!0)},k=(t,n,i=!0)=>{let a=e(t,!0);a&&!g.has(a)&&(g.add(a),qf(`${n}; disconnecting peer ${t}`),r(t,i?Lp(n):Y(n)))},A=(e,t,n,r,i=``)=>{if(!t||!t.isOpen)return;let a=wf(i).subarray(0,200),o=c_(r,n,Vg+a.length);o.set(a,Vg);try{if(t.bufferedAmount>Kg)throw Y(`control send buffer is full`);t.sendFrame(o,n)}catch{k(e,`unable to send action control`,!1)}},j=(t,n,r,i=``)=>{A(t,e(t,!0),n,r,i)},M=(e,t,n,r)=>{n?.[3](t),l.get(e.type)?.onReject?.(e.peerId,e.metadata,t),r!==void 0&&j(e.peerId,r,Ig,t)},N=e=>{for(let t of Array.from(m))t.message.peerId===e&&(m.delete(t),m.add(t))},P=e=>{b--;let t=(h.get(e)??1)-1;t>0?h.set(e,t):h.delete(e)},ee=(e,t)=>{let n=r_[e.state.phase],r=r_[t.phase],{peerId:i,size:a}=e.message,o=f.get(i);n.reserved!==r.reserved&&(x+=r.reserved?a:-a,r.reserved||O()),n.waiting!==r.waiting&&(r.waiting?m.add(e):m.delete(e)),n.active!==r.active&&o&&(r.active?o.activeBulk=e:o.activeBulk===e&&(o.activeBulk=null,N(i))),e.state=t,t.phase===`buffered`&&O()},F=e=>{if(e.state.phase===`closed`)return!1;let{peerId:t}=e.message,n=f.get(t);e.unbindScopeAbort?.(),e.unbindScopeAbort=null,e.timer=Op(e.timer);let r=e.controller;if(e.controller=null,e.kind===`inline`){e.state={phase:`closed`};let t=n?.inlineQueues.get(e.queueKey);if(t){let r=t.indexOf(e);r>=0&&t.splice(r,1),t.length||n.inlineQueues.delete(e.queueKey)}}else n?.bulkTransfers.delete(e.transferId),ee(e,{phase:`closed`});return n&&(n.pendingCount--,y--,n.pendingCount||f.delete(t)),r?.abort(),!0},te=(e,t)=>{F(e)&&M(e.message,t,e.scope,e.kind===`bulk`?e.transferId:void 0)},I=e=>{if(e.state.phase!==`pending`)return null;let{peerId:t}=e.message;if(b>=Yg||(h.get(t)??0)>=Xg)return te(e,`too many pending receive decisions`),null;let n=new AbortController;return e.controller=n,b++,h.set(t,(h.get(t)??0)+1),e.kind===`inline`?e.state={phase:`deciding`,data:e.state.data}:ee(e,{phase:`deciding`}),n},ne=e=>{if(e.kind===`inline`)switch(e.state.phase){case`pending`:case`deciding`:return e.state={phase:`ready`,data:e.state.data},!0;case`ready`:return!0;case`closed`:return!1;default:return xf(e.state)}switch(e.state.phase){case`pending`:case`deciding`:return ee(e,{phase:`queued`}),!0;case`queued`:case`accepted`:case`receiving`:case`buffered`:return!0;case`closed`:return!1;default:return xf(e.state)}},re=e=>{if(e.state.phase!==`queued`)return;let t=f.get(e.message.peerId);!t||t.activeBulk!==null||x+e.message.size>s||(e.lastSeenAt=Date.now(),ee(e,{phase:`accepted`}),j(e.message.peerId,e.transferId,Fg))},ie=e=>{switch(e.state.phase){case`receiving`:return e.state;case`accepted`:{let t=e.message.size;try{let n={phase:`receiving`,data:new Uint8Array(t),seenChunks:new Uint8Array(Math.ceil(Math.ceil(t/e.chunkSize)/8)),offset:0};return ee(e,n),n}catch{return te(e,`unable to allocate receive buffer`),de(),null}}case`pending`:case`deciding`:case`queued`:case`buffered`:case`closed`:return null;default:return xf(e.state)}},ae=e=>{if(e.state.phase!==`receiving`)return;let{data:t}=e.state;ee(e,{phase:`buffered`,data:t})},oe=e=>e.kind===`inline`?e.state.phase===`ready`:r_[e.state.phase].admitted,L=(e,t)=>{if(e.state.phase!==`pending`)return oe(e);if(e.message.size>D(t))return te(e,Qg),!1;let n=e.scope?e.scope[2]:t.receiveGate;if(!n)return t.receiver?ne(e):!1;let r=I(e);if(!r)return!1;let{peerId:i}=e.message,a=!1,o=d_(()=>n({byteLength:e.message.size,peerId:i,signal:r.signal,...e.message.metadata===void 0?{}:{metadata:e.message.metadata}}),t=>(a||(a=!0,P(i)),e.state.phase===`deciding`?t?ne(e):(te(e,`payload rejected by receiver`),!1):!1));return typeof o==`boolean`?o:(o.then(()=>de()),!1)},se=(e,t,n,r)=>{let i;try{i=f_(n,e.message.format,r)}catch{F(e),k(e.message.peerId,$g);return}F(e),m_(t,i,e.message.peerId,e.message.metadata)},ce=e=>{let t=l.get(e.message.type);if(t&&(e.state.phase!==`pending`||L(e,t))&&e.state.phase===`ready`){if(t.receiver)se(e,t,e.state.data,!0);else if(!e.scope){let{data:t}=e.state,{lastSeenAt:n,message:r}=e;F(e),me(r,t,!0,!0,n)}}},le=e=>{let t=l.get(e.message.type);if(t)switch(e.state.phase){case`pending`:L(e,t)&&t.receiver&&re(e);return;case`queued`:t.receiver&&re(e);return;case`buffered`:t.receiver&&se(e,t,e.state.data,!1);return;case`deciding`:case`accepted`:case`receiving`:case`closed`:return;default:xf(e.state)}},ue=(e,t)=>{let n=f.get(e)?.inlineQueues.get(t);for(;n?.[0];){let e=n[0];if(ce(e),E(e))break}},de=()=>{if(S)C=!0;else{S=!0;try{do{C=!1;for(let e of m)le(e);for(let[e,t]of f){for(let e of t.bulkTransfers.values())e.state.phase===`buffered`&&le(e);for(let n of t.inlineQueues.keys())ue(e,n)}}while(C)}finally{S=!1,C=!1}}},fe=()=>{_||(_=setTimeout(pe,Ag),kp(_))},pe=()=>{_=Op(_);let e=Date.now(),t=!1;for(let[n,r]of p){for(let[n,i]of r){for(;i.length>0&&e-i[0].receivedAt>1e4;)i.shift();i.length===0?r.delete(n):t=!0}r.size===0&&p.delete(n)}t&&fe()},me=(e,t,n=!1,r=!1,i=Date.now())=>{let a=Date.now(),o=p.get(e.peerId);o||(o=new Map,p.set(e.peerId,o));let s=o.get(e.type);for(s||(s=[],o.set(e.type,s));s.length>0&&a-s[0].receivedAt>1e4;)s.shift();s.length>=Zg&&s.shift(),s.push({admitted:n,message:e,data:r?t:t.slice(),receivedAt:i}),fe()},he=(e,t)=>({message:e,scope:t,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),ge=e=>{E(e)&&!e.timer&&(e.timer=l_(()=>e.lastSeenAt,()=>{te(e,`action transfer timed out`),de()},t=>{E(e)?e.timer=t:clearTimeout(t)}))},_e=(e,t=!1)=>{let{peerId:n}=e.message,r=f.get(n);if(y>=qg||(r?.pendingCount??0)>=Jg)return M(e.message,`too many pending transfers`,e.scope,e.kind===`bulk`?e.transferId:void 0),!1;if(r||(r={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},f.set(n,r)),r.pendingCount++,y++,e.kind===`inline`){let t=r.inlineQueues.get(e.queueKey)??[];t.push(e),r.inlineQueues.set(e.queueKey,t)}else r.bulkTransfers.set(e.transferId,e),ee(e,{phase:`pending`});if(t||ge(e),e.scope){let t=e.scope[1],n=()=>{te(e,`receive cancelled`),de()};if(t.aborted)return n(),!1;let r=new AbortController;t.addEventListener(`abort`,n,{once:!0,signal:r.signal}),e.unbindScopeAbort=()=>r.abort()}return!0},ve=(e,t)=>{let n=()=>!!(t.receiver||t.receiveGate);if(!n())return;let r=Date.now();for(let i of Array.from(p.keys())){if(!n())break;for(;n();){let n=p.get(i),a=n?.get(e);if(!a||a.length===0){n&&(n.delete(e),n.size===0&&p.delete(i));break}if(r-a[0].receivedAt>1e4){a.shift();continue}if(a[0].admitted&&!t.receiver)break;let o=a.shift();if(a.length===0&&(n.delete(e),n.size===0&&p.delete(i)),o.message.size>D(t))M(o.message,Qg);else if(o.admitted||t.receiver&&!t.receiveGate&&!f.get(i)?.inlineQueues.has(e)){let r;try{r=f_(o.data,o.message.format,!1)}catch{n&&(n.delete(e),n.size===0&&p.delete(i)),k(i,$g);break}m_(t,r,i,o.message.metadata)}else{let t={...he(o.message),kind:`inline`,queueKey:e,state:{phase:`pending`,data:o.data}};_e(t,!0)&&(ue(i,e),ge(t))}}}},R=(e,t)=>{let n=l.get(e.type);if(!n)return t!==void 0&&j(e.peerId,t,Ig,`unregistered action`),null;let r=n.receiveScope?.(e.peerId,e.metadata);return r===null||r?.[1].aborted?(t!==void 0&&j(e.peerId,t,Ig,`unexpected response`),null):e.size>D(n)?(M(e,Qg,r,t),null):[n,r]},ye=e=>{for(let t of u.get(e)?.values()??[])t.fail(w());u.delete(e),d.delete(e),p.delete(e);let t=f.get(e);if(t){for(let e of Array.from(t.bulkTransfers.values()))F(e);for(let e of Array.from(t.inlineQueues.values()))e.slice().forEach(e=>{F(e)})}de()},be=(e,t)=>new Promise((n,r)=>{let i=()=>{try{a(t)}catch(e){r(e)}};if(t.aborted){i();return}let o=new AbortController;t.addEventListener(`abort`,i,{once:!0,signal:o.signal}),e.then(n,r).finally(()=>{o.abort()})}),xe=async(e,t,n,r,i,o,s,c,l)=>{n();let u=s??e.waitForDrain(r);if(u!==!0){if(!await u)throw a(r),a_(`disconnected`,`data channel stopped draining`);n()}c?.();try{e.sendFrame(t,i,o)}catch{let e=w();throw l?.(e),e}},Se=async(e,t,n,r,i,o,s,c,l)=>{let{promise:d,resolve:f,reject:p}=Promise.withResolvers();d.catch(X);let m=u.get(e)??new Map;if(m.has(r))throw Y(`action transfer id in use`);u.set(e,m);let h=(e,t=!1,n)=>{if(i_(g))return;let r=!0;g.phase===`offering`?(r=g.sent,clearTimeout(g.timer),g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r},p(e)):g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r}},g={phase:`offering`,sent:!1,timer:l_(()=>g.phase===`offering`?g.lastSeen:0,()=>h(a_(`timeout`,`action offer timed out`)),e=>{g.phase===`offering`?g.timer=e:clearTimeout(e)}),lastSeen:Date.now()},_=()=>g,v=()=>{if(g.phase===`failed`)throw g.error;try{if(a(l),!t.isOpen)throw w()}catch(e){throw h(e),e}};m.set(r,{accept:()=>g.phase===`offering`&&g.sent?(clearTimeout(g.timer),g={phase:`streaming`},f(),!0):!1,fail:(e,t=!1)=>{h(e,t)},touch:()=>{g.phase===`offering`&&(g.lastSeen=Date.now())}});let y=l?new AbortController:null;y&&l&&l.addEventListener(`abort`,()=>{try{a(l)}catch(e){h(e)}},{once:!0,signal:y.signal});try{let a=(t.maxBulkFrameBytes??16384)>=Og,u=a?Wg:Ug,f=n;a&&(f=n.slice(),f[1]|=Rg),await xe(t,f,v,l,r,!0,void 0,()=>{g.phase===`offering`&&(g.sent=!0)},e=>{h(e,!1,!1)}),await d;for(let n=0;n<o;n+=u){v();let a=Math.min(u,o-n),d=c_(Pg,r,Hg+a);s_(d).setFloat64(Vg,n),d.set(i instanceof Uint8Array?i.subarray(n,n+a):new Uint8Array(await i.slice(n,n+a).arrayBuffer()),Hg),await xe(t,d,v,l,r),m.forEach(e=>e.touch()),c?.((n+a)/o,e,s)}v(),_().phase===`streaming`&&(g={phase:`done`})}catch(n){h(n);let i=_();throw i.phase===`failed`&&i.didSendOffer&&!i.fromReceiver&&t.isOpen&&t.bufferedAmount<=Kg&&A(e,t,r,Lg),i.phase===`failed`?i.error:n}finally{let t=_();t.phase===`offering`&&clearTimeout(t.timer),y?.abort(),m.delete(r),!m.size&&u.get(e)===m&&u.delete(e)}},Ce=(e,t,n,r)=>{if(t.length<Vg||(n===Fg||n===Lg)&&t.length!==Vg||n===Ig&&t.length>206){k(e,mp(`control`));return}let i=r.getUint32(2);if(n===Fg){let t=u.get(e);t?.get(i)?.accept()&&t.forEach(e=>e.touch());return}if(n===Ig){u.get(e)?.get(i)?.fail(a_(`rejected`,Df(t.subarray(Vg))),!0);return}if(n===Lg){let t=f.get(e)?.bulkTransfers.get(i);t&&(F(t),t.scope?.[3](`response cancelled by sender`)),de();return}let a=t.length>=Hg?r.getFloat64(Vg):NaN,o=t.subarray(Hg),s=f.get(e)?.bulkTransfers.get(i);if(!s)return;let c=s.message.size,d=s.chunkSize;if(!r_[s.state.phase].active||!Number.isSafeInteger(a)||a<0||a>=c||a%d!==0||!o.length||o.length!==Math.min(d,c-a)){k(e,mp(`chunk`));return}let p=ie(s);if(!p)return;let h=a/d,g=h>>>3,_=1<<(h&7);if((p.seenChunks[g]&_)!==0){k(e,mp(`chunk`));return}p.seenChunks[g]|=_,p.data.set(o,a),p.offset+=o.length;let v=Date.now();s.lastSeenAt=v;for(let e of m)e.state.phase===`queued`&&l.get(e.message.type)?.receiver&&(e.lastSeenAt=v);if(p.offset===c){let e=l.get(s.message.type);e?.receiver?se(s,e,p.data,!1):ae(s),de()}else{let t=l.get(s.message.type);t&&p_(t,p.offset/c,e,s.message.metadata)}};return{makeWireAction:(n,r={})=>{let o=!!r.sendToPending,s=!!r.receiveWhilePending,{maxPayloadBytes:u,receiveScope:f}=r,p=c.get(n);if(p){if(p.sendToPending!==o||p.receiveWhilePending!==s||p.maxPayloadBytes!==u||p.receiveScope!==f)throw pp(n);return p.action}let m=wf(n);if(!n||n.includes(`\0`)||m.length>32)throw Y(`action type must be 1–32 non-null UTF-8 bytes`);let h={...u===void 0?{}:{maxPayloadBytes:u},...f?{receiveScope:f}:{},receiver:null,receiveGate:null,onReject:null,onProgress:X};l.set(n,h);let g={onMessage:e=>{h.receiver=e,ve(n,h),de()},onReceive:e=>{h.receiveGate=e,e&&ve(n,h),de()},onReject:e=>{h.onReject=e},onProgress:e=>{h.onProgress=e},send:async(n,r,s,c,l)=>{if(a(l),n===void 0)throw Y(`action data cannot be undefined`);let[u,f]=Hp(n),p=f instanceof Uint8Array?f.byteLength:f.size,h=s===void 0?``:Sf(s),g=s===void 0?0:Ef(h);if(g>16336)throw Y(`action metadata is too large`);let _=zg+g+p<=Dg,y=_?0:v++>>>0,b=_?zg:Bg,x=new Uint8Array(b+g+(_?p:0));x[0]=3,x[1]=(_?Mg:Ng)|u<<4,x.set(m,2);let S=s_(x);S.setUint16(34,g),_||(S.setUint32(36,y),S.setFloat64(40,p)),g>0&&Tf(h,x.subarray(b,b+g)),_&&x.set(f instanceof Uint8Array?f:new Uint8Array(await f.arrayBuffer()),b+g);let C=r!=null;if(!C&&_&&!o&&i){let e=i(x,e=>c?.(1,e,s),l);if(typeof e==`boolean`?e:await e)return}let T=C?[r].flat():t(o),E=[...new Set(T)];if(C&&E.length===0)throw a_(`disconnected`,`target peer list must not be empty`);let D=[];for(let t of E){let n=e(t,o);if(!n||!n.isOpen){if(C)throw a_(`disconnected`,hp(t))}else D.push([t,n])}let O=[],k=e=>{e.catch(X),O.push(e)};for(let[e,t]of D)if(_){a(l);let n=d.get(e),r=n?void 0:t.waitForDrain(l);if(r===!0){try{t.sendFrame(x)}catch{throw w()}c?.(1,e,s);continue}let i=(async()=>{await n,await xe(t,x,()=>{if(a(l),!t.isOpen)throw w()},l,void 0,void 0,r),c?.(1,e,s)})(),o=i.catch(X).finally(()=>{d.get(e)===o&&d.delete(e)});d.set(e,o),k(n&&l?be(i,l):i)}else k(Se(e,t,x,y,f,p,s,c,l));O.length>0&&await xp(O)}};return c.set(n,{sendToPending:o,receiveWhilePending:s,maxPayloadBytes:u,receiveScope:f,action:g}),g},handleData:(e,t)=>{if(t.byteLength<2||t.byteLength>65536){k(e,T);return}let r=new Uint8Array(t);if(r[0]!==3){k(e,`incompatible action protocol version`);return}let i=r[1]&15,a=r[1]>>>4&3,s=r[1]>>>6,l=s_(r);if(i>Lg||a>n_||s>+(i===Ng)||i>Ng&&a!==e_||i!==Pg&&r.length>16384){k(e,T);return}if(i>=Pg){Ce(e,r,i,l);return}let u=i===Mg?zg:Bg;if(r.length<u){k(e,mp(`header`));return}let d=u_(r),p=c.get(d);if(!p&&o&&(o(d),p=c.get(d)),!n(e,!!p?.receiveWhilePending))return;let m=l.getUint16(34),h=u+m,g=i===Mg?r.length-h:l.getFloat64(40),_=i===Ng?l.getUint32(36):0;if(!d||h>r.length||!Number.isSafeInteger(g)||g<0||i===Ng&&(g===0||h!==r.length)){k(e,mp(`proposal`));return}let v;try{m&&(v=Cf(Df(r.subarray(u,h))))}catch{k(e,mp(`metadata`));return}let y={peerId:e,type:d,format:a,size:g,metadata:v};if(i===Mg){let t=r.subarray(h),n=R(y);if(!n)return;let[i,o]=n,s=o?`${d}\0${o[0]}`:d,c=!!(o?o[2]:i.receiveGate);if(i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){let n;try{n=f_(t,a,!0)}catch{k(e,$g);return}m_(i,n,e,v);return}if(!i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){me(y,t);return}let l={...he(y,o),kind:`inline`,queueKey:s,state:{phase:`pending`,data:t.slice()}};_e(l,!0)&&(ue(e,s),ge(l));return}if(f.get(e)?.bulkTransfers.has(_)){k(e,`duplicate action offer`);return}let b=R(y,_);if(!b)return;let x={...he(y,b[1]),kind:`bulk`,transferId:_,chunkSize:s===1?Wg:Ug,state:{phase:`closed`}};_e(x)&&de()},clearPeer:ye}},g_=1e4,__=(e,t,n=g_)=>t?.aborted?!1:e.readyState!==`open`||e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)?e.readyState===`open`:new Promise(r=>{let i=!1,a=null,o=new AbortController,s=()=>u(!0),c=()=>u(!1),l=t=>{e[t](`bufferedamountlow`,s),e[t](`close`,c),e[t](`error`,c)},u=e=>{i||(i=!0,l(`removeEventListener`),o.abort(),a=Op(a),r(e))};a=setTimeout(()=>u(!1),n),kp(a),l(`addEventListener`),t?.addEventListener(`abort`,c,{once:!0,signal:o.signal}),e.readyState!==`open`||t?.aborted?u(!1):e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)&&u(!0)}),v_=(e,t=40,n=150,r)=>{if(e.isDead)return r?.(),X;e.setHandlers({connect:X,data:X,stream:X,close:X,error:X});let i=e.channel;if(!i||i.readyState!==`open`)return e.destroy(),r?.(),X;let a=typeof i.addEventListener==`function`,o,s=()=>{switch(o.phase){case`done`:return;case`grace-hold`:Op(o.graceTimer),Op(o.capTimer);break;case`draining`:Op(o.capTimer);break;default:xf(o)}o={phase:`done`},a&&(i.removeEventListener(`bufferedamountlow`,l),i.removeEventListener(`close`,s),i.removeEventListener(`error`,s)),e.destroy(),r?.()},c=()=>i.readyState!==`open`||typeof i.bufferedAmount!=`number`||i.bufferedAmount<=0,l=()=>{o.phase===`draining`&&c()&&s()},u=setTimeout(s,Math.max(t,n));if(kp(u),t>0){let e=setTimeout(()=>{o.phase===`grace-hold`&&(o={phase:`draining`,capTimer:o.capTimer},l())},t);kp(e),o={phase:`grace-hold`,graceTimer:e,capTimer:u}}else o={phase:`draining`,capTimer:u};if(a){try{i.bufferedAmountLowThreshold=0}catch{}i.addEventListener(`bufferedamountlow`,l),i.addEventListener(`close`,s),i.addEventListener(`error`,s)}return t<=0&&l(),s},y_=(e,t)=>({get isOpen(){let n=e.channel?.readyState;return(!t||t())&&!e.isDead&&n!==`closing`&&n!==`closed`},get bufferedAmount(){return typeof e.channel?.bufferedAmount==`number`?e.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=e.connection?.sctp?.maxMessageSize;return typeof t==`number`&&Number.isFinite(t)&&t>=65536?Og:Dg},sendFrame:t=>{e.sendData(t)},waitForDrain:n=>n?.aborted||t&&!t()||e.isDead?!1:!e.channel||__(e.channel,n),close:()=>e.destroy()}),b_=[`offer`,`answer`,`candidate`],x_=131072,S_=64,C_=65536,w_=4096,T_=256,E_=6e4,D_=/^[0-9A-Za-z]{20}$/,O_=/^[\w.~:!-]{1,64}$/,k_=(e,t,n)=>`${e}|${t}|${n}`,A_=(e,t)=>typeof e==`string`&&e.length>0&&e.length<=t&&O_.test(e),j_=e=>typeof e==`string`&&D_.test(e),M_=e=>A_(e,S_),N_=e=>{if(typeof e==`string`){if(e.length>x_)return null;try{let t=Cf(e);return Wp(t)?t:null}catch{return null}}return Wp(e)?e:null},P_=(e,t)=>typeof e[t]==`string`&&e[t]?e[t]:void 0,F_=e=>!!(e&&typeof e==`object`&&typeof e.signal==`function`&&typeof e.destroy==`function`&&typeof e.setHandlers==`function`),I_=e=>{let t=N_(e);if(!t)return null;let n=typeof e==`string`,r=b_.some(e=>e in t);return`peerId`in t&&!j_(t.peerId)||(r||t.offerId!==void 0)&&!M_(t.offerId)||b_.some(e=>{if(!(e in t))return!1;let n=t[e];return typeof n!=`string`||n===``||n.length>(e===`candidate`?w_:C_)})||`peer`in t&&(n||t.peer!==void 0&&!F_(t.peer))?null:[P_(t,`peerId`)??``,P_(t,`offer`),P_(t,`answer`),P_(t,`candidate`),P_(t,`offerId`),F_(t.peer)?t.peer:void 0]},L_=e=>Up([...e.turnConfig??[],...e.rtcConfig?.iceServers??[]],/^turns?:/i),R_=e=>e===`closed`||e===`failed`,z_=e=>{let{connection:t,channel:n}=e;return e.isDead||R_(t.connectionState)||R_(t.iceConnectionState)||n?.readyState===`closing`||n?.readyState===`closed`?`stale`:!n||n.readyState!==`open`?`transient`:`live`},B_=23333,V_=57333,H_=12,U_=7533,W_=23333,G_=e=>!e||e.phase===`exhausted`,K_=e=>e?.phase===`retrying`||e?.phase===`exhausted`,q_=e=>{for(let t=0;t<e.length;t++){let n=e[t];n?.phase===`retrying`&&Op(n.retryTimer),e[t]=void 0}e.length=0},J_=e=>{for(let t=0;t<e.length;t++){let n=e[t];if(n)switch(n.phase){case`reserved`:e[t]=void 0;break;case`retrying`:Op(n.retryTimer),e[t]={phase:`exhausted`,sendCandidate:n.sendCandidate};break;case`exhausted`:break;default:xf(n)}}},Y_=(e,t)=>{let n=e.relaySlots[t];n&&(n.phase===`retrying`&&Op(n.retryTimer),e.relaySlots[t]=void 0)},X_=(e,t)=>{e?.relaySlots[t]?.phase===`reserved`&&(e.relaySlots[t]=void 0)},Z_=(e,t,n)=>(e.outbound.phase===`advertising`||e.outbound.phase===`answered`)&&(!t||e.outbound.peer===t)&&(n===void 0||e.outbound.offerId===n),Q_=e=>{switch(e.outbound.phase){case`idle`:return e.relaySlots.some(Boolean);case`allocating`:case`advertising`:case`answered`:return!0;default:return xf(e.outbound)}},$_=(e,t)=>{let n=0;for(let[r,i]of e)r!==t&&i.connection.phase!==`connected`&&((i.outbound.phase===`allocating`||Z_(i)&&!i.outbound.peer.isDead)&&n++,i.inbound.phase===`answering`&&!i.inbound.peer.isDead&&n++);return n},e1=e=>e.connection.phase===`disconnected`&&e.inbound.phase===`idle`&&!Q_(e),t1=e=>{for(let[t,n]of e)e1(n)&&e.delete(t)},n1=new WeakMap,r1=e=>{e&&!e.isDead&&e.destroy()},i1=e=>{n1.delete(e),e.inbound.phase===`answering`&&Op(e.inbound.expiryTimer),e.inbound={phase:`idle`}},a1=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer===t&&(i1(e),e.connectedPeer!==t&&r1(t))},o1=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer!==t&&r1(e.inbound.peer),i1(e),e.connection={phase:`connected`,peer:t,unhealthySince:null}},s1=(e,t)=>{e?.connection.phase===`connected`&&e.connection.peer===t&&(e.connection={phase:`disconnected`})},c1=e=>{if(e.connection.phase!==`connected`)return;let{peer:t}=e.connection;e.connection={phase:`disconnected`},r1(t)},l1=e=>{switch(n1.delete(e),q_(e.relaySlots),e.outbound.phase){case`idle`:case`allocating`:break;case`advertising`:case`answered`:Op(e.outbound.expiryTimer),e.outbound.peer!==e.connectedPeer&&r1(e.outbound.peer);break;default:xf(e.outbound)}e.outbound={phase:`idle`},e.didReportFailure=!1},u1=()=>({outbound:{phase:`idle`},inbound:{phase:`idle`},connection:{phase:`disconnected`},relaySlots:[],didReportFailure:!1,get offerPeer(){return Z_(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase===`answering`?this.inbound.peer:null},get connectedPeer(){return this.connection.phase===`connected`?this.connection.peer:null}}),d1=(e,t)=>{let n=e.get(t);if(n)return n;if(e.size>=T_){let t,n;for(let[r,i]of e){if(e1(i)){t=r;break}n===void 0&&i.connection.phase===`disconnected`&&(n=r)}let r=t??n;if(r!==void 0){let t=e.get(r);t&&(r1(t.answeringPeer),l1(t),i1(t)),e.delete(r)}}let r=u1();return e.set(t,r),r},f1=e=>{let{appId:t,getRoomId:n,config:r,peerStates:i,getRootTopicPlaintext:a,rootTopicP:o,selfTopicP:s,toPlain:c,toCipher:l,isLeaving:u,onError:d,checkoutOffers:f,claimLeasedOffer:p,reclaimLeasedOffer:m,encryptOffer:h,initPeer:g,connectPeer:_,disconnectPeer:v,announceIntervals:y,announceIntervalMs:b,getSelfIdNow:x,selfIdP:S,onPeerDiscovered:C,shouldConnectPeer:w}=e,T=[],E=zf(512),D=zf(512),O=new Map,k=()=>S,A=e=>Cm(Mp(a(),e)),j=e=>$_(i,e)>=64,M=(e,i)=>{if(u()||e.connection.phase===`connected`||e.didReportFailure)return;e.didReportFailure=!0;let a=L_(r);d?.({code:`peer-connect-failed`,peerId:i,turnConfigured:a,message:`could not connect to peer ${i} after exchanging SDP; ${a?`verify TURN server URLs and credentials`:`configure TURN via turnConfig or rtcConfig.iceServers`}`,appId:t,roomId:n()})},N=(e,r,i)=>{let a=`${e}:${r}`,o=Date.now(),s=E.get(a);s!==void 0&&o-s<E_||(E.set(a,o),d?.({code:`decrypt-failed`,peerId:e,stage:r,message:`failed to decrypt ${r} (incorrect password or corrupted signal)`,appId:t,roomId:n(),cause:i}))},P=(e,t)=>{let n=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&n.inbound.phase===`answering`&&n.inbound.peer===t&&(n.inbound.didSendAnswer&&M(n,e),a1(n,t),t1(i))},W_);return kp(n),n},ee=(e,t,n=V_)=>{let r=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&Z_(n,void 0,t)&&(n.outbound.phase===`answered`&&M(n,e),l1(n),t1(i))},n);return kp(r),r},F=(e,t,n,r)=>{let a=()=>{e.offerPeer===n&&e.connection.phase!==`connected`&&(e.outbound.phase===`answered`&&M(e,t),l1(e)),v(n,t),t1(i)};n.setHandlers({connect:()=>{D.delete(t),_(n,t)},...r?{signal:r}:{},close:a,error:a})},te=(e,t)=>{switch(e.outbound.phase){case`advertising`:return Promise.resolve([e.outbound.peer,e.outbound.offerSdp,e.outbound.offerId]);case`allocating`:return e.outbound.promise;case`answered`:return Promise.resolve(null);case`idle`:break;default:return xf(e.outbound)}if(j(t))return Promise.resolve(null);let n=()=>u()||e.outbound.phase!==`allocating`||e.outbound.promise!==r,r=(async()=>{let r=x()??await k(),i;try{i=(await f(1,!1,(e,t)=>h(e,r,t),H_))[0]}catch(e){if(n())return null;throw e}if(!i){if(n())return null;throw Y(`failed to allocate offer peer`)}let{peer:a,offer:o}=i,s=i.offerId||bp(H_);if(n())return a.destroy(),null;let c=[],l=ee(t,s);return e.didReportFailure=!1,e.outbound={phase:`advertising`,peer:a,offerId:s,offerSdp:o,expiryTimer:l,bufferedCandidates:c},F(e,t,a,t=>{if(e.connection.phase!==`connected`&&Z_(e,a,s)){e.outbound.bufferedCandidates.push(t);for(let n of e.relaySlots)K_(n)&&n.sendCandidate(t)}}),[a,o,s]})().finally(()=>{e.outbound.phase===`allocating`&&e.outbound.promise===r&&(e.outbound={phase:`idle`})});return e.outbound={phase:`allocating`,promise:r},r},I=(e,t,n,r)=>{let i=[];Z_(e)?(Op(e.outbound.expiryTimer),e.outbound.peer===n&&e.outbound.offerId===r?(i=e.outbound.bufferedCandidates,J_(e.relaySlots)):(q_(e.relaySlots),e.connectedPeer!==e.outbound.peer&&r1(e.outbound.peer))):q_(e.relaySlots),e.outbound={phase:`answered`,peer:n,offerId:r,expiryTimer:ee(t,r,B_),bufferedCandidates:i}},ne=async(e,t,n,r=0)=>{let a=i.get(t);if(!a||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase===`answered`){X_(a,e);return}if(a.relaySlots[e]?.phase!==`reserved`)return;let o,s,c;try{[o,s,c]=await xp([A(t),te(a,t),k()])}catch(t){throw X_(a,e),t1(i),t}if(!s){X_(a,e);return}if(u()){l1(a);return}if((e=>e.connection.phase===`connected`)(a)||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.relaySlots[e]?.phase!==`reserved`){X_(a,e);return}let[d,f,p]=s,m=e=>{!u()&&a.connection.phase!==`connected`&&Z_(a,d,p)&&e.type===`candidate`&&l(e,c,p).then(e=>{!u()&&a.connection.phase!==`connected`&&Z_(a,d,p)&&n(o,Sf({peerId:c,offerId:p,candidate:e.sdp}))}).catch(X)},h=setTimeout(()=>{if(r>=2||u()||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.outbound.peer!==d||a.outbound.offerId!==p){let n=i.get(t);n&&n.connection.phase!==`connected`&&(r>=2&&Z_(n,d,p)?n.relaySlots[e]={phase:`exhausted`,sendCandidate:m}:Y_(n,e),t1(i))}else a.relaySlots[e]={phase:`reserved`},ne(e,t,n,r+1).catch(e=>{u()||Xf(`signal`,e)})},r===0&&y[e]===void 0?2e3:(y[e]??b)*.9);kp(h),n(o,Sf({peerId:c,offerId:p,offer:f})),a.relaySlots[e]={phase:`retrying`,retryTimer:h,sendCandidate:m},a.outbound.bufferedCandidates.forEach(m)},re=async(e,t,n,r,i,a)=>{if(e.inbound.phase!==`answering`||e.inbound.peer.isDead||e.inbound.replay.offer!==r||e.inbound.replay.offerId!==i)return;let{replay:o}=e.inbound,s=o.lastSentAt[t];if(s!==void 0&&Date.now()-s<1e3)return;o.lastSentAt[t]=Date.now();let c=await A(n);if(!u()&&e.connection.phase!==`connected`&&e.inbound.phase===`answering`&&e.inbound.replay===o){let e=e=>{a(c,e)};o.relays[t]=e,o.messages.forEach(e)}},ie=(e,t,n)=>{let r=`${e}|${n}|${t}`,i=O.get(r);if(i)return i;let a=c({type:`offer`,sdp:t},e,n).catch(t=>(N(e,`offer`,t),null)).finally(()=>{O.delete(r)});return O.set(r,a),a},ae=async(e,t,n,a,o)=>{if(!a)return;let s=x()??await k();if(w&&!w(t,`inbound`))return;let c=i.get(t);if(c&&(c.inbound.phase===`answering`||c.outbound.phase===`answered`))return re(c,e,t,n,a,o);if(c&&Q_(c)&&s<t||j(t))return;let d=await ie(t,n,a);if(!d||u())return;let f=d1(i,t);if(f.connection.phase===`connected`)return;if(f.inbound.phase===`answering`||f.outbound.phase===`answered`)return re(f,e,t,n,a,o);if(Q_(f)){if(s<t)return;l1(f)}if(j(t)){t1(i);return}let p=g(!1,r),m={offer:n,offerId:a,messages:[],lastSentAt:[],relays:[]};m.lastSentAt[e]=Date.now();let h=P(t,p),y=[];f.didReportFailure=!1,f.inbound={phase:`answering`,peer:p,offerId:a,expiryTimer:h,didSendAnswer:!1,replay:m};let b=e=>!u()&&e.inbound.phase===`answering`&&e.inbound.peer===p&&!p.isDead,S=()=>{f.inbound.phase===`answering`&&f.inbound.peer===p&&f.connection.phase!==`connected`&&f.inbound.didSendAnswer&&M(f,t),a1(f,p),v(p,t),t1(i)};if(p.setHandlers({connect:()=>{D.delete(t),_(p,t)},close:S,error:S}),p.isDead){a1(f,p),t1(i);return}let C=await A(t);if(!b(f)||f.inbound.replay!==m)return;m.relays[e]=e=>{o(C,e)};let T=Promise.resolve(),E=e=>{T=T.then(async()=>{let t=await l(e,s,a);if(!b(f))return;let n=e.type===`answer`,r=Sf({peerId:s,offerId:a,...n?{answer:t.sdp}:{candidate:t.sdp}}),i=Date.now();if(m.messages.push(r),m.relays.forEach((e,t)=>{e&&(m.lastSentAt[t]=i,e(r))}),n&&y){f.inbound.didSendAnswer=!0;let e=y;y=null,e.forEach(E)}}).catch(X)};p.setHandlers({signal:e=>{!b(f)||e.type!==`answer`&&e.type!==`candidate`||(e.type===`candidate`&&y?y.push(e):E(e))}}),await p.signal(d)},oe=async(e,t,n,r)=>{if(!n)return;let a=i.get(e);if(!r&&!a?.offerPeer&&!a?.answeringPeer)return;let o;try{o=await c({type:Dp,sdp:t},e,n)}catch{return}let s=i.get(e),l=r&&!r.isDead?r:s&&Z_(s,void 0,n)?s.outbound.peer:s?.inbound.phase===`answering`&&s.inbound.offerId===n?s.inbound.peer:null;l&&!l.isDead&&l.signal(o)},L=async(e,t,n,r)=>{if(!n)return;if(w&&!w(e,r?`outbound`:`inbound`)){if(r)m(r),r1(r);else{let t=i.get(e);t&&Z_(t,void 0,n)&&l1(t)}return}let a=x()??await k(),o;try{o=await c({type:`answer`,sdp:t},e,n)}catch(t){r&&(m(r),r1(r)),N(e,`answer`,t);return}if(r){if(!p(r)||r.isDead){r1(r);return}let t=d1(i,e);if(t.connection.phase===`connected`||t.outbound.phase===`answered`||t.inbound.phase===`answering`&&!t.inbound.peer.isDead&&a>e){r.destroy();return}t.inbound.phase===`answering`&&a1(t,t.inbound.peer),l1(t),I(t,e,r,n),F(t,e,r),r.signal(o);return}let s=i.get(e);if(!s||s.outbound.phase!==`advertising`||s.outbound.offerId!==n||s.outbound.peer.isDead)return;let l=s.outbound.peer;I(s,e,l,n),l.signal(o)},se=(e,t,n,r)=>A(e).then(e=>{!u()&&n.connection.phase!==`connected`&&n.inbound.phase===`idle`&&n.outbound.phase!==`answered`&&r(e,Sf({peerId:t}))});return{handleMessage:e=>async(t,n,r)=>{try{if(u())return;T[e]=r;let a=I_(n);if(!a)return;let[c,l,d,f,p,m]=a,h=x();if(!c||h&&c===h)return;let[g,_,v]=await xp([o,s,k()]);if(c===v||u()||t!==g&&t!==_)return;C?.(c,e,r);let y=i.get(c);if(y?.connection.phase===`connected`){let e=z_(y.connection.peer);if(e===`live`){y.connection.unhealthySince=null;return}if(e===`stale`)c1(y);else{let e=Date.now();if(e-(y.connection.unhealthySince??=e)<U_)return;c1(y)}}if(!l&&!d&&!f){if(w&&!w(c,`outbound`)||!i.has(c)&&j(c))return;let t=d1(i,c);if(t.inbound.phase!==`idle`||t.connection.phase===`connected`||t.outbound.phase===`answered`)return;if(v>=c&&!t.offerPeer){let n=n1.get(t);n||(n=[],n1.set(t,n));let i=n[e];if(i!==void 0&&Date.now()-i<1e3)return;n[e]=Date.now(),await se(c,v,t,r);return}G_(t.relaySlots[e])&&(t.relaySlots[e]={phase:`reserved`},await ne(e,c,r));return}if(l){await ae(e,c,l,p,r);return}if(f){await oe(c,f,p,m);return}d&&await L(c,d,p,m)}catch(e){u()||Xf(`signal`,e)}},dialPeer:e=>{j_(e)&&k().then(t=>{if(u()||!e||e===t||w&&!w(e,`outbound`)||!i.has(e)&&j(e))return;let n=d1(i,e);if(n.connection.phase===`connected`||n.inbound.phase!==`idle`||n.outbound.phase!==`idle`||!T.some(Boolean))return;let r=Date.now(),a=D.get(e);if(a&&r<a[1])return;let o=(a?.[0]??0)+1;D.set(e,[o,r+Math.min(6e4,2e3*2**(o-1))]),T.forEach((r,i)=>{r&&(t<e?n.outbound.phase!==`answered`&&G_(n.relaySlots[i])&&(n.relaySlots[i]={phase:`reserved`},ne(i,e,r).catch(e=>{u()||Xf(`signal`,e)})):se(e,t,n,r).catch(X))})}).catch(e=>{u()||Xf(`signal`,e)})}}},p1=18e4,m1=20,h1=Y(`room left while preparing offer`),g1=e=>{let t=new WeakMap,n=new Set,r=!1,i=e=>{let r=t.get(e);r?.phase===`leased`&&Op(r.timer),n.delete(e),t.set(e,{phase:`closed`}),e.destroy()},a=e=>{if(r||e.isDead)return!1;let i=t.get(e);if(!i)return!0;switch(i.phase){case`leased`:return Op(i.timer),n.delete(e),t.set(e,{phase:`claimed`}),!0;case`claimed`:return!0;case`closed`:return!1;default:return xf(i)}},o=e=>{t.get(e)?.phase===`leased`&&i(e)},s=(s,c,l,u=m1)=>{let d=async(s=!1)=>{if(r)throw h1;let f=e(),p=bp(u);try{let e=await l(f,p);if(r)throw h1;if(c){let r=setTimeout(()=>{t.get(f)?.phase===`leased`&&i(f)},p1);return kp(r),t.set(f,{phase:`leased`,timer:r}),n.add(f),{peer:f,offer:e,offerId:p,claim:()=>{a(f)},reclaim:()=>o(f)}}return{peer:f,offer:e,offerId:p}}catch(e){if(f.destroy(),!s&&!r)return d(!0);throw e}};return xp(vp(s,()=>d()))};return{checkout:s,getOffers:(e,t)=>s(e,!0,t),claimLeased:a,reclaimLeased:o,destroy:()=>{if(!r){r=!0;for(let e of Array.from(n))i(e)}}}},_1=15e3,v1=150,y1=5e3,b1=`icecandidate`,x1=`icegatheringstatechange`,S1=`iceconnectionstatechange`,C1=`offer`,w1=`answer`,T1=/out of range/i,E1=128,D1=8192,O1=(e,t)=>{let{trickleIce:n,rtcConfig:r,rtcPolyfill:i,turnConfig:a}=t,o=[...r?.iceServers??k1,...a??[]],s=new(i??RTCPeerConnection)({...r,iceServers:o}),c,l,u,d=new Set,f=n!==!1,p=[],m=null,h=new WeakMap,g=(e,t)=>{let n=h.get(e);n||(n=new Set,h.set(e,n)),n.add(t)},_={phase:`open`},v={phase:`idle`},y=0,b={phase:`unbound-idle`},x,S=[],C,w=[],T=null,E,D=null,O=e?new Promise(e=>{D=e}):void 0,k=e=>{if(D){let t=D;D=null,E=e,t(e)}},A=()=>{_.phase===`disconnected-grace`&&(Op(_.timer),_={phase:`open`})},j=()=>{_.phase!==`closed`&&(_.phase===`disconnected-grace`&&Op(_.timer),_={phase:`closed`},y+=1,v={phase:`idle`},k(),b.phase===`unbound-buffering`&&(Op(b.deadlineTimer),b.queue.length=0),b={phase:`closed`},x=void 0,S.length=0,C=void 0,w.length=0,p.length=0,d.forEach(e=>e()),l?.())},M=()=>(_.phase!==`closed`&&s.connectionState===`closed`&&j(),_.phase===`closed`),N=e=>{if(!M()){if(e.type===C1){let t=D!==null;if(k(e),t&&!x&&!s.remoteDescription)return}x?x(e):S.push(e)}},P=e=>{if(!M()){if(x){let t=x;x=n=>{t(n),e(n)}}else{x=e;for(let e of S.splice(0)){if(M()||!x)break;x(e)}}}},ee=e=>({type:e.localDescription?.type??C1,sdp:e.localDescription?.sdp??``}),F=()=>s.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,te=e=>{if(!s.remoteDescription)return!1;let t=(s.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof e.sdpMLineIndex==`number`&&t>0&&e.sdpMLineIndex>=t)return!1;let n=F();return!(n&&e.usernameFragment&&e.usernameFragment!==n)},I=async e=>{try{return await s.addIceCandidate(e),!0}catch(t){if(t instanceof Error&&T1.test(t.message)&&typeof e.sdpMLineIndex==`number`)return!1;throw t}},ne=e=>{M()||(p.length>=E1&&p.shift(),p.push(e))},re=async()=>{if(M()||!s.remoteDescription||m&&(await m,M()||!s.remoteDescription)||!p.length)return;let e=(async()=>{let e=[];try{for(;!M()&&s.remoteDescription&&p.length>0;){let t=F();for(let n of p.splice(0)){if(M())return;t&&n.usernameFragment&&n.usernameFragment!==t||te(n)&&await I(n)||e.push(n)}}}finally{if(!M()&&e.length>0){let t=p.splice(0);for(let n of[...e,...t])ne(n)}m=null}})();m=e,await e},ie=async e=>{m||!te(e)?ne(e):await I(e)||ne(e)},ae=e=>{e.binaryType=`arraybuffer`,e.bufferedAmountLowThreshold=65535;let t=()=>{qf(`excessive pre-handler data; disconnecting peer`),e.close(),s.close(),j()};e.onmessage=n=>{if(T!==e||b.phase===`closed`)return;let r=n.data,i=b.phase===`bound`?Og:kg;if(!(r instanceof ArrayBuffer)&&!ArrayBuffer.isView(r)||r.byteLength>i)t();else switch(b.phase){case`bound`:b.handler(r);break;case`unbound-idle`:{let e=setTimeout(t,Ag);kp(e),b={phase:`unbound-buffering`,queue:[r],deadlineTimer:e};break}case`unbound-buffering`:if(b.queue.length>=64){t();return}b.queue.push(r);break;default:xf(b)}},e.onopen=()=>{T===e&&!M()&&c?.()},e.onclose=()=>{T===e&&j()},e.onerror=({error:t})=>{T!==e||M()||t?.errorDetail===`sctp-failure`&&(t.sctpCauseCode===12||/^User-Initiated Abort\b/.test(t.message))||u?.(jp(t,`data channel error`))}},oe=Up(o,/^turns?:/i),L=!oe&&Up(o,/^stuns?:/i),se=oe?/\btyp relay\b/:L?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,ce=async e=>(await new Promise(t=>{let n=!1,r=null,i=()=>{n||(n=!0,Op(c),Op(r),e.removeEventListener(x1,o),e.removeEventListener(b1,s),d.delete(i),t())},a=(t=``)=>{if(n)return;let a=`${e.localDescription?.sdp??``}\n${t}`;se.test(a)&&(Op(r),r=setTimeout(i,v1),kp(r))},o=()=>{e.iceGatheringState===`complete`||M()?i():a()},s=e=>{let{candidate:t}=e;t?a(t.candidate):i()},c=setTimeout(i,_1);kp(c),d.add(i),e.addEventListener(x1,o),e.addEventListener(b1,s),o()}),ee(e)),le=()=>f?ee(s):ce(s),ue=async e=>{let t=await le();if(!(M()||e!==void 0&&y!==e))return N(t),t};e?(T=s.createDataChannel(`data`),ae(T)):s.ondatachannel=({channel:e})=>{T&&T!==e&&(T.onopen=T.onclose=T.onmessage=T.onerror=null,T.close()),T=e,ae(e)};let de=async()=>{if(M()||v.phase!==`idle`||s.signalingState!==`stable`){M()&&k();return}let e=++y;v={phase:`making-offer`,gen:e};try{return await s.setLocalDescription(),M()||y!==e?void 0:await ue(e)}catch(t){if(y!==e)return;k(),u?.(jp(t,`failed to create local offer`))}finally{v.phase===`making-offer`&&v.gen===e&&(v={phase:`idle`})}};s.onnegotiationneeded=()=>{de()},s.onicecandidate=({candidate:e})=>{if(!f||!e||M())return;let t=typeof e.toJSON==`function`?e.toJSON():{candidate:e.candidate,sdpMid:e.sdpMid,sdpMLineIndex:e.sdpMLineIndex,usernameFragment:e.usernameFragment};N({type:Dp,sdp:JSON.stringify(t)})};let fe=()=>s.connectionState===`disconnected`||s.iceConnectionState===`disconnected`,pe=()=>{if(_.phase===`closed`)return;let e=s.connectionState,t=s.iceConnectionState;if(e===`failed`||e===`closed`||t===`failed`||t===`closed`)j();else if(e===`connected`||e===`connecting`||t===`connected`||t===`completed`||t===`checking`)A();else if(fe()&&_.phase===`open`){let e=setTimeout(()=>{_.phase===`disconnected-grace`&&(_={phase:`open`},fe()&&j())},y1);kp(e),_={phase:`disconnected-grace`,timer:e}}};return s.onconnectionstatechange=pe,s.addEventListener(S1,pe),s.ontrack=e=>{let t=e.streams[0];t&&!M()&&(C?C(t):w.push(t))},e&&queueMicrotask(()=>{!M()&&v.phase===`idle`&&s.signalingState===`stable`&&!s.localDescription&&s.onnegotiationneeded?.(new Event(`negotiationneeded`))}),{connection:s,get channel(){return T},get isDead(){return M()},getOffer:async()=>{if(e)return D===null?E&&!s.remoteDescription?E:s.localDescription?.type===C1?le():E:O},async signal(t){if(!M()){if(t.type===`candidate`){if(t.sdp.length>D1)return;try{let e=JSON.parse(t.sdp);e&&typeof e==`object`&&await ie(e)}catch(e){u?.(jp(e,`failed to parse remote candidate`))}}else if(T?.readyState!==`open`||t.sdp?.includes(`a=rtpmap`))try{let n={...t};if(t.type===C1){let t=v.phase===`making-offer`||s.signalingState!==`stable`&&v.phase!==`applying-remote-answer`;return t&&e?void 0:(y+=1,v.phase===`making-offer`&&(v={phase:`idle`}),t&&s.signalingState!==`stable`?await xp([s.setLocalDescription({type:`rollback`}),s.setRemoteDescription(n)]):await s.setRemoteDescription(n),await re(),await s.setLocalDescription(),await ue())}if(t.type===w1){v={phase:`applying-remote-answer`};try{await s.setRemoteDescription(n),await re()}finally{v.phase===`applying-remote-answer`&&(v={phase:`idle`})}}}catch(e){M()||u?.(jp(e,`failed to apply remote signal`))}}},sendData:e=>{if(M()||!T||T.readyState===`closing`||T.readyState===`closed`)throw Y(Qf);T.send(e)},destroy:()=>{A(),k(),T?.close(),s.connectionState!==`closed`&&s.close(),j()},setHandlers:e=>{if(`connect`in e&&(c=e.connect),`close`in e&&(l=e.close),`error`in e&&(u=e.error),`data`in e&&b.phase!==`closed`){let t=e.data;if(t){let e=[];b.phase===`unbound-buffering`&&(Op(b.deadlineTimer),e=b.queue.splice(0)),b={phase:`bound`,handler:t};for(let t of e){if(b.phase!==`bound`)break;b.handler(t)}}else b.phase===`unbound-buffering`&&Op(b.deadlineTimer),b={phase:`unbound-idle`}}if(e.signal&&P(e.signal),`stream`in e&&!M()&&(C=e.stream))for(let e of w.splice(0)){if(M()||!C)break;C(e)}},addStream:e=>{e.getTracks().forEach(t=>{let n=s.addTrack(t,e);n&&g(e,n)})},removeStream:e=>{let t=h.get(e);if(t){h.delete(e),t.forEach(e=>s.removeTrack(e));return}let n=e.getTracks();s.getSenders().forEach(e=>{e.track&&n.includes(e.track)&&s.removeTrack(e)})},addTrack:(e,t)=>{let n=s.addTrack(e,t);n&&t&&g(t,n)},removeTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);n&&(t&&h.get(t)?.delete(n),s.removeTrack(n))},replaceTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);if(n)return n.replaceTrack(t)}}},k1=[...vp(3,(e,t)=>`stun:stun${t||``}.l.google.com:19302`),`stun:stun.cloudflare.com:3478`].map(e=>({urls:e})),A1=64,j1=`request failed`,M1=e=>Wp(e)&&typeof e.r==`string`?e:null,N1=e=>{let t=M1(e);return t?[t.r,Object.hasOwn(t,`m`)?t.m:void 0]:null},P1=e=>{let t=M1(e);return t?[t.r,typeof t.e==`string`?t.e:void 0]:null},F1=(e,t)=>t===void 0?e:{...e,metadata:t},I1=(e,t)=>e?{[Gf]:e,...t===void 0?{}:{m:t}}:t,L1=e=>{if(Wp(e)&&Gf in e){let t=e[Gf];return[Jp(t)?t:void 0,Object.hasOwn(e,`m`)?e.m:void 0]}return[void 0,e]},R1=e=>{if(e===void 0)return[];let t=[e].flat().filter(Boolean);if(t.length===0)throw Y(`action roles must contain at least one non-empty role name`);return[...new Set(t)].sort()},z1=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),B1=e=>{let t=e.getTransport,n=t=>e.getPeerUserId?e.getPeerUserId(t):t,r=t=>e.getPeerRoles?[...e.getPeerRoles(t)]:[],i=e=>!!t(e,!1)?.isOpen,a=Object.create(null),o=new Map,s=new Map,c=new Map,{makeWireAction:l,handleData:u,clearPeer:d}=h_({resolveTransport:t,getPeerIds:e.getPeerIds,canReceiveFromPeer:e.canReceiveFromPeer,onPeerError:e.onPeerError,...e.broadcastInline?{broadcastInline:e.broadcastInline}:{},...e.onUnknownType?{onUnknownType:e.onUnknownType}:{},...e.maxReceiveBytes===void 0?{}:{maxReceiveBytes:e.maxReceiveBytes}}),f=(e,t)=>e?(r,i)=>{let a=e(r,F1({peerId:i,userId:n(i)},t));a&&typeof a.then==`function`&&Promise.resolve(a).catch(e=>Xf(`progress handler`,e))}:void 0,p=(t,r={})=>{let i=t.startsWith(`@_`)?t:`@_${t}`,a=!!r.sendToPending,s=l(i,r),c=o.get(i);if(c)return c;let[u,d,,p]=Hf(`progress handler`),[m,h]=Hf(`internal action handler`,e=>{s.onMessage(e?(e,t,r)=>{h(e,F1({peerId:t,userId:n(t)},r))}:null)}),[g,_]=Uf(`onReceive`,e=>{s.onReceive(e?t=>e(F1({peerId:t.peerId,userId:n(t.peerId),byteLength:t.byteLength,signal:t.signal},t.metadata)):null)});s.onProgress((e,t,r)=>{p()&&d(e,F1({peerId:t,userId:n(t)},r))});let v=Wf({send:(t,n={})=>s.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,a):n.target,n.metadata,f(n.onProgress,n.metadata),n.signal),onMessage:(e,t)=>m(e,t),onReceiveProgress:(e,t)=>u(e,t),onReceive:(e,t)=>g(e??_(),t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return o.set(i,v),v},m=e=>{let t=e.state;switch(t.phase){case`done`:return!1;case`preparing`:return e.state={phase:`done`},s.delete(e.requestId),t.controller.abort(),!0;case`active`:return e.state={phase:`done`},Op(t.timer),s.delete(e.requestId),t.controller.abort(),!0;default:return xf(t)}},h=e=>e.state.phase===`done`,g=(e,t)=>{if(e.state.phase!==`preparing`)return!1;let n=null;return t!==void 0&&(n=setTimeout(()=>{e.state.phase===`active`&&e.reject(a_(`timeout`,`request timed out`))},t),kp(n)),e.state={phase:`active`,controller:e.state.controller,timer:n},!0},_=(e,t)=>{d(e);let n=c.get(e);n&&(c.delete(e),n.forEach(e=>e.abort()));let r=a_(`disconnected`,Ap(t,Qf));for(let t of Array.from(s.values()))if(t.peerId===e)switch(t.state.phase){case`preparing`:case`active`:t.reject(r);break;case`done`:break;default:xf(t.state)}},v=(e,t)=>{let n=P1(t),r=n?s.get(n[0]):void 0;return n&&r&&r.state.phase===`active`&&r.peerId===e?[n,r]:null},y=l(`@_response`,{receiveScope:(e,t)=>{let i=v(e,t);if(!i)return null;let[a,o]=i;if(o.state.phase!==`active`)return null;let s=a[1]===void 0?o.getReceive():null;return[a[0],o.state.controller.signal,s?e=>s({byteLength:e.byteLength,peerId:e.peerId,userId:n(e.peerId),kind:`response`,signal:e.signal,roles:r(e.peerId)}):null,e=>{o.reject(a_(`rejected`,e))}]}});y.onProgress((e,t,r)=>{let i=v(t,r);i&&i[0][1]===void 0&&i[1].emitReceiveProgress(e,{peerId:t,userId:n(t)})}),y.onMessage((e,t,n)=>{let r=v(t,n);if(!r)return;let[i,a]=r;i[1]===void 0?a.resolve(e):a.reject(a_(`rejected`,i[1]))});let b=(t,o,u)=>{if(!u&&t.startsWith(`@_`))throw Y(`action namespace "${t}" is reserved for internal protocol use`);if(o&&(`onMessage`in o||`onRequest`in o||`onReceive`in o||`onReceiveProgress`in o))throw Y(`makeAction config does not accept event handlers; subscribe via action.on*(fn)`);let d=o?.kind??`message`,p=R1(o?.roles),_=p.length>0,v=a[t];if(v){if(v.kind!==d||v.internal!==u||!z1(v.requiredRoles,p))throw pp(t);return v.action}_&&e.registerActionAuthority?.(t,p);let b=l(t),[x,S,C,w]=Hf(`progress handler`),T=e=>L1(d===`request`?N1(e)?.[1]:e),E=t=>(e.resolveRequestTarget?e.resolveRequestTarget(t,!1):t)??t,D=(e,t)=>F1({peerId:e,userId:n(e),roles:r(e)},t),O=(e,t)=>({...D(e.peerId,t),byteLength:e.byteLength,signal:e.signal,kind:d}),k=()=>{!j()&&!_?b.onReceive(null):b.onReceive(t=>{let[n,r]=T(t.metadata);if(!_){let e=j();return!e||e(O(t,r))}if(!e.authorizePeerAction)return!1;let i=e.authorizePeerAction(t.peerId,p,n),a=e=>{if(!e)return!1;let n=j();return!n||n(O(t,r))};return typeof i==`boolean`?a(i):i.then(a,()=>!1)})},[A,j,M]=Uf(`onReceive`,()=>k());k(),b.onProgress((e,t,r)=>{if(w()){let[,i]=T(r);S(e,F1({peerId:t,userId:n(t)},i))}});let N=async n=>{if(!_)return n;if(!e.getLocalActionCert)throw Y(`${cp} for action "${t}": requires [${p.join(`, `)}]`);return I1(await e.getLocalActionCert(p,t),n)};if(d===`message`){let n=(t,n,r)=>{if(_&&(!e.authorizePeerAction||e.authorizePeerAction(n,p)!==!0))return;let[,a]=L1(r);i(t,D(n,a))},[r,i,o]=Hf(`action handler`,e=>b.onMessage(e?n:null)),s=Wf({send:async(t,n={})=>{o_(n.signal);let r=_?await N(n.metadata):n.metadata;await b.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,!1):n.target,r,f(n.onProgress,n.metadata),n.signal)},onMessage:(e,t)=>r(e,t),onReceive:(e,t)=>A(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:s,internal:u,clear:()=>{o(),M(),C()}},s}b.onReject((e,t,n)=>{let r=N1(t);r&&y.send(null,e,{r:r[0],e:n}).catch(X)});let P=(t,n,r)=>{let i=N1(r);if(!i)return;let a=i[0],o=c.get(n);if((o?.size??0)>=A1){y.send(null,n,{r:a,e:`too many concurrent requests`}).catch(X);return}let s=new AbortController;o||(o=new Set,c.set(n,o)),o.add(s),(async()=>{if(_&&(!e.authorizePeerAction||await e.authorizePeerAction(n,p)!==!0))throw Y(`${cp} for request`);let r=F();if(!r)throw Y(`no active request handler`);let[,a]=L1(i[1]),o=await r(t,{...D(n,a),signal:s.signal});if(o===void 0)throw Y(`request handler returned undefined`);return o})().then(e=>s.signal.aborted?void 0:y.send(e,n,{r:a},void 0,s.signal),e=>s.signal.aborted?void 0:y.send(null,n,{r:a,e:Ap(e,j1).slice(0,512)},void 0,s.signal)).catch(X).finally(()=>{let e=c.get(n);e?.delete(s),e&&!e.size&&c.delete(n),s.abort()})},[ee,F,te]=Uf(`onRequest`,e=>b.onMessage(e?P:null)),I=async(e,t,n,r)=>{let{metadata:a,onProgress:o,signal:c,timeoutMs:l}=r;if(o_(c),!i(t))throw a_(`disconnected`,hp(n));let u=crypto.randomUUID(),d=new AbortController,{promise:p,resolve:v,reject:y}=Promise.withResolvers();p.catch(X);let x={requestId:u,peerId:t,state:{phase:`preparing`,controller:d},getReceive:j,emitReceiveProgress:S,resolve:e=>{m(x)&&v(e)},reject:e=>{m(x)&&y(e)}};if(s.set(u,x),c){let e=()=>{x.reject(a_(`aborted`,sp))};c.aborted?e():c.addEventListener(`abort`,e,{once:!0,signal:d.signal})}if(h(x))return await p;let C=a;if(_){try{C=await N(a)}catch(e){return x.reject(jp(e,j1)),await p}if(h(x))return await p;if(!i(t))return x.reject(a_(`disconnected`,hp(n))),await p}if(!g(x,l))return await p;try{let n=c?AbortSignal.any([d.signal,c]):d.signal;return b.send(e,t,C===void 0?{r:u}:{r:u,m:C},f(o,a),n).catch(e=>{x.reject(jp(e,j1))}),await p}finally{x.reject(a_(`aborted`,sp))}},ne=Wf({request:(e,t)=>{let{target:n,...r}=t;return I(e,E(n),n,r)},requestMany:async(e,t)=>{let{targets:r,onResult:i,...a}=t;return o_(a.signal),xp(r.map(async t=>{let r=E(t),o={peerId:r,userId:n(r)||t},s;try{s={...o,status:`fulfilled`,value:await I(e,r,t,a)}}catch(e){let t=jp(e,j1);if(t.kind===`aborted`||!t.kind)throw t;s=t.kind===`timeout`||t.kind===`disconnected`?{...o,status:t.kind}:{...o,status:`rejected`,error:t}}return i?.(s),s}))},onRequest:(e,t)=>ee(e,t),onReceive:(e,t)=>A(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onRequest`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:ne,internal:u,clear:()=>{te(),M(),C()}},ne};return{makeAction:((e,t)=>b(e,t,!1)),makeInternalAction:p,makeInternalRequestAction:e=>{let t=e.startsWith(`@_`)?e:`@_${e}`;return b(t,{kind:`request`},!0)},handleData:u,clearPeer:_,clearListeners:()=>{Ep(a).forEach(e=>{e.internal||e.clear()})}}},V1=Y(`peer identity verification failed`),H1=Y(`peer disconnected during handshake`),U1=1e4,W1=16,G1=`__${_f}_id`,K1=vf(`id-hs`,2),q1=e=>{if(!e||typeof e!=`string`)return[];let t=e.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),n=new Set;for(let e of t){let t=e[1]?.trim().toLowerCase();t&&n.add(t)}return[...n].sort()},J1=async(e,t,n,r,i=[])=>{if(!e||typeof e!=`object`)throw V1;let a=e;if(a[G1]!==t||typeof a.n!=`string`||a.n.length<16||!Array.isArray(a.dtls)||!Gp(a.uid)||typeof a.pk!=`string`||typeof a.uk!=`string`||t===2&&(typeof a.ps!=`string`||typeof a.us!=`string`))throw V1;let o=a.dtls.filter(e=>typeof e==`string`);if(r.length>0&&r.join(`,`)!==o.join(`,`)||i.length>0&&o.length===0)throw Y(`DTLS fingerprint mismatch`);let s=nh(a.pk),c=nh(a.uk);if(!s||!c)throw V1;let[l,u]=await xp([mh(n,s),hh(a.uid,c)]);if(!l||!u)throw V1;return[a.n,o,a.uid,s,c,typeof a.ps==`string`?a.ps:void 0,typeof a.us==`string`?a.us:void 0]},Y1=async(e,t,n,r,i)=>{let[a,o]=await xp([dh(Nf(t),e,r),dh(Nf(n),e,i)]);if(!a||!o)throw V1},X1=e=>{let{endpointIdentityP:t,appId:n,roomId:r,getUserIdentity:i,onVerified:a}=e,o=async(e,n)=>{let[r,i]=await xp([(await t).sign(e),n.sign(e)]);return{ps:Mf(r),us:Mf(new Uint8Array(i))}},s=(e,t,r,i,a,o,s,c,l)=>wf(Sf([K1,n,e,t,r,i,a,o,s,c,l]));return{run:async(n,c,l,u,d)=>{let[f,p,m]=await xp([r,i(),t]),h=m.peerId,g=d??e.getPeerHandle?.(n),_=q1(g?.connection?.localDescription?.sdp),v=q1(g?.connection?.remoteDescription?.sdp);if(g?.connection&&(!_.length||!v.length))throw Y(`DTLS fingerprint missing`);let y=(e,t,n)=>c({[G1]:e,n:t,dtls:_,uid:p.userId,pk:th(m.signPubJwk),uk:th(p.signPubJwk),...n}),b=(e,t)=>J1(e,t,n,v,_),x=e=>v.length>0?v:e,S=(e,t,n)=>({userId:e,peerPubKey:t,userPubKey:n});if(u){let e=crypto.randomUUID();await y(1,e);let{data:t}=await l(),[r,i,u,d,m,v,C]=await b(t,2),w=s(f,h,n,e,r,_,x(i),p.userId,u);await Y1(w,v,C,d,m);let T=await o(w,p),E=()=>c({[G1]:3,...T}),D=S(u,d,m);try{a?.(n,D,g)}catch(e){throw e===tp&&await E(),e}return await E(),D}let{data:C}=await l(),[w,T,E,D,O]=await b(C,1),k=crypto.randomUUID(),A=s(f,n,h,w,k,x(T),_,E,p.userId);await y(2,k,await o(A,p));let{data:j}=await l();if(!j||typeof j!=`object`)throw V1;let M=j;if(M[G1]!==3||typeof M.ps!=`string`||typeof M.us!=`string`)throw V1;await Y1(A,M.ps,M.us,D,O);let N=S(E,D,O);return a?.(n,N,g),N}}},Z1=(e,t)=>{e.messages.length=0;for(let[,n]of e.waiters.splice(0))n(t)},Q1=e=>{`timer`in e&&Op(e.timer)},$1=e=>{let{selfIdP:t,onPeerHandshake:n,onHandshakeError:r,deferResponderReady:i,sendHandshakeData:a,sendHandshakeReady:o,onLocalHandshakePassed:s,acquireAdmissionSlot:c,beforeSendHandshakeReady:l,onActivate:u,onFailure:d}=e,f=new Map,p=(e,t)=>{let n=f.get(e);if(!(!n||n.phase===`active`||t&&n.peer!==t))return n},m=(e,t)=>{Q1(t),f.set(e,{phase:`active`,peer:t.peer}),u(e,t.peer)},h=(e,t,n)=>{let i=f.get(e);i&&i.peer===t&&(Q1(i),r?.(e,n),d(e,t,n))},g=(e,t,n,r)=>{if(!c(e,t))return;let i=p(e,t);if(!i)return;let a=r||i.phase===`awaiting-remote-ready`||`remoteReady`in i&&i.remoteReady;f.set(e,{phase:`preparing-ready`,peer:t,timer:n,remoteReady:a});let s=n=>{let r=f.get(e);if(!r||r.phase!==`preparing-ready`||r.peer!==t)return;let i=r.remoteReady;i?(Q1(r),f.set(e,{phase:`active`,peer:t})):f.set(e,{phase:`awaiting-peer-ready`,peer:t,timer:r.timer}),o(n||``,e).catch(n=>h(e,t,Y(`handshake ready send failed: ${Ap(n,`send failed`)}`))),i&&u(e,t)},d;try{d=l(e,t)}catch{d=void 0}d?d.then(s,()=>s()):s()},_=(e,t)=>{let n=f.get(e);n&&(Q1(n),`queue`in n&&Z1(n.queue,t),f.delete(e))};return{addPeer:(e,t)=>{f.has(e)&&_(e,H1),f.set(e,{phase:`added`,peer:t,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:_,canReceiveFromPeer:(e,t)=>{let n=f.get(e);return!(!n||n.phase!==`active`&&!t)},start:(e,r)=>{let o=f.get(e);if(!o||o.phase!==`added`||o.peer!==r)return;let c=setTimeout(()=>h(e,r,Y(`handshake timed out after ${U1}ms`)),U1);kp(c),f.set(e,{phase:`running-steps`,peer:r,timer:c,role:`resolving`,queue:o.queue,remoteReady:o.remoteReady});let l=async(t,n)=>{if(f.get(e)?.peer!==r)throw H1;await a(t,e,n)},u=()=>new Promise((t,n)=>{let i=f.get(e);if(!i||i.peer!==r||i.phase!==`running-steps`){n(H1);return}let a=i.queue.messages.shift();a?t(a):i.queue.waiters.push([t,n])});t.then(t=>{let i=t<e,a=f.get(e);return a?.phase===`running-steps`&&a.peer===r&&f.set(e,{...a,role:i?`initiator`:`responder`}),n(e,l,u,i,r)}).then(()=>{let t=f.get(e);if(!t||t.phase!==`running-steps`||t.peer!==r||(Z1(t.queue,H1),!s(e,r)))return;let n=f.get(e);n&&n.phase===`running-steps`&&n.peer===r&&(i&&n.role===`responder`&&!n.remoteReady?f.set(e,{phase:`awaiting-remote-ready`,peer:r,timer:n.timer}):g(e,r,n.timer,n.remoteReady))}).catch(t=>h(e,r,jp(t,`handshake failed`)))},receiveData:(e,t,n)=>{let r=f.get(t);if(!r||!(`queue`in r))return;let i=n===void 0?{data:e}:{data:e,metadata:n},a=r.queue.waiters.shift();a?a[0](i):r.queue.messages.length>=W1?h(t,r.peer,Y(`too many pending handshake messages`)):r.queue.messages.push(i)},receiveReady:e=>{let t=f.get(e);if(t&&t.phase!==`active`)switch(t.phase){case`added`:case`running-steps`:case`preparing-ready`:f.set(e,{...t,remoteReady:!0});return;case`awaiting-remote-ready`:g(e,t.peer,t.timer,!0);return;case`awaiting-peer-ready`:m(e,t);return;default:xf(t)}},getPeer:e=>f.get(e)?.peer}},e0=e=>e?.phase===`waiting`||e?.phase===`active`,t0=e=>{if(!Wp(e)||typeof e.k!=`string`)return null;let t=e.t,n=Object.hasOwn(e,`m`);return{key:e.k,streamId:typeof e.s==`string`?e.s:void 0,expectedTrackCount:typeof t==`number`&&Number.isInteger(t)&&t>=0?t:void 0,hasMetadata:n,metadata:n?e.m:void 0}},n0=e=>e?.getTracks?.()??[],r0=e=>typeof e.id==`string`?e.id:void 0,i0=(e,t)=>e!==void 0&&e>0&&t.length<e,a0=(e,t,n,r)=>{typeof e.addEventListener==`function`&&typeof e.removeEventListener==`function`&&(e.addEventListener(t,n),r.push(()=>{e.removeEventListener?.(t,n)}))},o0=()=>{let e=new WeakMap;return t=>{let n=e.get(t);return n||(n=crypto.randomUUID(),e.set(t,n)),n}},s0=()=>{let e=new Map,t=new Map,n=new WeakMap;return{getStreamKey:o0(),rememberRemoteStream:(r,i,a)=>{let o=n.get(i);o!==void 0&&e.get(o)===i&&e.delete(o),n.set(i,r),e.set(r,i),a&&t.set(a,i)},getRemoteStream:(n,r)=>e.get(n)??(r?t.get(r):void 0),hasRemoteMedia:()=>e.size>0,clearRemote:()=>{e.clear(),t.clear()}}},c0=(e,t)=>{for(let[n,r]of e.streams)if(r.phase===`waiting`&&(!t||n.id===t))return n},l0=e=>{let t=0;for(let n of e.streams.values())n.phase===`waiting`&&t++;return t},u0=({iterate:e,isActive:t,preparePeer:n,getPeerUserId:r,onPeerError:i,onPeerMediaPinChange:a})=>{let o=new Map,s=new Map,[c,l,u]=Hf(`peer stream handler`),d=o0(),f=new WeakMap,p=new WeakMap,m=new WeakMap,h=0,g=e=>{let t=o.get(e);return t||(t={identityCache:s0(),metaQueue:[],streams:new Map},o.set(e,t)),t},_=e=>{let t=s.get(e);return t||(t={streams:new Map},s.set(e,t)),t},v=e=>{let t=o.get(e);if(!t)return!1;for(let e of t.streams.values())if(e.phase===`active`)return!0;return!1},y=e=>!!s.get(e)?.streams.size,b=e=>{a?.(e,v(e)||y(e))},x=async(e,t)=>{let r=t??(n?await n(e):void 0);if(!r)throw $f;return r},S=e=>{let t=e,n=new Set;for(;!n.has(t);){let e=m.get(t);if(!e)break;n.add(t),t=e}return t},C=e=>{let t=n0(e),n=p.get(e);if(n)for(let e of t)n.has(e)||m.delete(e);return p.set(e,new Set(t)),t.map(S)},w=(e,t)=>{if(`active`in e&&e.active===!1)return!1;let n=e.getTracks?.();return n?t&&n.length===0?!1:n.length===0||!n.every(e=>e?.readyState===`ended`):!0},T=(e,t,n,r)=>{t.streams.get(n)===r&&(r.cleanup(),t.streams.set(n,{phase:`inactive`,key:r.key}),b(e))},E=e=>{for(let[t,n]of Array.from(e.streams.entries()))switch(n.phase){case`waiting`:n.cleanup(),e.streams.delete(t);break;case`active`:n.cleanup(),e.streams.set(t,{phase:`inactive`,key:n.key});break;case`inactive`:break;default:xf(n)}},D=(e,t,n)=>{let i=r?r(e):e;return t&&n!==void 0?{peerId:e,userId:i,metadata:n}:{peerId:e,userId:i}},O=(e,t)=>{if(!e.metaQueue.length)return null;let n=r0(t),r=n?e.metaQueue.findIndex(e=>!e.streamId||e.streamId===n):0;if(r<0)return null;let i=e.metaQueue[r];return i0(i.expectedTrackCount,n0(t))?null:(e.metaQueue.splice(r,1),i)},k=(e,n)=>{if(!t(e))return!1;let r=o.get(e);if(!r)return!1;let i=O(r,n);return i?(j(e,r,i.key,n,i.hasMetadata,i.metadata),!0):!1},A=(e,t,n)=>{if(e0(t.streams.get(n))||l0(t)>=64)return;let r=[];a0(n,`addtrack`,()=>{k(e,n)},r),t.streams.set(n,{phase:`waiting`,cleanup:()=>{for(;r.length>0;)r.pop()()}})},j=(e,n,r,i,a,o)=>{if(!t(e))return;n.identityCache.rememberRemoteStream(r,i,r0(i));let s=n.streams.get(i);e0(s)&&s.cleanup();let c=n0(i),u=!!(s?.phase===`active`&&s.hadTracks||c.length>0);if(!w(i,u)){n.streams.set(i,{phase:`inactive`,key:r}),s?.phase===`active`&&b(e);return}let d=a&&o!==void 0?`m:${Sf(o)}`:``,f=s?.phase===`active`?s.emittedSig:void 0,p=[],m=new Set,h={phase:`active`,key:r,hasMetadata:a,metadata:o,emittedSig:d,hadTracks:u,cleanup:()=>{for(;p.length>0;)p.pop()()}},g=()=>{w(i,u)||T(e,n,i,h)},_=e=>{e&&!m.has(e)&&(m.add(e),u||(u=!0,n.streams.get(i)===h&&(h={...h,hadTracks:!0},n.streams.set(i,h))),a0(e,`ended`,g,p))};a0(i,`removetrack`,g,p),a0(i,`inactive`,g,p),a0(i,`addtrack`,()=>{if(n.streams.get(i)===h){for(let e of n0(i))_(e);k(e,i)||g()}},p);for(let e of c)_(e);h={...h,hadTracks:u},n.streams.set(i,h),b(e),f!==d&&l(i,D(e,a,o))};return{addStream:async(t,n,r)=>{let i=d(t),a=Object.hasOwn(n,`metadata`)?(f.set(t,n.metadata),n.metadata):f.get(t),o=C(t);await xp(e(n.target,async(e,n)=>{let c=++h,l=_(e),u=l.streams.get(t);l.streams.set(t,u?.phase===`synced`?{phase:`synced`,syncGen:c,appliedTracks:u.appliedTracks}:{phase:`syncing-initial`,syncGen:c}),b(e);let d=()=>{let n=s.get(e),r=n?.streams.get(t);r?.syncGen===c&&r.phase===`syncing-initial`&&(n.streams.delete(t),n.streams.size||s.delete(e),b(e))},f;try{f=await x(e,n)}catch(e){throw d(),e}if(s.get(e)?.streams.get(t)?.syncGen!==c)return;try{await r({k:i,s:t.id,...o.length>0?{t:o.length}:{},...a===void 0?{}:{m:a}},{target:e})}catch(e){throw d(),e}let p=s.get(e)?.streams.get(t);if(!p||p.syncGen!==c)return;let m=n0(t),g=m.map(S);switch(p.phase){case`syncing-initial`:s.get(e)?.streams.set(t,{phase:`synced`,syncGen:c,appliedTracks:new Set(g)}),g.length!==m.length||g.some((e,t)=>e!==m[t])?g.forEach(e=>f.addTrack(e,t)):f.addStream(t);return;case`synced`:{let e=new Set(g);for(let n of p.appliedTracks.difference(e))f.removeTrack(n,t),p.appliedTracks.delete(n);for(let n of e.difference(p.appliedTracks))f.addTrack(n,t),p.appliedTracks.add(n);return}default:xf(p)}}))},removeStream:(t,n)=>{n||(f.delete(t),p.delete(t)),e(n,(e,n)=>{let r=s.get(e),i=r?.streams.get(t);if(r&&(r.streams.delete(t),r.streams.size||s.delete(e)),b(e),n&&i?.phase!==`syncing-initial`&&(n.removeStream(t),i?.phase===`synced`))for(let e of i.appliedTracks.difference(new Set(n0(t))))n.removeTrack(e,t)})},replaceTrack:async(t,n,r)=>{m.set(t,n),m.delete(n),await xp(e(r,async(e,r)=>{let i=s.get(e),a=!1;if(i)for(let[e,r]of i.streams.entries())r.phase===`synced`&&r.appliedTracks.has(t)?(r.appliedTracks.delete(t),r.appliedTracks.add(n),a=!0):r.phase===`syncing-initial`&&n0(e).some(e=>e===t||S(e)===n)&&(a=!0);(a||r)&&await(await x(e,r)).replaceTrack(t,n)}))},receiveStreamMeta:(e,n)=>{if(!t(n))return;let r=t0(e);if(!r)return;let a=g(n),o=c0(a,r.streamId),s=o??a.identityCache.getRemoteStream(r.key,r.streamId),c=n0(s);if(s&&(o!==void 0||c.length>0)&&!i0(r.expectedTrackCount,c)){let e=a.metaQueue.findIndex(e=>e.key===r.key);e>=0&&a.metaQueue.splice(e,1),j(n,a,r.key,s,r.hasMetadata,r.metadata);return}s&&i0(r.expectedTrackCount,c)&&A(n,a,s);let l=a.metaQueue.findIndex(e=>e.key===r.key);l>=0?a.metaQueue[l]=r:a.metaQueue.length>=64?(qf(`too many pending stream metadata messages`),i(n,Y(`too many pending media metadata messages`))):a.metaQueue.push(r)},receiveRemoteStream:(e,n)=>{if(!t(e))return;let r=g(e),i=O(r,n);i?j(e,r,i.key,n,i.hasMetadata,i.metadata):A(e,r,n)},clearPeer:e=>{let t=o.get(e);t&&(E(t),o.delete(e)),s.delete(e),a?.(e,!1)},clearListeners:()=>{u();for(let[e,t]of o)E(t),b(e)},onPeerStream:(e,n)=>c(e,n,()=>{let e=[];for(let[n,r]of o)if(!t(n))E(r),b(n);else for(let[t,i]of Array.from(r.streams.entries()))i.phase===`active`&&(w(t,i.hadTracks)?e.push([t,D(n,i.hasMetadata,i.metadata)]):T(n,r,t,i));return e})}},d0=16384,f0=65536,p0=65536,m0=40,h0=60,g0=120,_0=1024,v0=16,y0=184320,b0=61440,x0=400,S0=5e3,C0=8,w0=32,T0=new Set([`v`,`k`,`appId`,`roomId`,`ns`,`hlc`,`peerId`,`userId`,`pub`,`val`,`del`,`cert`,`sig`]),E0=(e,t)=>Yh(`state`,[e.v,e.k,e.appId,e.roomId,e.ns,e.hlc,e.peerId,e.userId,e.pub,e.del===!0?null:t??tg(e.val),+(e.del===!0),e.cert?.sig??``]),D0=(e,t=1/0)=>{if(!Wp(e)||Tp(e).some(e=>!T0.has(e))||e.v!==1||e.k!==`s`&&e.k!==`u`||!Gp(e.appId)||!Gp(e.roomId)||!Gp(e.ns)||e.ns.length>256||!Xh(e.hlc)||!j_(e.peerId)||!ch(e.userId)||typeof e.pub!=`string`||!nh(e.pub)||!qp(e.sig)||e.cert!==void 0&&!Jp(e.cert))return null;if(e.del!==void 0)return e.del===!0&&e.k===`u`&&e.val===void 0?{rec:e,bytes:w0,canonVal:void 0}:null;if(!(`val`in e)||e.val===void 0)return null;let n=eg(e.val,t);return Array.isArray(n)?{rec:e,bytes:n[1],canonVal:n[0]}:null},O0=async(e,t,n,r)=>{let i=typeof n.hlc==`number`?[n.hlc,0]:n.hlc??[Date.now(),0],a={v:1,appId:n.appId,roomId:n.roomId,ns:n.ns,hlc:i,peerId:n.peerId,userId:n.userId,pub:th(t),...n.cert?{cert:n.cert}:{}},o=n.del===!0?{...a,k:`u`,del:!0}:{...a,k:n.kind??`s`,val:n.val},s=await Qh(e,E0(o,r));return{...o,sig:s}},k0=(e,t)=>Zh(e.hlc,t.hlc)||Kf(e.userId,t.userId)||Kf(e.peerId,t.peerId)||Kf(e.sig,t.sig),A0=(e,t)=>Zh(e,t)>=0?e:t,j0=(e,t)=>({v:e.v,k:e.k,ns:e.ns,hlc:e.hlc,peerId:e.peerId,userId:e.userId,...t?{pub:e.pub}:{},...e.del===!0?{del:!0}:{val:e.val},...e.cert===void 0?{}:{cert:e.cert},sig:e.sig}),M0=(e,t,n,r)=>{if(!Wp(e)||`appId`in e||`roomId`in e)return null;let i=e.userId,a=e.pub===void 0&&Gp(i)?r?.[i]:e.pub;return{...e,appId:t,roomId:n,pub:a}},N0=(e,t,n,r,i,a,o,s)=>{if(!Gp(e)||e.length>256)throw Y(`${o} requires a non-empty namespace string`);let c=eg(t===void 0?null:t);if(!Array.isArray(c))throw Y(`state "${e}" initialValue must be valid JSON`);let l=Cf(c[0]);if(n!==void 0&&(!Kp(n)||n>f0))throw Y(`state "${e}" maxBytes must be a positive integer <= ${f0}`);if(r!==void 0&&!i)throw dp(s);let u=null;if(i){if(r===void 0)u=a?[`admin`]:null;else{let e=[r].flat();if(!e.includes(`*`)){let t=e.filter(Boolean);if(!t.length)throw Y(`${s} roles must not be empty; use "*" for open`);u=t}}}return[l,n??d0,u]},P0=(e,t)=>{let n=e.entries.get(t);return n&&!n.rec.del?n:void 0},F0=e=>wf(Sf(e)).byteLength+120,I0=e=>e.sig.slice(0,8),L0=e=>Y(`state "${e}" exceeds user quota`),R0=({appId:e,getRoomId:t,getSelfId:n,getLocalUserId:r,ensureReady:i,hasRolesPlugin:a,getRolesProvider:o,getScaleProvider:s,isPeerActive:c,isPeerPendingHandshake:l,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:f,getKnownPeerUserId:p,isPeerBanned:m,getPeerRoles:h,makeInternalAction:g,onInvalidRecord:_})=>{let v=new Map,y=rg(h0,g0,512),[b]=Yp(512,96),[x]=Yp(512,96),S=new Map,C=new Map,w=zf(128),T=new Map,E=new Set,D=new Map,O=ng(),k=!1,A=()=>k,j=e=>c(e)||!!l?.(e),M=e=>T.get(e)??0,N=e=>{if(!e)return;let t=M(e)+1;if(!T.has(e)&&T.size>=4096){for(let e of T.keys())if(!E.has(e)&&!f(e)){T.delete(e);break}}T.set(e,t)},P=(e,t)=>{!A()&&e&&(t?E.has(e)||(E.add(e),N(e)):E.delete(e)&&N(e))},ee=(e,t)=>{e.optimistic=t,e.snapshot=null},F=e=>{e.optimistic!==null&&(e.optimistic=null,e.snapshot=null)},te=(e,t)=>{let{promise:n,resolve:r,reject:i}=Promise.withResolvers();return e.ops.push({...t,promise:n,resolve:r,reject:i}),ke(e),n},I=()=>!!s?.(),ne=(e,t)=>{let n=D.get(e);n&&(D.delete(e),n.resolve(t))},re=e=>{if(!l?.(e))return c(e)?null:!1;let t=D.get(e);if(!t){let{promise:n,resolve:r}=Promise.withResolvers();t={promise:n,resolve:r,count:0},D.set(e,t)}return t.count>=8?!1:(t.count++,t.promise)},ie=async(e,t)=>{if(t&&!await t)return null;let n;try{({roomId:n}=await i())}catch{return null}return A()||!c(e)||m(e)?null:n},ae=(e,t,n)=>{let i=0,a=n;for(let n of v.values()){if(n.kind!==`u`||n===t)continue;if(n.optimistic&&e===r()){i++,a+=n.optimistic.bytes;continue}let o=e?n.entries.get(e):void 0;o&&(i++,a+=o.bytes)}return i<32&&a<=p0},oe=(e,t,n,r,i)=>({prev:e,peerId:t,userId:n,roles:[...r],timestamp:i}),L=(e,t,n)=>oe(t,e.peerId,e.userId,n,e.hlc[0]),se=(e,t,n,i,a=e.hlc[0],o=f(e.userId))=>{let s=r();return{...oe(t,e.peerId,e.userId,n,a),self:!!(s&&e.userId===s),online:o,removed:i}},ce=(e,t)=>{if(m(e.userId))return!1;if(!t)return!0;let n=o();if(!n)return!1;let r=n.getPeerRoles(e.userId);return e.cert?t.some(t=>e.cert.roles.includes(t)&&r.includes(t)):t.some(e=>r.includes(e))},le=(e,t,r,i,a)=>{e.entries.delete(t),e.snapshot=null,e.kind===`s`?e.emit(e.initialValue,oe(r.value,n(),r.rec.userId,a,i)):r.rec.del||e.emit(void 0,se(r.rec,r.value,a,!0,i,!1))},ue=g?g(`state`,{receiveWhilePending:!0,maxPayloadBytes:262144}):null,de=(e,t)=>{ue&&ue.send(e,t===void 0?void 0:{target:t}).catch(X)},fe=e=>{de({t:`rec`,r:j0(e,!0)})},pe=async({rec:n,bytes:r,canonVal:i},a,s)=>{let c=t();if(n.appId!==e||n.roomId!==c||n.cert&&n.cert.subUserId!==n.userId)return`invalid`;let l=await sh(n.pub);if(!l||l.userId!==n.userId||!await $h(n.pub,E0(n,i),n.sig))return`invalid`;let u=Date.now(),d=v.get(`${n.k}:${n.ns}`)?.entries.get(n.k===`s`?``:n.userId)?.rec.hlc[0]??0,f=Math.min(u+Gh,Math.max(u+Kh,n.cert?n.cert.iat+Kh:0,d));if(n.hlc[0]>f||n.cert&&n.hlc[0]<n.cert.iat||m(n.userId))return`drop`;let p=o();if(p){let e=await p.verifyStateRecordRoles(n,a,s);return e.valid?(O.observe(n.hlc[0]),{rec:n,roles:e.roles,bytes:r}):`drop`}return a&&a.length>0?`drop`:(O.observe(n.hlc[0]),{rec:n,roles:[],bytes:r})},me=(e,t,n,r)=>{if(r>e.maxBytes)return;let i=Date.now(),a=w.get(t.userId);if(!a)a=new Map,w.set(t.userId,a);else if(!a.has(e.namespace)&&a.size>=32)return;let o=a.get(e.namespace);if(o&&i-o.seenAt<S0&&k0(t,o.rec)<=0)return;let s=r;for(let[t,n]of a)t!==e.namespace&&(s+=n.bytes);s>p0||a.set(e.namespace,{slot:e,rec:t,roles:[...n],bytes:r,seenAt:i})},he=(e,t,n,i,a=!1,o=!1,s=!1)=>{if(A())return null;let c=e.kind===`s`?``:t.userId;if(e.kind===`u`&&!f(c))return o&&me(e,t,n,i),null;let l=e.entries.get(c);if(l&&k0(t,l.rec)<=0)return null;let u=l&&!l.rec.del?l:void 0,d=u?u.value:e.initialValue,p=e.kind===`s`||r()!==``&&t.userId===r(),m=!a&&p&&e.optimistic!==null&&(e.ops.length>0||e.flushState.phase===`stepping`&&Zh(t.hlc,e.flushState.signingHlc??[e.optimistic.timestamp,0])<=0)&&t.hlc[0]<=Date.now()+1e4;if(t.del){if(e.kind!==`u`||!ae(c,e,i))return null;let r={rec:t,value:e.initialValue,prev:d,roles:[...n],bytes:i};return e.entries.set(c,r),m?(e.optimistic.prev=e.initialValue,r):(!a&&p&&F(e),e.snapshot=null,!s&&u&&e.emit(void 0,se(t,d,n,!0)),r)}if(i>e.maxBytes||e.kind===`u`&&!ae(c,e,i))return null;let h=t.val,g={rec:t,value:h,prev:d,roles:[...n],bytes:i};if(e.kind===`s`){let r=!a&&e.optimistic!==null&&!m?e.optimistic.value:d,i=L(t,d,n);if(!a&&e.validate){let t=!1;try{t=e.validate(h,i)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?(e.optimistic.prev=h,g):(a||F(e),e.snapshot=null,s||e.emit(h,r===d?i:L(t,r,n)),g)}let _=!a&&p&&e.optimistic!==null&&!m?e.optimistic.value:d,v=se(t,d,n,!1);if(!a&&e.validate){let t=!1;try{t=e.validate(h,v)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?(e.optimistic.prev=h,g):(!a&&p&&F(e),e.snapshot=null,s||e.emit(h,_===d?v:se(t,_,n,!1)),g)},ge=e=>({startedOnline:f(e),startEpoch:M(e)}),_e=async(e,t,n=!1,r)=>{if(A())return null;let i=D0(e,f0);if(!i)return _?.(t),null;if(m(i.rec.userId))return null;let a=v.get(`${i.rec.k}:${i.rec.ns}`);if(!a||!i.rec.del&&i.bytes>a.maxBytes)return null;let o=a.kind===`s`?``:i.rec.userId,{startedOnline:s,startEpoch:c}=a.kind===`u`?r??ge(o):{startedOnline:!0,startEpoch:0};if(a.kind===`s`||s){let e=a.entries.get(o);if(e&&k0(i.rec,e.rec)<=0||!ae(o,a,i.bytes)&&a.kind===`u`)return null}let l=await pe(i,a.requiredRoles,t);if(A())return null;if(l===`invalid`)return _?.(t),null;if(l===`drop`||m(l.rec.userId))return null;if(a.kind===`u`){let e=M(o);if(s){if(e!==c)return null}else{let t=f(o)&&e===c+1;if(e!==c&&!t)return null}}return he(a,l.rec,l.roles,l.bytes,!1,n&&!s&&M(o)===c)},ve=()=>{let e=[];for(let t of v.values())for(let[n,r]of t.entries)(t.kind!==`u`||f(n))&&ce(r.rec,t.requiredRoles)&&e.push([t.kind===`s`?`s:${t.namespace}`:`u:${t.namespace}\u0000${n}`,r]);return e.sort((e,t)=>Kf(e[0],t[0])),e},R=e=>{let t={},n=0;for(let[r,i]of ve())if(!(e!==void 0&&Kf(r,e)<=0)){if(n>=_0)break;t[r]=[i.rec.hlc,I0(i.rec)],n++}return t},ye=(e,t,n,r=!1)=>{if(!ue||A()||!c(e))return;let i=(t,i,a)=>de({t:`sync`,p:t,r:i,...a&&n?{n}:{},...r?{f:1}:{}},e);if(!t.length){r||i({},[],!0);return}let a=[],o={},s=[],l=0;for(let e of t){let t=j0(e,!1),n=F0(t);s.length>0&&l+n>y0&&(a.push([o,s]),o={},s=[],l=0),o[e.userId]=e.pub,s.push(t),l+=n}s.length>0&&a.push([o,s]),a.forEach(([e,t],n)=>{i(e,t,n===a.length-1)})},be=(e,t)=>{if(ue&&e.length&&I())for(let n of d())n!==t&&!m(n)&&ye(n,e,void 0,!0)},xe=e=>u(e)&&!m(e),Se=im({maxPages:v0,canSync:()=>!!ue&&v.size>0,getDirectPeers:d,isPeerSendable:xe,sendPull:async(e,t)=>{if(!ue||A()||!xe(e))return;let n={t:`pull`,d:R(t),...t===void 0?{}:{c:t}};await ue.send(n,{target:e})}});if(ue){let t=(e,t)=>{let n=re(e);n!==!1&&ie(e,n).then(e=>e===null?void 0:t(e)).catch(X)};ue.onMessage((n,{peerId:r})=>{if(A()||m(r)||!Wp(n))return;let i=n;if(i.t===`rec`){if(!y.consume(r))return;let n=Wp(i.r)&&Gp(i.r.userId)?i.r.userId:void 0,a=n?ge(n):void 0;t(r,async t=>{let n=M0(i.r,e,t);if(!n)_?.(r);else{if(u(r)&&n.peerId===r){let e=p(r);if(e&&e!==n.userId){_?.(r);return}}await _e(n,r,!0,a)}})}else if(i.t===`pull`){if(b(r)||!Wp(i.d))return;if(!tm(i.c)){_?.(r);return}let e=Cp(i.d);if(e.length>_0){_?.(r);return}let n=new Map;for(let[t,i]of e){if(!Array.isArray(i)||i.length!==2||!Xh(i[0])||typeof i[1]!=`string`||i[1].length>16){_?.(r);return}n.set(t,[i[0],i[1]])}let a=i.c;t(r,()=>{let e=ve().filter(([e])=>a===void 0||Kf(e,a)>0),t=e.slice(0,_0),i=e.length>_0?t[t.length-1][0]:void 0,o=(e,t,n,r)=>{let i=Zh(e,n);return i>0||i===0&&t!==r},s=[];for(let[e,r]of t){let t=r.rec,i=n.get(e);(!i||o(t.hlc,I0(t),i[0],i[1]))&&s.push(t)}if(ye(r,s,i),a===void 0&&!Se.isPullInFlight(r))for(let[e,t]of n){let n,i=``;if(e.startsWith(`s:`)){let t=v.get(e);t?.kind===`s`&&(n=t)}else if(e.startsWith(`u:`)){let t=e.indexOf(`\0`);if(t>2){let r=e.slice(t+1),a=v.get(e.slice(0,t));a?.kind===`u`&&f(r)&&(n=a,i=r)}}if(!n)continue;let a=n.entries.get(i),s=a&&ce(a.rec,n.requiredRoles)?a.rec:void 0;if(!s||o(t[0],t[1],s.hlc,I0(s))){Se.pullPeer(r,!0);break}}})}else if(i.t===`sync`){if(i.f&&!I()||(i.f?x:b)(r)||!Wp(i.p)||!Array.isArray(i.r))return;if(i.r.length>_0||!tm(i.n)){_?.(r);return}i.f||Se.onSyncPage(r,i.n);let n=i.p,a=new Map;for(let e of i.r)if(Wp(e)&&e.k===`u`&&Gp(e.userId)){let t=e.userId;a.has(t)||a.set(t,ge(t))}t(r,async t=>{let o=[];for(let s of i.r){if(A()||m(r))return;let i=M0(s,e,t,n);if(!i){_?.(r);return}let c=await _e(i,r,!0,i.k===`u`?a.get(i.userId):void 0);c&&o.push(c.rec)}be(o,r)})}})}let Ce=async(e,t,n)=>{let r=o();if(r){let n=await r.getStateWriteCert(e,t);return[n.cert,n.roles]}if(e&&e.length>0)throw Y(`${cp} to update state "${t}": requires [${e.join(`, `)}]`);return[null,[...h(n)]]},we=e=>{for(let t of e)t.resolve()},Te=(e,t)=>{for(let n of e)n.reject(t)},Ee=(e,t)=>{if(!e.optimistic||e.ops.length>0)return;let r=e.optimistic;F(e);let i=Date.now(),a=n(),o=t?[...h(t)]:[];if(e.kind===`s`){let n=e.entries.get(``)?.value??e.initialValue;n!==r.value&&e.emit(n,oe(r.value,a,t,o,i))}else{let n=t?P0(e,t):void 0;n?(r.del||n.value!==r.value)&&e.emit(n.value,{...oe(r.del?e.initialValue:r.value,a,t,o,i),self:!0,online:!0,removed:!1}):r.del||e.emit(void 0,{...oe(r.value,a,t,o,i),self:!0,online:!0,removed:!0})}},De=(e,t,n,r)=>{A()?we(t):(Ee(e,r),Te(t,n))},Oe=(e,t,n)=>n===1&&Array.isArray(eg(t))?Y(`state "${e.namespace}" exceeds maxBytes (${e.maxBytes})`):Y(`state "${e.namespace}" value must contain only finite JSON numbers`),ke=t=>{switch(t.flushState.phase){case`pacing`:case`stepping`:return t.flushState.flushPromise;case`idle`:break;default:return xf(t.flushState)}let{promise:n,resolve:a}=Promise.withResolvers();return(async()=>{try{for(;!A()&&t.ops.length>0;){if(!(t.ops.some(e=>!!e.urgent)||!Number.isFinite(t.lastBroadcastAt)||A())){let e=Math.min(m0,m0-(performance.now()-t.lastBroadcastAt));e>0&&await new Promise(r=>{let i=!1,a=()=>{i||(i=!0,clearTimeout(o),r())},o=setTimeout(a,e);kp(o),t.flushState={phase:`pacing`,flushPromise:n,wake:a}})}if(A()||t.ops.length===0)break;let{promise:a,resolve:o}=Promise.withResolvers(),s={phase:`stepping`,flushPromise:n,stepPromise:a,signingHlc:null,activeOps:[]};t.flushState=s;try{let n,a,o,c,l;try{if({selfId:n,user:a,roomId:o}=await i(),A()){we(t.ops.splice(0));break}[c,l]=await Ce(t.requiredRoles,t.namespace,a.userId)}catch(e){De(t,t.ops.splice(0),e,r());continue}if(A()){we(t.ops.splice(0));break}c&&O.observe(c.iat);let u=t.ops.splice(0);if(!u.length)continue;s.activeOps.push(...u);let d=a.userId,f=t.kind===`s`?``:d;for(let r=0;r<C0&&u.length>0;r++){if(A()){we(u),u=[];break}let r=t.entries.get(f),i=r&&!r.rec.del?r:void 0,p=i?i.value:t.initialValue,m=null,h=0,g,_=[],v=A0(r?.rec.hlc??Wh,[c?.iat??0,0]),y=Math.max(Date.now(),O.peek(),v[0]);for(let e of u){let i=r?.rec.sig===e.baseSig;if(e.optimisticGen!==void 0&&(i||!e.updater)){e.del?(p=t.initialValue,m=`del`,h=e.prevalidatedBytes??w0,g=void 0):(p=e.next,m=`set`,h=e.prevalidatedBytes??0,g=e.prevalidatedJson),_.push(e);continue}if(e.del){if(!ae(d,t,w0)){e.reject(L0(t.namespace));continue}p=t.initialValue,m=`del`,h=w0,g=void 0,_.push(e);continue}let a=e.updater??e.next,o;try{o=typeof a==`function`?a(p):a}catch(t){e.reject(t);continue}let s=eg(o,t.maxBytes);if(typeof s==`number`){e.reject(Oe(t,o,s));continue}let[c,u]=s;if(o=Cf(c),t.kind===`u`&&!ae(d,t,u))e.reject(L0(t.namespace));else{if(t.validate){let r=oe(p,n,d,l,y),i=!1;try{i=t.kind===`s`?t.validate(o,r):t.validate(o,{...r,self:!0,online:!0,removed:!1})}catch(t){e.reject(t);continue}if(!i){e.reject(Y(`state validation failed for "${t.namespace}"`));continue}}p=o,m=`set`,h=u,g=c,_.push(e)}}if(!_.length||!m){u=[];break}let b=Math.min(Gh,Math.max(Kh,c?c.iat-Date.now()+1e3:0,r?r.rec.hlc[0]-Date.now()+1e3:0)),x;try{let r=O.nextHlc(t.namespace,v,b);s.signingHlc=r,x=await O0(a.sign,a.signPubJwk,{kind:t.kind,appId:e,roomId:o,ns:t.namespace,hlc:r,peerId:n,userId:d,...m===`del`?{del:!0}:{val:p},cert:c},g)}catch(e){De(t,_,e,d),u=[];break}finally{s.signingHlc=null}if(A()){F(t),we(_),u=[];break}if(!ce(x,t.requiredRoles)){Ee(t,d),Te(_,Y(`${cp} to update state "${t.namespace}"`)),u=[];break}let S=t.entries.get(f);if(S&&k0(x,S.rec)<=0){if(O.observe(S.rec.hlc[0]),_.some(e=>!!e.updater)){u=_;continue}Ee(t,d),we(_),u=[];break}let C=_[_.length-1]?.optimisticGen,w=C!==void 0&&t.optimistic?.gen===C,T=C!==void 0&&t.optimistic!==null&&t.optimistic.gen>C;w&&F(t),he(t,x,l,h,!0,!1,w||T)&&(t.lastBroadcastAt=performance.now(),fe(x)),we(_),u=[];break}u.length>0&&De(t,u,Y(`concurrent state contention exceeded for "${t.namespace}"`),d)}finally{s.activeOps.length=0,o()}}}finally{t.flushState={phase:`idle`},a()}})(),n},Ae=e=>{if(e.optimistic)return e.optimistic.del?e.initialValue:e.optimistic.value;if(e.kind===`s`)return e.entries.get(``)?.value??e.initialValue;let t=r();return t?P0(e,t)?.value??e.initialValue:e.initialValue},z=e=>{if(A())return`noop`;let t=r();if(!t)return`defer`;if(m(t))return Y(`${cp} to update state "${e.namespace}"`);if(e.requiredRoles===null||e.requiredRoles.length===0)return`sync`;let n=o();if(!n)return a()?`defer`:Y(`${cp} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`);if(!n.isAuthorityResolved())return`defer`;let i=n.getPeerRoles(t);return e.requiredRoles.some(e=>i.includes(e))?`sync`:Y(`${cp} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`)},je=(e,t,i)=>{let a=z(e);if(a===`noop`)return Promise.resolve();if(a instanceof Error)return Promise.reject(a);if(a===`defer`)return te(e,{del:t,next:i});let o=r(),s=n(),c=o?[...h(o)]:[],l=Ae(e),u=Math.max(Date.now(),O.peek());if(t){if(!ae(o,e,w0))return Promise.reject(L0(e.namespace));let t=e.optimistic?!e.optimistic.del:!!(o&&P0(e,o)),n=++e.optGen;return ee(e,{gen:n,del:!0,value:e.initialValue,prev:l,bytes:w0,timestamp:u}),t&&e.kind===`u`&&e.emit(void 0,{...oe(l,s,o,c,u),self:!0,online:!0,removed:!0}),te(e,{del:!0,next:void 0,optimisticGen:n,prevalidatedBytes:w0})}let d;try{d=typeof i==`function`?i(l):i}catch(e){return Promise.reject(e)}let f=eg(d,e.maxBytes);if(typeof f==`number`)return Promise.reject(Oe(e,d,f));let[p,m]=f;if(d=Cf(p),e.kind===`u`&&!ae(o,e,m))return Promise.reject(L0(e.namespace));let g=oe(l,s,o,c,u);if(e.validate){let t=!1;try{t=e.kind===`s`?e.validate(d,g):e.validate(d,{...g,self:!0,online:!0,removed:!1})}catch(e){return Promise.reject(e)}if(!t)return Promise.reject(Y(`state validation failed for "${e.namespace}"`))}let _=++e.optGen;ee(e,{gen:_,del:!1,value:d,prev:l,bytes:m,timestamp:u}),e.kind===`s`?e.emit(d,g):e.emit(d,{...g,self:!0,online:!0,removed:!1});let v=e.kind===`s`?``:o,y=e.entries.get(v)?.rec.sig;return te(e,{del:!1,next:d,...typeof i==`function`?{updater:i}:{},...y===void 0?{}:{baseSig:y},optimisticGen:_,prevalidatedJson:p,prevalidatedBytes:m})},Me=(e,t,n,r,i)=>({namespace:e,initialValue:t,requiredRoles:n,maxBytes:r,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:i,api:null,ops:[],flushState:{phase:`idle`},lastBroadcastAt:-1/0}),Ne=(e,t,n)=>(t.api=n,A()||(v.set(e,t),Se.scheduleRepull()),n),B=((e,t,i)=>{let s=`s:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=N0(e,t,i?.maxBytes,i?.roles,a()||!!o(),!0,`makeState`,`state role gating`),[f,p,m]=Hf(`state handler`),g=i?.validate,_={...Me(e,l,d,u,m),kind:`s`,...g?{validate:g}:{},emit:p},y=()=>{if(_.optimistic){let e=r();return oe(_.optimistic.prev,n(),e,e?[...h(e)]:[],_.optimistic.timestamp)}let e=_.entries.get(``);return e?L(e.rec,e.prev,e.roles):null};return Ne(s,_,Wf({get:()=>Ae(_),set:e=>je(_,!1,e),getMeta:y,onChange:(e,t)=>f(e,t,()=>{let e=y();return e?[[Ae(_),e]]:[]})},[`onChange`]))}),Pe=((e,t,i)=>{let s=`u:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=N0(e,t,i?.maxBytes,i?.roles,a()||!!o(),!1,`makeUserState`,`user state role gating`),[f,m,g]=Hf(`user state handler`),_=i?.validate,y={...Me(e,l,d,u,g),kind:`u`,..._?{validate:_}:{},emit:m},b=e=>{let t=r();if(e.length===0)return[!0,t||void 0];let i=e[0];if(!i)return[!1,void 0];let a=n();if(a!==``&&i===a||t!==``&&i===t)return[!0,t||void 0];let o=P0(y,i)?i:p(i)??i;return[t!==``&&o===t,o]},x=()=>{if(!y.optimistic||y.optimistic.del)return null;let e=r();return{...oe(y.optimistic.prev,n(),e,e?[...h(e)]:[],y.optimistic.timestamp),self:!0,online:!0,removed:!1}};return Ne(s,y,Wf({get:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?y.optimistic.del?y.initialValue:y.optimistic.value:n===void 0?y.initialValue:P0(y,n)?.value??y.initialValue},getAll:()=>{if(!y.snapshot){let e={};for(let[t,n]of y.entries)n.rec.del||(e[t]=n.value);let t=r();y.optimistic&&t&&(y.optimistic.del?delete e[t]:e[t]=y.optimistic.value),y.snapshot=Object.freeze(e)}return y.snapshot},has:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?!y.optimistic.del:!!(n!==void 0&&P0(y,n))},set:e=>je(y,!1,e),clear:()=>je(y,!0),getMeta:(...e)=>{let[t,n]=b(e);if(t&&y.optimistic)return x();let r=n?P0(y,n):void 0;return r?se(r.rec,r.prev,r.roles,!1):null},onChange:(e,t)=>f(e,t,()=>{let e=[],t=r(),n=!1;for(let[r,i]of y.entries)if(y.optimistic&&t&&r===t){n=!0;let t=x();t&&e.push([y.optimistic.value,t])}else i.rec.del||e.push([i.value,se(i.rec,i.prev,i.roles,!1)]);if(y.optimistic&&!n){let t=x();t&&e.push([y.optimistic.value,t])}return e})},[`onChange`]))}),V=e=>{if(A()||!j(e)||m(e))return;let t=r(),n=!1;for(let e of v.values())if(e.kind===`u`&&(e.flushState.phase!==`idle`||e.ops.length>0||t&&P0(e,t))){n=!0;break}if(n)return(async()=>{try{let t=[];for(let e of v.values()){if(e.kind!==`u`)continue;let n=e.ops.length>0;if(n)for(let n of e.ops)n.urgent=!0,t.push(n.promise.then(X,X));switch(e.flushState.phase){case`pacing`:n&&e.flushState.wake();break;case`idle`:n&&ke(e);break;case`stepping`:n||t.push(e.flushState.stepPromise);break;default:xf(e.flushState)}}if(t.length>0){let e;await Promise.race([Promise.allSettled(t),new Promise(t=>{e=setTimeout(t,x0),kp(e)})]),e!==void 0&&clearTimeout(e)}let n=r();if(!n||A()||!j(e)||m(e))return;let i={},a=[],o=new Set,s=0;for(let e of v.values()){if(e.kind!==`u`)continue;let t=P0(e,n);if(!t)continue;let r=j0(t.rec,!1),c=F0(r);s+c>b0||(i[t.rec.userId]=t.rec.pub,a.push(r),o.add(t.rec.sig),s+=c)}return o.size>0&&C.set(e,o),a.length>0?{ok:!0,p:i,r:a}:void 0}catch{return}})()},Fe=e=>A()||!j(e)||m(e),Ie=async(t,n,r)=>{try{let r=!Wp(n.p)||!Array.isArray(n.r)||n.r.length>32;if(Fe(t)||r){!A()&&r&&_?.(t);return}let a;try{({roomId:a}=await i())}catch{return}if(Fe(t))return;let o=n.p,s=p(t),c=[],l=0,u=Date.now();for(let r of n.r){if(Fe(t))return;let n=M0(r,e,a,o),i=n&&n.k===`u`?D0(n,f0):null;if(!i||s&&i.rec.userId!==s){_?.(t);return}let d=v.get(`u:${i.rec.ns}`);if(!d||d.kind!==`u`||i.bytes>d.maxBytes)continue;let f=await pe(i,d.requiredRoles,t);if(Fe(t))return;if(f===`invalid`){_?.(t);return}if(f!==`drop`){if(l+=f.bytes,l>p0)return;c.push({slot:d,rec:f.rec,roles:f.roles,bytes:f.bytes,seenAt:u})}}!Fe(t)&&c.length>0&&S.set(t,c)}finally{r?.()}},Le=(e,t)=>{let n=r();if(!n||!ue||A())return;let i=[];for(let e of v.values()){let r=e.entries.get(e.kind===`s`?``:n);r&&r.rec.userId===n&&!t?.has(r.rec.sig)&&ce(r.rec,e.requiredRoles)&&i.push(r.rec)}if(i.length!==0){if(I())ye(e,i,void 0,!0);else for(let t of i)de({t:`rec`,r:j0(t,!0)},e)}},Re=(e,t,n)=>{if(A())return;let r=C.get(e);C.delete(e);let i=S.get(e);if(i){S.delete(e);let n=[];for(let r of i)if(r.rec.userId===t){let e=he(r.slot,r.rec,r.roles,r.bytes);e&&n.push(e.rec)}else _?.(e);be(n,e)}let a=w.get(t);if(a){w.delete(t);let n=Date.now(),r=[];for(let e of a.values())if(n-e.seenAt<S0&&v.get(`u:${e.slot.namespace}`)===e.slot&&ce(e.rec,e.slot.requiredRoles)){let t=he(e.slot,e.rec,e.roles,e.bytes);t&&r.push(t.rec)}be(r,e)}ne(e,!0),n&&ue&&v.size>0&&(Le(e,r),Se.onPeerJoined(e,I()))},ze=e=>{S.delete(e),C.delete(e),y.delete(e),ne(e,!1),Se.onPeerDisconnected(e)};return{makeState:B,makeUserState:Pe,verifyAndApplyStateRecord:async(e,t)=>!!await _e(e,t),prepareHandshakeReady:V,stageHandshakeUserState:Ie,setUserPresence:P,onPeerJoined:Re,onPeerDisconnected:e=>{ze(e)},onUserLeft:e=>{if(A()||f(e))return;w.delete(e);let t=Date.now();for(let n of v.values())if(n.kind===`u`){let r=n.entries.get(e);r&&le(n,e,r,t,[...r.roles])}},purgeBannedUser:e=>{if(A())return;P(e,!1),w.delete(e);let t=r(),n=Date.now(),i=!1;for(let r of v.values()){t&&e===t&&F(r);let a=r.kind===`s`?``:e,o=r.entries.get(a);o&&(r.kind===`u`||o.rec.userId===e)&&(le(r,a,o,n,[]),r.kind===`s`&&(i=!0))}i&&Se.scheduleRepull()},clearPeer:ze,destroy:()=>{k||(k=!0,Se.destroy(),S.clear(),C.clear(),w.clear(),E.clear(),T.clear(),y.clear(),D.forEach(e=>e.resolve(!1)),D.clear(),v.forEach(e=>{F(e);let t=e.ops.splice(0),n=[];switch(e.flushState.phase){case`pacing`:e.flushState.wake(),e.flushState={phase:`idle`};break;case`stepping`:n=e.flushState.activeOps.splice(0);break;case`idle`:break;default:xf(e.flushState)}we(n),we(t),e.clearListeners()}))}}},z0=50,B0=`beforeunload`,V0=new Set,H0=Object.freeze([]),U0=()=>V0.forEach(e=>e()),W0=e=>(V0.add(e),V0.size===1&&addEventListener(B0,U0),()=>{V0.delete(e),V0.size||removeEventListener(B0,U0)}),G0=e=>!!(e&&typeof e==`object`&&typeof e.then==`function`),K0=(e,t,n)=>{if(e!==void 0&&!Array.isArray(e))throw Y(`use must be an array of room plugins`);let r=null,i=null;for(let t of e??[]){let e=t&&typeof t==`object`?t[bf]:void 0;if(!e)throw Y(`invalid plugin in use[]; expected roles() or scale()`);if(e.kind===`roles`){if(r)throw Y(`duplicate plugin "roles" in use[]`);r=e}else{if(i)throw Y(`duplicate plugin "scale" in use[]`);i=e}}if(!r&&zp.test(t))throw fp;return r?.selfAsAdmin&&Rh(n)&&Yf(),[r,i]},q0=e=>e.phase===`leaving`||e.phase===`left`,J0=e=>e.phase===`direct-pending`||e.phase===`virtual-upgrading`,Y0=e=>e.phase===`virtual-only`||e.phase===`virtual-upgrading`,X0=(e,t,n,r={})=>{let{endpointIdentity:i,clientId:a,appId:o=``,roomId:s=``,password:c=``,maxUsers:l,identity:u,maxReceiveBytes:d,onBeforeLeave:f}=r;if(l!==void 0&&!Kp(l))throw up(`maxUsers`);u!==void 0&&zh({identity:u});let[p,m]=K0(r.use,s,u),h=!!p,g=i&&!G0(i)?i:void 0,_=a??(g?g.peerId:Eh()),v=g?g.peerId:``,y=``,b={phase:`active`},x=!1,S=s,C=null,w=null,T=null,E=()=>v,D=()=>y,O=()=>q0(b),k=()=>b.phase===`active`,A=()=>{T=null},j=new Set,M=[],N=e=>{let[t,n,r]=Hf(e);return M.push(r),[t,n]},[P,ee]=N(`onPeerActivated`),[F,te]=N(`onPeerDeactivated`),[I,ne]=N(`onRoomIdChanged`),[re,ie]=N(`onLeave`),[ae,oe]=N(`onPeerJoin`),[L,se]=N(`onPeerLeave`),[ce,le]=N(`onUserJoin`),[ue,de]=N(`onUserLeave`),[fe,pe]=N(`onError`),me=e=>{O()||pe({...e,appId:o,roomId:S})},he=e=>{x||b.phase!==`active`||(x=!0,b={phase:`setup-failed`},queueMicrotask(()=>{me(e),st()}))},ge=(i?Promise.resolve(i):kh(o,_)).then(e=>(v=e.peerId,e),e=>{throw he({code:`identity-failed`,message:Ap(e,`endpoint identity resolution failed`),cause:e}),e});ge.catch(X);let _e=v?Promise.resolve(v):ge.then(e=>e.peerId);_e.catch(X);let ve=e=>{e&&e!==S&&(S=e,ne(e))},R=new Map,ye=Uh(o,s,u===void 0?void 0:{identity:u},_).then(e=>(y=e.userId,O()||Be?.setUserPresence(y,!0),A(),e),e=>{throw he({code:`identity-failed`,message:Ap(e,`identity resolution failed`),cause:e}),e});ye.catch(X);let be=p?.selfAsAdmin&&!zp.test(s)?ye.then(e=>{let t=Vp(s,e.userId);return O()||ve(t),t}):void 0;be?.catch(X);let xe=e=>!!(e&&e.session.phase!==`direct-pending`),Se=(e,t)=>t?!!e:xe(e),Ce=e=>e.session.phase===`direct-active`||J0(e.session)&&e.session.verified,we=e=>{let t=E();return t&&e===t?D():R.get(e)?.userId??w?.getPeerUserId(e)??e},Te=e=>{let t=E();return t&&e===t?D()||void 0:R.get(e)?.userId??w?.getPeerUserId(e)},Ee=(e,t)=>{let n=0;for(let[r,i]of R)r!==t&&xe(i)&&we(r)===e&&n++;return n},De=(e,t,n)=>{let r=t.emittedUserId;if(!r||r===n){t.emittedUserId=n,!r&&!O()&&Be?.setUserPresence(n,!0);return}let i=D(),a=Ee(r,e)===0,o=Ee(n,e)===0;t.emittedUserId=n,O()||(a&&(!i||r!==i)&&(de({userId:r,peerId:e}),Be?.setUserPresence(r,!1),Be?.onUserLeft(r)),o&&(!i||n!==i)&&(Be?.setUserPresence(n,!0),Be?.onPeerJoined(e,n,ke(e)),le({userId:n,peerId:e,roles:ze(e)})))},Oe=(e,t)=>{if(!t)return;let n=R.get(e);n&&!Ce(n)&&n.userId!==t&&(n.userId=t,A(),xe(n)&&De(e,n,t))},ke=e=>R.get(e)?.session.phase===`direct-active`,Ae=e=>xe(R.get(e)),z=e=>R.has(e),je=(e,t=!1)=>{let n=R.get(e)?.session;if(n&&n.phase!==`virtual-only`)return n.phase===`direct-active`||t?n.peer:void 0},Me=(e=!1)=>{let t=[];for(let[n,r]of R)Se(r,e)&&t.push(n);return t},Ne=(e=!0)=>{let t=[];for(let n of R.keys()){let r=je(n,!e);r&&t.push([n,r])}return t},B=(e=!0)=>Ne(e).map(e=>e[0]),Pe=(e,t)=>{switch(delete t.deferredReady,t.session.phase){case`virtual-upgrading`:t.session={phase:`virtual-only`,virtual:t.session.virtual},A();return;case`direct-pending`:case`direct-active`:R.delete(e),A();return;case`virtual-only`:return;default:xf(t.session)}},V=(e,t)=>{let n=[];for(let[r,i]of R)Se(i,t)&&we(r)===e&&n.push(r);return n},Fe=e=>{let t=V(e,!1);return t.length?t:V(e,!0)},Ie=(e,t=!1)=>{if(!e)return;let n=[],r=new Set,i=e=>{r.has(e)||(r.add(e),n.push(e))};for(let n of Array.isArray(e)?e:[e])if(Se(R.get(n),t))i(n);else{let e=V(n,t);e.length?e.forEach(i):i(n)}return n},Le=(e,t=!1)=>Se(R.get(e),t)?e:V(e,t).sort((e,t)=>{let n=ke(e);return n===ke(t)?Kf(e,t):n?-1:1})[0],Re=e=>!!(e&&C?.isPeerBanned(e)),ze=(e=E())=>C?.getPeerRoles(e)??H0,Be=null,Ve=(e,t,n)=>{if(O())return;let r=D();n&&(!r||t!==r)&&Be?.setUserPresence(t,!0),Be?.onPeerJoined(e,t,ke(e));let i=ze(e);oe({peerId:e,userId:t,roles:i}),n&&(!r||t!==r)&&le({userId:t,peerId:e,roles:i})},He=(e,t,n,r)=>{if(!t)return;let i=D();Be?.onPeerDisconnected(e),te(e),O()||(se({peerId:e,userId:r}),n&&(!i||r!==i)&&(de({userId:r,peerId:e}),Be?.setUserPresence(r,!1),Be?.onUserLeft(r)))},Ue=X,We=(e,t)=>{let n=Ie(e);return(n?Array.isArray(n)?n:[n]:Me(!1)).flatMap(e=>Ae(e)?[Promise.resolve(t(e,je(e,!1)))]:(Jf(e),[]))},Ge=e=>{let t=!1,n=()=>{r()},r=v_(e,40,150,()=>{t=!0,j.delete(n)});t||j.add(n)},Ke=(e,t,n)=>{let r=je(e,!0);r&&(!t||r===t||n===tp)&&W.send(``,{target:e}).catch(X),ot(e,t,n)},qe=(e,t)=>{t!==tp&&me({code:`peer-error`,peerId:e,message:Ap(t,`peer error`),cause:t})},Je=(e,t)=>{z(e)&&qe(e,t),Ke(e,void 0,t)},Ye=u0({iterate:We,isActive:Ae,onPeerError:Je,preparePeer:e=>{let t=je(e,!1);return t?Promise.resolve(t):w?w.prepareMediaPeer(e):Promise.reject($f)},getPeerUserId:we,onPeerMediaPinChange:(e,t)=>{w?.setPeerMediaPinned(e,t)}}),{makeAction:H,makeInternalAction:U,makeInternalRequestAction:Xe,handleData:Ze,clearPeer:Qe,clearListeners:$e}=B1({getPeerIds:Me,canReceiveFromPeer:(e,t)=>!Re(e)&&(Ae(e)||St.canReceiveFromPeer(e,t)),onPeerError:Je,getTransport:(e,t)=>{let n=R.get(e)?.session;if(n)switch(n.phase){case`direct-active`:return n.transport;case`direct-pending`:return t?n.transport:void 0;case`virtual-upgrading`:return t?n.transport:n.virtual;case`virtual-only`:return n.virtual;default:return xf(n)}},broadcastInline:(e,t,n)=>w?w.broadcastInline(e,t,n):!1,registerActionAuthority:(e,t)=>{if(!C)throw dp(`action role gating`);w?.registerActionAuthority(e,t)},getLocalActionCert:(e,t)=>C?C.getLocalActionCert(e,t):Promise.resolve(null),authorizePeerAction:(e,t,n)=>C?C.authorizePeerAction(e,t,n):!1,getPeerRoles:e=>ze(e),getPeerUserId:we,resolveSendTarget:Ie,resolveRequestTarget:Le,onUnknownType:e=>{e===`@_state`&&!O()&&rt()},...d===void 0?{}:{maxReceiveBytes:d}}),et=async()=>(await Et,[await ye,await C?.getAuthorityInfo()]),[tt,nt]=Yp(512,8),rt=()=>{if(!Be){let e=R0({appId:o,getRoomId:()=>S,getSelfId:E,getLocalUserId:D,ensureReady:async()=>{let[e,t]=await et();return{selfId:E(),user:e,roomId:t?.roomId??S}},hasRolesPlugin:()=>h,getRolesProvider:()=>C,getScaleProvider:()=>w,isPeerActive:Ae,isPeerPendingHandshake:e=>!(!St.getPeer(e)||ke(e)),isDirectPeer:ke,getDirectPeerIds:()=>B(!0),isUserOnline:e=>{let t=D();return!!(t&&e===t||Ee(e)>0)},getKnownPeerUserId:Te,isPeerBanned:e=>!!(e&&Re(e)),getPeerRoles:e=>ze(e),makeInternalAction:U,onInvalidRecord:e=>{let t=E();e&&e!==t&&tt(e)&&(nt(e),Je(e,Lp(`excessive invalid state records`)))}});if(O())e.destroy();else{y&&e.setUserPresence(y,!0);for(let[t,n]of R)xe(n)&&e.setUserPresence(we(t),!0)}Be=e}return Be},it=e=>{let t=R.get(e);if(!t)return[!1,!1,we(e),void 0];let n=xe(t),r=t.emittedUserId??t.userId??w?.getPeerUserId(e)??e,i=t.session.phase===`virtual-only`?void 0:t.session.peer,a=Y0(t.session)?t.session.virtual:null;R.delete(e),a?.close?.();let o=n&&Ee(r,e)===0;return n&&A(),[n,o,r,i]},at=(e,t)=>{Be?.clearPeer(e),Qe(e,t),Ye.clearPeer(e)},ot=(e,n,r)=>{let i=r===void 0?$f:jp(r,Qf),a=i===tp,o=je(e,!0);if(n){if(o!==n){if(a){if(w?.markPeerBanned(e),!z(e))return}else return}}else if(!z(e)){a&&w?.markPeerBanned(e);return}let s=R.get(e);if(!a&&o&&s?.session.phase===`virtual-upgrading`){vt(e,i),Be?.clearPeer(e),Pe(e,s),o.destroy(),w?.removeDirectPeer(e,o,i),t(e,!1);return}a&&w?.markPeerBanned(e),vt(e,i),at(e,i);let[c,l,u,d]=it(e);He(e,c,l,u),d?((a||r===op)&&!O()?Ge(d):d.destroy(),w?.removeDirectPeer(e,d,i),t(e,!a&&r!==op)):c&&w?.removeDirectPeer(e,void 0,i)},st=()=>{if(q0(b))return b.promise;let{promise:e,resolve:t,reject:r}=Promise.withResolvers();return b={phase:`leaving`,promise:e},(async()=>{f?.(),ft.clear();for(let e of Me(!0))St.clearPeer(e,ip);ie();let t=w?B(!1).filter(e=>{let t=R.get(e)?.session;return t&&t.phase!==`virtual-only`&&t.transport.isOpen}):void 0,r=R.size>0&&(!t||t.length>0),i=new AbortController;r&&W.send(``,{...t?{target:t}:{},signal:i.signal}).catch(X),w&&await w.announceLeave(),r&&await new Promise(e=>{setTimeout(e,z0)}),i.abort();try{w?.destroy();for(let e of j)e();j.clear();let e=Me(!0);for(let t of e){let e=R.get(t);if(!e)continue;let n=e.session.phase===`virtual-only`?null:e.session.peer,r=Y0(e.session)?e.session.virtual:null;R.delete(t),n?.destroy(),r?.close?.()}R.clear(),A();for(let t of e)at(t,ip)}finally{b={phase:`left`,promise:e};for(let e of[...M,Ye.clearListeners,$e,()=>Be?.destroy()])e();try{Ue()}finally{n()}}})().then(t,r),e},ct=Xe(`ping`);ct.onRequest(()=>``);let lt=U(`signal`),ut=U(`stream`,{maxPayloadBytes:65536}),W=U(`leave`,{sendToPending:!0,receiveWhilePending:!0}),dt=U(`hsdata`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),G=U(`hsready`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),ft=new Map,pt=zf(256),K=(e=!1,t)=>{let n=new Set([D()]);for(let[e,t]of R)xe(t)&&n.add(we(e));if(e)for(let[e,r]of ft)e!==t&&n.add(r);return n},mt=(e,t=!1)=>{if(l===void 0||Ae(e))return!1;let n=K(t,e),r=R.get(e)?.userId??w?.getPeerUserId(e)??pt.get(e)??e;return!n.has(r)&&n.size>=l},ht=e=>{let t=R.get(e)?.userId??w?.getPeerUserId(e)??pt.get(e);return!Re(E())&&!Re(e)&&!(t!==void 0&&mt(e,!0))},gt=(e,t,n)=>{if(je(e,!0)!==t)return;let r=n===ep,i=r?tp:op;if(r)w?.markPeerBanned(e);else{let t=R.get(e)?.userId??w?.getPeerUserId(e);t&&pt.set(e,t)}let a=r?C?.getBanReason(we(e))??C?.getBanReason(e):void 0;St.clearPeer(e,i),Be?.clearPeer(e),ft.delete(e),G.send({ok:!1,err:n,...a===void 0?{}:{reason:a}},{target:e}).catch(X).finally(()=>{je(e,!0)===t&&ot(e,t,i)})},_t=(e,t)=>Re(e)?(gt(e,t,ep),!1):l===void 0||Ae(e)?!0:mt(e,!0)?(gt(e,t,ap),!1):(ft.set(e,we(e)),!0),vt=(e,t)=>{St.clearPeer(e,t),ft.delete(e)},yt=(e,t)=>{if(e&&typeof e==`object`&&e.ok===!0){if(St.getPeer(t)&&!ke(t)&&!Re(t)&&!mt(t)){rt().stageHandshakeUserState(t,e,()=>{!O()&&St.getPeer(t)&&Dt(``,t)});return}Dt(``,t)}else Dt(e,t)},bt=(e,t,n)=>{if(n&&je(e,!0)!==n)return;let r=R.get(e);if(!r||!J0(r.session))return;if(r.userId=t.userId,A(),Re(e)||Re(t.userId))throw w?.markPeerBanned(e),tp;let i=r.deferredReady;delete r.deferredReady,r.session={...r.session,verified:!0},w?.setPeerSignPublicKey(e,t.peerPubKey),i!==void 0&&queueMicrotask(()=>{let t=R.get(e);t&&Ce(t)&&(!n||je(e,!0)===n)&&yt(i,e)})},xt={get selfId(){return E()},appId:o,initialRoomId:s,password:c,...l===void 0?{}:{maxUsers:l},getRoomId:()=>S,setEffectiveRoomId:ve,getLocalEndpointIdentity:()=>ge,getLocalUserIdentity:()=>ye,getPeerUserId:we,getKnownPeerUserId:Te,getUserPeerIds:Fe,setPeerUserId:Oe,getActivePeerIds:()=>Me(!1),getDirectActivePeerIds:()=>B(!0),getAllPeerIds:()=>Me(!0),isPeerActive:Ae,getPeerHandle:je,kickPeer:(e,t)=>Ke(e,void 0,t),emitError:me,makeInternalAction:U,deliverRawData:(e,t)=>{Re(e)||Ze(e,t)},getRolesProvider:()=>C,getScaleProvider:()=>w,activateVirtualPeer:(e,t)=>{if(!k()||Re(e)||mt(e,!0))return t.close?.(),!1;if(ke(e))return t.close?.(),!0;let n=R.get(e),r=xe(n),i=n?.userId??w?.getPeerUserId(e)??e,a=!r&&Ee(i,e)===0;if(!n)R.set(e,{session:{phase:`virtual-only`,virtual:t},userId:i,emittedUserId:i});else switch(n.userId=i,n.session.phase){case`virtual-only`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={phase:`virtual-only`,virtual:t};break;case`virtual-upgrading`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={...n.session,virtual:t};break;case`direct-pending`:n.session={phase:`virtual-upgrading`,virtual:t,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},n.emittedUserId=i;break;case`direct-active`:break;default:xf(n.session)}return A(),r||Ve(e,i,a),!0},deactivateVirtualPeer:(e,t)=>{if(ke(e))return;let n=R.get(e);if(!n||!Y0(n.session))return;let r=jp(t,Qf),i=n.emittedUserId??n.userId??w?.getPeerUserId(e)??e,a=n.session.virtual;n.session.phase===`virtual-upgrading`?(n.session={phase:`direct-pending`,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},delete n.emittedUserId):R.delete(e),a.close?.();let o=Ee(i,e)===0;A(),z(e)||at(e,r),He(e,!0,o,i)},purgeBannedUserState:e=>{Be?.purgeBannedUser(e)},onRolesChanged:A,onPeerActivated:(e,t)=>P(e,t,()=>Ne(!0)),onPeerDeactivated:F,onRoomIdChanged:I,onLeave:re},St=$1({selfIdP:_e,onPeerHandshake:X1({endpointIdentityP:ge,appId:o,roomId:be??s,getUserIdentity:()=>ye,onVerified:bt}).run,onHandshakeError:(e,t)=>{t===tp||Re(e)||me({code:`handshake-failed`,peerId:e,message:Ap(t,`handshake failed`),cause:t})},deferResponderReady:l!==void 0,sendHandshakeData:(e,t,n)=>dt.send(e,{target:t,...n===void 0?{}:{metadata:n}}),sendHandshakeReady:(e,t)=>G.send(e,{target:t}),onLocalHandshakePassed:(e,t)=>Re(e)?(gt(e,t,ep),!1):!mt(e)||(gt(e,t,ap),!1),acquireAdmissionSlot:(e,t)=>je(e,!0)!==t||O()?!1:_t(e,t),beforeSendHandshakeReady:(e,t)=>je(e,!0)===t&&!Re(e)&&Be?Be.prepareHandshakeReady(e):void 0,onActivate:(e,t)=>{if(Re(e)){ft.delete(e),Ke(e,t,tp);return}if(mt(e)){gt(e,t,ap);return}let n=R.get(e);if(ft.delete(e),!n||!J0(n.session)||n.session.peer!==t)return;let r=n.session.phase===`virtual-upgrading`,i=n.session.phase===`virtual-upgrading`?n.session.virtual:null,a=n.userId??e;n.userId=a,delete n.deferredReady;let o=!r&&Ee(a,e)===0;n.session={phase:`direct-active`,peer:t,transport:n.session.transport},i?.close?.(),A(),w?.addDirectPeer(e,t),ee(e,t),t.setHandlers({signal:n=>{je(e,!1)===t&&lt.send(n,{target:e}).catch(X)}}),r?(De(e,n,a),Be?.onPeerJoined(e,a,!0)):(n.emittedUserId=a,Ve(e,a,o))},onFailure:(e,t,n)=>{ft.delete(e),n===tp?gt(e,t,ep):Ke(e,t,n)}}),Ct,wt,Tt=null;if(p)try{let e=p.setup(xt,be);C=e.provider,Ct=e.api}catch(e){Tt={error:e},he({code:`plugin-failed`,plugin:`roles`,message:Ap(e,`roles setup failed`),cause:e})}if(m&&!Tt)try{let e=m.setup(xt);w=e.provider,wt=e.api}catch(e){Tt={error:e},he({code:`plugin-failed`,plugin:`scale`,message:Ap(e,`scale setup failed`),cause:e})}let Et=Tt?Promise.reject(Tt.error):xp([ge,ye,...be?[be]:[]]).then(X);Et.catch(X),w&&!Tt&&rt();let Dt=(e,t)=>{if(!O()){if(e&&typeof e==`object`&&e.ok===!1){if(!St.getPeer(t)||ke(t))return;if(e.err===`room full`){St.clearPeer(t,op),me({code:`room-full`,peerId:t,message:ap}),ot(t,je(t,!0),op);return}if(e.err===`peer banned`){let n=typeof e.reason==`string`&&e.reason.length<=512?e.reason:void 0;St.clearPeer(t,tp),me(np(n,t)),Ke(t,je(t,!0),tp);return}}St.receiveReady(t)}};lt.onMessage((e,{peerId:t})=>{je(t,!1)?.signal(e)}),ut.onMessage((e,{peerId:t})=>{Ye.receiveStreamMeta(e,t)}),W.onMessage((e,{peerId:t})=>ot(t,void 0,rp)),dt.onMessage((e,{peerId:t,metadata:n})=>{O()||St.receiveData(e,t,n)}),G.onMessage((e,{peerId:t})=>{if(O())return;let n=R.get(t);!n||!Ce(n)?n&&J0(n.session)&&!n.session.verified&&St.getPeer(t)&&(n.deferredReady=e):yt(e,t)}),e((e,t)=>{if(!k()||!ht(t)){e.destroy();return}let n=R.get(t);if(n)switch(n.session.phase){case`virtual-only`:Be?.clearPeer(t);break;case`direct-pending`:case`virtual-upgrading`:{let r=n.session.peer;if(r===e)return;let i=Y(`peer replaced`);r.destroy(),vt(t,i),Be?.clearPeer(t);let a=R.get(t);a&&je(t,!0)===r&&Pe(t,a);break}case`direct-active`:{let r=n.session.peer;if(r===e)return;let i=Y(`peer replaced`);r.destroy(),vt(t,i);let[a,o,s]=it(t);at(t,i),He(t,a,o,s),w?.removeDirectPeer(t,r,i);break}default:xf(n.session)}let r=y_(e,()=>{let e=R.get(t)?.session;return!!(e&&e.phase!==`virtual-only`&&e.transport===r)}),i=R.get(t);i?.session.phase===`virtual-only`?(delete i.deferredReady,i.session={phase:`virtual-upgrading`,virtual:i.session.virtual,peer:e,transport:r,verified:!1}):R.set(t,{session:{phase:`direct-pending`,peer:e,transport:r,verified:!1}}),St.addPeer(t,e),e.setHandlers({data:n=>{je(t,!0)!==e||Re(t)||w?.handleFrame(t,n)||Ze(t,n)},stream:e=>{Re(t)||Ye.receiveRemoteStream(t,e)},close:()=>ot(t,e,$f),error:n=>{Xf(`peer`,n),je(t,!0)===e&&qe(t,n),ot(t,e,n)}}),St.start(t,e)}),Sp&&(Ue=W0(()=>{st().catch(X)}));let Ot={ready:Et,makeAction:H,makeState:((e,t,n)=>rt().makeState(e,t,n)),makeUserState:((e,t,n)=>rt().makeUserState(e,t,n)),leave:st,ping:async e=>{let t=Date.now();return await ct.request(``,{target:e}),Date.now()-t},getSelf:async()=>{let[e,t]=await et();return{peerId:E(),userId:e.userId,identityPersistence:e.persistence??`none`,roomId:t?.roomId??S,baseRoomId:t?.baseRoomId??s,isAdmin:t?.isAdmin??!1,roles:t?.roles??[]}},getPeers:()=>wp(Me(!1).map(e=>{let t=je(e,!1),n=!!t;return[e,{userId:we(e),connection:t?t.connection:null,direct:n,hops:n?1:w?.getRoute(e)?.hops??2,roles:[...ze(e)]}]})),getUsers:()=>{if(T)return T;let e=D(),t={};for(let n of Me(!1)){let r=we(n);e&&r===e||(t[r]??={peerIds:[],roles:ze(r)}).peerIds.push(n)}let n={};for(let[e,r]of Cp(t))n[e]=Object.freeze({peerIds:Object.freeze(r.peerIds),roles:Object.isFrozen(r.roles)?r.roles:Object.freeze([...r.roles])});return T=Object.freeze(n)},addStream:(e,t={})=>Ye.addStream(e,t,ut.send),removeStream:(e,t={})=>{Ye.removeStream(e,t.target)},replaceTrack:(e,t,n={})=>Ye.replaceTrack(e,t,n.target),...Ct,...wt,onPeerJoin:(e,t)=>ae(e,t,()=>Me(!1).map(e=>[{peerId:e,userId:we(e),roles:[...ze(e)]}])),onPeerLeave:L,onUserJoin:(e,t)=>ce(e,t,()=>{let e=D(),t=[],n=new Set;for(let r of Me(!1)){let i=we(r);e&&i===e||n.has(i)||(n.add(i),t.push([{userId:i,peerId:r,roles:[...ze(r)]}]))}return t}),onUserLeave:ue,onPeerStream:Ye.onPeerStream,onError:fe};return Wf(Ot,[`onPeerJoin`,`onPeerLeave`,`onUserJoin`,`onUserLeave`,`onPeerStream`,`onError`,...Ct?[`onRoleChange`]:[]]),[Ot,{localEndpointP:ge,effectiveRoomIdP:be,hasSetupFailed:()=>x,getScaleProvider:()=>w,setOnScaleTargetsChanged:e=>{w?.setOnTargetsChanged(e)},canConnectPeer:ht,emitError:e=>{O()||pe(e)}}]},Z0=5333,Q0=[233,533,1333],$0=(e,t)=>{let n={...e};for(let[e,r]of Cp(t))r!==void 0&&(n[e]=r);return n},ev=(e,t)=>{let n=e.get(t);return n||(n=new Map,e.set(t,n)),n},tv=({defaultConfig:e,init:t,subscribe:n,announce:r})=>{let i=Eh(),a=new Map;return((o,s,...c)=>{if(!o)throw Y(`config map required`);if(c.length>0&&c[0]!==void 0)throw Y(`joinRoom takes 2 arguments; register error listeners via room.onError(fn)`);let l=e?$0(e,o):o,{appId:u}=l;if(!u)throw gp(`appId`);if(!s)throw gp(`roomId`);if(l.maxReceiveBytes!==void 0&&!Kp(l.maxReceiveBytes))throw up(`maxReceiveBytes`);if(l.maxUsers!==void 0&&!Kp(l.maxUsers))throw up(`maxUsers`);zh(l);let d=a.get(u)?.get(s);if(d?.phase===`occupied`)throw Y(`already joined room "${s}" for appId "${u}"`);d?.phase===`leaving`&&d.finalizeCleanup();let f={phase:`active`},p=`unconfirmed`,m=s,h,g=X,_=X,v=X,y=()=>f.phase!==`active`,b=new Map,x=[],S=e=>Mp(gf,u,e),C=e=>{let t=a.get(u);if(!t)return;let n=t.get(s);if(n&&e(n)&&t.delete(s),m!==s){let n=t.get(m);n&&e(n)&&t.delete(m)}t.size===0&&a.delete(u)},w=()=>{if(f.phase!==`left`){f={phase:`left`,relaysStopped:!1},g=X,C(e=>e.phase===`occupied`&&e.room===D||e.phase===`leaving`&&e.finalizeCleanup===w);for(let e of b.values())e.connectedPeer&&!e.connectedPeer.isDead&&e.connectedPeer.destroy(),e.answeringPeer&&!e.answeringPeer.isDead&&e.answeringPeer.destroy(),l1(e),i1(e),e.connection={phase:`disconnected`};b.clear(),v()}},T=e=>{for(let t of e)t.announce.phase===`active`&&(t.announce.timer=Op(t.announce.timer))},E=[],[D,O]=X0(e=>{g=e},(e,t=!0)=>{if(f.phase===`left`)return;let n=b.get(e);n?.connectedPeer&&s1(n,n.connectedPeer),t1(b),t&&_()},w,{clientId:i,appId:u,roomId:s,...l.password===void 0?{}:{password:l.password},...l.maxUsers===void 0?{}:{maxUsers:l.maxUsers},...l.use===void 0?{}:{use:l.use},...l.identity===void 0?{}:{identity:l.identity},...l.maxReceiveBytes===void 0?{}:{maxReceiveBytes:l.maxReceiveBytes},onBeforeLeave:()=>{f.phase===`active`&&(f={phase:`leaving-flush`}),T(E);let e=ev(a,u),t={phase:`leaving`,finalizeCleanup:w},n=e.get(s);if(n&&n.phase===`occupied`&&n.room!==D||e.set(s,t),m!==s){let n=e.get(m);n&&n.phase===`occupied`&&n.room!==D||e.set(m,t)}}});try{let e=O.localEndpointP.then(e=>e.peerId);e.catch(X);let i=e=>{f.phase!==`left`&&O.emitError(e)},o={config:l,appId:u,roomId:s,peerId:``},c=O.effectiveRoomIdP?.then(e=>{if(m=e,o.roomId=e,e!==s&&f.phase===`active`){let t=ev(a,u),n=t.get(e);n?.phase===`leaving`&&n.finalizeCleanup(),t.has(e)||t.set(e,{phase:`occupied`,room:D})}return e});c?.catch(X);let d=e=>{let t=c?c.then(e):e(s);return t.catch(X),t},C=d(e=>Cm(S(e))),w=xp([c??Promise.resolve(s),e]).then(([e,t])=>(h=t,o.peerId=t,Cm(Mp(S(e),t))));w.catch(X);let k=d(e=>Tm(l.password??``,u,e)),A=e=>async(t,n,r)=>({type:t.type,sdp:await e(k,t.sdp,k_(t.type,n,r))}),j=A(Om),M=A(Dm),N=!1,P=!1,{checkout:ee,getOffers:F,claimLeased:te,reclaimLeased:I,destroy:ne}=g1(()=>O1(!0,l)),re=async(e,t,n)=>{let r=await e.getOffer();if(!r||r.type!==`offer`)throw Y(`failed to get offer for peer`);return(await M(r,t,n)).sdp},ie=(e,t)=>{if(y()){e.destroy();return}let n=d1(b,t);if(n.connectedPeer&&n.connectedPeer!==e){if(z_(n.connectedPeer)!==`stale`){e.destroy();return}c1(n)}o1(n,e),g(e,t),l1(n),e.isDead&&n.connectedPeer===e&&(s1(n,e),t1(b))},ae=!!l.passive,oe=X,L=X;_=()=>{oe(),ae||!N||P||(P=!0,queueMicrotask(()=>{P=!1,f.phase===`active`&&L()}))};let{handleMessage:se,dialPeer:ce}=f1({appId:u,getRoomId:()=>m,config:l,peerStates:b,getRootTopicPlaintext:()=>S(m),rootTopicP:C,selfTopicP:w,toPlain:j,toCipher:M,isLeaving:y,onError:i,checkoutOffers:ee,claimLeasedOffer:te,reclaimLeasedOffer:I,encryptOffer:re,initPeer:O1,connectPeer:ie,disconnectPeer:(e,t)=>{if(f.phase===`left`)return;let n=b.get(t);n?.connectedPeer===e&&(c1(n),t1(b),_())},announceIntervals:x,announceIntervalMs:Z0,getSelfIdNow:()=>h,selfIdP:e,onPeerDiscovered:e=>{O.canConnectPeer(e)&&O.getScaleProvider()?.notePeerDiscovered(e)&&oe()},shouldConnectPeer:(e,t)=>O.canConnectPeer(e)&&(O.getScaleProvider()?.shouldConnectPeer(e,t)??!0)});oe=()=>{let e=O.getScaleProvider();if(!(y()||ae||!e))for(let t of e.getTargetNeighbors())ce(t)};let le=t(l);E=(Array.isArray(le)?le:[le]).map(e=>{let t=Promise.resolve(e);return t.catch(X),{rawItem:e,relayP:t,leaseReleased:!1,subscription:{phase:`booting`},announce:{phase:`waiting`},gen:0,intervalMs:Z0,attempts:0,errors:0,initial:`pending`}});let ue=e=>{e.leaseReleased||(e.leaseReleased=!0,Tg(e.rawItem))};v=()=>{if(!(f.phase===`left`&&f.relaysStopped)){f={phase:`left`,relaysStopped:!0},T(E);for(let e of E){let t=e.subscription;e.subscription={phase:`closed`},e.gen+=1,e.announce={phase:`closed`},t.phase===`subscribed`&&t.unsub(),t.phase!==`subscribing`&&ue(e)}ne()}};let de=E.length,fe=e=>{p===`error-reported`||O.hasSetupFailed()||y()||(p=`error-reported`,queueMicrotask(()=>{!y()&&!O.hasSetupFailed()&&i({code:`relay-failed`,message:Ap(e,`all signaling relays failed`),appId:u,roomId:m,...e===void 0?{}:{cause:e}})}))},pe=e=>{p===`unconfirmed`&&de>0&&E.every(e=>e.subscription.phase===`boot-failed`)&&fe(e)},me=(e,t)=>{switch(e.subscription.phase){case`booting`:case`subscribing`:e.subscription={phase:`boot-failed`},pe(t);return;case`subscribed`:case`closed`:case`boot-failed`:return;default:xf(e.subscription)}};E.forEach(e=>{let t=e.relayP[yf];typeof t==`function`&&t().then(t=>{t&&me(e,t)})});let he=E.map(async(t,r)=>{let i,a;try{[i,a]=await xp([C,w])}catch{return t.subscription={phase:`closed`},ue(t),X}if(y())return t.subscription={phase:`closed`},ue(t),X;let s;try{s=await t.relayP}catch(e){return me(t,e),ue(t),X}if(y())return t.subscription={phase:`closed`},ue(t),X;t.subscription={phase:`subscribing`};try{let c=await n(s,i,a,se(r),t=>e.then(e=>F(t,(t,n)=>re(t,e,n))),o);return y()||(e=>e.subscription.phase===`closed`)(t)?(c(),t.subscription={phase:`closed`},ue(t),X):(t.subscription={phase:`subscribed`,unsub:c},p===`unconfirmed`&&(p=`healthy`),c)}catch(e){return t.subscription={phase:`boot-failed`},ue(t),pe(e),X}});return ae||xp([C,w]).then(([e,t])=>{if(y())return;let n=(e,t)=>!y()&&e.announce.phase===`active`&&e.gen===t,i=async(a,s,c,u)=>{if(!n(s,u))return;let d,f=s.initial===`pending`;try{d=await r(a,e,t,o),s.errors=0,f&&(s.initial=`succeeded`)}catch(e){if(y()||s.announce.phase===`closed`)return;if(s.errors===0&&l.relayConfig?.warnOnRelayFailure!==!1&&qf(`announce failed - ${Ap(e,``)}`),s.errors+=1,f){s.initial=`failed`;let t=E.some(e=>e.initial===`succeeded`),n=de>0&&E.every(e=>e.subscription.phase===`boot-failed`||e.announce.phase!==`waiting`&&e.initial!==`pending`);!t&&n&&fe(e)}}if(!n(s,u))return;if(typeof d==`number`)x[c]=d,s.intervalMs=d;else if(typeof d==`object`&&d){if(`stopAnnouncing`in d){s.announce={phase:`closed`};return}s.intervalMs=d.nextAnnounceMs,N||=d.reannounceOnDisconnect===!0}let p=s.attempts++,m=Q0[p]??(p===3&&typeof d==`object`?Z0:void 0),h=typeof m==`number`?Math.min(s.intervalMs,m):s.intervalMs,g=setTimeout(()=>{s.announce.phase===`active`&&s.announce.timer===g&&(s.announce.timer=null),i(a,s,c,u)},h);kp(g),s.announce.phase===`active`?s.announce.timer=g:clearTimeout(g)};L=()=>{T(E),E.forEach((e,t)=>{if(e.subscription.phase!==`subscribed`||e.announce.phase===`closed`)return;let r=++e.gen;e.attempts=0,e.announce={phase:`active`,timer:null},e.relayP.then(a=>{a&&n(e,r)&&i(a,e,t,r)},X)})},he.forEach((e,t)=>{let r=E[t];r&&e.then(e=>{if(y()||e===X||r.announce.phase!==`waiting`)return;let{gen:a}=r;r.announce={phase:`active`,timer:null},r.relayP.then(e=>{e&&n(r,a)&&i(e,r,t,a)},X)},X)})},X),O.setOnScaleTargetsChanged(e=>{if(!y()&&!ae)for(let t of e)ce(t)}),ev(a,u).set(s,{phase:`occupied`,room:D}),D}catch(e){throw f={phase:`left`,relaysStopped:!1},v(),D.leave().catch(X),e}})},nv=6e4,rv=(e,t,n,r)=>({kind:t,appId:e.appId,roomId:e.roomId,rootTopic:n,selfTopic:r,peerId:e.peerId}),iv=({defaultConfig:e,steadyAnnounceIntervalMs:t=nv,reannounceOnDisconnect:n=!0,init:r,subscribeTopic:i,publishTopic:a})=>tv({...e===void 0?{}:{defaultConfig:e},init:r,subscribe:async(e,t,n,r,o,s)=>{let c=!1,l=(r,i)=>{if(!c)try{Promise.resolve(a(e,r,i,rv(s,`signal`,t,n))).catch(X)}catch{}},u=(e,t)=>{if(!c)return r(e,t,l)},d=await i(e,n,u,rv(s,`self`,t,n)),f;try{f=await i(e,t,u,rv(s,`root`,t,n))}catch(e){throw c=!0,d(),e}return()=>{c||(c=!0,d(),f())}},announce:async(e,r,i,o)=>{let s=await a(e,r,{peerId:o.peerId},rv(o,`announce`,r,i));return typeof s==`number`?s:typeof s==`object`&&s?`stopAnnouncing`in s?s:{nextAnnounceMs:s.nextAnnounceMs??t,reannounceOnDisconnect:s.reannounceOnDisconnect??n}:{nextAnnounceMs:t,reannounceOnDisconnect:n}}}),av=Object.freeze,ov=115792089237316195423570985008687907853269984665640564039457584007908834671663n,sv=115792089237316195423570985008687907852837564279074904382605163141518161494337n,cv=55066263022277343669578718895168534326250603453777594175500187360389116729240n,lv=32670510020758816978083085130507043184471273380659243275938904335757337482424n,uv=av({p:ov,n:sv,h:1n,a:0n,b:7n,Gx:cv,Gy:lv}),dv=32,fv=e=>e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&e.BYTES_PER_ELEMENT===1,pv=(e,t,n=``)=>{if(fv(e)&&(t===void 0||e.length===t))return e;let r=fv(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=(n?`"${n}" `:``)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)},mv=(e,t)=>{if(typeof e!=`boolean`)throw TypeError(`"${t}" expected boolean, got type=${typeof e}`);return e},hv=e=>Uint8Array.from(e),gv=(e,t,n)=>hv(pv(e,n,t)),_v=(e,t)=>e.toString(16).padStart(t,`0`),vv=Array.from({length:256},(e,t)=>_v(t,2)),yv=e=>{let t=[],n=``;for(let r of pv(e))t.push(vv[r]),t.length===4096&&(n+=t.join(``),t.length=0);return n+t.join(``)},bv=e=>{let t=`hex invalid`;if(typeof e!=`string`)throw TypeError(t);if(e.length%2||!/^[\da-f]*$/i.test(e))throw RangeError(t);let n=new Uint8Array(e.length/2);for(let t=0,r=0;t<n.length;t++,r+=2){let i=e.charCodeAt(r),a=e.charCodeAt(r+1);n[t]=((i&15)+(i>>6)*9)*16+(a&15)+(a>>6)*9}return n},xv=()=>{let e=globalThis?.crypto?.subtle;if(e)return e;throw Error(`crypto.subtle must be defined, consider polyfill`)},Sv=(...e)=>{let t=0;for(let n of e)t+=pv(n).length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n},Cv=(e=dv)=>{if(typeof e!=`number`)throw TypeError(`"len" expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(`"len" expected non-negative safe integer, got `+e);let t=globalThis?.crypto;if(typeof t?.getRandomValues!=`function`)throw Error(`crypto.getRandomValues must be defined, consider polyfill`);return t.getRandomValues(new Uint8Array(e))},wv=BigInt,Tv=(e,t,n,r=`bad number: out of range`)=>{if(typeof e!=`bigint`)throw TypeError(`bad number: expected bigint, got `+typeof e);if(t<=e&&e<n)return e;throw RangeError(r)},Z=(e,t=ov)=>(e%=t)>=0n?e:t+e,Ev=e=>Z(e,sv),Dv=(e,t)=>{if(e===0n)throw Error(`invert: expected non-zero number`);if(t<=1n)throw Error(`invert: expected modulus > 1, got `+t);let n=Z(e,t),r=t,i=0n,a=1n;for(;n!==0n;){let e=r/n,t=r-n*e,o=i-a*e;r=n,n=t,i=a,a=o}if(r!==1n)throw Error(`invert: does not exist`);return Z(i,t)},Ov=e=>{let t=Yv[e];if(typeof t!=`function`)throw Error(`hashes.`+e+` not set`);return t},kv=(e,t,n)=>pv(Ov(e)(t,n),dv,`digest`),Av=async(e,t,n)=>pv(await Ov(e)(t,n),dv,`digest`),jv=e=>{if(e instanceof Bv)return e;throw TypeError(`Point expected`)},Mv=`bad point: not on curve`,Nv=e=>Z(Z(e*e)*e+7n),Pv=e=>Tv(e,0n,ov),Fv=e=>Tv(e,1n,ov),Iv=e=>Tv(e,1n,sv),Lv=e=>!(e&1n),Rv=e=>Uint8Array.of(Lv(e)?2:3),zv=e=>{let t=Nv(Fv(e)),n=1n;for(let e=t,r=115792089237316195423570985008687907853269984665640564039457584007908834671664n/4n;r>0n;r>>=1n)r&1n&&(n=n*e%ov),e=e*e%ov;if(Z(n*n)!==t)throw Error(`sqrt invalid`);return new Bv(e,Lv(n)?n:Z(-n),1n)},Bv=class e{static BASE;static ZERO;X;Y;Z;constructor(e,t,n){this.X=Pv(e),this.Y=Fv(t),this.Z=Pv(n),av(this)}static CURVE(){return uv}static fromAffine(t){let{x:n,y:r}=t;return n===0n&&r===0n?Hv:new e(n,r,1n)}static fromBytes(t){pv(t);let n=t.length,r=t[0],i=Gv(t,1,33);try{if(n===33&&(r===2||r===3)){let e=zv(i);return r===3?e.negate():e}if(n===65&&r===4)return new e(i,Gv(t,33,65),1n).assertValidity()}catch{throw Error(Mv)}throw Error(Mv)}static fromHex(t){return e.fromBytes(bv(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:n,Z:r}=this,{X:i,Y:a,Z:o}=jv(e);return Z(t*o)===Z(i*r)&&Z(n*o)===Z(a*r)}is0(){return this.Z===0n}negate(){return new e(this.X,Z(-this.Y),this.Z)}double(){return this.add(this)}add(t){let{X:n,Y:r,Z:i}=this,{X:a,Y:o,Z:s}=jv(t),c=0n,l=0n,u=0n,d=0n,f=Z(7n*3n),p=Z(n*a),m=Z(r*o),h=Z(i*s),g=Z(n+r),_=Z(a+o);g=Z(g*_),_=Z(p+m),g=Z(g-_),_=Z(n+i);let v=Z(a+s);return _=Z(_*v),v=Z(p+h),_=Z(_-v),v=Z(r+i),l=Z(o+s),v=Z(v*l),l=Z(m+h),v=Z(v-l),d=Z(c*_),l=Z(f*h),d=Z(l+d),l=Z(m-d),d=Z(m+d),u=Z(l*d),m=Z(p+p),m=Z(m+p),h=Z(c*h),_=Z(f*_),m=Z(m+h),h=Z(p-h),h=Z(c*h),_=Z(_+h),p=Z(m*_),u=Z(u+p),p=Z(v*_),l=Z(g*l),l=Z(l-p),p=Z(g*m),d=Z(v*d),d=Z(d+p),new e(l,u,d)}subtract(e){return this.add(jv(e).negate())}multiply(e,t=!0){if(mv(t,`safe`),!t&&e===0n)return Hv;if(Iv(e),e===1n)return this;if(this.equals(Vv))return xy(e).p;let n=Hv,r=Hv,i=this;for(let a=0;t?a<256:e>0n;a++)e&1n?n=n.add(i):t&&(r=r.add(i)),i=i.double(),e>>=1n;return n}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:e,y:t};let r=Dv(n,ov);if(Z(n*r)!==1n)throw Error(`inverse invalid`);return{x:Z(e*r),y:Z(t*r)}}assertValidity(){if(this.is0())throw RangeError(`bad point: ZERO`);let{x:e,y:t}=this.toAffine();if(Fv(e),Fv(t),Z(t*t)!==Nv(e))throw RangeError(Mv);return this}toBytes(e=!0){mv(e,`isCompressed`);let{x:t,y:n}=this.assertValidity().toAffine(),r=Kv(t);return e?Sv(Rv(n),r):Sv(Uint8Array.of(4),r,Kv(n))}toHex(e){return yv(this.toBytes(e))}},Vv=new Bv(cv,lv,1n),Hv=new Bv(0n,1n,0n);Bv.BASE=Vv,Bv.ZERO=Hv;var Uv=(e,t,n)=>Vv.multiply(t,!1).add(e.multiply(n,!1)).assertValidity(),Wv=e=>wv(`0x`+(yv(e)||`0`)),Gv=(e,t,n)=>Wv(e.subarray(t,n)),Kv=e=>bv(_v(Tv(e,0n,2n**256n),64)),qv=e=>Tv(Wv(pv(e,dv,`secret key`)),1n,sv,`invalid secret key: outside of range`),Jv=`SHA-256`,Yv={hmacSha256Async:async(e,t)=>{pv(e,void 0,`key`);let n=xv(),r=gv(t,`message`);try{let t={name:`HMAC`,hash:Jv,length:e.length*8},i=await n.importKey(`raw`,e,t,!1,[`sign`]);return new Uint8Array(await n.sign(`HMAC`,i,r))}finally{r.fill(0)}},hmacSha256:void 0,sha256Async:async e=>new Uint8Array(await xv().digest(Jv,pv(e,void 0,`message`))),sha256:void 0},Xv=e=>{if(e=e===void 0?Cv(48):e,pv(e),e.length<48||e.length>1024)throw RangeError(`expected 48-1024b`);return Kv(Z(Wv(e),sv-1n)+1n)},Zv=e=>t=>{let n=Xv(t);return{secretKey:n,publicKey:e(n)}},Qv=e=>Uint8Array.from(`BIP0340/`+e,e=>e.charCodeAt(0)),$v=(e,...t)=>{let n=kv(`sha256`,Qv(e));return kv(`sha256`,Sv(n,n,...t))},ey=(e,...t)=>Av(`sha256Async`,Qv(e)).then(e=>Av(`sha256Async`,Sv(e,e,...t))),ty=e=>{let t=qv(e),{x:n,y:r}=Vv.multiply(t).assertValidity().toAffine();return{d:Lv(r)?t:Ev(-t),px:Kv(n)}},ny=e=>Ev(Wv(e)),ry=(...e)=>ny($v(`challenge`,...e)),iy=async(...e)=>ny(await ey(`challenge`,...e)),ay=e=>ty(e).px,oy=Zv(ay),sy=(e,t,n)=>{let r=gv(e,`message`),{px:i,d:a}=ty(t);return{m:r,px:i,d:a,a:gv(n,`auxRand`,dv)}},cy=e=>{let t=ny(e);if(t===0n)throw Error(`sign failed: k is zero`);let{px:n,d:r}=ty(Kv(t));return{rx:n,k:r}},ly=(e,t,n,r)=>Sv(t,Kv(Ev(e+n*r))),uy=`invalid signature produced`,dy=(e,t,n=Cv(dv))=>{let{m:r,px:i,d:a,a:o}=sy(e,t,n),{rx:s,k:c}=cy($v(`nonce`,Kv(a^Wv($v(`aux`,o))),i,r)),l=ly(c,s,ry(s,i,r),a);if(!hy(l,r,i))throw Error(uy);return l},fy=async(e,t,n=Cv(dv))=>{let{m:r,px:i,d:a,a:o}=sy(e,t,n),{rx:s,k:c}=cy(await ey(`nonce`,Kv(a^Wv(await ey(`aux`,o))),i,r)),l=ly(c,s,await iy(s,i,r),a);if(!await gy(l,r,i))throw Error(uy);return l},py=(e,t)=>e instanceof Promise?e.then(t):t(e),my=(e,t,n,r)=>{let i=pv(e,64,`signature`),a=pv(t,void 0,`message`),o=pv(n,dv,`publicKey`),s,c,l,u;try{s=zv(Wv(o)),c=Fv(Gv(i,0,dv)),l=Iv(Gv(i,dv,64)),u=Sv(Kv(c),o,a)}catch{return!1}return py(r(u),e=>{try{let{x:t,y:n}=Uv(s,l,Ev(-e)).toAffine();return!(!Lv(n)||t!==c)}catch{return!1}})},hy=(e,t,n)=>my(e,t,n,ry),gy=async(e,t,n)=>my(e,t,n,iy),_y=av({keygen:oy,getPublicKey:ay,sign:dy,verify:hy,signAsync:fy,verifyAsync:gy}),vy=()=>{let e=[],t=Vv,n=t;for(let r=0;r<33;r++){n=t,e.push(n);for(let r=1;r<128;r++)n=n.add(t),e.push(n);t=n.double()}return e},yy=void 0,by=(e,t)=>{let n=t.negate();return e?n:t},xy=e=>{let t=yy||=vy(),n=Hv,r=Vv;for(let i=0;i<33;i++){let a=Number(e&255n);e>>=8n,a>128&&(a-=256,e+=1n);let o=i*128,s=o+Math.abs(a)-1,c=i%2!=0,l=a<0;a===0?r=r.add(by(c,t[o])):n=n.add(by(l,t[s]))}if(e!==0n)throw Error(`invalid wnaf`);return{p:n,f:r}},Sy=`EVENT`,Cy=60,wy=Uint8Array.prototype.toHex,Ty=typeof wy==`function`?e=>wy.call(e):e=>Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``),Ey=()=>Math.floor(Date.now()/1e3),Dy=()=>Math.max(0,Ey()-Cy),Oy=()=>{let{secretKey:e,publicKey:t}=_y.keygen();return{secretKey:e,pubkey:Ty(t)}},ky=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0)%1e4+2e4},Ay=async(e,t,n)=>{let r={kind:ky(e),tags:[[`x`,e]],created_at:Ey(),content:t,pubkey:n.pubkey},i=new Uint8Array(await crypto.subtle.digest(`SHA-256`,wf(Sf([0,r.pubkey,r.created_at,r.kind,r.tags,r.content]))));return Sf([Sy,{...r,id:Ty(i),sig:Ty(await _y.signAsync(i,n.secretKey))}])},jy=e=>{throw Y(`unreachable: ${String(e)}`)},My=e=>(e!==null&&clearTimeout(e),null),Ny=Eg(e=>e.socket,e=>{$y(e),e.close?.()}),Py=5,Fy=250,Iy=6e4,Ly=9e5,Ry=5333,zy=new Map,By=new WeakMap,Vy=Cg(),Hy=new WeakMap,Uy=(e,t)=>`${e}\0${t}`,Wy=e=>{let t=zy.get(e);return t?t.signer??=Oy():Oy()},Gy=e=>{let t=By.get(e);if(!t)return{phase:`healthy`};if(t.phase===`cooldown`&&Date.now()>=t.untilMs){let n={phase:`probation`,lastDelayMs:t.delayMs};return By.set(e,n),n}return t},Ky=e=>{let t=Gy(e);switch(t.phase){case`retired`:return Ly;case`healthy`:{let t=Iy;return By.set(e,{phase:`cooldown`,delayMs:t,untilMs:Date.now()+t}),t}case`cooldown`:case`probation`:{let n=t.phase===`cooldown`?t.delayMs:t.lastDelayMs,r=Math.min(Math.max(Iy,n*2),Ly);return By.set(e,{phase:`cooldown`,delayMs:r,untilMs:Date.now()+r}),r}default:return jy(t)}},qy=e=>{Gy(e).phase===`probation`&&By.set(e,{phase:`healthy`})},Jy=e=>{let t=Gy(e);return t.phase===`cooldown`?Math.max(0,t.untilMs-Date.now()):0},Yy=e=>({nextAnnounceMs:e}),Xy={stopAnnouncing:!0},Zy=e=>Gy(e).phase!==`retired`&&(By.set(e,{phase:`retired`}),Ny.evict(e),$y(e),e.close?.(),!0),Qy=e=>{e.flushWaiters.forEach(e=>e()),e.flushWaiters.clear()},$y=e=>{let t=Hy.get(e);t&&(t.flushTimer=My(t.flushTimer),t.retryTimer=My(t.retryTimer),t.sync={phase:`unsynced`},Qy(t),Hy.delete(e))},e2=(e,t,n)=>{let r=Hy.get(e);r||(r={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:`unsynced`},retryTimer:null,retryMs:Ry},Hy.set(e,r));let i=r.topics.get(t),a=!i;i||(i=new Set,r.topics.set(t,i)),i.add(n),(a||r.sync.phase===`unsynced`)&&n2(e,r)},t2=(e,t,n)=>{let r=Hy.get(e);if(!r)return!1;let i=r.topics.get(t);return!i||!i.delete(n)?!1:i.size>0||(r.topics.delete(t),delete Vy.forRelay(e)[t],r.topics.size===0?(r.subIds.forEach(t=>e.send(Sf([`CLOSE`,t]))),$y(e),!0):(n2(e,r),!0))},n2=(e,t)=>{t.flushTimer===null&&(t.flushTimer=setTimeout(()=>{t.flushTimer=null;try{i2(e)}finally{Qy(t)}},0))},r2=e=>{let t=Hy.get(e);return!t||t.flushTimer===null?Promise.resolve():new Promise(e=>{t.flushWaiters.add(e)})},i2=e=>{let t=Hy.get(e);if(!t||t.topics.size===0)return;t.flushTimer=My(t.flushTimer),t.retryTimer=My(t.retryTimer);let n=[...t.topics.keys()],r=[],i=Dy();for(let e=0;e<n.length;e+=Fy)r.push(n.slice(e,e+Fy));for(;t.subIds.length>r.length;){let n=t.subIds.pop();n&&e.send(Sf([`CLOSE`,n]))}let a=new Set,o=Date.now();r.forEach((n,r)=>{let o=t.subIds[r]??=bp(64);a.add(o),e.send(Sf([`REQ`,o,{kinds:[...new Set(n.map(ky))],since:i,"#x":n}]))}),t.sync={phase:`awaiting-eose`,pendingSubIds:a,requestedAt:o},Qy(t)},a2=e=>{let t=Hy.get(e);if(t&&t.topics.size>0&&!e.isClosed){if(Jy(e)>0){l2(e,!0);return}i2(e),o2(e)}},o2=e=>{Object.entries(Vy.forRelay(e)).forEach(([t,{payload:n,getSigner:r}])=>{c2(e,t,n,!0,r)})},s2=(e,t)=>{let n=Gy(e);if(n.phase===`retired`||e.isClosed)return t?Xy:void 0;let r=n.phase===`cooldown`?Math.max(0,n.untilMs-Date.now()):0;return r>0||e.socket?.readyState!==1?t?Yy(Math.max(Iy,r)):void 0:null},c2=async(e,t,n,r,i)=>{let a=s2(e,r);if(a!==null)return a;let o=await Ay(t,r?Sf({...Cf(n),nonce:bp(8)}):n,i()),s=s2(e,r);return s===null?r&&!Hy.get(e)?.topics.has(t)?Yy(Iy):(e.send(o),r?Yy(Iy):void 0):s},l2=(e,t)=>{let n=Hy.get(e);if(!n||n.topics.size===0||e.isClosed||n.retryTimer!==null&&!t)return;let r=t?Jy(e):n.retryMs;n.retryMs=Math.min(n.retryMs*2,Iy),n.sync.phase===`synced`&&(n.sync={phase:`unsynced`}),n.retryTimer=My(n.retryTimer),n.retryTimer=setTimeout(()=>{n.retryTimer=null,a2(e)},Math.max(r,Ry)),kp(n.retryTimer)},u2=iv({init:e=>_g(e,d2,Py,!0).map(t=>{let n=Ny.register(t,()=>{let n=Sg(t,t=>{let r=Cf(t);if(!Array.isArray(r))return;let[i,a,o,s]=r;if(i!==`EVENT`){if(i===`CLOSED`&&!Hy.get(n)?.subIds.includes(a))return;let t=`${gf}: relay failure from ${n.url} - `,r=i===`CLOSED`&&typeof o==`string`?o:s,c=i===`OK`&&o===!1,l=(c||i===`CLOSED`)&&r?.startsWith(`rate-limited:`),u=c&&r?.startsWith(`duplicate:`),d=r&&/^(blocked|restricted|auth-required|pow):/.test(r);if(i===`OK`&&o===!0&&qy(n),(c||i===`CLOSED`)&&d&&!Zy(n))return;if(l)Ky(n);else if(i===`EOSE`){let e=Hy.get(n);if(e&&e.sync.phase===`awaiting-eose`&&e.sync.pendingSubIds.delete(a)&&e.sync.pendingSubIds.size===0){let{requestedAt:t}=e.sync;e.retryTimer=My(e.retryTimer),e.retryMs=Ry,e.sync={phase:`synced`},Date.now()-t>=1e3&&o2(n)}}i===`CLOSED`&&!d&&l2(n,!!l),!u&&e.relayConfig?.warnOnRelayFailure!==!1&&(i===`NOTICE`?console.warn(t+a):(c||i===`CLOSED`)&&console.warn(t+r))}else if(o&&typeof o==`object`&&`content`in o){let e=Hy.get(n);if(e?.subIds.includes(a)&&o.tags){let t=o.tags.find(e=>Array.isArray(e)&&e[0]===`x`);if(t?.[1]){let n=t[1];e.topics.get(n)?.forEach(e=>{e(n,o.content)})}}}},()=>a2(n));return n});return Ny.lease(n,n.ready)}),subscribeTopic:(e,t,n,r)=>{let i=Uy(r.rootTopic,r.selfTopic),a=zy.get(i);a?a.refs+=1:zy.set(i,{refs:1,signer:null});let o=!1,s=(e,t)=>void n(e,t);e2(e,t,s);let c=()=>{if(o)return;o=!0;let n=zy.get(i);n&&(n.refs<=1?zy.delete(i):--n.refs),t2(e,t,s)};return r.kind===`root`?r2(e).then(()=>c):c},publishTopic:(e,t,n,{kind:r,rootTopic:i,selfTopic:a})=>{let o=typeof n==`string`?n:Sf(n),s=Uy(i,a),c=()=>Wy(s);return r===`announce`&&Hy.get(e)?.topics.has(t)&&(Vy.forRelay(e)[t]={payload:o,getSigner:c}),c2(e,t,o,r===`announce`,c)}}),d2=`wss://bucket.coracle.social,wss://fanfares.nostr1.com,wss://no.str.cr,wss://nostr-01.yakihonne.com,wss://nostr-pub.wellorder.net,wss://nostr.azzamo.net,wss://nostr.chaima.info,wss://nostr.data.haus,wss://nostr.hifish.org,wss://nostr.liberty.fans,wss://nostr.overmind.lol,wss://nostr.sathoarder.com,wss://nostrelay.circum.space,wss://relay.angor.io,wss://relay.ditto.pub,wss://relay.dwadziesciajeden.pl,wss://relay.fundstr.me,wss://relay.guggero.org,wss://relay.masize.com,wss://relay.minibolt.info,wss://relay.mostro.network,wss://relay.nostr.com,wss://relay.nostr.net,wss://relay.nostrhub.fr,wss://relay.notoshi.win,wss://relay.primal.net,wss://relay.snort.social,wss://relay.wavlake.com,wss://soloco.nl,wss://yabu.me`.split(`,`),f2=`limbfall-v1`,p2=[`pose`,`state`,`hit`,`carve`,`paint`,`proj`,`evt`];function m2(e,t){let n=u2({appId:f2},e);n.onError(e=>t.error?.(e));let r={};for(let e of p2)r[e]=n.makeAction(e),r[e].onMessage((n,r)=>t[e]?.(n,r.peerId));return n.onPeerJoin(e=>t.join(e.peerId)),n.onPeerLeave(e=>t.leave(e.peerId)),n.onPeerStream((e,n)=>t.stream(e,n.peerId)),{code:e,room:n,send(e,t,n){r[e].send(t,n?{target:n}:void 0).catch(()=>{})},peers:()=>Object.keys(n.getPeers()),leave:()=>n.leave()}}var h2=20,g2=.14,_2=class{constructor(e){let t=1080;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3);let n=new dr;n.setAttribute(`position`,new Xn(this.pos,3).setUsage(Ve)),n.setAttribute(`color`,new Xn(this.col,3).setUsage(Ve)),this.mesh=new ti(n,new Ur({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.slots=new Map}add(e,t,n,r){let i=this.slots.get(e);i||this.slots.set(e,i={pts:[],last:new G().copy(n)});let a=i.last.distanceTo(n)/Math.max(r,.001);i.last.copy(n),a>40?i.pts.length=0:i.pts.unshift({b:t.clone().lerp(n,.35),t:n.clone(),age:0,glow:Math.min(1,Math.max(0,(a-3)/4))}),i.pts.length>10&&(i.pts.length=10)}update(e){this.pos.fill(0),this.col.fill(0);let t=0,n=0,r=(e,n)=>{this.pos.set([e.x,e.y,e.z],t),this.col.set([.75*n,.85*n,n],t),t+=3};for(let[t,i]of this.slots){for(let t of i.pts)t.age+=e;for(;i.pts.length&&i.pts[i.pts.length-1].age>g2;)i.pts.pop();if(!i.pts.length)this.slots.delete(t);else if(!(n++>=h2))for(let e=0;e+1<i.pts.length;e++){let t=i.pts[e],n=i.pts[e+1],a=t.glow*.55*Math.max(0,1-t.age/g2),o=n.glow*.55*Math.max(0,1-n.age/g2);r(t.b,0),r(t.t,a),r(n.t,o),r(t.b,0),r(n.t,o),r(n.b,0)}}this.mesh.visible=t>0,this.mesh.geometry.setDrawRange(0,t/3),this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0}},v2=.5,y2=.32,b2=[new G(-9.3,0,0),new G(9.3,0,0)];function x2(e,t,n=new G){let r=t/1e3*.55+e*Math.PI;return n.set(Math.cos(r)*6,y2,Math.sin(r)*6)}function S2(e,t){let n=new G(e.x-v2,e.y,e.z),r=new G(e.x+v2,e.y,e.z),i=new G(e.x,e.y,e.z-v2),a=new G(e.x,e.y,e.z+v2);return t.filter(e=>iu(n,r,e.a,e.b)<e.r+.05||iu(i,a,e.a,e.b)<e.r+.05)}function C2(e){let t=[Hu(new Zi(.43,.43,.05,20),0xdfe6f5),Hu(new Zi(.11,.11,.09,10),0xe8453c)];for(let e=0;e<14;e++)t.push(Hu(new Qi(.075,.17,4).rotateZ(-Math.PI/2).scale(1,.3,1).translate(.48,0,0).rotateY(e/14*Math.PI*2),0xffffff));let n=new Di(Pu(t.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),new _a({vertexColors:!0}),2);n.frustumCulled=!1,e.add(n);let r=[Hu(new ra(5.93,6.07,72).rotateX(-Math.PI/2).translate(0,.006,0),5982802)];for(let e of b2)r.push(Hu(new Xi(.75,24).rotateX(-Math.PI/2).translate(e.x,.012,e.z),2828858)),r.push(Hu(new ra(.45,.62,24).rotateX(-Math.PI/2).translate(e.x,.016,e.z),7208842)),r.push(Hu(new Xi(.25,3).rotateX(-Math.PI/2).translate(e.x,.02,e.z),0xffe14d));e.add(new ti(Pu(r.map(e=>(e.deleteAttribute(`uv`),e.deleteAttribute(`normal`),e.index?e.toNonIndexed():e))),new Ur({vertexColors:!0})));let i=uf(512,384,4,3);i.mesh.position.set(0,3.9,-12.3),e.add(i.mesh);let a=``,o=new Pt,s=new dt,c=new G(1,1,1),l=new G,u=new G(0,1,0);return{positions:[new G,new G],update(){let e=Date.now();for(let t=0;t<2;t++)x2(t,e,l),this.positions[t].copy(l),n.setMatrixAt(t,o.compose(l,s.setFromAxisAngle(u,e/1e3*14),c));n.instanceMatrix.needsUpdate=!0},scores(e){e.sort((e,t)=>t[1]-e[1]);let t=JSON.stringify(e);if(t===a)return;a=t;let n=i.ctx;n.clearRect(0,0,512,384),n.fillStyle=`rgba(28,22,48,0.92)`,n.beginPath(),n.roundRect(4,4,504,376,30),n.fill(),n.strokeStyle=`#ffcf4a`,n.lineWidth=6,n.stroke(),n.textAlign=`center`,n.fillStyle=`#ffcf4a`,n.font=`900 46px system-ui,sans-serif`,n.fillText(`TAKEDOWNS`,256,62),n.font=`bold 32px system-ui,sans-serif`,n.fillStyle=`#fff`,e.slice(0,7).forEach(([e,t],r)=>{n.textAlign=`left`,n.fillText(e,60,122+r*38),n.textAlign=`right`,n.fillText(String(t),452,122+r*38)}),i.tex.needsUpdate=!0}}}var Q=G,w2=dt,T2=e=>document.getElementById(e),E2=1.6,D2=.7,O2=Ul.clone().invert(),k2={get:e=>{try{return localStorage.getItem(`limbfall.`+e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(`limbfall.`+e,t)}catch{}}},A2=new Il({antialias:!0,powerPreference:`high-performance`});A2.setPixelRatio(Math.min(devicePixelRatio,1.5)),A2.setSize(innerWidth,innerHeight),A2.xr.enabled=!0,A2.xr.setFoveation(1),document.body.appendChild(A2.domElement);var j2=new _n,M2=new ln,N2=new $a(75,innerWidth/innerHeight,.05,220);N2.position.y=E2,N2.rotation.order=`YXZ`,M2.add(N2),j2.add(M2),addEventListener(`resize`,()=>{A2.xr.isPresenting||(N2.aspect=innerWidth/innerHeight,N2.updateProjectionMatrix(),A2.setSize(innerWidth,innerHeight))});var P2=Ad(j2),F2=C2(j2),I2=new Rd(j2),L2=new _2(j2),R2=new zd;R2.musicOn=k2.get(`music`)!==`off`;var z2=new ff(N2),B2=pf(N2),V2={bots:!0,vignette:!0,voice:!1,music:k2.get(`music`)!==`off`},H2=Eu(new URLSearchParams(location.search).get(`name`)||k2.get(`name`)||`Fighter`+Math.floor(Math.random()*90+10)),U2=Number(k2.get(`color`)??Math.floor(Math.random()*8))%8;k2.set(`color`,U2);var W2={chunk:c4},$=new gd(j2,{name:H2,color:U2},W2);$.hidden.add(0);var G2=new Map,K2=[new Q(0,0,-5),new Q(5,0,0)],q2=[{name:`Dummy`,color:3},{name:`Sparky`,color:4}].map((e,t)=>{let n=new gd(j2,e,W2);return Object.assign(n,{isBot:!0,home:K2[t],spar:t===1,awake:0,swing:-1,wait:1,deadFor:0,push:new Q}),J2(n),n});function J2(e){e.revive(),e.pose.p.copy(e.home),e.pose.yaw=e.home.x>0?Math.PI/2:Math.PI,e.awake=0,e.swing=-1,e.deadFor=0,e.push.set(0,0,0)}var Y2=()=>V2.bots&&G2.size===0,X2=()=>[...Y2()?q2:[],...[...G2.values()].filter(e=>e.seen)],Z2=[0,1].map(e=>({i:e,side:e?1:-1,name:e?`right`:`left`,weapon:e?`sword`:`knife`,mesh:null,held:null,prevBase:new Q,prevTip:new Q,prevPos:new Q,vel:new Q,has:!1,away:0,cool:0,input:null,ctl:null,fist:null,btn:[],swing:-1,recent:[],seen:!1}));function Q2(e,t){e.mesh&&j2.remove(e.mesh),e.weapon=t,e.mesh=rf(t),e.has=!1,e.away=0,j2.add(e.mesh),$2=!0}var $2=!0;Z2.forEach(e=>Q2(e,e.weapon));var e4=(e,t=1)=>{Q2(e,Zl[(Zl.indexOf(e.weapon)+t+Zl.length)%Zl.length]),R2.play(`click`)},t4=(e,t=$)=>t.body.limbs[e.i?`aR`:`aL`]===2;for(let e=0;e<2;e++){let t=A2.xr.getController(e),n=A2.xr.getControllerGrip(e);M2.add(t,n),t.addEventListener(`connected`,e=>{let r=Z2[e.data.handedness===`left`?0:1];r.ctl=t,r.fist=e.data.gripSpace?n:null,r.input=e.data,n4(r)}),t.addEventListener(`disconnected`,()=>Z2.forEach(e=>{e.ctl===t&&(e.ctl=null,e.fist=null,e.input=null)}))}var n4=e=>{e.has=e.seen=!1,e.recent.length=0};function r4(){$4=0,$.wasCrawling=!1,Z2.forEach(e=>{n4(e),e.trig=e.grip=!1,e.planted=null})}function i4(e,t,n){e?.input?.gamepad?.hapticActuators?.[0]?.pulse(t,n)?.catch?.(()=>{})}var a4=[`sword`,`hammer`,`spear`,`knife`,`axe`,`buzzer`,`bomb`].map((e,t)=>({w:e,p:new Q(-2.1+t*.7,1.05,4.2)}));{let e=new w2().setFromAxisAngle(new Q(1,0,0),Math.PI/2),t=a4.map(({w:t,p:n})=>ef(t).clone().applyQuaternion(e).translate(n.x,n.y-.1,n.z));t.push(...[[-2.45,.45],[2.45,.45]].map(([e,t])=>o4(.1,t*2,.1,e,t,4.2)),o4(5,.08,.12,0,.88,4.28)),j2.add(new ti(Pu(t),new _a({vertexColors:!0})));let n=uf(512,96,1.6,.3);Object.assign(n.ctx,{font:`bold 52px system-ui,sans-serif`,textAlign:`center`,fillStyle:`#2b2a3a`}),n.ctx.beginPath(),n.ctx.roundRect(0,8,512,80,20),n.ctx.fill(),n.ctx.fillStyle=`#ffcf4a`,n.ctx.fillText(`GRIP TO TAKE`,256,66),n.tex.needsUpdate=!0,n.mesh.position.set(0,2.35,4.2),n.mesh.rotation.y=Math.PI;let r=n.mesh.clone();r.rotation.set(0,0,0),j2.add(n.mesh,r)}function o4(e,t,n,r,i,a){let o=new Yi(e,t,n).translate(r,i,a).toNonIndexed();o.deleteAttribute(`uv`);let s=new q(8014379),c=new Float32Array(o.attributes.position.count*3);for(let e=0;e<c.length;e+=3)s.toArray(c,e);return o.setAttribute(`color`,new Xn(c,3)),o}var s4=[];function c4(e,t,n){let r=new Q(n.x,0,n.z).multiplyScalar(1.5+Math.random()).add(new Q((Math.random()-.5)*1.5,2.2+Math.random()*1.5,(Math.random()-.5)*1.5));s4.push({g:e,v:r,w:new Q(Math.random()*8-4,Math.random()*8-4,Math.random()*8-4),life:20,held:null}),j2.add(e),I2.burst(t,d4(e.userData.color),22,2.4);for(let n=0;n<3;n++)I2.splat(t.x+Math.random()-.5,t.z+Math.random()-.5,d4(e.userData.color),.5+Math.random());for(R2.play(`pop`,t);s4.length>12;)l4(s4.find(e=>!e.held)||s4[0])}function l4(e){let t=s4.indexOf(e);t>=0&&s4.splice(t,1),e.held&&(e.held.held=null),j2.remove(e.g),e.g.geometry.dispose()}function u4(e){for(let t of[...s4]){if(t.held){t.g.position.copy($.pose[t.held.i?`hr`:`hl`].p),t.g.quaternion.copy($.pose[t.held.i?`hr`:`hl`].q);continue}if((t.life-=e)<=0){l4(t);continue}let n=t.g.position,r=bd(n.x,n.z,n.y)+.1;t.v.y-=9.8*e,n.addScaledVector(t.v,e),t.g.rotation.x+=t.w.x*e,t.g.rotation.y+=t.w.y*e,t.g.rotation.z+=t.w.z*e,n.y<r&&(n.y=r,t.v.y<-2&&R2.play(`thunk`,n),t.v.y*=-.3,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.6)),xd(n,.1)}}var d4=e=>[0xe8453c,3112417,4177754,0xf2b90c,0x9b59e0,0xf57f20,1622729,0xf0679e][e]??0xffffff,f4=new Map,p4=(e,t)=>{let n=performance.now();return(f4.get(e)||0)>n?!1:(f4.set(e,n+t*1e3),!0)};function m4(e,t,n,r,i,a,o){let s=Ql(t,n,r);if(!s||e.body.dead||!Jl(t,e.body.limbs))return!1;if(I2.burst(i,d4(e.color),s.cut?20:9,s.cut?2.6:1.6),R2.play(n===`hammer`||n===`fists`||n===`limb`?`thunk`:`slice`,i),n===`hammer`&&R2.play(`clang`,i),i4(o,s.cut?1:.6,s.cut?120:60),e.isBot){let n=e.damage(t,s,a);e.push.addScaledVector(new Q(a.x,0,a.z),s.push*.7),e.awake=12,n.died&&S4(e.name)}else h3?.send(`hit`,{part:t,weapon:n,speed:r,dir:[a.x,a.y,a.z]},e.peerId);return!0}var h4=0,g4=``,_4=0,v4=0,y4=new Q,b4=(e,t=3)=>{g4=e,_4=t},x4={aL:`left arm`,aR:`right arm`,lL:`left leg`,lR:`right leg`};function S4(e){$.kills++,$.drawTag(),$2=!0,b4(`You took down ${e}!`),R2.play(`spawn`)}function C4(e,t,n,r){let i=$.damage(e,t,n);if(!i.dmg)return i;if(h4=.5,$2=!0,y4.addScaledVector(new Q(n.x,0,n.z),t.push*.6),Z2.forEach(e=>i4(e,1,100)),R2.play(`thunk`),i.severed){let e=`${i.severed.level?`lower `:``}${x4[i.severed.limb]}`;b4(r?`${r} took your ${e}!`:`You lost your ${e}!`),Z2.forEach(e=>{!t4(e)&&e.held&&(e.held.held=null,e.held=null)}),Xl($.body.limbs)&&b4(`No legs! Stick to crawl, or drag yourself with your hands`)}return i.died&&(v4=4,b4(r?`${r} took you apart!`:`You fell apart!`,4),Z2.forEach(w4)),i}var w4=e=>{e.held&&=(e.held.held=null,null)};function T4(e,t,n,r,i){I2.shockwave(e),I2.burst(e,0xffa62b,n===`bomb`?50:24,4),R2.play(`boom`,e);for(let a of[...X2(),...i?[$]:[]]){let i=a.capsules().map(e=>({c:e,mid:e.a.clone().add(e.b).multiplyScalar(.5)})).map(t=>({...t,d:t.mid.distanceTo(e)})).filter(e=>e.d<t).sort((e,t)=>e.d-t.d).slice(0,2);for(let{c:o,mid:s,d:c}of i){let i=r*(1-c/(t*1.3)),l=s.clone().sub(e).setY(0).normalize();if(a===$){let e=Ql(o.part,n,i);e&&C4(o.part,e,l)}else m4(a,o.part,n,i,s,l)}}}var E4=[];function D4(e,t){let n=e.type===`limb`?$.makeChunkFor(e):rf(e.type===`buzzer`?`disc`:e.type),r={type:e.type,mesh:n,p:new Q(...e.p),v:new Q(...e.v),mine:t,age:0,stuck:0,done:new Set};for(n.position.copy(r.p),j2.add(n),E4.push(r),R2.play(e.type===`buzzer`?`zing`:`swish`,r.p);E4.length>12;)O4(E4.shift().mesh)}$.makeChunkFor=({part:e,color:t})=>([...G2.values(),...q2].find(e=>e.color===t)||$).makeChunk([e],!0);var O4=e=>{j2.remove(e),e.geometry?.dispose()};function k4(e,t,n,r={}){let i={type:e,p:t.toArray(),v:n.clampLength(0,20).toArray(),...r};D4(i,!0),h3?.send(`proj`,i)}var A4={buzzer:.14,bomb:.1,spear:.09,sword:.14,axe:.16,hammer:.16,knife:.07,limb:.12};function j4(e){let t=new Q,n=new Q(0,0,-1);for(let r of[...E4]){r.age+=e;let i=()=>{O4(r.mesh),E4.splice(E4.indexOf(r),1)};if(r.type===`bomb`&&r.age>1.8){i(),r.mine?T4(r.p,2.4,`bomb`,9,!0):(I2.shockwave(r.p),I2.burst(r.p,0xffa62b,50,4),R2.play(`boom`,r.p));continue}if(r.age>(r.stuck?r.stuck+4:6)){i();continue}if(r.stuck)continue;t.copy(r.p),r.v.y-=(r.type===`buzzer`?.8:9.8)*e,r.p.addScaledVector(r.v,e);let a=r.v.length();for(let e of[...X2(),$]){if(e===$&&r.mine||r.done.has(e))continue;let n=au(t,t,r.p,r.p,A4[r.type],e.capsules())[0];if(n){if(r.done.add(e),r.type===`bomb`){r.age=2,r.p.copy(n.point);break}r.mine&&e!==$&&m4(e,n.part,r.type,Math.min(12,a*.55),n.point,r.v.clone().normalize()),r.type!==`buzzer`&&r.v.multiplyScalar(-.2)}}let o=bd(r.p.x,r.p.z,r.p.y)+.04,s=Math.hypot(r.p.x,r.p.z)>12.7&&r.p.y<1.9;(r.p.y<o||s)&&(r.p.y<o&&(r.p.y=o),r.type===`bomb`||r.type===`limb`?s?(r.v.x*=-.4,r.v.z*=-.4,r.p.copy(t)):(r.v.y*=-.35,r.v.x*=.6,r.v.z*=.6):(r.stuck=r.age,R2.play(`thunk`,r.p),r.type===`buzzer`&&R2.play(`clang`,r.p))),r.mesh.position.copy(r.p),r.type===`spear`||r.type===`knife`?r.mesh.quaternion.setFromUnitVectors(n,r.v.clone().normalize()):r.type===`buzzer`?r.mesh.rotation.y+=30*e:r.stuck||(r.mesh.rotation.x-=12*e)}}var M4=new Map,N4=null;function P4(e,t){let n=null;for(let r of[...X2(),$])for(let i of r.capsules()){if(r===$&&!(e.i?[2,3]:[4,5]).includes(i.part))continue;let a=new Q,o=new Q,s=iu(t,t,i.a,i.b,a,o)-i.r;s<.05&&(!n||s<n.d)&&(n={f:r,part:i.part,d:s,point:t.clone().sub(o).setLength(i.r).add(o)})}if(!n){e.stroke=null;return}let{f:r,part:i,point:a}=n,o=Cu(i,r.skel[i],a),s=e.stroke&&e.stroke.f===r&&e.stroke.part===i&&e.stroke.face===o.face?e.stroke:null,c=s?Math.hypot(o.u-s.u,o.v-s.v):1/0;if(s&&c<3)return;let l=s&&c<70?s:o,u=[i,o.face,l.u,l.v,o.u,o.v];e.stroke={f:r,...o},r.addStamps([u]),p4(`scratch`,.07)&&(R2.play(`scratch`,a),I2.burst(a,0xfff1c4,2,.7)),i4(e,.3,20);let d=r===$?N4:r.peerId;h3&&d&&(M4.get(d)||M4.set(d,[]).get(d)).push(u)}var F4={base:new Q,tip:new Q},I4=new Q,L4=new Q;function R4(e,t,n,r,i){let a=$.pose[e.i?`hr`:`hl`];e.away=Math.max(0,e.away-t),e.cool-=t,e.blocked=(e.blocked||0)-t;let o=t4(e)&&!$.body.dead;e.recent.push(e.seen?a.p.clone().sub(e.prevPos).sub(I4).divideScalar(t):new Q),e.recent.length>6&&e.recent.shift(),e.seen=!0,e.vel.copy([...e.recent].sort((e,t)=>t.lengthSq()-e.lengthSq())[1]||e.recent[0]);let s=(t,n)=>{let r=e[t];return e[t]=n,n&&!r?1:!n&&r?-1:0},c=s(`trig`,n),l=s(`grip`,r);if(o&&!i){if(l===1){let t=s4.find(e=>!e.held&&e.g.position.distanceTo(a.p)<.45),n=a4.find(e=>e.p.distanceTo(a.p)<.4||Math.hypot(e.p.x-a.p.x,e.p.z-a.p.z)<.3&&Math.abs(a.p.y-1.05)<.6);t?(t.held=e,e.held=t,e.has=!1,R2.play(`click`),i4(e,.6,40)):n&&(Q2(e,n.w),R2.play(`spawn`))}if(l===-1&&e.held){let t=e.held;w4(e),e.vel.length()>2?(l4(t),k4(`limb`,a.p,e.vel.clone().multiplyScalar(1.7),t.g.userData)):(t.v.copy(e.vel),t.life=20)}let t=new Q(0,0,-1).applyQuaternion(a.q);if(!e.held&&e.away===0){if(e.weapon===`buzzer`&&c===1&&e.cool<=0)k4(`buzzer`,a.p.clone().addScaledVector(t,.3),t.clone().multiplyScalar(14)),e.cool=.7,i4(e,.7,60);else if(e.weapon===`bomb`&&c===-1){let n=e.vel.length()>2?e.vel.clone().multiplyScalar(1.8):t.clone().multiplyScalar(6).add(new Q(0,2.5,0));k4(`bomb`,a.p,n),e.away=1.8}else c===-1&&[`sword`,`hammer`,`spear`,`knife`,`axe`].includes(e.weapon)&&e.vel.length()>2.2&&(k4(e.weapon,a.p,e.vel.clone().multiplyScalar(2)),e.away=1.2)}}let u=e.held?`limb`:e.weapon;if(of(e.mesh,a),e.mesh.visible=o&&!e.held&&e.away===0,e.prevPos.copy(a.p),!o||i||e.away>0||u===`buzzer`||u===`bomb`)e.has=!1,e.stroke=null;else{if(sf(u,a,F4.base,F4.tip),u!==`fists`&&L2.add(e.name,F4.base,F4.tip,t),e.has){let n=F4.tip.clone().sub(e.prevTip).sub(I4),r=n.length()/t,i=n.clone().normalize();if(r>3.5&&r<40&&p4(e.name+`swish`,.45)&&R2.play(`swish`,F4.tip),u===`knife`&&r<2.6?P4(e,F4.tip):e.stroke=null,r<30){r>1.2&&z4().some(e=>iu(F4.base,F4.tip,e.base,e.tip)<.07)&&p4(`parry`+e.name,.35)&&(e.blocked=.3,B4(F4.tip,e));for(let t of e.blocked>0?[]:X2())for(let n of au(e.prevBase,e.prevTip,F4.base,F4.tip,u===`knife`?.012:.04,t.capsules())){let a=`${e.name}:${t.peerId||t.name}:${n.part}`;Ql(n.part,u,r)&&p4(a,.4)&&m4(t,n.part,u,r,n.point,i,e)}let t=bd(F4.tip.x,F4.tip.z,$.pose.p.y+.3)+.24;u===`hammer`&&F4.tip.y<t&&e.prevTip.y>=t&&r>3&&p4(`slam`,1.5)&&(i4(e,1,150),T4(F4.tip.clone().setY(t-.24),2.6,`slam`,Math.min(8,r),!1))}}e.prevBase.copy(F4.base),e.prevTip.copy(F4.tip),e.has=!0}}function z4(){let e=[];if(Y2())for(let t of q2)t.spar&&!t.body.dead&&t.body.limbs.aR===2&&e.push(sf(`sword`,t.pose.hr));for(let t of G2.values())if(t.seen&&!t.body.dead)for(let[n,r]of Object.entries(t.weapons))r.mesh.visible&&![`fists`,`buzzer`,`bomb`].includes(r.name)&&e.push(sf(r.name,t.pose[n]));return e}function B4(e,t){R2.play(`clang`,e),I2.burst(e,0xfff1c4,10,1.8),i4(t,.9,70)}function V4(){F2.update();for(let[e,t]of F2.positions.entries())for(let n of[$,...Y2()?q2:[]]){if(n.body.dead)continue;let r=S2(t,n.capsules()).sort((e,t)=>t.part-e.part)[0];if(!r||!p4(`saw${e}:${n===$?`me`:n.name}`,1.2))continue;let i={dmg:r.part>=6?10:30,cut:!!ql(r.part),push:4},a=r.a.clone().sub(t).setY(0).normalize();R2.play(`slice`,t),I2.burst(r.a,d4(n.color),20,3),n===$?C4(r.part,i,a,`The saw`):(n.damage(r.part,i,a),n.push.addScaledVector(a,i.push))}let e=$.pose.p;t3===0&&e3<.1&&!$.body.dead&&b2.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<.6)&&p4(`pad`,1)&&(t3=7.5,y4.set(-e.x,0,-e.z).setLength(7),R2.play(`zing`),Z2.forEach(e=>i4(e,.8,80)))}var H4=new Set,U4={down:[!1,!1],x:0,y:0},W4=!1,G4=new df(j2,()=>({name:$.name,code:h3?.code||``,peers:G2.size,status:g3,...V2}),Y4);G4.mesh.visible=!1;var K4=new Hi(new dr().setFromPoints([new Q,new Q(0,0,-1)]),new Pi({color:0x9ee7ff}));K4.visible=!1,j2.add(K4);var q4=new xo;function J4(){G4.open?G4.hide():G4.show(N2),R2.play(`click`)}function Y4(e,t){R2.play(`click`),e===`join`?S3(t):e===`private`?S3(Array.from({length:4},()=>`ABCDEFGHJKLMNPQRSTUVWXYZ`[Math.floor(Math.random()*24)]).join(``)):e===`name`?($.setLook(t,$.color),k2.set(`name`,t),T2(`name`).value=t,$2=!0):e===`bots`?(V2.bots=!V2.bots,q2.forEach(J2)):e===`vignette`?V2.vignette=!V2.vignette:e===`music`?(V2.music=!V2.music,R2.setMusic(V2.music),k2.set(`music`,V2.music?`on`:`off`)):e===`voice`?w3(!V2.voice):e===`wipe`?($.setStamps([]),h3?.send(`paint`,[])):e===`leave`?(C3(),T2(`room`).value=``):e===`close`&&G4.hide()}function X4(){let e={mx:0,my:0,turn:0,jump:!1,hands:[{},{}]};for(let t of Z2){let n=t.input?.gamepad;if(!n)continue;let r=e=>!!n.buttons[e]?.pressed,i=n.axes[2]||0,a=n.axes[3]||0;t.i?(e.turn=i,e.jump=r(4)):(e.mx=i,e.my=a),e.hands[t.i]={trigger:r(0),grip:r(1)},r(5)&&!t.btn[5]&&!G4.open&&t4(t)&&e4(t),!t.i&&r(4)&&!t.btn[4]&&J4(),t.btn=n.buttons.map(e=>e.pressed)}return e}function Z4(){let e=e=>H4.has(e);return{mx:+!!e(`KeyD`)-!!e(`KeyA`),my:+!!e(`KeyS`)-!!e(`KeyW`),turn:+!!e(`KeyE`)-!!e(`KeyQ`),jump:e(`Space`),hands:[{trigger:!1,grip:!1},{trigger:!1,grip:!1}]}}function Q4(e){let t=N2.getWorldQuaternion(new w2),n=N2.getWorldPosition(new Q);for(let r of Z2){let i=$.pose[r.i?`hr`:`hl`],a=new Q(.27*r.side,-.42,-.42),o=new w2;if(U4.down[r.i]&&r.swing<0&&!G4.open&&![`knife`,`buzzer`,`bomb`].includes(r.weapon)&&(r.swing=0),r.swing>=0){r.swing+=e/.32;let t=r.side*(1.5-Math.min(1,r.swing)*3);o.setFromEuler(new Wt(0,-t,0)),a.set(Math.sin(t)*.6,-.3,-Math.cos(t)*.6),o.multiply(Ul.clone().invert()),r.swing>=1&&(r.swing=-1)}if(i.p.copy(a).applyQuaternion(t).add(n),i.q.copy(t).multiply(o),r.weapon===`knife`&&U4.down[r.i]&&!G4.open){let e=new Q(0,0,-1).applyQuaternion(t),a=new Q;for(let o=.35;o<1.8;o+=.015)if(a.copy(n).addScaledVector(e,o),X2().some(e=>e.capsules().some(e=>iu(a,a,e.a,e.b)<e.r))){i.q.copy(t).multiply(Ul.clone().invert()),i.p.copy(a).addScaledVector(e,-.31),r.prevTip.copy(a);break}}i.p.y=Math.max(i.p.y,$.pose.p.y+.04)}}addEventListener(`keydown`,e=>{if(!W4||e.target instanceof HTMLInputElement)return;H4.add(e.code);let t=Number(e.key);if(t>=1&&t<=8&&Q2(Z2[1],Zl[t%8]),e.code===`KeyM`&&(J4(),G4.open&&document.exitPointerLock?.()),e.code===`KeyG`){let e=Z2[1],t=$.pose.hr,n=N2.getWorldDirection(new Q);if(e.held){let r=e.held;w4(e),l4(r),k4(`limb`,t.p,n.multiplyScalar(9).add(new Q(0,1.5,0)),r.g.userData)}else t4(e)&&e.away===0&&![`fists`,`buzzer`].includes(e.weapon)&&(k4(e.weapon,t.p,n.multiplyScalar(e.weapon===`bomb`?7:11).add(new Q(0,1.5,0))),e.away=1.2)}if(e.code===`KeyF`){let e=Z2[1];if(e.held)w4(e);else{let t=s4.find(e=>!e.held&&e.g.position.distanceTo($.pose.p)<2);t&&t4(e)&&(t.held=e,e.held=t,e.has=!1)}}e.code===`Space`&&e.preventDefault()}),addEventListener(`keyup`,e=>H4.delete(e.code)),addEventListener(`blur`,()=>{H4.clear(),U4.down=[!1,!1]}),A2.domElement.addEventListener(`contextmenu`,e=>e.preventDefault()),A2.domElement.addEventListener(`mousedown`,e=>{if(!W4)return;if(G4.open){q4.setFromCamera(document.pointerLockElement?new W:new W(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),N2);let t=q4.intersectObject(G4.mesh)[0];t&&G4.click(t.uv);return}document.pointerLockElement||A2.domElement.requestPointerLock?.()?.catch?.(()=>{});let t=e.button===2?0:1,n=Z2[t];if(U4.down[t]=!0,t4(n)&&!$.body.dead&&n.away===0){let e=N2.getWorldDirection(new Q),r=$.pose[t?`hr`:`hl`].p;n.weapon===`buzzer`&&k4(`buzzer`,r.clone().addScaledVector(e,.3),e.clone().multiplyScalar(14)),n.weapon===`bomb`&&(k4(`bomb`,r,e.multiplyScalar(8).add(new Q(0,2,0))),n.away=1.8)}}),addEventListener(`mouseup`,e=>{U4.down[e.button===2?0:1]=!1}),addEventListener(`mousemove`,e=>{document.pointerLockElement&&(M2.rotation.y-=e.movementX*.0025,N2.rotation.x=Math.max(-1.45,Math.min(1.45,N2.rotation.x-e.movementY*.0025)))}),addEventListener(`wheel`,e=>{W4&&!G4.open&&e4(Z2[1],Math.sign(e.deltaY))},{passive:!0});var $4=1.2,e3=0,t3=0,n3=0,r3=!1,i3=!1,a3=0,o3=new Q,s3=new w2;function c3(){N2.getWorldPosition(o3),N2.getWorldQuaternion(s3)}function l3(e){c3();let t=M2.position.clone().sub(o3).setY(0).applyAxisAngle(new Q(0,1,0),e);M2.position.x=o3.x+t.x,M2.position.z=o3.z+t.z,M2.rotation.y+=e,M2.updateMatrixWorld(!0),Z2.forEach(n4)}function u3(){$.revive(),$.setStamps($.stamps);let e=Math.random()*Math.PI*2,t=h3?3.5:0,n=t?Math.cos(e)*t:0,r=t?Math.sin(e)*t:2.8;c3(),M2.position.x+=n-o3.x,M2.position.z+=r-o3.z,e3=bd(n,r,5),t3=0,n3=0,y4.set(0,0,0),Z2.forEach(n4),$2=!0}function d3(e,t){let n=Yl($.body.limbs),r=n.mode===`crawl`||n.mode===`wriggle`;Math.abs(t.turn)>.7?r3||=(l3(-Math.sign(t.turn)*Math.PI/6),!0):Math.abs(t.turn)<.4&&(r3=!1),c3();let i=A2.xr.isPresenting?N2.position.y:E2;$4=Math.max(i,$4-e*.02),r&&!$.wasCrawling&&(n3=Math.min(0,D2-$4)),r||(n3=0),$.wasCrawling=r;let a=M2.position.clone(),o=new Wt().setFromQuaternion(s3,`YXZ`).y,{mx:s,my:c}=t,l=Math.hypot(s,c);if(l<.15||$.body.dead||G4.open?s=c=0:l>1&&(s/=l,c/=l),M2.position.x+=(s*Math.cos(o)+c*Math.sin(o))*n.speed*e,M2.position.z+=(-s*Math.sin(o)+c*Math.cos(o))*n.speed*e,r)for(let e of Z2){let t=$.pose[e.i?`hr`:`hl`].p,n=t4(e)&&e.ctl&&t.y<e3+.18,r=e.ctl?(e.fist||e.ctl).position.clone().applyQuaternion(M2.quaternion):new Q;if(n&&e.planted){let t=r.clone().sub(e.planted);t.length()<.2&&(M2.position.x-=t.x*1.2,M2.position.z-=t.z*1.2),t.length()>.01&&p4(e.name+`drag`,.3)&&(R2.play(`scratch`),i4(e,.25,30))}e.planted=n?r:null}M2.position.addScaledVector(y4,e),y4.multiplyScalar(Math.exp(-5*e));let u=t3===0;t.jump&&!i3&&u&&!$.body.dead&&!G4.open&&(t3=n.mode===`walk`?4.3:n.mode===`limp`?3:1.8),i3=t.jump,M2.updateMatrixWorld(!0),c3();let d=new Q(o3.x,e3,o3.z),f=d.clone();xd(f),M2.position.x+=f.x-d.x,M2.position.z+=f.z-d.z,t3-=9.8*e,e3+=t3*e;let p=bd(f.x,f.z,e3-Math.min(0,t3*e));e3<=p&&(e3=p,t3=0),M2.position.y=e3+n3,M2.updateMatrixWorld(!0),I4.copy(M2.position).sub(L4),L4.copy(M2.position);let m=Math.hypot(M2.position.x-a.x,M2.position.z-a.z)/e>.2||Math.abs(t3)>.5;a3+=((m&&V2.vignette&&A2.xr.isPresenting?1:0)-a3)*Math.min(1,e*8)}function f3(e,t){e.last??=e.pose.p.clone();let n=Math.min(4,Math.hypot(e.pose.p.x-e.last.x,e.pose.p.z-e.last.z)/t);e.last.copy(e.pose.p),e.pose.stride+=(Math.min(1,n/1.6)-e.pose.stride)*Math.min(1,t*10),e.pose.phase+=n*t*5.5}function p3(){if(c3(),$.pose.head.p.copy(o3),$.pose.head.q.copy(s3),$.pose.p.set(o3.x,e3,o3.z),$.pose.yaw=new Wt().setFromQuaternion(s3,`YXZ`).y,A2.xr.isPresenting)for(let e of Z2){let t=$.pose[e.i?`hr`:`hl`];e.fist?(e.fist.getWorldPosition(t.p),e.fist.getWorldQuaternion(t.q).multiply(O2)):e.ctl?(e.ctl.getWorldPosition(t.p),e.ctl.getWorldQuaternion(t.q)):t.p.set(.3*e.side,-.6,0).applyAxisAngle(new Q(0,1,0),$.pose.yaw).add(o3)}}function m3(e,t){let n=Y2();if(e.invisible=!n,e.mesh.visible=e.tag.visible=!1,e.weaponMesh&&(e.weaponMesh.visible=!1),!n)return;if(e.body.dead){(e.deadFor+=t)>5&&(J2(e),R2.play(`spawn`,e.pose.p));return}let r=e.pose.p,i=Yl(e.body.limbs),a=Xl(e.body.limbs),o=$.pose.p.clone().sub(r).setY(0),s=o.length();r.addScaledVector(e.push,t),e.push.multiplyScalar(Math.exp(-5*t)),e.spar&&s<4&&(e.awake=Math.max(e.awake,4)),e.awake-=t,!e.spar&&e.awake<=0&&!a&&r.lerp(e.home,Math.min(1,t*.4));let c=e.spar&&e.awake>0&&!$.body.dead&&!G4.open;c&&s>1.15&&r.addScaledVector(o.normalize(),i.speed*.45*t),(c||s<6)&&(e.pose.yaw=Math.atan2(-o.x,-o.z)),xd(r,.3),r.y=bd(r.x,r.z,r.y+.2);let l=a?.55:1.55,u=e.pose.head;u.p.set(r.x,u.p.y+(r.y+l-u.p.y)*Math.min(1,t*6),r.z),u.q.setFromAxisAngle(new Q(0,1,0),e.pose.yaw);let d=(e,t,n,i)=>e.p.set(t,0,i).applyQuaternion(u.q).add(u.p).setY(Math.max(r.y+.06,u.p.y+n)),f=performance.now()/1e3;d(e.pose.hl,-.34,a?-.5:-.62,a?-.35-Math.sin(f*5)*.2*e.pose.stride:-.12),e.pose.hl.q.copy(u.q);let p=c&&e.body.limbs.aR===2&&s<1.7;if(e.wait-=t,p&&e.swing<0&&e.wait<=0&&(e.swing=0,e.struck=!1,e.had=!1),e.pose.hr.q.copy(u.q),e.swing>=0){if(e.swing+=t,e.swing<.55)d(e.pose.hr,.55,-.15,-.1);else{let t=1.4-Math.min(1,(e.swing-.55)/.28)*2.8;d(e.pose.hr,Math.sin(t)*.55,a?-.25:-.75,-Math.cos(t)*.55),e.pose.hr.q.multiply(new w2().setFromEuler(new Wt(0,-t,0))).multiply(Ul.clone().invert())}e.swing>.9&&(e.swing=-1,e.wait=1.6+Math.random()*1.4)}else d(e.pose.hr,.34,-.5,-.28);if(e.spar){e.weaponMesh||(e.weaponMesh=rf(`sword`),j2.add(e.weaponMesh)),e.weaponMesh.visible=e.body.limbs.aR===2,of(e.weaponMesh,e.pose.hr);let n=sf(`sword`,e.pose.hr);if(e.body.limbs.aR===2&&L2.add(e,n.base,n.tip,t),e.swing>.55&&!e.struck&&e.had&&e.body.limbs.aR===2){let t=Z2.find(e=>e.has&&e.mesh.visible&&iu(e.prevBase,e.prevTip,n.base,n.tip)<.11);t&&(e.struck=!0,B4(n.tip,t),b4(`Blocked!`,1.2));let r=!t&&au(e.prevB.base,e.prevB.tip,n.base,n.tip,.04,$.capsules()).find(e=>e.part!==0);r&&(e.struck=!0,C4(r.part,{...Ql(r.part,`sword`,2.5),dmg:8},o.clone().normalize().negate(),e.name))}e.prevB=n,e.had=!0}}var h3=null,g3=``,_3=null,v3=null;function y3(e){if(!G2.has(e)){let t=new gd(j2,{},W2);Object.assign(t,{peerId:e,target:mu(),seen:!1,gotState:!1,weapons:{}}),t.mesh.visible=t.tag.visible=!1,G2.set(e,t)}return G2.get(e)}function b3(e){let t=G2.get(e);t&&(Object.values(t.weapons).forEach(e=>j2.remove(e.mesh)),t.audio?.pause(),t.dispose(),G2.delete(e),G4.open&&G4.draw())}var x3=()=>({name:$.name,color:$.color,hp:$.body.hp,limbs:$.body.limbs,dead:$.body.dead,left:Z2[0].weapon,right:Z2[1].weapon,kills:$.kills});function S3(e){let t=Du(e);if(!t||h3?.code===t)return;if(C3(),v3){v3.then(()=>S3(t));return}let n={join(e){y3(e),h3.send(`state`,x3(),e),h3.send(`paint`,$.stamps,e),_3&&h3.room.addStream(_3,{target:e})?.catch?.(()=>{}),b4(`A fighter joined`),R2.play(`spawn`),G4.open&&G4.draw()},leave(e){b3(e),b4(`A fighter left`)},error(e){g3=e.code===`relay-failed`?`no relay, check internet`:`a peer failed to connect`,G4.open&&G4.draw()},pose(e,t){let n=y3(t);Tu(e,n.target)&&(n.seen||(n.seen=!0,Tu(e,n.pose)))},state(e,t){let n=Au(e);if(!n)return;let r=y3(t);r.setLook(n.name,n.color),n.kills!==r.kills&&(r.kills=n.kills,r.drawTag()),r.gotState?(r.body.dead&&!n.dead&&r.revive(),r.setBody(n)):(r.gotState=!0,r.body={hp:n.hp,limbs:n.limbs,dead:n.dead},r.drawTag());for(let e of[`left`,`right`]){let t=e===`left`?`hl`:`hr`;r.weapons[t]?.name!==n[e]&&(r.weapons[t]&&j2.remove(r.weapons[t].mesh),r.weapons[t]={name:n[e],mesh:rf(n[e])},j2.add(r.weapons[t].mesh))}},hit(e,t){let n=ju(e),r=G2.get(t);if(!n||!r||$.body.dead||!p4(`net:${t}:${n.part}`,.25)||r.pose.p.distanceTo($.pose.p)>30)return;let i=Ql(n.part,n.weapon,n.speed);i&&C4(n.part,i,new Q(...n.dir),r.name).died&&h3.send(`evt`,{killed:!0},t)},evt(e,t){e?.killed&&p4(`killed`+t,3)&&S4(G2.get(t)?.name||`someone`)},paint(e,t){y3(t).setStamps(ku(e))},carve(e){(e?.id===N4?$:G2.get(e?.id))?.addStamps(ku(e?.s))},proj(e,t){let n=Nu(e);n&&p4(`proj`+t,.15)&&D4(n,!1)},stream(e,t){let n=y3(t);n.audio=new Audio,n.audio.srcObject=e,n.audio.play().catch(()=>{})}};try{h3=m2(t,n),g3=``,h3.room.getSelf().then(e=>{N4=e.peerId}),T2(`room`).value=t,b4(`Room ${t}: share the code with friends`,5)}catch(e){console.warn(`multiplayer unavailable`,e),h3=null,b4(`Multiplayer is unavailable here`,5)}G4.open&&G4.draw()}function C3(){h3&&(v3=h3.leave().catch(()=>{}).finally(()=>{v3=null}),h3=null,N4=null,M4.clear(),[...G2.keys()].forEach(b3),q2.forEach(J2))}async function w3(e){if(V2.voice=e,e&&!_3)try{_3=await navigator.mediaDevices.getUserMedia({audio:!0}),h3?.room.addStream(_3)?.catch?.(()=>{})}catch{V2.voice=!1,b4(`Microphone blocked: allow it on the start page`)}_3?.getTracks().forEach(e=>{e.enabled=V2.voice}),G4.open&&G4.draw()}var T3=0,E3=0,D3=0;function O3(e){let t=1-Math.exp(-16*e);for(let n of G2.values()){if(!n.seen){n.mesh.visible=n.tag.visible=!1;continue}let r=n.pose,i=n.target;r.p.lerp(i.p,t),r.yaw+=Math.atan2(Math.sin(i.yaw-r.yaw),Math.cos(i.yaw-r.yaw))*t;for(let e of[`head`,`hl`,`hr`])r[e].p.lerp(i[e].p,t),r[e].q.slerp(i[e].q,t);f3(n,e),n.update();for(let[t,i]of Object.entries(n.weapons))if(of(i.mesh,r[t]),i.mesh.visible=!n.body.dead&&n.body.limbs[t===`hr`?`aR`:`aL`]===2,i.mesh.visible&&![`fists`,`buzzer`,`bomb`].includes(i.name)){let n=sf(i.name,r[t]);L2.add(i,n.base,n.tip,e)}n.audio&&(n.audio.volume=Math.min(1,2/(1+r.head.p.distanceTo(o3))))}if(h3&&(T3+=e,E3+=e,D3+=e,T3>=1/15&&(T3=0,h3.send(`pose`,wu($.pose))),($2||D3>3)&&($2=!1,D3=0,h3.send(`state`,x3())),E3>=.1&&M4.size)){E3=0;for(let[e,t]of M4)h3.send(`carve`,{id:e,s:t});M4.clear()}}var k3=0;function A3(e){let t=Math.max(.001,(e-k3)/1e3),n=Math.min(.05,t);k3=e;let r=A2.xr.isPresenting;r||N2.position.set(0,E2,0);let i=r?X4():Z4();if(W4&&d3(n,i),p3(),r||Q4(n),$.body.dead&&(v4-=n)<=0&&(u3(),b4(`Back in one piece`),R2.play(`spawn`)),f3($,n),$.update(),K4.visible=!1,G4.open&&r){let e=[Z2[1],Z2[0]].find(e=>e.ctl&&t4(e))||Z2[1];if(e.ctl){let t=e.ctl.getWorldPosition(new Q),n=e.ctl.getWorldQuaternion(new w2);q4.set(t,new Q(0,0,-1).applyQuaternion(n));let r=q4.intersectObject(G4.mesh)[0];G4.point(r?.uv||null),K4.visible=!0,K4.position.copy(t),K4.quaternion.copy(n),K4.scale.z=r?.distance||2;let a=i.hands[e.i].trigger;a&&!e.menuTrig&&r&&G4.click(r.uv),e.menuTrig=a}}for(let e of Z2)R4(e,t,!!i.hands[e.i].trigger,!!i.hands[e.i].grip,G4.open||!W4);for(let e of q2)m3(e,n),Y2()&&(f3(e,n),e.update());O3(n),W4?V4():F2.update(),F2.scores([$,...X2()].map(e=>[e.name,e.kills||0])),u4(n),j4(n),P2.update(e/1e3),I2.update(n,[$,...X2()]),R2.listener.copy(o3),R2.right.set(1,0,0).applyQuaternion(s3),h4=Math.max(0,h4-n),_4-=n;let a=h4*1.6;B2.uniforms.amount.value=Math.max(a3*.75,a,$.body.dead?.8:0),B2.uniforms.tint.value.setRGB(a>.05?.8:0,0,0),B2.mesh.visible=B2.uniforms.amount.value>.02,z2.set($.body.hp,_4>0?g4:``,`${t4(Z2[0])?Z2[0].weapon:`—`}  |  ${t4(Z2[1])?Z2[1].weapon:`—`}${h3?`   room ${h3.code} (${G2.size+1})`:``}`),z2.tick(n,_4>0,$.body.hp),(!W4||G4.open)&&(z2.mesh.visible=!1),L2.update(n),af(j2),A2.render(j2,N2)}A2.setAnimationLoop(A3);var j3=new URLSearchParams(location.search);T2(`name`).value=$.name,T2(`room`).value=Du(j3.get(`room`)||``);function M3(){$.setLook(Eu(T2(`name`).value),$.color),k2.set(`name`,$.name),$2=!0,T2(`menu`).hidden=!0,R2.start();let e=Du(T2(`room`).value);e?S3(e):C3(),W4||(W4=!0,u3())}T2(`mic`).addEventListener(`change`,e=>{R2.start(),w3(e.target.checked)}),T2(`desk`).addEventListener(`click`,()=>{M3(),A2.domElement.requestPointerLock?.()?.catch?.(()=>{})}),T2(`vr`).addEventListener(`click`,async()=>{try{let e=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`,`bounded-floor`]});await A2.xr.setSession(e),e.supportedFrameRates?.includes?.(72)&&e.updateTargetFrameRate(72).catch(()=>{}),M3(),setTimeout(()=>{r4(),G4.show(N2)},600),e.addEventListener(`end`,()=>{T2(`menu`).hidden=!1,N2.position.set(0,E2,0),N2.rotation.set(0,0,0),H4.clear(),G4.hide(),r4()})}catch(e){console.warn(e),T2(`vr`).textContent=`VR failed to start, try again`}}),navigator.xr?.isSessionSupported(`immersive-vr`).then(e=>{T2(`vr`).hidden=!e}).catch(()=>{}),addEventListener(`keydown`,e=>{e.code===`Escape`&&W4&&!A2.xr.isPresenting&&(T2(`menu`).hidden=!1)}),window.limbfall={me:$,bots:q2,remotes:G2,hands:Z2,chunks:s4,projectiles:E4,board:G4,renderer:A2,scene:j2,camera:N2,rig:M2,settings:V2,equip:(e,t)=>Q2(Z2[e],t),join:S3,hurt:(e,t,n)=>C4(e,Ql(e,t,n),new Q(0,0,1)),hazards:F2,peerFighter:y3,weaponMesh:rf,get net(){return h3},get floorY(){return e3}};