(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,te=1030,ne=1031,re=1033,O=33776,ie=33777,k=33778,ae=33779,A=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37488,j=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,De=37820,Oe=37821,ke=36492,Ae=36494,je=36495,Me=36283,Ne=36284,Pe=36285,Fe=36286,Ie=2300,M=2301,Le=2302,Re=2303,ze=2400,N=2401,Be=2402,Ve=3200,He=`srgb`,Ue=`srgb-linear`,We=`linear`,Ge=`srgb`,Ke=7680,qe=35044,Je=35048,Ye=2e3;function Xe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ze(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $e(){let e=Qe(`canvas`);return e.style.display=`block`,e}var et={};function tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function rt(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function it(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function at(...e){let t=e.join(` `);t in et||(et[t]=!0,rt(...e))}function ot(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var st={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ut=Math.PI/180,dt=180/Math.PI;function ft(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(lt[e&255]+lt[e>>8&255]+lt[e>>16&255]+lt[e>>24&255]+`-`+lt[t&255]+lt[t>>8&255]+`-`+lt[t>>16&15|64]+lt[t>>24&255]+`-`+lt[n&63|128]+lt[n>>8&255]+`-`+lt[n>>16&255]+lt[n>>24&255]+lt[r&255]+lt[r>>8&255]+lt[r>>16&255]+lt[r>>24&255]).toLowerCase()}function pt(e,t,n){return Math.max(t,Math.min(n,e))}function mt(e,t){return(e%t+t)%t}function ht(e,t,n){return(1-n)*e+n*t}function gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function _t(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var P=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:rt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yt.copy(this).projectOnVector(e),this.sub(yt)}reflect(e){return this.sub(yt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yt=new F,bt=new vt,xt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return at(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(St.makeScale(e,t)),this}rotate(e){return at(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(St.makeRotation(-e)),this}translate(e,t){return at(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(St.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},St=new xt,Ct=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wt=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tt(){let e={enabled:!0,workingColorSpace:Ue,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dt(e.r),e.g=Dt(e.g),e.b=Dt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?We:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return at(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return at(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ue]:{primaries:t,whitePoint:r,transfer:We,toXYZ:Ct,fromXYZ:wt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:Ct,fromXYZ:wt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),e}var Et=Tt();function Dt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ot(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kt,At=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kt===void 0&&(kt=Qe(`canvas`)),kt.width=e.width,kt.height=e.height;let t=kt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dt(t[e]/255)*255):t[e]=Dt(t[e]);return{data:t,width:e.width,height:e.height}}return rt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jt=0,Mt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jt++}),this.uuid=ft(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nt(r[t].image)):e.push(Nt(r[t]))}else e=Nt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?At.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(rt(`Texture: Unable to serialize Texture.`),{})}var Pt=0,Ft=new F,It=class r extends ct{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pt++}),this.uuid=ft(),this.name=``,this.source=new Mt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ft).x}get height(){return this.source.getSize(Ft).y}get depth(){return this.source.getSize(Ft).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=300,It.DEFAULT_ANISOTROPY=1;var Lt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rt=class extends ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let r=new It({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},zt=class extends Rt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bt=class extends It{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vt=class extends It{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ht=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ut.setFromMatrixColumn(e,0).length(),i=1/Ut.setFromMatrixColumn(e,1).length(),a=1/Ut.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gt,e,Kt)}lookAt(e,t,n){let r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),qt.crossVectors(n,Yt),qt.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),qt.crossVectors(n,Yt)),qt.normalize(),Jt.crossVectors(Yt,qt),r[0]=qt.x,r[4]=Jt.x,r[8]=Yt.x,r[1]=qt.y,r[5]=Jt.y,r[9]=Yt.y,r[2]=qt.z,r[6]=Jt.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],ne=r[6],re=r[10],O=r[14],ie=r[3],k=r[7],ae=r[11],A=r[15];return i[0]=a*x+o*T+s*te+c*ie,i[4]=a*S+o*E+s*ne+c*k,i[8]=a*C+o*D+s*re+c*ae,i[12]=a*w+o*ee+s*O+c*A,i[1]=l*x+u*T+d*te+f*ie,i[5]=l*S+u*E+d*ne+f*k,i[9]=l*C+u*D+d*re+f*ae,i[13]=l*w+u*ee+d*O+f*A,i[2]=p*x+m*T+h*te+g*ie,i[6]=p*S+m*E+h*ne+g*k,i[10]=p*C+m*D+h*re+g*ae,i[14]=p*w+m*ee+h*O+g*A,i[3]=_*x+v*T+y*te+b*ie,i[7]=_*S+v*E+y*ne+b*k,i[11]=_*C+v*D+y*re+b*ae,i[15]=_*w+v*ee+y*O+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,te=_*ee-v*D+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/te;return e[0]=(o*ee-s*D+c*E)*ne,e[1]=(r*D-n*ee-i*E)*ne,e[2]=(m*S-h*x+g*b)*ne,e[3]=(d*x-u*S-f*b)*ne,e[4]=(s*T-a*ee-c*w)*ne,e[5]=(t*ee-r*T+i*w)*ne,e[6]=(h*y-p*S-g*v)*ne,e[7]=(l*S-d*y+f*v)*ne,e[8]=(a*D-o*T+c*C)*ne,e[9]=(n*T-t*D-i*C)*ne,e[10]=(p*x-m*y+g*_)*ne,e[11]=(u*y-l*x-f*_)*ne,e[12]=(o*w-a*E-s*C)*ne,e[13]=(t*E-n*w+r*C)*ne,e[14]=(m*v-p*b-h*_)*ne,e[15]=(l*b-u*v+d*_)*ne,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ut.set(r[0],r[1],r[2]).length(),o=Ut.set(r[4],r[5],r[6]).length(),s=Ut.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Wt.copy(this);let c=1/a,l=1/o,u=1/s;return Wt.elements[0]*=c,Wt.elements[1]*=c,Wt.elements[2]*=c,Wt.elements[4]*=l,Wt.elements[5]*=l,Wt.elements[6]*=l,Wt.elements[8]*=u,Wt.elements[9]*=u,Wt.elements[10]*=u,t.setFromRotationMatrix(Wt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ut=new F,Wt=new Ht,Gt=new F(0,0,0),Kt=new F(1,1,1),qt=new F,Jt=new F,Yt=new F,Xt=new Ht,Zt=new vt,Qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:rt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zt.setFromEuler(this),this.setFromQuaternion(Zt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER=`XYZ`;var $t=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},en=0,tn=new F,nn=new vt,rn=new Ht,an=new F,on=new F,sn=new F,cn=new vt,ln=new F(1,0,0),un=new F(0,1,0),dn=new F(0,0,1),fn={type:`added`},pn={type:`removed`},mn={type:`childadded`,child:null},hn={type:`childremoved`,child:null},gn=class e extends ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=ft(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new Qt,r=new vt,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new xt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $t,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(ln,e)}rotateY(e){return this.rotateOnAxis(un,e)}rotateZ(e){return this.rotateOnAxis(dn,e)}translateOnAxis(e,t){return tn.copy(e).applyQuaternion(this.quaternion),this.position.add(tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ln,e)}translateY(e){return this.translateOnAxis(un,e)}translateZ(e){return this.translateOnAxis(dn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?an.copy(e):an.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),on.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(on,an,this.up):rn.lookAt(an,on,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),nn.setFromRotationMatrix(rn),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(it(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null):it(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,e,sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};gn.DEFAULT_UP=new F(0,1,0),gn.DEFAULT_MATRIX_AUTO_UPDATE=!0,gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var I=class extends gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_n={type:`move`},vn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new I,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new I,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new I,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_n)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new I;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},xn={h:0,s:0,l:0};function Sn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Et.workingColorSpace){if(e=mt(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sn(i,r,e+1/3),this.g=Sn(i,r,e),this.b=Sn(i,r,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=He){function n(t){t!==void 0&&parseFloat(t)<1&&rt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:rt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);rt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=yn[e.toLowerCase()];return n===void 0?rt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dt(e.r),this.g=Dt(e.g),this.b=Dt(e.b),this}copyLinearToSRGB(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Et.workingToColorSpace(Cn.copy(this),e),Math.round(pt(Cn.r*255,0,255))*65536+Math.round(pt(Cn.g*255,0,255))*256+Math.round(pt(Cn.b*255,0,255))}getHexString(e=He){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,r=Cn.g,i=Cn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=He){Et.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,r=Cn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(xn);let n=ht(bn.h,xn.h,t),r=ht(bn.s,xn.s,t),i=ht(bn.l,xn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new L;L.NAMES=yn;var wn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new L(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Tn=class extends gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new F,Dn=new F,On=new F,kn=new F,An=new F,jn=new F,Mn=new F,Nn=new F,Pn=new F,Fn=new F,In=new Lt,Ln=new Lt,Rn=new Lt,zn=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){En.subVectors(r,t),Dn.subVectors(n,t),On.subVectors(e,t);let a=En.dot(En),o=En.dot(Dn),s=En.dot(On),c=Dn.dot(Dn),l=Dn.dot(On),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,kn)!==null&&kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,kn.x),s.addScaledVector(a,kn.y),s.addScaledVector(o,kn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return In.setScalar(0),Ln.setScalar(0),Rn.setScalar(0),In.fromBufferAttribute(e,t),Ln.fromBufferAttribute(e,n),Rn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(In,i.x),a.addScaledVector(Ln,i.y),a.addScaledVector(Rn,i.z),a}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),Dn.subVectors(e,t),En.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),En.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;An.subVectors(r,n),jn.subVectors(i,n),Nn.subVectors(e,n);let s=An.dot(Nn),c=jn.dot(Nn);if(s<=0&&c<=0)return t.copy(n);Pn.subVectors(e,r);let l=An.dot(Pn),u=jn.dot(Pn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(An,a);Fn.subVectors(e,i);let f=An.dot(Fn),p=jn.dot(Fn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Mn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Mn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(An,a).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Hn):Hn.fromBufferAttribute(r,t),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Un.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Un.copy(e.boundingBox)),Un.applyMatrix4(e.matrixWorld),this.union(Un)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Zn.subVectors(this.max,Xn),Wn.subVectors(e.a,Xn),Gn.subVectors(e.b,Xn),Kn.subVectors(e.c,Xn),qn.subVectors(Gn,Wn),Jn.subVectors(Kn,Gn),Yn.subVectors(Wn,Kn);let t=[0,-qn.z,qn.y,0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,qn.z,0,-qn.x,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,-qn.y,qn.x,0,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0];return!er(t,Wn,Gn,Kn,Zn)||(t=[1,0,0,0,1,0,0,0,1],!er(t,Wn,Gn,Kn,Zn))?!1:(Qn.crossVectors(qn,Jn),t=[Qn.x,Qn.y,Qn.z],er(t,Wn,Gn,Kn,Zn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,Un=new Bn,Wn=new F,Gn=new F,Kn=new F,qn=new F,Jn=new F,Yn=new F,Xn=new F,Zn=new F,Qn=new F,$n=new F;function er(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){$n.fromArray(e,a);let o=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),s=t.dot($n),c=n.dot($n),l=r.dot($n);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var tr=new F,nr=new P,rr=0,ir=class extends ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=qe,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix4(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyNormalMatrix(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.transformDirection(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e,t,n){super(new Uint16Array(e),t,n)}},or=class extends ir{constructor(e,t,n){super(new Uint32Array(e),t,n)}},R=class extends ir{constructor(e,t,n){super(new Float32Array(e),t,n)}},sr=new Bn,cr=new F,lr=new F,ur=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(lr)),this.expandByPoint(cr.copy(e.center).sub(lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=0,fr=new Ht,pr=new gn,mr=new F,hr=new Bn,gr=new Bn,_r=new F,vr=class e extends ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=ft(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xe(e)?or:ar)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fr.makeRotationFromQuaternion(e),this.applyMatrix4(fr),this}rotateX(e){return fr.makeRotationX(e),this.applyMatrix4(fr),this}rotateY(e){return fr.makeRotationY(e),this.applyMatrix4(fr),this}rotateZ(e){return fr.makeRotationZ(e),this.applyMatrix4(fr),this}translate(e,t,n){return fr.makeTranslation(e,t,n),this.applyMatrix4(fr),this}scale(e,t,n){return fr.makeScale(e,t,n),this.applyMatrix4(fr),this}lookAt(e){return pr.lookAt(e),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new R(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&rt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,hr.min),this.boundingBox.expandByPoint(_r),_r.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(hr.min,gr.min),hr.expandByPoint(_r),_r.addVectors(hr.max,gr.max),hr.expandByPoint(_r)):(hr.expandByPoint(gr.min),hr.expandByPoint(gr.max))}hr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_r.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_r));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_r.fromBufferAttribute(a,t),o&&(mr.fromBufferAttribute(e,t),_r.add(mr)),r=Math.max(r,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ir(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ir(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ir(a,r,i)}if(this.index===null)return rt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=qe,this.updateRanges=[],this.version=0,this.uuid=ft()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ft()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ft()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},br=new F,xr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix4(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyNormalMatrix(e),this.setXYZ(t,br.x,br.y,br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.transformDirection(e),this.setXYZ(t,br.x,br.y,br.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ir(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=new F,Cr=new F,wr=new xt,Tr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sr.subVectors(n,t).cross(Cr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wr.getNormalMatrix(e),r=this.coplanarPoint(Sr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Er=0,Dr=class extends ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=ft(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ke,this.stencilZFail=Ke,this.stencilZPass=Ke,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Or=class extends Dr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new L(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Ar=new F,jr=new F,Mr=new F,Nr=new P,Pr=new P,Fr=new Ht,Ir=new F,Lr=new F,Rr=new F,zr=new P,Br=new P,Vr=new P,Hr=class extends gn{constructor(e=new Or){if(super(),this.isSprite=!0,this.type=`Sprite`,kr===void 0){kr=new vr;let e=new yr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute(`position`,new xr(e,3,0,!1)),kr.setAttribute(`uv`,new xr(e,2,3,!1))}this.geometry=kr,this.material=e,this.center=new P(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),jr.setFromMatrixScale(this.matrixWorld),Fr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Mr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ur(Ir.set(-.5,-.5,0),Mr,a,jr,r,i),Ur(Lr.set(.5,-.5,0),Mr,a,jr,r,i),Ur(Rr.set(.5,.5,0),Mr,a,jr,r,i),zr.set(0,0),Br.set(1,0),Vr.set(1,1);let o=e.ray.intersectTriangle(Ir,Lr,Rr,!1,Ar);if(o===null&&(Ur(Lr.set(-.5,.5,0),Mr,a,jr,r,i),Br.set(0,1),o=e.ray.intersectTriangle(Ir,Rr,Lr,!1,Ar),o===null))return;let s=e.ray.origin.distanceTo(Ar);s<e.near||s>e.far||t.push({distance:s,point:Ar.clone(),uv:zn.getInterpolation(Ar,Ir,Lr,Rr,zr,Br,Vr,new P),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ur(e,t,n,r,i,a){Nr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Pr.copy(Nr):(Pr.x=a*Nr.x-i*Nr.y,Pr.y=i*Nr.x+a*Nr.y),e.copy(t),e.x+=Pr.x,e.y+=Pr.y,e.applyMatrix4(Fr)}var Wr=new F,Gr=new F,Kr=new F,qr=new F,Jr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wr.copy(this.origin).addScaledVector(this.direction,t),Wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gr.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Gr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Kr),o=qr.dot(this.direction),s=-qr.dot(Kr),c=qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gr).addScaledVector(Kr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wr.subVectors(e.center,this.origin);let n=Wr.dot(this.direction),r=Wr.dot(Wr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,te,ne,re,O,ie;if(y>=b&&y>=x?(w=s,D=u,ne=p,ie=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,te=h,re=_,O=v):(S=l,C=c,T=f,E=d,ee=h,te=m,re=v,O=_)):b>=x?(w=c,D=d,ne=m,ie=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,te=p,re=v,O=g):(S=s,C=l,T=u,E=f,ee=p,te=h,re=g,O=v)):(w=l,D=f,ne=h,ie=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,te=m,re=g,O=_):(S=c,C=s,T=d,E=u,ee=m,te=p,re=_,O=g)),w===0)return null;let k=S/w,ae=C/w,A=1/w,oe=T-k*D,se=E-ae*D,ce=ee-k*ne,le=te-ae*ne,ue=re-k*ie,de=O-ae*ie,fe=ue*le-de*ce,j=oe*de-se*ue,pe=ce*se-le*oe;if(r){if(fe<0||j<0||pe<0)return null}else if((fe<0||j<0||pe<0)&&(fe>0||j>0||pe>0))return null;let me=fe+j+pe;if(me===0)return null;let he=A*(fe*D+j*ne+pe*ie);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends Dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xr=new Ht,Zr=new Jr,Qr=new ur,$r=new F,ei=new F,ti=new F,ni=new F,ri=new F,ii=new F,ai=new F,oi=new F,si=class extends gn{constructor(e=new vr,t=new Yr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ii.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ri.fromBufferAttribute(s,e),a?ii.addScaledVector(ri,r):ii.addScaledVector(ri.sub(t),r))}t.add(ii)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Zr.copy(e.ray).recast(e.near),Qr.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Qr,$r)===null||Zr.origin.distanceToSquared($r)>(e.far-e.near)**2)||(Xr.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(Xr),(n.boundingBox===null||Zr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=li(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=li(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=li(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=li(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ci(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;oi.copy(s),oi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(oi);return l<n.near||l>n.far?null:{distance:l,point:oi.clone(),object:e}}function li(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ei),e.getVertexPosition(c,ti),e.getVertexPosition(l,ni);let u=ci(e,t,n,r,ei,ti,ni,ai);if(u){let e=new F;zn.getBarycoord(ai,ei,ti,ni,e),i&&(u.uv=zn.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=zn.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=zn.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};zn.getNormal(ei,ti,ni,t.normal),u.face=t,u.barycoord=e}return u}var ui=class extends It{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},di=class extends ir{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fi=new Ht,pi=new Ht,mi=[],hi=new Bn,gi=new Ht,_i=new si,vi=new ur,yi=class extends si{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),hi.copy(e.boundingBox).applyMatrix4(fi),this.boundingBox.union(hi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fi),vi.copy(e.boundingSphere).applyMatrix4(fi),this.boundingSphere.union(vi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_i.geometry=this.geometry,_i.material=this.material,_i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vi.copy(this.boundingSphere),vi.applyMatrix4(n),e.ray.intersectsSphere(vi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fi),pi.multiplyMatrices(n,fi),_i.matrixWorld=pi,_i.raycast(e,mi);for(let e=0,n=mi.length;e<n;e++){let n=mi[e];n.instanceId=i,n.object=this,t.push(n)}mi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bi=new ur,xi=new P(.5,.5),Si=new F,Ci=class{constructor(e=new Tr,t=new Tr,n=new Tr,r=new Tr,i=new Tr,a=new Tr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ye,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){return bi.center.set(0,0,0),bi.radius=.7071067811865476+xi.distanceTo(e.center),bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Si.x=r.normal.x>0?e.max.x:e.min.x,Si.y=r.normal.y>0?e.max.y:e.min.y,Si.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Si)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wi=class extends Dr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new L(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ti=new Ht,Ei=new Jr,Di=new ur,Oi=new F,ki=class extends gn{constructor(e=new vr,t=new wi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Di.copy(n.boundingSphere),Di.applyMatrix4(r),Di.radius+=i,e.ray.intersectsSphere(Di)===!1)return;Ti.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Ti);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Oi.fromBufferAttribute(l,n),Ai(Oi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Oi.fromBufferAttribute(l,a),Ai(Oi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ai(e,t,n,r,i,a,o){let s=Ei.distanceSqToPoint(e);if(s<n){let n=new F;Ei.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ji=class extends It{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends It{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends It{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ni{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fi=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class e extends vr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends vr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new F,g=new F;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new R(o,3)),this.setAttribute(`normal`,new R(s,3)),this.setAttribute(`uv`,new R(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ri=class e extends vr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`normal`,new R(o,3)),this.setAttribute(`uv`,new R(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class e extends vr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function _(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class e extends zi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new Ht;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hi=class extends Vi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ui=class extends Hi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Wi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Gi=new F,Ki=new F,qi=new Wi,Ji=new Wi,Yi=new Wi,Xi=class extends Vi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ki.subVectors(r[0],r[1]).add(r[0]),c=Ki);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Gi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Gi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),qi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ji.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Yi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(qi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ji.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Yi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qi.calc(s),Ji.calc(s),Yi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Qi(e,t){let n=1-e;return n*n*t}function $i(e,t){return 2*(1-e)*e*t}function ea(e,t){return e*e*t}function ta(e,t,n,r){return Qi(e,t)+$i(e,n)+ea(e,r)}function na(e,t){let n=1-e;return n*n*n*t}function ra(e,t){let n=1-e;return 3*n*n*e*t}function ia(e,t){return 3*(1-e)*e*e*t}function aa(e,t){return e*e*e*t}function oa(e,t,n,r,i){return na(e,t)+ra(e,n)+ia(e,r)+aa(e,i)}var sa=class extends Vi{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Vi{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y),oa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Vi{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Vi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Vi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Vi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y),ta(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Zi(o,s.x,c.x,l.x,u.x),Zi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Ui,CatmullRomCurve3:Xi,CubicBezierCurve:sa,CubicBezierCurve3:ca,EllipseCurve:Hi,LineCurve:la,LineCurve3:ua,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),ha=class extends Vi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ma[n.type]().fromJSON(n))}return this}},ga=class extends ha{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new da(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sa(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Hi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_a=class extends ga{constructor(e){super(e),this.uuid=ft(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ga().fromJSON(n))}return this}};function va(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ya(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ea(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xa(a,o,n,s,c,l,0),o}function ya(e,t,n,r,i){let a;if(i===Xa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=qa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=qa(i/r|0,e[i],e[i+1],a);return a&&za(a,a.next)&&(Ja(a),a=a.next),a}function ba(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(za(n,n.next)||Ra(n.prev,n,n.next)===0)){if(Ja(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ja(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ca(e,r,i,a):Sa(e))t.push(c.i,e.i,l.i),Ja(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=wa(ba(e),t),xa(e,t,n,r,i,a,2)):o===2&&Ta(e,t,n,r,i,a):xa(ba(e),t,n,r,i,a,1);break}}}function Sa(e){let t=e.prev,n=e,r=e.next;if(Ra(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ia(i,s,a,c,o,l,m.x,m.y)&&Ra(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ca(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ra(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Na(p,m,t,n,r),v=Na(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!za(r,i)&&Ba(r,n,n.next,i)&&Wa(r,i)&&Wa(i,r)&&(t.push(r.i,n.i,i.i),Ja(n),Ja(n.next),n=e=i),n=n.next}while(n!==e);return ba(n)}function Ta(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&La(o,e)){let s=Ka(o,e);o=ba(o,o.next),s=ba(s,s.next),xa(o,t,n,r,i,a,0),xa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ea(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ya(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Pa(o))}i.sort(Da);for(let e=0;e<i.length;e++)n=Oa(i[e],n);return n}function Da(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Oa(e,t){let n=ka(e,t);if(!n)return t;let r=Ka(n,e);return ba(r,r.next),ba(n,n.next)}function ka(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(za(e,n))return n;do{if(za(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Fa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Wa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Aa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Aa(e,t){return Ra(e.prev,e,t.prev)<0&&Ra(t.next,e,e.next)<0}function ja(e,t,n,r){let i=e;do i.z===0&&(i.z=Na(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ma(i)}function Ma(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Na(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Pa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Fa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ia(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Fa(e,t,n,r,i,a,o,s)}function La(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ua(e,t)&&(Wa(e,t)&&Wa(t,e)&&Ga(e,t)&&(Ra(e.prev,e,t.prev)||Ra(e,t.prev,t))||za(e,t)&&Ra(e.prev,e,e.next)>0&&Ra(t.prev,t,t.next)>0)}function Ra(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function za(e,t){return e.x===t.x&&e.y===t.y}function Ba(e,t,n,r){let i=Ha(Ra(e,t,n)),a=Ha(Ra(e,t,r)),o=Ha(Ra(n,r,e)),s=Ha(Ra(n,r,t));return!!(i!==a&&o!==s||i===0&&Va(e,n,t)||a===0&&Va(e,r,t)||o===0&&Va(n,e,r)||s===0&&Va(n,t,r))}function Va(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ha(e){return e>0?1:e<0?-1:0}function Ua(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ba(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wa(e,t){return Ra(e.prev,e,e.next)<0?Ra(e,t,e.next)>=0&&Ra(e,e.prev,t)>=0:Ra(e,t,e.prev)<0||Ra(e,e.next,t)<0}function Ga(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ka(e,t){let n=Ya(e.i,e.x,e.y),r=Ya(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function qa(e,t,n,r){let i=Ya(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ya(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Za=class{static triangulate(e,t,n=2){return va(e,t,n)}},Qa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];$a(e),eo(n,e);let a=e.length;t.forEach($a);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,eo(n,t[e]);let o=Za.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function $a(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function eo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var to=class e extends vr{constructor(e=new _a([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new R(r,3)),this.setAttribute(`uv`,new R(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?no:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new F,b=new F,x=new F}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Qa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Qa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||it(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let te=C.length;function ne(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let re=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),re[e]=ne(D[e],D[n],D[r]);let O=[],ie,k=re.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ie=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ie[e]=ne(t[e],t[r],t[i]);O.push(ie),k=k.concat(ie)}let ae;if(p===0)ae=Qa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],re[t],a);ue(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ie=O[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],ie[e],a);ue(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ae=Qa.triangulateShape(e,t)}let A=ae.length,oe=d+f;for(let e=0;e<te;e++){let t=l?ee(C[e],k[e],oe):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ue(x.x,x.y,x.z)):ue(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<te;t++){let n=l?ee(C[t],k[t],oe):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ue(x.x,x.y,x.z)):ue(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],re[e],r);ue(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ie=O[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],ie[e],r);_?ue(i.x,i.y+g[s-1].y,g[s-1].x+n):ue(i.x,i.y,c+n)}}}se(),ce();function se(){let e=r.length/3;if(l){let e=0,t=te*e;for(let e=0;e<A;e++){let n=ae[e];de(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=te*e;for(let e=0;e<A;e++){let n=ae[e];de(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<A;e++){let t=ae[e];de(t[2],t[1],t[0])}for(let e=0;e<A;e++){let t=ae[e];de(t[0]+te*s,t[1]+te*s,t[2]+te*s)}}n.addGroup(e,r.length/3-e,0)}function ce(){let e=r.length/3,t=0;le(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];le(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function le(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=te*e,a=te*(e+1);fe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ue(e,t,n){a.push(e),a.push(t),a.push(n)}function de(e,t,i){j(e),j(t),j(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);pe(o[0]),pe(o[1]),pe(o[2])}function fe(e,t,i,a){j(e),j(t),j(a),j(t),j(i),j(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);pe(s[0]),pe(s[1]),pe(s[3]),pe(s[1]),pe(s[2]),pe(s[3])}function j(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function pe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ro(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ma[i.type]().fromJSON(i)),new e(r,t.options)}},no={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}};function ro(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var io=class e extends vr{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=pt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new F,d=new P,f=new F,p=new F,m=new F,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`uv`,new R(o,2)),this.setAttribute(`normal`,new R(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},z=class e extends vr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ao=class e extends vr{constructor(e=new _a([new P(0,.5),new P(-.5,-.5),new P(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new R(r,3)),this.setAttribute(`normal`,new R(i,3)),this.setAttribute(`uv`,new R(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Qa.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Qa.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Qa.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return oo(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function oo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var so=class e extends vr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},co=class e extends vr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lo=class e extends vr{constructor(e=new fa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(po(i))i.isRenderTargetTexture?(rt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(po(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fo(e){let t={};for(let n=0;n<e.length;n++){let r=uo(e[n]);for(let e in r)t[e]=r[e]}return t}function po(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ho(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Et.workingColorSpace}var go={clone:uo,merge:fo},_o=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yo=class extends Dr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_o,this.fragmentShader=vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Lt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ht().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends yo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xo=class extends Dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},So=class extends xo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new L(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new L(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new L(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Co=class extends Dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new L(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends Dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ve,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends Dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Do(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ko=class extends Oo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ze,endingEnd:ze}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case N:i=e,o=2*t-n;break;case Be:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case N:a=e,s=2*n-t;break;case Be:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ao=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},jo=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Oo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fo(n,t,g,y,r);i[p]=No(x,o,_,b,m)}return i}};function No(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Po(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=No(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Po(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Io=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Do(e.settings)&&(n.settings={inTangents:Eo(e.settings.inTangents,Array),outTangents:Eo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case M:t=this.InterpolantFactoryMethodLinear;break;case Le:t=this.InterpolantFactoryMethodSmooth;break;case Re:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return rt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return M;case this.InterpolantFactoryMethodSmooth:return Le;case this.InterpolantFactoryMethodBezier:return Re}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Do(this.settings)&&(Lo(this.settings.inTangents,e),Lo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(it(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){it(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){it(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ze(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){it(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Le,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Do(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Lo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Io.prototype.ValueTypeName=``,Io.prototype.TimeBufferType=Float32Array,Io.prototype.ValueBufferType=Float32Array,Io.prototype.DefaultInterpolation=M;var Ro=class extends Io{constructor(e,t,n){super(e,t,n)}};Ro.prototype.ValueTypeName=`bool`,Ro.prototype.ValueBufferType=Array,Ro.prototype.DefaultInterpolation=Ie,Ro.prototype.InterpolantFactoryMethodLinear=void 0,Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`color`;var Bo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`number`;var Vo=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ho=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName=`quaternion`,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Io{constructor(e,t,n){super(e,t,n)}};Uo.prototype.ValueTypeName=`string`,Uo.prototype.ValueBufferType=Array,Uo.prototype.DefaultInterpolation=Ie,Uo.prototype.InterpolantFactoryMethodLinear=void 0,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName=`vector`;var Go={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ko(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ko(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ko(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var qo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Jo=class{constructor(e){this.manager=e===void 0?qo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Yo=new WeakMap,Xo=class extends Jo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Go.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Yo.get(a);e===void 0&&(e=[],Yo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Qe(`img`);function s(){l(),t&&t(this);let n=Yo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Yo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Go.remove(`image:${e}`);let n=Yo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Yo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Go.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Zo=class extends Jo{constructor(e){super(e)}load(e,t,n,r){let i=new It,a=new Xo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Qo=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$o=class extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},es=new Ht,ts=new F,ns=new F,rs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ts.setFromMatrixPosition(e.matrixWorld),t.position.copy(ts),ns.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ns),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){es.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(es,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(es)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},is=new F,as=new vt,os=new F,ss=class extends gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(is,as,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(is,as,os.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(is,as,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(is,as,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new F,ls=new P,us=new P,ds=class extends ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ut*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dt*2*Math.atan(Math.tan(ut*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,ls,us),t.subVectors(us,ls)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ut*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=class extends rs{constructor(){super(new ds(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ps=class extends Qo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ms=class extends rs{constructor(){super(new ds(90,1,.5,500)),this.isPointLightShadow=!0}},hs=class extends Qo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ms}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends ss{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_s=class extends rs{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new _s}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ys=-90,bs=1,xs=class extends gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ds(ys,bs,e,t);r.layers=this.layers,this.add(r);let i=new ds(ys,bs,e,t);i.layers=this.layers,this.add(i);let a=new ds(ys,bs,e,t);a.layers=this.layers,this.add(a);let o=new ds(ys,bs,e,t);o.layers=this.layers,this.add(o);let s=new ds(ys,bs,e,t);s.layers=this.layers,this.add(s);let c=new ds(ys,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ss=class extends ds{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cs=`\\[\\]\\.:\\/`,ws=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ts=`[^\\[\\]\\.:\\/]`,Es=`[^`+Cs.replace(`\\.`,``)+`]`,Ds=`((?:WC+[\\/:])*)`.replace(`WC`,Ts),Os=`(WCOD+)?`.replace(`WCOD`,Es),ks=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ts),As=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ts),js=RegExp(`^`+Ds+Os+ks+As+`$`),Ms=[`material`,`materials`,`bones`,`map`],Ns=class{constructor(e,t,n){let r=n||Ps.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ps=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ws,``)}static parseTrackName(e){let t=js.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ms.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){it(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){it(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){it(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){it(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){it(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;it(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ps.Composite=Ns,Ps.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ps.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ps.prototype.GetterByBindingType=[Ps.prototype._getValue_direct,Ps.prototype._getValue_array,Ps.prototype._getValue_arrayElement,Ps.prototype._getValue_toArray],Ps.prototype.SetterByBindingTypeAndVersioning=[[Ps.prototype._setValue_direct,Ps.prototype._setValue_direct_setNeedsUpdate,Ps.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ps.prototype._setValue_array,Ps.prototype._setValue_array_setNeedsUpdate,Ps.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ps.prototype._setValue_arrayElement,Ps.prototype._setValue_arrayElement_setNeedsUpdate,Ps.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ps.prototype._setValue_fromArray,Ps.prototype._setValue_fromArray_setNeedsUpdate,Ps.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Fs(e,t,n,r){let i=Is(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case ne:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case re:return e*t*4/i.components*i.byteLength;case O:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case k:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case A:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case fe:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ke:case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Is(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?rt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Ls(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Rs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var zs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},B={common:{diffuse:{value:new L(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new L(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new L(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Bs={basic:{uniforms:fo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:zs.meshbasic_vert,fragmentShader:zs.meshbasic_frag},lambert:{uniforms:fo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:zs.meshlambert_vert,fragmentShader:zs.meshlambert_frag},phong:{uniforms:fo([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zs.meshphong_vert,fragmentShader:zs.meshphong_frag},standard:{uniforms:fo([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zs.meshphysical_vert,fragmentShader:zs.meshphysical_frag},toon:{uniforms:fo([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new L(0)}}]),vertexShader:zs.meshtoon_vert,fragmentShader:zs.meshtoon_frag},matcap:{uniforms:fo([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:zs.meshmatcap_vert,fragmentShader:zs.meshmatcap_frag},points:{uniforms:fo([B.points,B.fog]),vertexShader:zs.points_vert,fragmentShader:zs.points_frag},dashed:{uniforms:fo([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zs.linedashed_vert,fragmentShader:zs.linedashed_frag},depth:{uniforms:fo([B.common,B.displacementmap]),vertexShader:zs.depth_vert,fragmentShader:zs.depth_frag},normal:{uniforms:fo([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:zs.meshnormal_vert,fragmentShader:zs.meshnormal_frag},sprite:{uniforms:fo([B.sprite,B.fog]),vertexShader:zs.sprite_vert,fragmentShader:zs.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zs.background_vert,fragmentShader:zs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:zs.backgroundCube_vert,fragmentShader:zs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zs.cube_vert,fragmentShader:zs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zs.equirect_vert,fragmentShader:zs.equirect_frag},distance:{uniforms:fo([B.common,B.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zs.distance_vert,fragmentShader:zs.distance_frag},shadow:{uniforms:fo([B.lights,B.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:zs.shadow_vert,fragmentShader:zs.shadow_frag}};Bs.physical={uniforms:fo([Bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:zs.meshphysical_vert,fragmentShader:zs.meshphysical_frag};var Vs={r:0,b:0,g:0},Hs=new Ht,Us=new xt;Us.set(-1,0,0,0,1,0,0,0,1);function Ws(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new si(new Ii(1,1,1),new yo({name:`BackgroundCubeMaterial`,uniforms:uo(Bs.backgroundCube.uniforms),vertexShader:Bs.backgroundCube.vertexShader,fragmentShader:Bs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Us),l.material.toneMapped=Et.getTransfer(i.colorSpace)!==Ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new si(new z(2,2),new yo({name:`BackgroundMaterial`,uniforms:uo(Bs.background.uniforms),vertexShader:Bs.background.vertexShader,fragmentShader:Bs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Et.getTransfer(i.colorSpace)!==Ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Vs,ho(e)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Gs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ks(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function qs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(rt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&rt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Js(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tr,s=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ys=4,Xs=6,Zs=20,Qs=256,$s=new gs,ec=new L,tc=null,nc=0,rc=0,ic=!1,ac=new F,oc=new F,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ac}=i;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,rc),this._renderer.xr.enabled=ic,e.scissorTest=!1,uc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Ue,depthBuffer:!1},r=lc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=cc(r)),this._blurMaterial=fc(r,e,t),this._ggxMaterial=dc(r,e,t)}return r}_compileMaterial(e){let t=new si(new vr,e);this._renderer.compile(t,$s)}_sceneToCubeUV(e,t,n,r,i){let a=new ds(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ec),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new si(new Ii,new Yr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ec),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;uc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;uc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,$s)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ys?n-d+Ys:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,uc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,$s),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,uc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,$s)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];uc(t,3*l*(r>this._lodMax-Ys?r-this._lodMax+Ys:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,$s)}};function cc(e){let t=[],n=[],r=e,i=e-Ys+1+Xs;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?oc.set(1,r,n):e===1?oc.set(-n,1,-r):e===2?oc.set(-n,r,1):e===3?oc.set(-1,r,-n):e===4?oc.set(-n,-1,r):oc.set(n,r,-1),oc.toArray(l,(e*6+t)*3)}}let u=new vr;u.setAttribute(`position`,new ir(c,3)),u.setAttribute(`outputDirection`,new ir(l,3)),n.push(new si(u,null)),r>Ys&&r--}return{lodMeshes:n,sizeLods:t}}function lc(e,t,n){let r=new zt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function uc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function dc(e,t,n){return new yo({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hc(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fc(e,t,n){return new yo({name:`SphericalGaussianBlur`,defines:{SAMPLES:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:hc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return new yo({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mc(){return new yo({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gc=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),i=new yo({name:`CubemapFromEquirect`,uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new si(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function _c(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new gc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function vc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&at(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?or:ar)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function bc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:it(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Sc(e,t,n){let r=new WeakMap,i=new Lt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Bt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new P(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Cc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tc(e,t,n,r,i,a){let o=new zt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new vr;l.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let u=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new si(l,u),f=new gs(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new zt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new zt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Et.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=wc[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Ec=new It,Dc=new Ni(1,1),Oc=new Bt,kc=new Vt,Ac=new ji,jc=[],Mc=[],Nc=new Float32Array(16),Pc=new Float32Array(9),Fc=new Float32Array(4);function Ic(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jc[i];if(a===void 0&&(a=new Float32Array(i),jc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Lc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zc(e,t){let n=Mc[t];n===void 0&&(n=new Int32Array(t),Mc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2fv(this.addr,t),Rc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lc(n,t))return;e.uniform3fv(this.addr,t),Rc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4fv(this.addr,t),Rc(n,t)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Fc.set(r),e.uniformMatrix2fv(this.addr,!1,Fc),Rc(n,r)}}function Gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Pc.set(r),e.uniformMatrix3fv(this.addr,!1,Pc),Rc(n,r)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Nc.set(r),e.uniformMatrix4fv(this.addr,!1,Nc),Rc(n,r)}}function qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2iv(this.addr,t),Rc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3iv(this.addr,t),Rc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4iv(this.addr,t),Rc(n,t)}}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2uiv(this.addr,t),Rc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3uiv(this.addr,t),Rc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4uiv(this.addr,t),Rc(n,t)}}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Dc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Dc):a=Ec,n.setTexture2D(t||a,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kc,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ac,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Oc,i)}function al(e){switch(e){case 5126:return Bc;case 35664:return Vc;case 35665:return Hc;case 35666:return Uc;case 35674:return Wc;case 35675:return Gc;case 35676:return Kc;case 5124:case 35670:return qc;case 35667:case 35671:return Jc;case 35668:case 35672:return Yc;case 35669:case 35673:return Xc;case 5125:return Zc;case 36294:return Qc;case 36295:return $c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}function ol(e,t){e.uniform1fv(this.addr,t)}function sl(e,t){let n=Ic(t,this.size,2);e.uniform2fv(this.addr,n)}function cl(e,t){let n=Ic(t,this.size,3);e.uniform3fv(this.addr,n)}function ll(e,t){let n=Ic(t,this.size,4);e.uniform4fv(this.addr,n)}function ul(e,t){let n=Ic(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dl(e,t){let n=Ic(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fl(e,t){let n=Ic(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pl(e,t){e.uniform1iv(this.addr,t)}function ml(e,t){e.uniform2iv(this.addr,t)}function hl(e,t){e.uniform3iv(this.addr,t)}function gl(e,t){e.uniform4iv(this.addr,t)}function _l(e,t){e.uniform1uiv(this.addr,t)}function vl(e,t){e.uniform2uiv(this.addr,t)}function yl(e,t){e.uniform3uiv(this.addr,t)}function bl(e,t){e.uniform4uiv(this.addr,t)}function xl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Dc:Ec;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kc,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ac,a[e])}function wl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Oc,a[e])}function Tl(e){switch(e){case 5126:return ol;case 35664:return sl;case 35665:return cl;case 35666:return ll;case 35674:return ul;case 35675:return dl;case 35676:return fl;case 5124:case 35670:return pl;case 35667:case 35671:return ml;case 35668:case 35672:return hl;case 35669:case 35673:return gl;case 5125:return _l;case 36294:return vl;case 36295:return yl;case 36296:return bl;case 35678:case 36198:case 36298:case 36306:case 35682:return xl;case 35679:case 36299:case 36307:return Sl;case 35680:case 36300:case 36308:case 36293:return Cl;case 36289:case 36303:case 36311:case 36292:return wl}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=al(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tl(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Al(e,t){e.seq.push(t),e.map[t.id]=t}function jl(e,t,n){let r=e.name,i=r.length;for(kl.lastIndex=0;;){let a=kl.exec(r),o=kl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Al(n,l===void 0?new El(s,e,t):new Dl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ol(s),Al(n,e)),n=e}}}var Ml=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pl=37297,Fl=0;function Il(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ll=new xt;function Rl(e){Et._getMatrix(Ll,Et.workingColorSpace,e);let t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(Et.getTransfer(e)){case We:return[t,`LinearTransferOETF`];case Ge:return[t,`sRGBTransferOETF`];default:return rt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Il(e.getShaderSource(t),r)}return i}function Bl(e,t){let n=Rl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hl(e,t){let n=Vl[t];return n===void 0?(rt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ul=new F;function Wl(){return Et.getLuminanceCoefficients(Ul),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ul.x.toFixed(4)}, ${Ul.y.toFixed(4)}, ${Ul.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jl).join(`
`)}function Kl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ql(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jl(e){return e!==``}function Yl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(e){return e.replace(Zl,eu)}var $l=new Map;function eu(e,t){let n=zs[t];if(n===void 0){let e=$l.get(t);if(e!==void 0)n=zs[e],rt(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Ql(n)}var tu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(e){return e.replace(tu,ru)}function ru(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function iu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var au={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ou(e){return au[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var su={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function cu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:su[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var lu={302:`ENVMAP_MODE_REFRACTION`};function uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var du={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:du[e.combine]||`ENVMAP_BLENDING_NONE`}function pu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ou(n),l=cu(n),u=uu(n),d=fu(n),f=pu(n),p=Gl(n),m=Kl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jl).join(`
`),_.length>0&&(_+=`
`)):(g=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jl).join(`
`),_=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:zs.tonemapping_pars_fragment,n.toneMapping===0?``:Hl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,zs.colorspace_pars_fragment,Bl(`linearToOutputTexel`,n.outputColorSpace),Wl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jl).join(`
`)),o=Ql(o),o=Yl(o,n),o=Xl(o,n),s=Ql(s),s=Yl(s,n),s=Xl(s,n),o=nu(o),s=nu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Nl(i,i.VERTEX_SHADER,y),S=Nl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=zl(i,x,`vertex`),n=zl(i,S,`fragment`);it(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):rt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ml(i,h),T=ql(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Pl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var hu=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=hu++,this.code=e,this.usedTimes=0}};function vu(e){return e===1030||e===37490||e===36285}function yu(e,t,n,r,i,a){let o=new $t,s=new gu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&rt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,ee,te,ne;if(C){let e=Bs[C];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,ne=t.id}let re=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),ie=h.isInstancedMesh===!0,k=h.isBatchedMesh===!0,ae=!!i.map,A=!!i.matcap,oe=!!x,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,j=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=me&&!!i.anisotropyMap,Se=he&&!!i.clearcoatMap,Ce=he&&!!i.clearcoatNormalMap,we=he&&!!i.clearcoatRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,De=ye&&!!i.sheenColorMap,Oe=ye&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=be&&!!i.transmissionMap,Ne=be&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,Ie=i.alphaTest>0,M=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Re=e.toneMapping);let ze={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:k,batchingColor:k&&h._colorsTexture!==null,instancing:ie,instancingColor:ie&&h.instanceColor!==null,instancingMorph:ie&&h.morphTexture!==null,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:A,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&vu(i.normalMap.format),metalnessMap:j,roughnessMap:pe,anisotropy:me,anisotropyMap:xe,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:be,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ie,alphaHash:M,combine:i.combine,mapUv:ae&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:ce&&m(i.lightMap.channel),bumpMapUv:le&&m(i.bumpMap.channel),normalMapUv:ue&&m(i.normalMap.channel),displacementMapUv:de&&m(i.displacementMap.channel),emissiveMapUv:fe&&m(i.emissiveMap.channel),metalnessMapUv:j&&m(i.metalnessMap.channel),roughnessMapUv:pe&&m(i.roughnessMap.channel),anisotropyMapUv:xe&&m(i.anisotropyMap.channel),clearcoatMapUv:Se&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&m(i.sheenRoughnessMap.channel),specularMapUv:ke&&m(i.specularMap.channel),specularColorMapUv:Ae&&m(i.specularColorMap.channel),specularIntensityMapUv:je&&m(i.specularIntensityMap.channel),transmissionMapUv:Me&&m(i.transmissionMap.channel),thicknessMapUv:Ne&&m(i.thicknessMap.channel),alphaMapUv:Fe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ae||Fe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&Et.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Et.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Bs[t];n=go.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new mu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function bu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||xu),r.length>1&&r.sort(t||Su),i.length>1&&i.sort(t||Su)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function wu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Cu,e.set(t,[i])):n>=r.length?(i=new Cu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function Eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Du=0;function Ou(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ku(e){let t=new Tu,n=Eu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new Ht,o=new Ht;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ou);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Du++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Au(e){let t=new ku(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ju(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Au(e),t.set(n,[a])):r>=i.length?(a=new Au(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nu=`uniform sampler2D shadow_pass;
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
}`,Pu=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fu=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Iu=new Ht,Lu=new F,Ru=new F;function zu(e,t,n){let i=new Ci,a=new P,s=new P,c=new Lt,l=new wo,u=new To,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new yo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:Mu,fragmentShader:Nu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new vr;y.setAttribute(`position`,new ir(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new si(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(rt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){rt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){rt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new zt(a.x,a.y,{format:te,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ni(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new gc(a.x),p.map.depthTexture=new Pi(a.x,m)):(p.map=new zt(a.x,a.y),p.map.depthTexture=new Ni(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Lu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Lu),Ru.copy(e.position),Ru.add(Pu[t]),e.up.copy(Fu[t]),e.lookAt(Ru),e.updateMatrixWorld(),n.makeTranslation(-Lu.x,-Lu.y,-Lu.z),Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new zt(a.x,a.y,{format:te,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Bu(e,t){function n(){let t=!1,n=new Lt,r=null,i=new Lt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?j(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=st[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?j(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,ee=null,te=null,ne=null,re=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,k=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ie=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ie=k>=1);let A=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new Lt().fromArray(se),ue=new Lt().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),j(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),j(e.CULL_FACE),ye(0);function j(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function he(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return h!==t&&(e.useProgram(t),h=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(pe(e.BLEND),g=!1);else if(g===!1&&(j(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:it(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:it(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:it(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(_e[n],_e[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function be(t,n){t.side===2?pe(e.CULL_FACE):j(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),we(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function Se(t){t===0?pe(e.CULL_FACE):(j(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Ce(t){t!==te&&(ie&&e.lineWidth(t),te=t)}function we(t,n,r){t?(j(e.POLYGON_OFFSET_FILL),(ne!==n||re!==r)&&(ne=n,re=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):pe(e.POLYGON_OFFSET_FILL)}function Te(t){t?j(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function Ee(t){t===void 0&&(t=e.TEXTURE0+O-1),A!==t&&(e.activeTexture(t),A=t)}function De(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+O-1:A);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function Oe(){let t=oe[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ke(){try{e.compressedTexImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ae(){try{e.compressedTexImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function je(){try{e.texSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Me(){try{e.texSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Fe(){try{e.texStorage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ie(){try{e.texStorage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function M(){try{e.texImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Le(){try{e.texImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Re(t){return d[t]===void 0?e.getParameter(t):d[t]}function ze(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function N(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function Be(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function Ve(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function He(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},A=null,oe={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,ee=null,te=null,ne=null,re=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:j,disable:pe,bindFramebuffer:me,drawBuffers:he,useProgram:ge,setBlending:ye,setMaterial:be,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:Te,activeTexture:Ee,bindTexture:De,unbindTexture:Oe,compressedTexImage2D:ke,compressedTexImage3D:Ae,texImage2D:M,texImage3D:Le,pixelStorei:ze,getParameter:Re,updateUBOMapping:Ve,uniformBlockBinding:He,texStorage2D:Fe,texStorage3D:Ie,texSubImage2D:je,texSubImage3D:Me,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Pe,scissor:N,viewport:Be,reset:Ue}}function Vu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Qe(`canvas`)}function T(e,t,n){let r=1,i=Re(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),rt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&rt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function ee(e){l.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function ne(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];rt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||rt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?We:Et.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function re(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,rt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function O(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=e.target;t.removeEventListener(`dispose`,ie),ae(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),oe(t)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&A(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function A(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let se=0;function ce(){se=0}function le(){return se}function ue(e){se=e}function de(){let e=se;return e>=p.maxTextures&&rt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e}function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(e,t){let n=f.get(e);if(e.isVideoTexture&&M(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)rt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)rt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ce(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function me(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ce(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function he(e,t){let n=f.get(e);e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version?we(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ge={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},_e={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ve={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ye(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&rt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ge[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ge[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ge[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,_e[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,_e[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ve[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function be(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=fe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&A(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=xe(r.start,t.width,4),c=xe(n.start,t.width,4);r.start<=o+1&&s===c&&xe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function Ce(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=be(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Et.getPrimaries(Et.workingColorSpace),n=t.colorSpace===``?null:Et.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Le(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=ne(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ye(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=O(t,e);if(t.isDepthTexture)u=re(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Se(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Fs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Fs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Re(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Re(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function we(e,t,n){if(t.image.length!==6)return;let r=be(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Et.getPrimaries(Et.workingColorSpace),o=t.colorSpace===``?null:Et.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Le(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=ne(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=O(t,h);ye(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Re(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&ee(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Te(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=ne(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ie(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Fe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ee(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=re(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ie(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Fe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Fe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=ne(i.internalFormat,a,o,i.normalized,i.colorSpace);Ie(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Fe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Fe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function De(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,i.__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,ie)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),ye(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else j(t.depthTexture,0);let a=i.__webglTexture,o=Fe(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ie(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Ie(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)De(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?De(t.__webglFramebuffer[0],e,0):De(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ee(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ee(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function ke(e,t,n){let r=f.get(e);t!==void 0&&Te(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Oe(e)}function Ae(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,k);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ie(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=ne(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Fe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ee(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ye(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Te(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Te(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&ee(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ye(o,r),Te(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ye(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Te(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Te(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&ee(i),d.unbindTexture()}e.depthBuffer&&Oe(e)}function je(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ee(t),d.unbindTexture()}}}let Me=[],Ne=[];function Pe(e){if(e.samples>0){if(Ie(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Me.length=0,Ne.length=0,Me.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(Me.push(a),Ne.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Ne)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Me))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Fe(e){return Math.min(p.maxSamples,e.samples)}function Ie(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function M(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Et.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&rt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):it(`WebGLTextures: Unsupported texture color space:`,n)),t}function Re(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=de,this.resetTextureUnits=ce,this.getTextureUnits=le,this.setTextureUnits=ue,this.setTexture2D=j,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=ke,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Hu(e,t){function n(n,r=``){let i,a=Et.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Uu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wu=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yo({vertexShader:Uu,fragmentShader:Wu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new si(new z(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Gu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new P,te=null,ne=null,re=new ds;re.viewport=new Lt;let O=new ds;O.viewport=new Lt;let ie=[re,O],k=new Ss,ae=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getHandSpace()};function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ae=null,A=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),ne!==null){let e=ne.camera;e.fov=ne.fov,e.zoom=ne.zoom,e.updateProjectionMatrix(),ne=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&rt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&rt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new zt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ni(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let le=new F,ue=new F;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=O.near=re.near=t,k.far=O.far=re.far=n,(ae!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ae=k.near,A=k.far),k.layers.mask=e.layers.mask|6,re.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;fe(k,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(k,re,O):k.projectionMatrix.copy(re.projectionMatrix),ne===null&&e.isPerspectiveCamera&&(ne={camera:e,fov:e.fov,zoom:e.zoom}),j(e,k,i)};function j(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let pe=null;function me(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new ds,o.layers.enable(n),o.viewport=new Lt,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Fi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let he=new Ls;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},qu=new Ht,Ju=new xt;Ju.set(-1,0,0,0,1,0,0,0,1);function Yu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ho(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(qu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ju),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Xu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return it(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?rt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):rt(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qu=null;function $u(){return Qu===null&&(Qu=new ui(Zu,16,16,te,g),Qu.name=`DFG_LUT`,Qu.minFilter=o,Qu.magFilter=o,Qu.wrapS=t,Qu.wrapT=t,Qu.generateMipmaps=!1,Qu.needsUpdate=!0),Qu}var ed=class{constructor(e={}){let{canvas:t=$e(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([re,ne,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new F,te=null,O=null,ie=[],k=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=He;let de=0,fe=0,j=null,pe=-1,me=null,he=new Lt,ge=new Lt,_e=null,ve=new L(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new Lt(0,0,be,xe),Ee=new Lt(0,0,be,xe),De=!1,Oe=new Ci,ke=!1,Ae=!1,je=new Ht,Me=new F,Ne=new Lt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return j===null?Se:1}let M=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,N,Be,Ve,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Qe,et,nt,at,st,ct,lt,ut,dt,ft;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),M===null){let t=`webgl2`;if(M=Le(t,e),M===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),it(`WebGLRenderer: `+e.message),e}function pt(){Re=new vc(M),Re.init(),ut=new Hu(M,Re),ze=new qs(M,Re,e,ut),N=new Bu(M,Re),ze.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),ce=M.createFramebuffer(),le=M.createFramebuffer(),ue=M.createFramebuffer(),Be=new xc(M),Ve=new bu,Ue=new Vu(M,Re,N,Ve,ze,ut,Be),We=new _c(A),Ge=new Rs(M),dt=new Gs(M,Ge),Ke=new yc(M,Ge,Be,dt),qe=new Cc(M,Ke,Ge,dt,Be),st=new Sc(M,ze,Ue),et=new Js(Ve),Je=new yu(A,We,Re,ze,dt,et),Xe=new Yu(A,Ve),Ze=new wu,Qe=new ju(Re),at=new Ws(A,We,N,qe,x,s),nt=new zu(A,qe,ze),ft=new Xu(M,Be,ze,N),ct=new Ks(M,Re,Be),lt=new bc(M,Re,Be),Be.programs=Je.programs,A.capabilities=ze,A.extensions=Re,A.properties=Ve,A.renderLists=Ze,A.shadowMap=nt,A.state=N,A.info=Be}S!==1009&&(ae=new Tc(S,t.width,t.height,o,r,i));let mt=new Ku(A,M);this.xr=mt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){mt.isPresenting?rt(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)it(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){rt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(Se).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(Se).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(e){N.setScissorTest(De=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=C.has(t)}if(e){let e=j.texture.type,t=w.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,M.clearBufferuiv(M.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferiv(M.COLOR,0,E))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),at.dispose(),Ze.dispose(),Qe.dispose(),Ve.dispose(),We.dispose(),qe.dispose(),dt.dispose(),ft.dispose(),Je.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,Ct),mt.removeEventListener(`sessionend`,wt),Tt.stop()};function ht(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),oe=!0}function gt(){tt(`WebGLRenderer: Context Restored.`),oe=!1;let e=Be.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;pt(),Be.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function _t(e){it(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function P(e){let t=e.target;t.removeEventListener(`dispose`,P),vt(t)}function vt(e){yt(e),Ve.remove(e)}function yt(e){let t=Ve.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=Ge.get(c),g=lt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=Ve.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),ke===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),O=Qe.get(n),O.init(t),k.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),se!==null&&se.updateLights(O.state.lightsArray),Ae=this.localClippingEnabled,ke=et.init(this.clippingPlanes,Ae),ke===!0&&et.setGlobalState(this.clippingPlanes,t),se!==null&&nt.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),O=k.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ve.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Ls;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,mt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},mt.addEventListener(`sessionstart`,Ct),mt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){it(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=ae!==null&&(j===null||n)&&ae.begin(A,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,j),O=Qe.get(e,k.length),O.init(t),O.state.textureUnits=Ue.getTextureUnits(),k.push(O),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Oe.setFromProjectionMatrix(je,Ye,t.reversedDepth),Ae=this.localClippingEnabled,ke=et.init(this.clippingPlanes,Ae),te=Ze.get(e,ie.length),te.init(),ie.push(te),mt.enabled===!0&&mt.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&Dt(e,t,-1/0,A.sortObjects)}Dt(e,t,0,A.sortObjects),te.finish(),se!==null&&se.updateLights(O.state.lightsArray),A.sortObjects===!0&&te.sort(Ce,we),Fe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Fe&&at.addToRenderList(te,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ke===!0&&et.beginShadows();let i=O.state.shadowsArray;if(nt.render(i,e,t),ke===!0&&et.endShadows(),(r&&ae.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];kt(n,r,e,a)}Fe&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ot(te,e,n,n.viewport)}}else r.length>0&&kt(n,r,e,t),Fe&&at.render(e),Ot(te,e,t)}j!==null&&fe===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),r&&ae.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),dt.resetDefaultState(),pe=-1,me=null,k.pop(),k.length>0?(O=k[k.length-1],Ue.setTextureUnits(O.state.textureUnits),ke===!0&&et.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,ie.pop(),te=ie.length>0?ie[ie.length-1]:null,se!==null&&se.renderEnd()};function Dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)O.pushLightProbeGrid(e);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Oe)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=qe.update(e),a=e.material;a.visible&&te.push(e,i,a,n,Ne.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Oe))){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&te.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&te.push(e,i,a,n,Ne.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Dt(i[e],t,n,r)}function Ot(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),ke===!0&&et.setGlobalState(A.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&At(i,t,n),a.length>0&&At(a,t,n),o.length>0&&At(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function kt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new zt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),u=A.getActiveCubeFace(),d=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ve),ye=A.getClearAlpha(),ye<1&&A.setClearColor(16777215,.5),A.clear(),Fe&&at.render(n);let f=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),ke===!0&&et.setGlobalState(A.clippingPlanes,r),At(e,n,r),Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,jt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a))}A.setRenderTarget(s,u,d),A.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),A.toneMapping=f}function At(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&jt(o,t,n,s,l,c)}}function jt(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Mt(e,t,n){t.isScene!==!0&&(t=Pe);let r=Ve.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,P),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=Je.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,A),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),Pt(e,s),r.needsLights=Bt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=O.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ml.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Ve.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function It(e,t,n,r,i){t.isScene!==!0&&(t=Pe),Ue.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ve.get(r),y=O.state.lights;if(ke===!0&&(Ae===!0||e!==me)){let t=e===me&&r.id===pe;et.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=O.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Mt(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(N.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==pe&&(pe=r.id,C=!0),v.needsLights){let e=Ft(O.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(M,`projectionMatrix`,e.projectionMatrix),T.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(M,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&T.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(M,`sunShadowMap`,y.state.sunShadowMap,Ue),y.state.directionalShadowMap.length>0&&T.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,Ue),y.state.spotShadowMap.length>0&&T.setValue(M,`spotShadowMap`,y.state.spotShadowMap,Ue),y.state.pointShadowMap.length>0&&T.setValue(M,`pointShadowMap`,y.state.pointShadowMap,Ue)),i.isSkinnedMesh){T.setOptional(M,i,`bindMatrix`),T.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(M,`boneTexture`,e.boneTexture,Ue))}i.isBatchedMesh&&(T.setOptional(M,i,`batchingTexture`),T.setValue(M,`batchingTexture`,i._matricesTexture,Ue),T.setOptional(M,i,`batchingIdTexture`),T.setValue(M,`batchingIdTexture`,i._indirectTexture,Ue),T.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(M,`batchingColorTexture`,i._colorsTexture,Ue));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&st.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=$u()),C){if(T.setValue(M,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Rt(E,w),a&&r.fog===!0&&Xe.refreshFogUniforms(E,a),Xe.refreshMaterialUniforms(E,r,Se,xe,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Ml.upload(M,Nt(v),E,Ue)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ml.upload(M,Nt(v),E,Ue),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(M,`center`,i.center),T.setValue(M,`modelViewMatrix`,i.modelViewMatrix),T.setValue(M,`normalMatrix`,i.normalMatrix),T.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,x),ft.bind(n,x)}}return x}function Rt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=Ve.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ve.get(e.texture).__webglTexture=t,Ve.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ve.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=Ve.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)Ue.setupRenderTarget(e);else if(o.__hasExternalTextures)Ue.rebindTextures(e,Ve.get(e.texture).__webglTexture,Ve.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ve.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ue.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ve.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ue.useMultisampledRTT(e)===!1?Ve.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=De;if(n!==0&&(r=ce),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=Ve.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ve.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ve.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function Vt(e){let t=Ve.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=Vt(o);if(u.__formatReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{let e=j===null?null:Ve.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=Vt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,ut.convert(l),ut.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=j===null?null:Ve.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await ot(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ue.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(Ue.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ue.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(Ue.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ve.get(e),r=Ve.get(t),h=Ve.get(n.__renderTarget),g=Ve.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ve.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ve.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ve.has(e)){let n=Ve.get(e),r=Ve.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,le),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){Ve.get(e).__webglFramebuffer===void 0&&Ue.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ue.setTextureCube(e,0):e.isData3DTexture?Ue.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ue.setTexture2DArray(e,0):Ue.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){de=0,fe=0,j=null,N.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},td=new URL(`cobblestone_large_01_diff-DJC2jKUb.webp`,import.meta.url).href,nd=new URL(`cobblestone_large_01_nor_gl-DYNST-Jq.webp`,import.meta.url).href,rd=new URL(`cobblestone_large_01_rough-BqxKPsWY.webp`,import.meta.url).href,id=new URL(`damaged_plaster_diff-DeUnBmX7.webp`,import.meta.url).href,ad=new URL(`damaged_plaster_nor_gl-D_n6hIfN.webp`,import.meta.url).href,od=new URL(`damaged_plaster_rough-CNFm4d-u.webp`,import.meta.url).href,sd=new URL(`forest_leaves_03_diff-DO0JHofP.webp`,import.meta.url).href,cd=new URL(`forest_leaves_03_nor_gl-DkFlkb0K.webp`,import.meta.url).href,ld=new URL(`forest_leaves_03_rough-CQOLZh3e.webp`,import.meta.url).href,ud=new URL(`grey_roof_tiles_02_diff-BYYqk2R8.webp`,import.meta.url).href,dd=new URL(`grey_roof_tiles_02_nor_gl-BPG1ZWqW.webp`,import.meta.url).href,fd=new URL(`grey_roof_tiles_02_rough-DmFm_Fqv.webp`,import.meta.url).href,pd=new URL(`hinoki_planks_diff-DVPLlCJc.webp`,import.meta.url).href,md=new URL(`hinoki_planks_nor_gl-BbwZMZZm.webp`,import.meta.url).href,hd=new URL(`hinoki_planks_rough-DsowQWcB.webp`,import.meta.url).href,gd=new URL(`japanese_cedar_bark_diff-CGRwuxcY.webp`,import.meta.url).href,_d=new URL(`japanese_cedar_bark_nor_gl-BCGDyvCm.webp`,import.meta.url).href,vd=new URL(`japanese_cedar_bark_rough-QnQEu-mR.webp`,import.meta.url).href,yd=new URL(`japanese_cedar_planks_diff-Cx8JLV9b.webp`,import.meta.url).href,bd=new URL(`japanese_cedar_planks_nor_gl-Bvd-Ot3i.webp`,import.meta.url).href,xd=new URL(`japanese_cedar_planks_rough-yTNBKCRn.webp`,import.meta.url).href,Sd=new URL(`rough_linen_diff-DnMUYWZT.webp`,import.meta.url).href,Cd=new URL(`rough_linen_nor_gl-Cl6pPIkg.webp`,import.meta.url).href,wd=new URL(`rough_linen_rough-CbhJvWER.webp`,import.meta.url).href,Td=new URL(`rusty_metal_02_diff-kwe14klf.webp`,import.meta.url).href,Ed=new URL(`rusty_metal_02_nor_gl-BtE2kDgO.webp`,import.meta.url).href,Dd=new URL(`rusty_metal_02_rough-CMeun-pA.webp`,import.meta.url).href,Od=new F;function kd(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Od.copy(t),Od[r]=0,Od.normalize();let l=.5*o/(o+s),u=1-Od.angleTo(e)/c;return Math.sign(Od[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ad=class e extends Ii{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new F,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=kd(m,c,`z`,`y`,i,n),f[a+1]=1-kd(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-kd(m,c,`z`,`y`,i,n),f[a+1]=1-kd(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-kd(m,c,`x`,`z`,i,e),f[a+1]=kd(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-kd(m,c,`x`,`z`,i,e),f[a+1]=1-kd(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-kd(m,c,`x`,`y`,i,e),f[a+1]=1-kd(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=kd(m,c,`x`,`y`,i,e),f[a+1]=1-kd(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function jd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Md(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Md(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Md(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ir(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var V=(e,t=0,n=1)=>e<t?t:e>n?n:e,H=(e,t,n)=>e+(t-e)*n,U=(e,t,n)=>{let r=V((n-e)/(t-e));return r*r*(3-2*r)},Nd=(e,t,n,r)=>H(e,t,1-Math.exp(-n*r)),W=Math.PI*2;function Pd(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Fd=new Uint8Array(512);{let e=Pd(77),t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)Fd[e]=t[e&255]}function Id(e,t,n=256){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=e=>(e%n+n)%n,c=(e,t)=>Fd[Fd[s(e)&255]+s(t)&511]/255,l=a*a*(3-2*a),u=o*o*(3-2*o);return H(H(c(r,i),c(r+1,i),l),H(c(r,i+1),c(r+1,i+1),l),u)}function Ld(e,t,n=4,r=256){let i=0,a=.5,o=0;for(let s=0;s<n;s++)i+=a*Id(e,t,r),o+=a,a*=.5,e*=2,t*=2,r*=2;return i/o}var G=Math.PI/2,K=(e=0,t=0,n=0)=>new F(e,t,n),q=Pd(11),J=(e,t)=>H(e,t,q()),Rd=K(.03,.075,-1).normalize(),zd={glowDir:{value:{x:Rd.x,y:Rd.y,z:Rd.z}},glowCol:{value:{x:1,y:.56,z:.27}},ray:K(1,.72,.46)};function Bd(e,t,n){Rd.copy(e).normalize(),Object.assign(zd.glowDir.value,{x:Rd.x,y:Rd.y,z:Rd.z}),Object.assign(zd.glowCol.value,{x:t[0],y:t[1],z:t[2]}),zd.ray.set(...n)}for(let e of Object.values(Bs))e.uniforms.fogColor&&Object.assign(e.uniforms,{glowDir:zd.glowDir,glowCol:zd.glowCol});zs.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogW;
#endif`,zs.fog_vertex=`#ifdef USE_FOG
vFogW=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`,zs.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor,glowDir,glowCol;uniform float fogDensity;varying vec3 vFogW;
#endif`,zs.fog_fragment=`#ifdef USE_FOG
 vec3 fv=vFogW-cameraPosition;float fd=length(fv);
 float hgt=exp(-max(0.,vFogW.y)*.075);
 float ff=1.-exp(-pow(fd*fogDensity*(.55+.75*hgt),1.45));
 float s=max(0.,dot(fv/fd,glowDir));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*(.62+.5*hgt)+glowCol*(pow(s,30.)*.16+pow(s,160.)*.3),ff);
#endif`;var Y=new Tn,Vd=new ds(56,16/9,.05,420);Y.add(Vd),Y.fog=new wn(4152169,.0135);var Hd=Object.assign({"../tex/cobblestone_large_01_diff.webp":td,"../tex/cobblestone_large_01_nor_gl.webp":nd,"../tex/cobblestone_large_01_rough.webp":rd,"../tex/damaged_plaster_diff.webp":id,"../tex/damaged_plaster_nor_gl.webp":ad,"../tex/damaged_plaster_rough.webp":od,"../tex/forest_leaves_03_diff.webp":sd,"../tex/forest_leaves_03_nor_gl.webp":cd,"../tex/forest_leaves_03_rough.webp":ld,"../tex/grey_roof_tiles_02_diff.webp":ud,"../tex/grey_roof_tiles_02_nor_gl.webp":dd,"../tex/grey_roof_tiles_02_rough.webp":fd,"../tex/hinoki_planks_diff.webp":pd,"../tex/hinoki_planks_nor_gl.webp":md,"../tex/hinoki_planks_rough.webp":hd,"../tex/japanese_cedar_bark_diff.webp":gd,"../tex/japanese_cedar_bark_nor_gl.webp":_d,"../tex/japanese_cedar_bark_rough.webp":vd,"../tex/japanese_cedar_planks_diff.webp":yd,"../tex/japanese_cedar_planks_nor_gl.webp":bd,"../tex/japanese_cedar_planks_rough.webp":xd,"../tex/rough_linen_diff.webp":Sd,"../tex/rough_linen_nor_gl.webp":Cd,"../tex/rough_linen_rough.webp":wd,"../tex/rusty_metal_02_diff.webp":Td,"../tex/rusty_metal_02_nor_gl.webp":Ed,"../tex/rusty_metal_02_rough.webp":Dd}),Ud=[],Wd=()=>Promise.all(Ud),Gd=new Zo;function Kd(t,n,r={}){let i=(r,i=!1)=>{let a=Hd[`../tex/${t}_${r}.webp`];if(!a)throw Error(`素材がない: ${t}_${r}`);let o;Ud.push(new Promise(e=>o=e));let s=Gd.load(a,()=>o(),void 0,()=>o());return s.wrapS=s.wrapT=e,s.repeat.set(...n),s.anisotropy=4,i&&(s.colorSpace=He),s};return new xo({map:i(`diff`,!0),normalMap:i(`nor_gl`),roughnessMap:i(`rough`),roughness:1,...r})}var X=(e,t=.6,n=0,r={})=>new xo({color:e,roughness:t,metalness:n,...r}),qd=(e,t=1,n={})=>new Yr({color:new L(e).multiplyScalar(t),...n});function Jd(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new Mi(i);return a.anisotropy=4,r&&(a.colorSpace=He),a}function Z(e,t,n=[0,0,0],r=[0,0,0],i=Y){let a=new si(e,t);return a.position.set(n[0],n[1],n[2]),a.rotation.set(r[0],r[1],r[2]),a.castShadow=a.receiveShadow=!0,i.add(a),a}function Q(e,t,n,r=.012,i=.6){let a=Math.max(e,t,n)<.05||r===0?new Ii(e,t,n):new Ad(e,t,n,r>.02?2:1,Math.min(r,e/2.1,t/2.1,n/2.1)),o=a.attributes.position,s=a.attributes.normal,c=a.attributes.uv,l=q()*7,u=e>t&&e>n?0:t>n?1:2;for(let e=0;e<o.count;e++){let t=Math.abs(s.getX(e)),n=Math.abs(s.getY(e)),r=Math.abs(s.getZ(e)),a,d;t>=n&&t>=r?(a=o.getZ(e),d=o.getY(e),u===2&&([a,d]=[d,a])):n>=r?(a=o.getZ(e),d=o.getX(e),u===2&&([a,d]=[d,a])):(a=o.getX(e),d=o.getY(e),u===0&&([a,d]=[d,a])),c.setXY(e,a*i+l,d*i+l*.7)}return a}var $=(e,t,n,r=24,i=!1)=>new zi(e,t,n,r,1,i),Yd=(e,t=36)=>new io(e.map(e=>new P(e[0],e[1])),t),Xd=(e,t,n=40,r=10)=>new lo(new Xi(e),n,t,r);Jd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#ffffff70`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,128,128)});function Zd(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[],i=a=>{if(a!==e&&a.userData.live)return;let o=a;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let e=o.material,i=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let t of Object.keys(i.attributes))[`position`,`normal`,`uv`,...e.vertexColors?[`color`]:[]].includes(t)||i.deleteAttribute(t);i.morphAttributes={};let a=t.clone().multiply(o.matrixWorld);i.applyMatrix4(a),a.determinant()<0&&(i=Qd(i));let s=e.uuid+o.castShadow;n.has(s)||n.set(s,{m:e,shadow:o.castShadow,list:[]}),n.get(s).list.push(i),r.push(o)}for(let e of a.children)i(e)};i(e);for(let e of r)e.removeFromParent();for(let{m:t,shadow:r,list:i}of n.values()){let n=jd(i);if(!n)throw Error(`溶接できない部品がある`);let a=new si(n,t);a.castShadow=r,a.receiveShadow=!0,e.add(a)}return e}function Qd(e){for(let t of Object.values(e.attributes)){let e=t.itemSize,n=t.array;for(let r=0;r<t.count;r+=3)for(let t=0;t<e;t++){let i=n[(r+1)*e+t];n[(r+1)*e+t]=n[(r+2)*e+t],n[(r+2)*e+t]=i}}return e}var $d=class{mesh;n=0;constructor(e,t,n,r=!0){this.mesh=new yi(e,t,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=r,this.mesh.receiveShadow=r,this.mesh.instanceMatrix.setUsage(Je),this.mesh.setColorAt(0,new L(1,1,1)),this.mesh.count=0,Y.add(this.mesh)}begin(){this.n=0}add(e,t){this.n>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n++,t))}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},ef=new L(1,1,1),tf={focus:12,hurt:0,flash:0,dim:0,slow:0,punch:0},nf={draw:null},rf={p:new F,t:9,dur:1,size:1,k:0,hit(e,t,n,r){this.t<this.dur*.6&&this.k>t||(this.p.copy(e),this.t=0,this.k=t,this.size=n,this.dur=r)}},af=`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,of=(e,t)=>new yo({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:af,fragmentShader:t}),sf=Vd.far.toFixed(1),cf=`float lin(float d){return .05*${sf}/(${sf}-d*(${sf}-.05));}`,lf=class e{renderer;level=0;tick=0;static STEPS=[{s:1,shadow:2,fine:!0,aa:2},{s:.96,shadow:4,fine:!1,aa:0},{s:.8,shadow:6,fine:!1,aa:0},{s:.64,shadow:10,fine:!1,aa:0},{s:.5,shadow:16,fine:!1,aa:0}];rt;a;b;c;d;quad;stage=new Tn;flat=new gs(-1,1,1,-1,0,1);bright;disc;film;lite;slow=0;seen=0;w=0;h=0;constructor(e){this.renderer=new ed({canvas:e,antialias:!1,powerPreference:`high-performance`});let t=this.renderer;t.shadowMap.enabled=!0,t.shadowMap.type=1,t.info.autoReset=!1,t.shadowMap.autoUpdate=!1;let n=()=>new zt(4,4,{type:g,depthBuffer:!1});this.rt=new zt(4,4,{type:g,samples:2,depthTexture:new Ni(4,4,m)}),this.a=n(),this.b=n(),this.c=n(),this.d=n();let r={value:this.rt.texture},i={value:this.rt.depthTexture},a={value:new F};this.bright=of({t:r,z:i,sun:a,ray:{value:zd.ray},seed:{value:0}},`varying vec2 q;uniform sampler2D t,z;uniform vec3 sun,ray;uniform float seed;${cf}
      float ha(vec2 p){vec3 k=fract(vec3(p.xyx)*.1031);k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
      void main(){vec3 c=min(texture2D(t,q).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));vec3 o=c*smoothstep(.8,1.9,l);
      vec3 sh=vec3(0.);float j=ha(gl_FragCoord.xy+seed);if(sun.z>0.){for(int i=0;i<18;i++){float f=(float(i)+j)/18.;vec2 p=mix(q,sun.xy,f*.8);sh+=step(62.,lin(texture2D(z,p).x))*min(texture2D(t,p).rgb,vec3(1.4))*(1.-f*.72);}
      float d=lin(texture2D(z,q).x);o+=sh/18.*ray*.24*exp(-length((q-sun.xy)*vec2(1.78,1.))*2.)*smoothstep(7.,26.,d);}
      gl_FragColor=vec4(o,1.);}`),this.disc=of({s:{value:null},o:{value:new P}},`varying vec2 q;uniform sampler2D s;uniform vec2 o;
      void main(){vec3 c=texture2D(s,q).rgb*.6;float w=.6;for(int i=0;i<16;i++){float f=(float(i)+.5)/16.,a=float(i)*2.39996,k=1.-f*.8;c+=texture2D(s,q+vec2(cos(a),sin(a))*sqrt(f)*o).rgb*k;w+=k;}gl_FragColor=vec4(c/w,1.);}`);let o=e=>of(s,`#define N ${e}
`+c),s={t:r,z:i,g1:{value:this.a.texture},g2:{value:this.c.texture},px:{value:new P},seed:{value:0},focus:{value:12},fx:{value:new Lt},fx2:{value:new P},wv:{value:new Lt},asp:{value:1.78}},c=`
      varying vec2 q;uniform sampler2D t,z,g1,g2;uniform vec2 px,fx2;uniform float seed,focus,asp;uniform vec4 fx,wv;${cf}
      float D(vec2 p){return lin(texture2D(z,p).x);}float lu(vec3 c){return dot(c,vec3(.25,.68,.07));}
      float ha(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}
      float wn(vec2 p){vec3 k=fract(vec3(p.xyx)*.1031);k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 rq=(q-wv.xy)*vec2(asp,1.);float rl=length(rq)+1e-4,rb=(rl-wv.z)/(.03+wv.z*.09),rw=wv.w*rb*exp(-rb*rb)*2.*step(2.6,D(q));vec2 p0=clamp(q-rq/rl*rw*.024/vec2(asp,1.),0.,1.);if(D(p0)<2.6)p0=q;
      float d=D(p0),j=ha(gl_FragCoord.xy);
      float coc=clamp(abs(1./d-1./focus)*(d<focus?1.4:7.),0.,1.)*(d<2.6?.9:3.2)+fx2.x*3.;
      vec3 a=texture2D(t,p0).rgb;float w=1.+lu(a)*.35,ao=0.;a*=w;
      for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),th=float(i)*2.39996+j*6.28;vec2 o=vec2(cos(th),sin(th))*sqrt(f)*px;
        vec3 c=min(texture2D(t,p0+o*coc).rgb,vec3(6.));float k=1.+lu(c)*.35;a+=c*k;w+=k;
        float da=D(p0+o*clamp(70./d,5.,46.)),df=(d-da)/max(d,.4);ao+=smoothstep(.006,.05,df)*(1.-smoothstep(.09,.3,df));}
      a/=w;a*=1.-.55*min(1.,ao/float(N)*2.1)*(1.-smoothstep(9.,34.,d));
      a+=texture2D(g1,q).rgb*.34+texture2D(g2,q).rgb*.42;
      a*=1.+rw*.5;a+=vec3(1.,.42,.12)*wv.w*exp(-rb*rb*5.)*.1*step(2.6,d);vec2 v=q-.5;float e=dot(v,v);
      a+=vec3(1.,.72,.4)*fx.y*.5*exp(-e*3.);
      float l=lu(a);a=mix(vec3(l),a,1.08-fx.w*.3);a*=mix(vec3(.88,1.,1.08),vec3(1.07,1.,.9),smoothstep(.03,.6,l));
      a=mix(a,vec3(l)*vec3(.62,.86,1.05),fx.w*.26);
      a=mix(a,vec3(l*.8+.05,.012,.006),clamp(fx.x*(.18+e*2.4),0.,.9));
      a*=(1.-.95*e)*(1.-fx.z);a=aces(a*1.12);a=pow(a,vec3(1./2.2));a=mix(a,a*a*(3.-2.*a),.28);
      a+=(wn(gl_FragCoord.xy+seed*61.)-.5)*.016;gl_FragColor=vec4(a,1.);}`;this.film=o(9),this.lite=o(5),this.quad=new si(new z(2,2)),this.quad.frustumCulled=!1,this.stage.add(this.quad),t.toneMapping=0,t.outputColorSpace=Ue,this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let t=Math.max(320,innerWidth),n=Math.max(200,innerHeight),r=Math.min(devicePixelRatio||1,1.5,Math.sqrt(15e5/(t*n)))*e.STEPS[this.level].s,i=Math.round(t*r),a=Math.round(n*r);if(Vd.aspect=t/n,Vd.fov=t/n<.8?58:t/n>1.5?56:V(56+(1.5-t/n)*34,56,84),Vd.updateProjectionMatrix(),i!==this.w||a!==this.h){this.w=i,this.h=a,this.renderer.setSize(i,a,!1),this.rt.setSize(i,a);for(let e of[this.a,this.b])e.setSize(i>>2,a>>2);for(let e of[this.c,this.d])e.setSize(i>>4,a>>4);this.film.uniforms.px.value.set(1/i,1/a)}}pace(e){document.hidden||e>600||(this.seen+=e,this.slow+=(e-this.slow)*.05,this.seen>1300&&this.slow>19.5&&this.set(this.level+(this.slow>34?2:1)))}set(t){let n=V(Math.round(t),0,e.STEPS.length-1);this.seen=0,n!==this.level&&(this.apply(n),this.onLevel?.(n))}warm(){let e=[],t=this.level;Y.traverse(t=>{let n=t;t.isLight||(e.push([t,t.visible,t.frustumCulled,n.isInstancedMesh?n.count:-1]),t.visible=!0,t.frustumCulled=!1,n.isInstancedMesh&&!n.count&&(n.count=1))});for(let e of[1,0])this.apply(e),this.tick=0,this.draw(0),this.renderer.getContext().finish();for(let[t,n,r,i]of e)t.visible=n,t.frustumCulled=r,i>=0&&(t.count=i);this.apply(t),this.tick=0,this.draw(0)}apply(t){this.level=t;let n=e.STEPS[t].aa;this.rt.samples!==n&&(this.rt.samples=n,this.rt.dispose()),this.resize()}onLevel=null;go(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.stage,this.flat)}draw(t){let n=this.renderer,r=e.STEPS[this.level];n.info.reset(),nf.draw?.(n,this.level),this.tick++%r.shadow===0&&(n.shadowMap.needsUpdate=!0),n.setRenderTarget(this.rt),n.render(Y,Vd);let i=Vd.position.clone().setFromMatrixPosition(Vd.matrixWorld).addScaledVector(Rd,300).project(Vd);this.bright.uniforms.sun.value.set((i.x+1)/2,(i.y+1)/2,i.z<1?1:-1),this.bright.uniforms.seed.value=t%7,this.go(this.bright,this.a);let a=(e,t,n)=>{this.disc.uniforms.s.value=e.texture,this.disc.uniforms.o.value.set(n,n*(e.width/e.height)),this.go(this.disc,t)};r.fine?(a(this.a,this.b,.011),a(this.b,this.c,.05),a(this.c,this.d,.035)):a(this.a,this.c,.055),this.film.uniforms.g1.value=r.fine?this.b.texture:this.a.texture,this.film.uniforms.g2.value=r.fine?this.d.texture:this.c.texture;let o=this.film.uniforms;o.focus.value=tf.focus,o.seed.value=t*13%5,o.fx.value.set(tf.hurt,tf.flash,tf.dim,tf.slow),o.fx2.value.set(tf.punch,0);{let e=rf,t=e.t/e.dur,n=e.p.clone().project(Vd);o.asp.value=Vd.aspect,o.wv.value.set((n.x+1)/2,(n.y+1)/2,e.size*(1-(1-Math.min(1,t))**2.4),t<1&&n.z<1?e.k*(1-t)**1.6:0)}this.go(r.fine?this.film:this.lite,null)}},uf={x:()=>0,slope:()=>0,deck:()=>0},df=e=>{uf=e},ff=e=>uf.x(e),pf=e=>Math.atan(uf.slope(e)),mf=e=>uf.deck(e),hf=(e,t,n,r=K())=>{let i=pf(n);return r.set(ff(n)+e*Math.cos(i),t,n-e*Math.sin(i))};function gf(e,t=0,n=0){let r=new I;return hf(t,n,e,r.position),r.rotation.y=pf(e),r}var _f={あ:[`a`],い:[`i`],う:[`u`,`wu`],え:[`e`],お:[`o`],か:[`ka`,`ca`],き:[`ki`],く:[`ku`,`cu`,`qu`],け:[`ke`],こ:[`ko`,`co`],さ:[`sa`],し:[`shi`,`si`,`ci`],す:[`su`],せ:[`se`,`ce`],そ:[`so`],た:[`ta`],ち:[`chi`,`ti`],つ:[`tsu`,`tu`],て:[`te`],と:[`to`],な:[`na`],に:[`ni`],ぬ:[`nu`],ね:[`ne`],の:[`no`],は:[`ha`],ひ:[`hi`],ふ:[`fu`,`hu`],へ:[`he`],ほ:[`ho`],ま:[`ma`],み:[`mi`],む:[`mu`],め:[`me`],も:[`mo`],や:[`ya`],ゆ:[`yu`],よ:[`yo`],ら:[`ra`],り:[`ri`],る:[`ru`],れ:[`re`],ろ:[`ro`],わ:[`wa`],を:[`wo`],が:[`ga`],ぎ:[`gi`],ぐ:[`gu`],げ:[`ge`],ご:[`go`],ざ:[`za`],じ:[`ji`,`zi`],ず:[`zu`],ぜ:[`ze`],ぞ:[`zo`],だ:[`da`],ぢ:[`di`,`ji`],づ:[`du`,`zu`],で:[`de`],ど:[`do`],ば:[`ba`],び:[`bi`],ぶ:[`bu`],べ:[`be`],ぼ:[`bo`],ぱ:[`pa`],ぴ:[`pi`],ぷ:[`pu`],ぺ:[`pe`],ぽ:[`po`],ぁ:[`xa`,`la`],ぃ:[`xi`,`li`],ぅ:[`xu`,`lu`],ぇ:[`xe`,`le`],ぉ:[`xo`,`lo`],ゃ:[`xya`,`lya`],ゅ:[`xyu`,`lyu`],ょ:[`xyo`,`lyo`],っ:[`xtu`,`ltu`,`xtsu`,`ltsu`],ー:[`-`],"、":[`,`],"。":[`.`]},vf={},yf=(e,t)=>{for(let[n,r]of[[`ゃ`,`a`],[`ゅ`,`u`],[`ょ`,`o`]])vf[e+n]=t.map(e=>e+r)};yf(`き`,[`ky`]),yf(`ぎ`,[`gy`]),yf(`し`,[`sh`,`sy`]),yf(`じ`,[`j`,`zy`,`jy`]),yf(`ち`,[`ch`,`ty`,`cy`]),yf(`に`,[`ny`]),yf(`ひ`,[`hy`]),yf(`び`,[`by`]),yf(`ぴ`,[`py`]),yf(`み`,[`my`]),yf(`り`,[`ry`]),Object.assign(vf,{ふぁ:[`fa`],ふぃ:[`fi`],ふぇ:[`fe`],ふぉ:[`fo`],てぃ:[`thi`],でぃ:[`dhi`],しぇ:[`she`,`sye`],じぇ:[`je`,`zye`],ちぇ:[`che`,`tye`],うぃ:[`wi`],うぇ:[`we`]});var bf=new Map;function xf(e,t){let n=[],r=e.slice(t,t+2),i=e[t];if(/[a-z]/.test(i))return[{key:i,roma:i,len:1}];if(i===`ん`){let r=e[t+1];return r&&`あいうえおやゆよなにぬねのん`.includes(r)||n.push({key:`ん`,roma:`n`,len:1,soloN:!0}),n.push({key:`ん`,roma:`nn`,len:1},{key:`ん`,roma:`xn`,len:1}),n}if(i===`っ`&&t+1<e.length)for(let r of xf(e,t+1)){let e=r.roma[0];`aiueon-xl`.includes(e)||(n.push({key:r.key,roma:e+r.roma,len:r.len+1}),r.roma.startsWith(`ch`)&&n.push({key:r.key,roma:`t`+r.roma,len:r.len+1}))}if(vf[r])for(let e of vf[r])n.push({key:r,roma:e,len:2});for(let e of _f[i]??[])n.push({key:i,roma:e,len:1});return n}function Sf(e,t){let n=xf(e,t),r=n.length?bf.get(n[0].key):void 0;if(!r)return n;let i=e=>e.key===n[0].key&&e.roma.endsWith(r);return[...n.filter(i),...n.filter(e=>!i(e))]}var Cf=class{text;kana;typed=``;misses=0;states;constructor(e,t){this.text=e,this.kana=t;for(let e of t)if(e!==`ん`&&!_f[e]&&!/[a-z]/.test(e))throw Error(`打てない文字: ${e} (${t})`);this.states=this.expand({pos:0,next:0,rest:``,soloN:!1,picks:[]})}expand(e){return e.rest||e.next>=this.kana.length?[e]:Sf(this.kana,e.next).filter(t=>!(e.soloN&&`aiueoyn`.includes(t.roma[0]))).map(t=>({pos:e.next,next:e.next+t.len,rest:t.roma,soloN:!!t.soloN,picks:[...e.picks,[t.key,t.roma]]}))}get done(){return this.typed.length>0&&this.states.some(e=>!e.rest&&e.next>=this.kana.length)}get heads(){return new Set(this.states.map(e=>e.rest[0]))}accepts(e){return this.states.some(t=>t.rest[0]===e)}press(e){let t=this.states.filter(t=>t.rest[0]===e);if(!t.length)return this.misses++,!1;if(this.typed+=e,this.states=t.flatMap(e=>{let t=e.rest.slice(1);return this.expand({...e,rest:t})}),this.done){let e=this.states.find(e=>!e.rest);for(let[t,n]of e.picks)t!==`ん`&&bf.set(t,n)}return!0}reset(){this.typed=``,this.states=this.expand({pos:0,next:0,rest:``,soloN:!1,picks:[]})}get remain(){let e=this.states[0],t=``;for(let n=0;n<99&&(t+=e.rest,!(e.next>=this.kana.length));n++)e=this.expand({...e,rest:``})[0];return t}get length(){return this.typed.length+this.remain.length}get progress(){return this.done?1:this.typed.length/this.length}},wf=e=>new Cf(e,e).length,Tf=[[`火`,`ひ`],[`目`,`め`],[`手`,`て`],[`夜`,`よ`],[`輪`,`わ`],[`戸`,`と`],[`絵`,`え`],[`矢`,`や`],[`実`,`み`],[`根`,`ね`],[`田`,`た`],[`葉`,`は`],[`句`,`く`],[`酢`,`す`],[`野`,`の`],[`痣`,`あざ`],[`碁`,`ご`],[`湯`,`ゆ`],[`場`,`ば`],[`蚊`,`か`],[`井`,`い`],[`鵜`,`う`],[`緒`,`お`],[`麩`,`ふ`]],Ef=[[`鈴`,`すず`],[`笛`,`ふえ`],[`太鼓`,`たいこ`],[`花火`,`はなび`],[`お面`,`おめん`],[`浴衣`,`ゆかた`],[`金魚`,`きんぎょ`],[`鳥居`,`とりい`],[`狐`,`きつね`],[`狸`,`たぬき`],[`月夜`,`つきよ`],[`蛍`,`ほたる`],[`団子`,`だんご`],[`神輿`,`みこし`],[`屋台`,`やたい`],[`提灯`,`ちょうちん`],[`闇夜`,`やみよ`],[`影`,`かげ`],[`鬼`,`おに`],[`河童`,`かっぱ`],[`天狗`,`てんぐ`],[`下駄`,`げた`],[`扇子`,`せんす`],[`風鈴`,`ふうりん`],[`番傘`,`ばんがさ`],[`猫`,`ねこ`],[`石段`,`いしだん`],[`雷`,`かみなり`],[`夢`,`ゆめ`],[`祭`,`まつり`],[`法被`,`はっぴ`],[`独楽`,`こま`],[`凧`,`たこ`],[`鯛`,`たい`],[`綿飴`,`わたあめ`],[`団扇`,`うちわ`],[`御札`,`おふだ`],[`参道`,`さんどう`],[`瓢箪`,`ひょうたん`],[`浮世`,`うきよ`],[`社`,`やしろ`],[`囃子`,`はやし`]],Df=[[`りんご飴`,`りんごあめ`],[`盆踊り`,`ぼんおどり`],[`天の川`,`あまのがわ`],[`かき氷`,`かきごおり`],[`たこ焼き`,`たこやき`],[`お化け`,`おばけ`],[`肝試し`,`きもだめし`],[`蝉時雨`,`せみしぐれ`],[`夕涼み`,`ゆうすずみ`],[`線香花火`,`せんこうはなび`],[`水風船`,`みずふうせん`],[`招き猫`,`まねきねこ`],[`灯籠流し`,`とうろうながし`],[`神隠し`,`かみかくし`],[`丑三つ時`,`うしみつどき`],[`鬼ごっこ`,`おにごっこ`],[`一つ目`,`ひとつめ`],[`狐の嫁入り`,`きつねのよめいり`],[`雪女`,`ゆきおんな`],[`座敷童`,`ざしきわらし`],[`唐傘`,`からかさ`],[`焼きそば`,`やきそば`],[`ひょっとこ`,`ひょっとこ`],[`射的`,`しゃてき`],[`綿菓子`,`わたがし`],[`魔除け`,`まよけ`],[`夜更かし`,`よふかし`],[`鼻緒`,`はなお`],[`夏の夜`,`なつのよる`],[`太鼓橋`,`たいこばし`],[`祭囃子`,`まつりばやし`],[`いか焼き`,`いかやき`],[`宵宮`,`よいみや`],[`迷子札`,`まいごふだ`],[`賽銭箱`,`さいせんばこ`],[`ろくろ首`,`ろくろくび`],[`御神籤`,`おみくじ`],[`二度見`,`にどみ`],[`ぬりかべ`,`ぬりかべ`],[`砂かけ`,`すなかけ`]],Of=[[`金魚すくい`,`きんぎょすくい`],[`百鬼夜行`,`ひゃっきやこう`],[`神出鬼没`,`しんしゅつきぼつ`],[`電光石火`,`でんこうせっか`],[`一撃必殺`,`いちげきひっさつ`],[`魑魅魍魎`,`ちみもうりょう`],[`鬼の目にも涙`,`おにのめにもなみだ`],[`狐につままれる`,`きつねにつままれる`],[`夏祭りの夜`,`なつまつりのよる`],[`闇夜の鉄砲`,`やみよのてっぽう`],[`化けの皮`,`ばけのかわ`],[`猫に小判`,`ねこにこばん`],[`花より団子`,`はなよりだんご`],[`虎の威を借る`,`とらのいをかる`],[`月夜の提灯`,`つきよのちょうちん`],[`猿も木から`,`さるもきから`],[`目にも留まらぬ`,`めにもとまらぬ`],[`鉄砲玉`,`てっぽうだま`],[`渡りに船`,`わたりにふね`],[`火に油`,`ひにあぶら`]],kf=[[`足元を見る`,`あしもとをみる`],[`揚げ足を取る`,`あげあしをとる`],[`二の足を踏む`,`にのあしをふむ`]],Af=[[`足並みが乱れる`,`あしなみがみだれる`],[`手も足も出ない`,`てもあしもでない`],[`足が棒になる`,`あしがぼうになる`],[`三上山を七巻き半`,`みかみやまをななまきはん`],[`虫の息`,`むしのいき`],[`一寸の虫にも五分の魂`,`いっすんのむしにもごぶのたましい`]],jf=[`福よ来い`,`ふくよこい`],Mf=[`もう一丁`,`もういっちょう`];[...Tf,...Ef,...Df,...Of,...kf,...Af];var Nf={tiny:Tf,short:Ef,mid:Df,long:Of},Pf={tiny:`tiny`,short:`mid`,mid:`long`,long:`long`},Ff={tiny:`tiny`,short:`short`,mid:`short`,long:`mid`},If=class{prefer=``;recent=[];rand;shift;maxStrokes;pool;constructor(e,t,n,r=Nf){this.rand=e,this.shift=t,this.maxStrokes=n,this.pool=r}draw(e,t){let n=this.shift>0?Pf[e]:this.shift<0?Ff[e]:e,r=new Set(t.flatMap(e=>[...new Cf(e.text,e.kana).heads])),i=e=>[...new Cf(e[0],e[1]).heads].every(e=>!r.has(e)),a=this.pool[n].filter(e=>wf(e[1])<=this.maxStrokes&&i(e)),o=a.filter(e=>!this.recent.includes(e[0])),s=this.prefer&&this.rand()<.4?o.filter(e=>new Cf(e[0],e[1]).remain.includes(this.prefer)):[],c=s.length?s:o.length?o:a.length?a:this.pool.tiny.filter(i),l=c[Math.floor(this.rand()*c.length)]??this.pool.short[0];return this.recent.push(l[0]),this.recent.length>26&&this.recent.shift(),new Cf(l[0],l[1])}},Lf=`800 px "Shippori Mincho B1"`,Rf=e=>Lf.replace(`px`,`${e}px`),zf=e=>(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  float fc=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);totalEmissiveRadiance*=mix(vec3(.34,.2,.13),vec3(1.32,1.24,1.1),pow(fc,1.35))*(.72+.5*exp(-(vMapUv.y-.4)*(vMapUv.y-.4)*12.96));`)},e),Bf=class e{body;cap;list=[];o=new gn;constructor(t,n=[[`御`,`#f0a24c`,`#3a0d06`],[`祭`,`#cf3b1c`,`#1a0502`],[`響宮`,`#f3dfb4`,`#1c0b06`,`#b3200f`]]){let r=(e,t,n,r=``)=>Jd(1024,512,i=>{i.fillStyle=t,i.fillRect(0,0,1024,512);for(let e=0;e<1500;e++)i.fillStyle=q()<.5?`rgba(70,20,5,${q()*.07})`:`rgba(255,235,190,${q()*.07})`,i.beginPath(),i.ellipse(q()*1024,q()*512,5+q()*50,1+q()*5,q()*3,0,7),i.fill();i.fillStyle=n,i.font=Rf(250),i.textAlign=`center`,i.textBaseline=`middle`;for(let t of[256,768])if(!r)i.fillText(e,t,262);else{i.font=Rf(150),[...e].forEach((e,n)=>i.fillText(e,t,236+n*142)),i.fillStyle=r;for(let e=0;e<3;e++){let n=e*W/3;i.beginPath(),i.arc(t+Math.cos(n)*25,116+Math.sin(n)*25,19,0,7),i.fill(),i.lineWidth=13,i.strokeStyle=r,i.lineCap=`round`,i.beginPath(),i.arc(t,116,46,n-.1,n+1.5),i.stroke()}i.fillRect(t-256,74,128,9),i.fillRect(t+128,74,128,9)}for(let e=0;e<512;e+=23)i.fillStyle=`#2a0e0466`,i.fillRect(0,e,1024,3),i.fillStyle=`#fff2`,i.fillRect(0,e+8,1024,5);let a=i.createLinearGradient(0,0,0,512);a.addColorStop(0,`#120502d8`),a.addColorStop(.32,`#12050218`),a.addColorStop(.7,`#0000`),a.addColorStop(1,`#120502b0`),i.fillStyle=a,i.fillRect(0,0,1024,512)});this.body=n.map(([n,i,a,o])=>{let s=r(n,i,a,o);return new yi(e.shape(20,18),zf(new xo({map:s,emissiveMap:s,emissive:o?16767396:16763024,emissiveIntensity:o?1:1.3,roughness:.85})),t)});let i=[];for(let e of[-.41,.41]){let t=Yd([[0,-.03],[.14,-.03],[.15,0],[.14,.03],[0,.03]],20);t.translate(0,e-.9,0),i.push(t)}let a=$(.008,.008,.5,5);a.translate(0,-.24,0),i.push(a);for(let e=0;e<6;e++){let t=$(.007,.004,.26,4);t.translate(Math.cos(e)*.02,-1.46,Math.sin(e)*.02),i.push(t)}this.cap=new yi(jd(i),X(1707018,.45),t);for(let e of[...this.body,this.cap])e.frustumCulled=!1,e.count=0,e.instanceMatrix.setUsage(Je),Y.add(e);this.cap.castShadow=!0}static shape(e=44,t=28){let n=Yd(Array.from({length:e+1},(t,n)=>{let r=n/e;return[.13+.15*Math.sin(Math.PI*r)**.5+(e>30?.006*Math.cos(n*2.8):0),(r-.5)*.78]}),t);return n.translate(0,-.9,0),n}add(e,t,n=q()<.4?2:+(q()<.45)){this.list.push({p:e,s:t,yaw:J(-.6,.6),k:n,ph:q()*9,vx:0,vz:0,ax:0,az:0})}owns(e){return e===this.cap||this.body.includes(e)}shock(e,t){for(let n of this.list){let r=n.p.distanceTo(e);if(r<22){let i=t*(1-r/22)/Math.max(1,r*.35);n.vx+=i*Math.sign(n.p.z-e.z||1)*-2.6,n.vz+=i*Math.sign(n.p.x-e.x||1)*2.6}}}update(e,t,n){let r=[0,0,0],i=0;for(let a of this.list){if(a.p.z>n+1.5||a.p.z<n-105)continue;a.vx+=(-a.ax*13-a.vx*.9)*e,a.vz+=(-a.az*13-a.vz*.9)*e,a.ax+=a.vx*e,a.az+=a.vz*e;let o=this.o;o.position.copy(a.p),o.scale.setScalar(a.s),o.rotation.set(a.ax+.035*Math.sin(t*1.1+a.ph),a.yaw,a.az+.05*Math.sin(t*1.4+a.ph*2)),o.updateMatrix(),this.body[a.k].setMatrixAt(r[a.k]++,o.matrix),a.p.z>n-55&&this.cap.setMatrixAt(i++,o.matrix)}this.body.forEach((e,t)=>e.count=r[t]),this.cap.count=i;for(let e of[...this.body,this.cap])e.instanceMatrix.needsUpdate=!0}};function Vf(e){for(let t of e)t.removeFromParent(),t.traverse(e=>{let t=e;t.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),e.isLight&&e.dispose();for(let e of[t.material??[]].flat()){for(let t of Object.values(e))t?.isTexture&&t.dispose();for(let t of Object.values(e.uniforms??{}))t.value?.isTexture&&t.value.dispose();e.dispose()}})}function Hf(e,t,n,r,i=0){let a=new z(1,1,6,Math.ceil((e-t)/1.5)),o=a.attributes.position,s=a.attributes.uv;for(let r=0;r<o.count;r++){let a=o.getX(r)*n,c=H(t,e,o.getY(r)+.5),l=hf(-a,i,c);o.setXYZ(r,l.x,l.y,l.z),s.setXY(r,a/3.4,c/3.4)}if(a.computeVertexNormals(),a.attributes.normal.getY(0)<0){let e=a.index;for(let t=0;t<e.count;t+=3){let n=e.getX(t);e.setX(t,e.getX(t+1)),e.setX(t+1,n)}a.computeVertexNormals()}let c=Z(a,r);return c.castShadow=!1,c}function Uf(e,t,n,r){let i=Jd(512,256,e=>{for(let t=0;t<90;t++){let t=q()*512,n=128+(q()-.5)*130,r=30+q()*70,i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`#ffffff0c`),i.addColorStop(1,`#fff0`),e.fillStyle=i,e.fillRect(0,0,512,256)}e.globalCompositeOperation=`destination-in`;let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#0000`),t.addColorStop(.5,`#000`),t.addColorStop(.72,`#0000`),e.fillStyle=t,e.fillRect(0,0,512,256);let n=e.createLinearGradient(0,0,512,0);n.addColorStop(0,`#0000`),n.addColorStop(.3,`#000`),n.addColorStop(.7,`#000`),n.addColorStop(1,`#0000`),e.fillStyle=n,e.fillRect(0,0,512,256)}),a=Array.from({length:e},(e,a)=>{let o=-14-a*13,s=Z(new z(J(44,66),J(6,11)),new Yr({map:i,transparent:!0,depthWrite:!1,fog:!1,color:new L(...t)}),[0,J(n,r),o]);return s.castShadow=s.receiveShadow=!1,{o:s,z:o,ph:q()*9}});return{owns:e=>a.some(t=>t.o===e),update(e,t){for(let n of a){let r=t-n.z;n.o.visible=r>5&&r<90,n.o.visible&&(n.o.position.x=ff(n.z)+2.5*Math.sin(e*.12+n.ph),n.o.material.opacity=.42*U(6,17,r))}}}}function Wf(e,t=300,n=9){let r=new Float32Array(t*3),i=new vr;for(let e=0;e<t;e++)r.set([J(-8,8),J(0,n),J(-32,2)],e*3);i.setAttribute(`position`,new ir(r,3));let a=new ki(i,new yo({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},z:{value:0},h:{value:900}},vertexShader:`uniform float t,z,h;varying float a;void main(){vec3 p=position;p.x+=sin(t*.5+p.y*3.)*.6;p.y=mod(p.y+t*(.12+.1*fract(p.x*7.)),${n.toFixed(1)});p.z=mod(p.z-z,34.)-32.;p.z+=z;vec4 m=viewMatrix*vec4(p.x+modelMatrix[3].x,p.y,p.z,1.);gl_Position=projectionMatrix*m;a=smoothstep(34.,20.,-m.z)*smoothstep(.8,3.,-m.z)*(.55+.45*sin(t*3.+position.x*9.));gl_PointSize=h*.05/max(1.,-m.z);}`,fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(${e})*smoothstep(.5,0.,r)*a,1.);}`}));return a.frustumCulled=!1,Y.add(a),{dust:a,update(e,t){a.position.x=ff(t-10);let n=a.material;n.uniforms.t.value=e,n.uniforms.z.value=t,n.uniforms.h.value=innerHeight}}}function Gf(e,t){e.sort((e,t)=>t.p.z-e.p.z);let n=Array.from({length:3},()=>{let e=new hs(t,0,11.5,1.6);return Y.add(e),e});return(t,r,i)=>{let a=e.map((e,t)=>({s:e,i:t,d:i-e.p.z})).filter(e=>e.d>-3&&e.d<24).sort((e,t)=>e.d-t.d).slice(0,3),o=new Set;for(let e of a){let i=e.i%3;for(;o.has(i);)i=(i+1)%3;o.add(i);let a=n[i];a.position.copy(e.s.p),a.intensity=Nd(a.intensity,8*e.s.k*(1-U(11,18,e.d))*U(-3,0,e.d)*(.93+.07*Math.sin(r*9+i*4)),9,t)}for(let e=0;e<3;e++)o.has(e)||(n[e].intensity=0)}}function Kf(e,t=135){let n=[];Y.updateMatrixWorld(!0);for(let t of Y.children)if(t!==Vd&&!t.isLight&&!e(t)){let e=new Bn().setFromObject(t);e.max.z-e.min.z<90&&n.push({o:t,z0:e.min.z,z1:e.max.z})}return e=>{for(let r of n)r.o.visible=r.z0<e+3&&r.z1>e-t}}async function qf(e,t,n,r=.85){await Wd();let i=t.map(e=>e.visible);t.forEach(e=>e.visible=!1);let a=new gc(256,{type:g}),o=new xs(.1,400,a);o.position.copy(hf(0,2.6,-14)),e.shadowMap.needsUpdate=!0,o.update(e,Y);let s=new sc(e);n?.dispose();let c=s.fromCubemap(a.texture);return Y.environment=c.texture,Y.environmentIntensity=r,s.dispose(),a.dispose(),t.forEach((e,t)=>e.visible=i[t]),c}var Jf=[-130,-158],Yf=-226,Xf=-270,Zf={x:e=>2.2*Math.sin(e*.02)+1.1*Math.sin(e*.045),slope:e=>.044*Math.cos(e*.02)+.0495*Math.cos(e*.045),deck:e=>e<Jf[0]&&e>Jf[1]?1.7*Math.sin(Math.PI*(e-Jf[0])/(Jf[1]-Jf[0])):0},Qf={value:new F(1,1,1)},$f=`uniform vec3 g,md;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
    vec3 sky(vec3 v){float e=max(v.y,0.);float s=max(0.,dot(v,g));vec2 q=v.xz/(e+.16);
    vec3 c=mix(vec3(.27,.36,.40),vec3(.028,.062,.105),smoothstep(0.,.62,e));c+=vec3(1.,.55,.26)*(pow(s,7.)*.24+pow(s,46.)*.32+pow(s,400.)*.5);
    float cl=smoothstep(.42,.8,fb(q*1.15+vec2(3.+t*.006,1.)));return md*mix(c,mix(vec3(.05,.085,.12),vec3(.95,.5,.3),pow(s,5.)*.75),cl*.62*smoothstep(.02,.2,e));}
`;function ep(){let t=new Set(Y.children);Bd(K(.03,.075,-1),[1,.56,.27],[1,.72,.46]),Y.fog.density=.0135,nf.draw=null,Y.add(new $o(9417928,1906706,.85));let n=new vs(16762771,4);Y.add(n,n.target),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-19,right:19,top:22,bottom:-14,near:5,far:100}),n.shadow.bias=-5e-4,n.shadow.normalBias=.035;let r=new si(new so(380,40,26),new yo({side:1,depthWrite:!1,uniforms:{g:{value:Rd},md:Qf,t:{value:0}},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;${$f}void main(){gl_FragColor=vec4(sky(normalize(d)),1.);}`}));r.frustumCulled=!1,r.renderOrder=-1,Y.add(r);let i=Kd(`cobblestone_large_01`,[1,1],{color:10134440}),a=Kd(`japanese_cedar_planks`,[1,1],{color:7035468}),o=Kd(`grey_roof_tiles_02`,[2,1],{color:5857898}),s=Kd(`damaged_plaster`,[1,.7],{color:9144960}),c=Kd(`hinoki_planks`,[1,1],{color:11680288}),l=Kd(`hinoki_planks`,[1,1],{color:7823435}),u=Kd(`japanese_cedar_bark`,[2,7],{color:11772559}),d=Kd(`forest_leaves_03`,[26,26],{color:6252118});u.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{float nv=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),kf=mix(1.,smoothstep(.1,.6,nv),smoothstep(8.,20.,length(vViewPosition)));reflectedLight.directDiffuse*=kf;reflectedLight.directSpecular*=kf;}`)};let f=[2375774,7154204,4016696].map(e=>Kd(`rough_linen`,[2,1],{side:2,color:e})),p=X(1052174,.32),m=X(13211466,.3,1),h=X(1840401,.8),g=X(2826265,.85),_=X(3884107,.6),v=X(789774,.9),y=Kd(`cobblestone_large_01`,[.6,.6],{color:8357507}),b=X(11111768,.95),x=X(15327952,.9,0,{side:2}),S=(e,t,n,r,i)=>Jd(512,256,a=>{a.fillStyle=i,a.fillRect(0,0,512,256);let o=a.createRadialGradient(e,t,10,e,t,330);o.addColorStop(0,n),o.addColorStop(.35,r),o.addColorStop(1,i),a.fillStyle=o,a.fillRect(0,0,512,256);for(let e=0;e<500;e++)a.fillStyle=`rgba(${q()<.5?`60,20,5`:`255,230,180`},${q()*.05})`,a.fillRect(q()*512,q()*256,4+q()*60,1+q()*3);a.fillStyle=`#2a1206`;for(let e=0;e<=512;e+=64)a.fillRect(e-2,0,e%128?3:7,256);for(let e=0;e<=256;e+=51)a.fillRect(0,e-1,512,3)}),C=new Yr({color:new L(1.15,1,.86),map:S(210,170,`#ffe9b8`,`#f0a350`,`#7a3414`)}),w=new Yr({color:new L(.62,.5,.42),map:S(360,190,`#ffd490`,`#c06a2a`,`#38160a`)}),T=X(16777215,.92,0,{side:2,map:Jd(256,512,e=>{for(let t=0;t<512;t+=5){let n=q();e.fillStyle=`rgb(${92+n*60},${70+n*46},${40+n*26})`,e.fillRect(0,t,256,4),e.fillStyle=`#1a0f08`,e.fillRect(0,t+4,256,1.5)}e.fillStyle=`#241810`;for(let t of[28,92,164,228])e.fillRect(t,0,3,512);e.fillStyle=`#3d1f18`,e.fillRect(0,0,256,16),e.fillRect(0,498,256,14)})});i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      float pd=smoothstep(.46,.62,.5+.25*sin(vMapUv.x*2.1+sin(vMapUv.y*1.3)*1.7)+.25*sin(vMapUv.y*2.7+vMapUv.x*1.9));roughnessFactor=mix(roughnessFactor*.62,.07,pd);diffuseColor.rgb*=mix(.8,.36,pd);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,pd*.88));`)},Hf(16,Jf[0],10.6,i),Hf(Jf[1],-230,5.6,i,.03),Hf(-230,-264,20,i,.02);let E=Z(new z(220,150),X(1382938,1),[0,-.05,Jf[0]+75],[-G,0,0]),D=Z(new z(220,170),d,[0,-.03,Jf[1]-85],[-G,0,0]);E.castShadow=D.castShadow=!1;let ee=new Bf(420),te=[],ne=(e,t=1)=>te.push({p:e,k:t}),re=new Yr({color:new L(1.5,1.25,.95),map:Jd(128,192,e=>{let t=e.createRadialGradient(64,130,6,64,118,120);t.addColorStop(0,`#fff3cc`),t.addColorStop(.35,`#ffc673`),t.addColorStop(1,`#8a3f18`),e.fillStyle=t,e.fillRect(0,0,128,192),e.fillStyle=`#3a0d06`,e.font=Rf(58),e.textAlign=`center`,e.fillText(`御`,64,70),e.fillText(`燈`,64,136)})}),O=[`草履`,`茶`,`筆墨`,`飴`,`扇`].map(e=>X(16777215,.7,0,{map:Jd(160,346,t=>{t.fillStyle=`#3a2417`,t.fillRect(0,0,160,346);for(let e=0;e<90;e++)t.fillStyle=`rgba(${q()<.5?`12,6,3`:`120,84,52`},${q()*.3})`,t.fillRect(q()*160,0,1+q()*3,346);t.strokeStyle=`#b08a4a`,t.lineWidth=5,t.strokeRect(9,9,142,328),t.fillStyle=`#e4cf9c`,t.textAlign=`center`,t.textBaseline=`middle`;let n=[...e],r=n.length>1?112:128;t.font=Rf(r),n.forEach((e,i)=>t.fillText(e,80,176+(i-(n.length-1)/2)*r*1.12))})})),ie=Jd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.3,`#ffffff8c`),t.addColorStop(.65,`#ffffff24`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,128,128)}),k=[[1,.42,.12],[.95,.2,.06],[1,.62,.3]].map(([e,t,n])=>new Yr({map:ie,color:new L(e,t,n).multiplyScalar(.3),transparent:!0,blending:2,depthWrite:!1,fog:!1})),ae=new I;for(let e=0;e<23;e++){let t=11-e*6.1;for(let n of[-1,1]){let r=5.95,i=J(2.7,3.1),c=J(1.9,2.8),l=(e*7+(n>0?3:0))%5<3,u=gf(t,n*(5.35+J(-.12,.25))),d=new I;d.rotation.y=-n*G,u.add(d),ae.add(u),Z(Q(r,i+c,.3),s,[0,(i+c)/2,-.35],[0,0,0],d),Z(Q(r,.75,.12),a,[0,.37,-.12],[0,0,0],d);for(let e of[-5.95/2,-5.95/6,r/6,r/2])Z(Q(.17,i+c,.2),a,[e,(i+c)/2,-.12],[0,0,0],d);Z(Q(r,.2,.24),a,[0,i-.35,-.1],[0,0,0],d),Z(Q(r,.16,.22),a,[0,i+c-.1,-.1],[0,0,0],d),Z(Q(r,.46,.3),a,[0,i+c+.2,-.3],[0,0,0],d),Z(Q(r,.13,.2),h,[0,i+c+.22,-.12],[0,0,0],d),Z(Q(6.05,.16,.3),_,[0,i+c+.3+.54,-1.02],[0,0,0],d),Z(new z(r*.96,i-1.1),l?C:v,[0,.75+(i-1.1)/2,-.17],[0,0,0],d).castShadow=!1;for(let e=0;e<40;e++)Z(new Ii(.05,i-1.05,.05),h,[-2.855+e*.146,.75+(i-1.05)/2,-.06],[0,0,0],d).castShadow=!1;for(let e=0;e<26;e++)Z(new Ii(.065,c*.5,.05),h,[-2.775+e*.222,i+c*.5,-.1],[0,0,0],d).castShadow=!1;for(let[e,t,n,r]of[[i+.02,1.5,.34,.42],[i+c+.3,2.3,.44,0]]){let i=new z(6.07,t,40,4),a=i.attributes.position;for(let e=0;e<a.count;e++)a.setZ(e,.035*Math.abs(Math.sin(a.getX(e)*Math.PI/.3))-.06*Math.cos(a.getY(e)/t*Math.PI));i.computeVertexNormals(),Z(i,o,[0,e,r],[-G+n,0,0],d);for(let i=0;i<21;i++){let a=-5.95/2+i*.295;Z($(.07,.07,t,7,!0),_,[a,e+.045,r],[G+n,0,0],d).castShadow=!1,Z($(.078,.078,.07,12),_,[a,e-Math.sin(n)*t*.5+.045,r+Math.cos(n)*t*.5],[G+n,0,0],d).castShadow=!1}Z(new Ii(6.05,.07,.07),_,[0,e-Math.sin(n)*t*.5-.005,r+Math.cos(n)*t*.5-.02],[n,0,0],d).castShadow=!1;for(let i=0;i<12;i++)Z(new Ii(.07,.09,t*.92),g,[-2.775+i*.5,e-.12,r],[n,0,0],d).castShadow=!1}if(e%2==(n>0?0:1))for(let t=0;t<4;t++){let n=J(.75,1.25),r=new z(.6,n,10,10),a=r.attributes.position;for(let r=0;r<a.count;r++){let i=a.getX(r),o=a.getY(r),s=.5-o/n;a.setXYZ(r,i+.03*Math.sin(o*6+t),o-(s>.98?.14*Ld(i*9+t*5,e,3):0),.05*Math.sin(i*11+t*2)*s+.13*s*s)}r.computeVertexNormals(),Z(r,f[e%3],[-1+t*.63,i-.45-n/2,.12],[0,0,0],d)}{let t=(e*5+(n>0?2:0))%7;if(t<3&&(Z(new z(r*.94,c*.5),t?w:C,[0,i+c*.5,-.17],[0,0,0],d).castShadow=!1),t>1)for(let e of t%2?[-1,1]:[0]){let t=c*J(.42,.72);Z(new z(r/3-.2,t),T,[e*r/3,i+c*.84-t/2,.06],[-.05,0,0],d),Z($(.03,.03,r/3-.16,8),h,[e*r/3,i+c*.84-t,.075],[0,0,G],d)}}if((e+ +(n>0))%3==0){let e=J(-1.9,1.9);Z(new Ii(.3,.52,.3),re,[e,.42,.62],[0,.2,0],d).castShadow=!1;for(let t of[.13,.7])Z(Q(.38,.06,.38,.01),h,[e,t,.62],[0,.2,0],d);for(let t=0;t<4;t++)Z(new Ii(.03,.72,.03),h,[e+(t&1?.16:-.16),.38,.62+(t&2?.16:-.16)],[0,0,0],d)}if((e*3+ +(n>0))%4==0&&e){let t=new I;t.position.set(J(-2,2),i+.95,.62),t.rotation.y=G,d.add(t),Z(Q(.62,1.25,.07,.015),a,[0,0,0],[0,0,0],t);for(let r of[0,Math.PI])Z(new z(.54,1.17),O[(e+(n>0?2:0))%O.length],[0,0,r?-.04:.04],[0,r,0],t).castShadow=!1;Z(Q(.8,.07,.16,.01),_,[0,.66,0],[0,0,0],t)}if(q()<.62){let e=J(-1.6,1.6),r=q()<.4?2:+(q()<.45);ee.add(hf(n*4.35,i+.15,t+e),J(.8,1.05),r),Z(new z(3.4,3.2),k[r],[n*e,i-.75,.03],[0,0,0],d).castShadow=!1,Z(new z(2.6,2.6),k[r],[n*e,.05,1.3],[-G,0,0],d).castShadow=!1}}e%1==0&&ne(hf((e%2?1:-1)*3.7,2.2,t)),(e%4==3||e===22)&&(Y.add(Zd(ae)),ae=new I)}let A=(e,t,n,r,i=.66)=>{let a=hf(-t,n,e+1),o=hf(t,n+.3,e-1),s=hf(0,n-.6,e),c=new Xi([a,a.clone().lerp(s,.55).add(K(0,-.12,0)),s,o.clone().lerp(s,.55).add(K(0,-.12,0)),o]);Z(new lo(c,30,.018,5),p).receiveShadow=!1;for(let e of r)ee.add(c.getPoint(e),i)};for(let e=0;e<14;e++)A(-5.5-e*8.7,4.6,5.3,e%2?[.1,.23,.77,.9]:[.1,.22,.36,.64,.79,.91]);{let e=new I,t=[[`響宮大祭`,`#a32a1c`,`#f3e6c6`],[`奉納`,`#e6dcc2`,`#1c1411`],[`宵宮`,`#213c5c`,`#f0e4c8`]].map(([e,t,n])=>X(16777215,.9,0,{side:2,map:Jd(150,760,r=>{r.fillStyle=t,r.fillRect(0,0,150,760);for(let e=0;e<260;e++)r.fillStyle=`rgba(0,0,0,${q()*.05})`,r.fillRect(q()*150,0,1+q()*2,760);r.fillStyle=n,r.textAlign=`center`,r.textBaseline=`middle`;let i=[...e].length,a=Math.min(128,660/i);r.font=Rf(a),[...e].forEach((e,t)=>r.fillText(e,75,390+(t-(i-1)/2)*a*1.1))})}));for(let n=0;n<13;n++){let r=n%2?1:-1,i=gf(-7-n*9.3,r*4.05);i.rotation.y+=-r*.3,Z($(.028,.035,4.9,8),h,[0,2.45,0],[0,0,0],i),Z($(.018,.018,.78,6),h,[-r*.34,4.72,0],[0,0,G],i);let a=new z(.68,3.4,6,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e),i=(o.getX(e)*-r+.34)/.68;o.setZ(e,.13*Math.sin(t*2.3+n*2+i*1.4)*i*(1.2-t/3.4))}a.computeVertexNormals(),Z(a,t[n%3],[-r*.38,2.98,0],[0,0,0],i),e.add(i)}Y.add(Zd(e))}{let e=new I,t=qd(16765066,3.2),n=X(16777215,.12,0,{vertexColors:!0}),r=[[`りんご飴`,`#b3261a`,`#fff1d6`],[`金魚すくい`,`#1f4f78`,`#f4efe0`],[`お面`,`#e9dcc0`,`#8f1d12`],[`綿菓子`,`#b3261a`,`#fff1d6`],[`射的`,`#24503c`,`#f4e6c4`]].map(([e,t,n])=>{let r=Jd(1024,200,r=>{r.fillStyle=t,r.fillRect(0,0,1024,200);for(let e=0;e<300;e++)r.fillStyle=`rgba(0,0,0,${q()*.06})`,r.fillRect(q()*1024,0,1+q()*5,200);r.fillStyle=n,r.textAlign=`center`,r.textBaseline=`middle`,r.font=Rf(138);let i=[...e],a=Math.min(190,900/i.length);i.forEach((e,t)=>r.fillText(e,512+(t-(i.length-1)/2)*a,96)),r.globalCompositeOperation=`destination-out`;for(let e=0;e<9;e++)r.beginPath(),r.ellipse(e*128,212,60,0,0,0,7),r.fill()});return X(16777215,.9,0,{side:2,map:r,emissiveMap:r,emissive:16754784,emissiveIntensity:.34})}),i=[9380632,9380632,13219212,9380632,2049588].map(e=>Kd(`rough_linen`,[2,1],{side:2,color:e})),o=(e,t)=>{let n=new L(t),r=[];for(let t=0;t<e.attributes.position.count;t++)r.push(n.r,n.g,n.b);return e.setAttribute(`color`,new R(r,3)),e};[-12.3,-30.6,-49.4,-67.8,-86.2,-104.8,-120.5].forEach((s,c)=>{let l=c%2?1:-1,u=gf(s,l*4.2),d=new I,f=c%5;d.rotation.y=-l*G,u.add(d),e.add(u);let p=2.7,m=1.15;for(let e of[-2.7/2,p/2])for(let t of[-1.15/2,m/2])Z(Q(.07,t>0?2.25:2.55,.07),a,[e,t>0?1.12:1.27,t],[0,0,0],d);Z(Q(2.8000000000000003,.07,m),a,[0,.82,0],[0,0,0],d),Z(new z(p,.74),r[f],[0,.44,.595],[0,0,0],d),Z(new z(p,1.7),i[f],[0,1.68,-1.15/2],[0,0,0],d);let g=new z(3,1.65,14,6),_=g.attributes.position;for(let e=0;e<_.count;e++)_.setZ(e,-.05*Math.sin((_.getX(e)/p*2+1)*G)+.02*Math.sin(_.getX(e)*9));g.computeVertexNormals(),Z(g,i[f],[0,2.42,.08],[-G+.22,0,0],d);let v=new z(3,.44,18,2),y=v.attributes.position;for(let e=0;e<y.count;e++)y.setZ(e,.03*Math.sin(y.getX(e)*7+c)*(.5-y.getY(e)/.44));v.computeVertexNormals(),Z(v,r[f],[0,2.06,.815],[0,0,0],d);for(let e of[-.85,0,.85])Z(new so(.055,12,9),t,[e,1.92,.18],[0,0,0],d).castShadow=!1,Z($(.006,.006,.34,4),h,[e,2.12,.18],[0,0,0],d);if(f===0||f===3)for(let e=0;e<14;e++){let t=-1.15+e%7*.38,r=e<7?.32:0;if(f){let n=new so(.17,12,9);n.scale(1,1.25,1),Z(o(n,e%3?16176860:14674674),X(16777215,1,0,{vertexColors:!0,emissive:16751200,emissiveIntensity:.16}),[t,1.16+(e<7?0:.2),r],[0,0,0],d)}else Z(o(new so(.095,16,12),11537414),n,[t,1.12+(e<7?0:.14),r],[0,0,0],d);Z($(.008,.008,.26,5),b,[t,.96+(e<7?0:.14),r],[0,0,0],d)}else if(f===1){Z(Q(2.4000000000000004,.2,.95,.02),X(2845844,.6),[0,.95,.02],[0,0,0],d),Z(new z(2.3000000000000003,.8499999999999999),X(1924216,.05,.2,{emissive:866892,emissiveIntensity:.5}),[0,1.056,.02],[-G,0,0],d);for(let e=0;e<26;e++){let t=new so(.036,8,6);t.scale(2.1,.7,1),Z(o(t,e%5?15742988:15919832),n,[J(-1.05,1.05),1.06,J(-.35,.4)],[0,q()*6,0],d).castShadow=!1}}else if(f===2)for(let e=0;e<15;e++){let t=new so(.15,16,12,0,Math.PI);t.scale(.86,1.1,.5),Z(o(t,[15985366,12066831,15985366,2504266,14723132][e%5]),n,[-1.08+e%5*.54,1.12+Math.floor(e/5)*.34,-.5+.02*e],[0,0,0],d);for(let t of[-.05,.05])Z(o(new so(.02,8,6),525315),n,[-1.08+e%5*.54+t,1.15+Math.floor(e/5)*.34,-.43+.02*e],[0,0,0],d).castShadow=!1}else for(let e=0;e<3;e++){Z(Q(2.5,.04,.2),a,[0,.98+e*.32,-.38+e*-.03],[0,0,0],d);for(let t=0;t<9;t++)Z(o(Q(.13,J(.13,.2),.09,.01),[11740698,14860906,3104650,15787728][(t+e)%4]),n,[-1.1+t*.275,1.09+e*.32,-.38-e*.03],[0,J(-.3,.3),0],d)}ne(hf(l*3.7,1.75,s),.9)}),Y.add(Zd(e))}let oe=Jd(256,256,e=>{let t=new Float32Array(65536),n=e.createImageData(256,256);for(let e=0;e<65536;e++)t[e]=Ld(e%256/256*8,Math.floor(e/256)/256*14,4,112);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(e,n)=>t[(n+256)%256*256+(e+256)%256],a=K((i(r-1,e)-i(r+1,e))*7,(i(r,e-1)-i(r,e+1))*7,1).normalize();n.data.set([(a.x+1)*127.5,(a.y+1)*127.5,(a.z+1)*127.5,255],(e*256+r)*4)}e.putImageData(n,0,0)},!1);oe.wrapS=oe.wrapT=e;let se=(Jf[0]+Jf[1])/2,ce={g:{value:Rd},md:Qf,t:{value:0},nm:{value:oe},fogColor:{value:new L},fogDensity:{value:0},glowDir:zd.glowDir,glowCol:zd.glowCol},le=Z(new z(240,Jf[0]-Jf[1]+2),new yo({fog:!0,transparent:!0,depthWrite:!1,uniforms:ce,vertexShader:`#include <fog_pars_vertex>
varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 mvPosition=viewMatrix*p;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec3 w;uniform sampler2D nm;${$f}
    #include <fog_pars_fragment>
    void main(){{vec3 v=w-cameraPosition;float d=length(v);v/=d;
    vec2 a=texture2D(nm,vec2(w.x*.035+t*.012,w.z*.11+t*.02)).xy-.5,b=texture2D(nm,vec2(w.x*.11-t*.02,w.z*.34+t*.034)).xy-.5,c=texture2D(nm,vec2(w.x*.4+t*.05,w.z*.9)).xy-.5;
    vec2 k=(a*.34+b*.24+c*.16*exp(-d*.05))/(1.+d*.02);vec3 m=normalize(vec3(k.x*.7,1.,k.y)),r=reflect(v,m);r.y=abs(r.y);
    float s=r.z<0.?(w.z+162.)/max(.02,-r.z):90.,h2=r.y*s,x=w.x+r.x*s,top=15.+9.*n(vec2(x*.16,1.))+6.*n(vec2(x*.7,4.))*n(vec2(x*2.6,9.));
    vec3 tree=mix(vec3(.085,.135,.165),vec3(.018,.034,.04),smoothstep(0.,15.,h2));tree*=.75+.5*n(vec2(x*.5,h2*.12));
    vec3 q=mix(tree,sky(normalize(r)),smoothstep(top-1.,top+1.,h2));
    float f=.05+.95*pow(1.-clamp(dot(-v,m),0.,1.),4.);vec3 col=mix(vec3(.006,.016,.02),q,f);
    float bank=min(abs(w.z+158.),abs(w.z+130.));col+=vec3(.10,.13,.14)*smoothstep(.55,0.,bank+k.y*3.-.05*sin(w.x*3.+t))*.5;
    gl_FragColor=vec4(col,1.);}
    #include <fog_fragment>
    }`}),[0,-1.7,se],[-G,0,0]);le.renderOrder=-1,le.receiveShadow=!1,le.castShadow=!1;{let e=new I;for(let t of Jf)for(let n=0;n<24;n++)Z(Q(9.9,2.4,1.2,.05),y,[-115+n*10,-1.23,t+(t===Jf[0]?.55:-.55)],[0,0,0],e);Y.add(Zd(e))}{let e=new I;for(let t=0;t<=58;t++){let n=H(Jf[0]+.6,Jf[1]-.6,t/58),r=mf(n),i=(mf(n-.1)-mf(n+.1))/.2,a=gf(n,0,r-.08);if(Z(Q(6.6,.12,.48,.02),l,[0,0,0],[Math.atan(i),0,0],a),e.add(a),t%6==0)for(let t of[-1,1]){let i=gf(n,t*3.15,r);Z($(.11,.12,1.5,18),c,[0,.55,0],[0,0,0],i),Z(Yd([[0,.34],[.03,.27],[.1,.16],[.1,.08],[.06,.05],[.12,.02],[.12,-.05]],22),m,[0,1.33,0],[0,0,0],i),Z($(.13,.13,.1,18),m,[0,.15,0],[0,0,0],i),Z($(.13,.13,3.4,14),h,[0,-1.9,0],[0,0,0],i),e.add(i)}}for(let t of[-1,1])for(let[n,r]of[[1.05,.07],[.6,.045]])Z(Xd(Array.from({length:30},(e,r)=>{let i=H(Jf[0]+.6,Jf[1]-.6,r/29);return hf(t*3.15,mf(i)+n,i)}),r,80,10),c,[0,0,0],[0,0,0],e);Y.add(Zd(e))}for(let e of[Jf[0]-3,se,Jf[1]+3])for(let t of[-1,1])ne(hf(t*3,mf(e)+1.6,e),.55);let ue=Jd(256,256,e=>{e.fillStyle=`#7a5a3c`,e.fillRect(0,0,256,256);let t=e.createRadialGradient(128,176,8,128,168,168);t.addColorStop(0,`#fff6d8`),t.addColorStop(.16,`#ffdf9c`),t.addColorStop(.45,`#e89a4c`),t.addColorStop(1,`#6d3a1c`),e.fillStyle=t,e.fillRect(0,0,256,256),e.fillStyle=`#5a1a0cb0`,e.font=Rf(96),e.textAlign=`center`,e.fillText(`灯`,128,116),e.fillStyle=`#2a1208`,e.fillRect(0,0,9,256),e.fillRect(247,0,9,256),e.fillRect(0,0,256,6)}),de=new yi((()=>{let e=new Ii(.4,.56,.4,1,1,1);e.translate(0,.3,0);let t=new Ii(.62,.05,.62),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,.01,.5);return jd([e,t])})(),new Yr({map:ue,color:new L(1.7,1.45,1.2)}),70),fe=Array.from({length:70},(e,t)=>({x:t<34?J(3.8,26)*(t%2?1:-1):J(-60,60),z:t<34?J(-154,-141):J(Jf[1]+2,Jf[0]-2),v:J(.25,.6),ph:q()*9,s:J(.75,1.15)})),j={t:{value:0}},pe=new yi(new z(1,1,1,24).translate(0,-.5,0),new yo({transparent:!0,depthWrite:!1,blending:2,uniforms:j,vertexShader:`uniform float t;varying vec2 q;varying float o,d;void main(){q=uv;vec4 c=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);o=c.x*3.+c.z*7.;vec4 m=viewMatrix*c;d=-m.z;float k=1.-uv.y;m.xy+=vec2(position.x*(.5+.55*k)+.13*k*sin(k*21.-t*3.1+o)+.05*sin(k*47.+t*5.+o),position.y*3.1);gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform float t;varying vec2 q;varying float o,d;void main(){float k=clamp(1.-q.y,0.,1.),x=abs(q.x-.5)*2.;float a=smoothstep(1.,.1,x)*pow(1.-k,1.7)*smoothstep(0.,.05,k);a*=mix(1.,.35+.65*smoothstep(-.3,.6,sin(k*k*60.+k*30.-t*4.+o)),smoothstep(.12,.4,k));gl_FragColor=vec4(vec3(1.,.5,.17)*a*.95*exp(-d*.022),1.);}`}),70);de.frustumCulled=pe.frustumCulled=!1,pe.renderOrder=1,Y.add(de,pe);let me=[];{let e=(e,t)=>{let n=Yd([[t*1.75,0],[t*1.3,.5],[t*1.08,1.5],[t,4],[t*.8,e*.55],[t*.34,e*.82],[.05,e]],20),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=Math.atan2(r.getZ(e),r.getX(e)),i=r.getY(e),a=1+.17*Math.sin(n*5+t*9)*Math.exp(-i*.42)+.045*Math.sin(n*9+i*.35)+.03*Math.sin(n*4+i*.9+t*5);r.setX(e,r.getX(e)*a),r.setZ(e,r.getZ(e)*a)}return n.computeVertexNormals(),n},t=new I,n=0;for(let r=Jf[1]-4;r>-223;r-=4.6){for(let i of[-1,1])for(let a=0;a<4;a++){let o=a?J(.45,.8):J(.75,1.15),s=i*(a?8+a*5+J(-2,2):J(4.6,5.6)+1.7*U(-190,-198,r)*(1-U(-214,-222,r))),c=gf(r+J(-1.4,1.4),s),l=J(20,28);if(me.push({p:c.position.clone(),h:l,k:a?.4:.31}),c.rotation.set(J(-.02,.02),q()*6,J(-.02,.02)),Z(e(l,o),u,[0,0,0],[0,0,0],c),!a&&n%3==0){for(let e=0;e<2;e++)Z(Xd(Array.from({length:73},(t,n)=>{let r=n/72*W,i=r*15+e*Math.PI,a=o*1.1+.03+.045*Math.cos(i);return K(Math.cos(r)*a,1.8+.045*Math.sin(i),Math.sin(r)*a)}),.052,150,6),b,[0,0,0],[0,0,0],c);for(let e=0;e<7;e++){let t=e/7*W,n=o*1.13+.08;for(let e=0;e<3;e++)Z(new z(.12,.17),x,[Math.cos(t)*n-Math.sin(t)*.045*(e%2?1:-1),1.62-e*.14,Math.sin(t)*n+Math.cos(t)*.045*(e%2?1:-1)],[0,G-t,0],c)}}t.add(c)}n++,n%3==0&&(Y.add(Zd(t)),t=new I)}Y.add(Zd(t))}let he=(e,t,n)=>{let r=gf(e,t);Z(Q(.8,.22,.8,.03),y,[0,.11,0],[0,0,0],r),Z(Yd([[.3,.2],[.17,.34],[.15,.9],[.2,.96],[.15,1.02],[.16,1.5],[.36,1.66],[.36,1.74],[0,1.74]],6),y,[0,0,0],[0,0,0],r);for(let e=0;e<4;e++)Z(Q(.09,.46,.09),y,[e&1?.2:-.2,1.97,e&2?.2:-.2],[0,0,0],r);Z(new Ii(.34,.4,.34),C,[0,1.96,0],[0,0,0],r).castShadow=!1,Z(Yd([[.6,2.2],[.56,2.28],[.3,2.42],[.12,2.55],[.15,2.66],[.08,2.8],[0,2.86]],6),y,[0,0,0],[0,0,0],r),n.add(r)};{let e=new I,t=0;for(let n=Jf[1]-6;n>-221;n-=7.6,t++){for(let t of[-1,1])he(n+t,t*3.5,e);ne(hf((t%2?1:-1)*3,2,n),1)}for(let t of[-1,1])for(let n of[-234,-243,-252])he(n,t*7,e);Y.add(Zd(e))}{let e=Jd(256,256,e=>{e.strokeStyle=`#5a7a4c`,e.lineCap=`round`;for(let t=0;t<13;t++){let n=-Math.PI/2+(t-6)*.2,r=105+q()*55;for(let t=0;t<26;t++){let i=t/26,a=128+Math.cos(n)*r*i,o=250+Math.sin(n)*r*i*1.5+90*i*i,s=17*(1-i)+2;e.lineWidth=3.4*(1-i)+1,e.globalAlpha=1,e.strokeStyle=q()<.4?`#3f5c39`:`#64854f`;for(let t of[-1,1])e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(n+t*1.15)*s,o+Math.sin(n+t*1.15)*s),e.stroke()}}}),t=new yi(new z(1.5,1.1).translate(0,.5,0),new Co({map:e,alphaTest:.4,side:2,color:11452324}),420),n=new gn;for(let e=0;e<420;e++){let r=J(-256,Jf[1]-3);hf((q()<.5?-1:1)*(r<-226?J(10.5,18):3.6+q()**1.6*12),0,r,n.position),n.rotation.y=q()*6,n.scale.setScalar(J(.6,1.25)),n.updateMatrix(),t.setMatrixAt(e,n.matrix)}t.receiveShadow=!0,Y.add(t)}{let e=gf(Yf);for(let t of[-1,1])Z($(.48,.58,10,36),c,[t*4.7,5,0],[0,0,t*.028],e),Z($(.62,.66,1.3,36),p,[t*4.84,.65,0],[0,0,0],e),Z($(.6,.6,.12,36),m,[t*4.8,1.33,0],[0,0,0],e);Z(Q(11.6,.72,.5,.03),c,[0,7.7,0],[0,0,0],e);let t=(t,n,r,i,a,o)=>{let s=new Ii(t,n,r,50,1,1),c=s.attributes.position,l=s.attributes.uv;for(let e=0;e<c.count;e++){let n=c.getX(e);c.setY(e,c.getY(e)+i*(Math.abs(n)/(t/2))**2.4),l.setXY(e,c.getY(e)*.6,n*.6)}s.computeVertexNormals(),Z(s,o,[0,a,0],[0,0,0],e)};t(15,.75,.85,.85,9.75,c),t(15.9,.34,1.25,.95,10.3,p),Z(Q(1.15,1.6,.16,.03),p,[0,8.75,.32],[-.12,0,0],e),Z(new z(.92,1.36),X(16777215,.45,.3,{map:Jd(256,378,e=>{e.fillStyle=`#20342f`,e.fillRect(0,0,256,378),e.strokeStyle=`#cfa050`,e.lineWidth=9,e.strokeRect(12,12,232,354),e.fillStyle=`#e2b665`,e.font=Rf(128),e.textAlign=`center`,e.fillText(`響`,128,168),e.fillText(`宮`,128,314)})}),[0,8.75,.41],[-.12,0,0],e);for(let t=0;t<3;t++)Z(Xd(Array.from({length:70},(e,n)=>{let r=n/69,i=.1+.16*Math.sin(Math.PI*r),a=r*46+t*W/3;return K(H(-4.5,4.5,r),7.2-Math.sin(Math.PI*r)+Math.cos(a)*i,.45+Math.sin(a)*i)}),.13,190,8),b,[0,0,0],[0,0,0],e);for(let t of[-2.7,-.9,.9,2.7]){let n=7-Math.sin(Math.PI*(t+4.5)/9);for(let r=0;r<4;r++)Z(new z(.3,.36),x,[t+(r%2?.14:-.02),n-.25-r*.27,.55+.02*r],[.1,.25,r%2?.25:-.25],e)}Y.add(Zd(e))}{let e=gf(Xf);for(let t=0;t<9;t++)Z(Q(13-t*.2,.3,.9,.03),y,[0,.15+t*.28,6.4-t*.55],[0,0,0],e);Z(Q(17,2.7,11,.05),y,[0,1.3,-3.6],[0,0,0],e);for(let t of[-6.6,-3.7,3.7,6.6])Z($(.3,.32,5,24),c,[t,5.1,.6],[0,0,0],e);Z(Q(15,.6,.5),c,[0,7.4,.6],[0,0,0],e),Z(new z(12.6,4.4),C,[0,4.9,-1.2],[0,0,0],e).castShadow=!1;for(let t=0;t<44;t++)Z(new Ii(.08,4.4,.08),h,[-6.3+t*.293,4.9,-1.1],[0,0,0],e);for(let t=0;t<5;t++)Z(new Ii(12.6,.08,.08),h,[0,3+t*.95,-1.08],[0,0,0],e);let t=new z(2,1,70,16),n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++){let t=n.getX(e),i=.5-n.getY(e);n.setXYZ(e,t*(9+2.6*i),13.4-5.7*i**.72+1.5*Math.abs(t)**3.2*i+.05*Math.abs(Math.sin(t*100)),-4+7.6*i),r.setXY(e,t*5,i*3)}t.computeVertexNormals();let i=o.clone();i.side=2,Z(t,i,[0,0,0],[0,0,0],e),Z(Q(19,.8,.9,.05),_,[0,13.5,-4],[0,0,0],e);for(let t of[-1,1])for(let n of[.55,-.55])Z(Q(.3,3.2,.3,.02),h,[t*8,14.6,-4],[n,0,0],e);for(let t=0;t<7;t++)Z($(.26,.26,2,14),m,[-5.4+t*1.8,14.05,-4],[G,0,0],e);Y.add(Zd(e))}{let e=new I;for(let t of[-1,1])for(let n=0;n<3;n++){let r=-232-n*8,i=gf(r,t*9.4);for(let e of[-3.2,0,3.2])Z(Q(.2,6,.2),a,[0,3,e],[0,0,0],i);for(let e=0;e<4;e++)Z(Q(.14,.14,6.9),a,[0,1.9+e*1.2,0],[0,0,0],i);Z(Q(1.1,.12,7.3),h,[0,6.1,0],[0,0,0],i),e.add(i),i.updateMatrixWorld(!0);for(let e=0;e<4;e++)for(let n=0;n<7;n++)ee.add(i.localToWorld(K(-t*.1,1.95+e*1.2,-2.85+n*.95)),.72,(n+e)%3?2:e%2);ne(hf(t*7.6,3.4,r),1.6)}Y.add(Zd(e))}let ge=[0,1,2].map(e=>Jd(512,1024,t=>{let n=t=>256+7*Math.sin(t*.006+e*2);t.strokeStyle=`#0c0f0d`,t.lineCap=`round`,t.fillStyle=`#0c0f0d`,t.beginPath();for(let e=20;e<=1024;e+=40)t.lineTo(n(e)-3-e*.018-14*U(930,1024,e),e);for(let e=1024;e>=20;e-=40)t.lineTo(n(e)+3+e*.018+14*U(930,1024,e),e);t.fill();let r=(e,n,r,i)=>{for(let a=0;a<r*2.1;a++){let a=q()*W,o=Math.sqrt(q())*r,s=e+Math.cos(a)*o,c=n+Math.sin(a)*o*.62,l=V(.5-Math.sin(a)*o/r*.6+J(-.2,.2)),u=-G+i*J(.1,1.25)+(s-e)/r*.7,d=J(5,12);t.strokeStyle=`rgb(${8+l*26},${15+l*38},${14+l*30})`,t.lineWidth=J(1.6,3.4),t.beginPath(),t.moveTo(s,c),t.lineTo(s+Math.cos(u)*d,c+Math.sin(u)*d),t.stroke()}};for(let e=0;e<16;e++)r(n(20)+J(-3,3)*(e/6),14+e*5,4+e*.7,q()<.5?-1:1);for(let i=0;i<74;i++){let a=(i+q())/74,o=60+a*850,s=.62+.38*Ld(a*9+e*5,i%2?2:8,3)*1.5,c=(14+190*a**.72*(1-.35*U(.72,1,a)))*s,l=i%2?1:-1,u=J(.05,.3);t.strokeStyle=`#0b0f0d`,t.lineWidth=2+a*3,t.beginPath(),t.moveTo(n(o),o-14),t.quadraticCurveTo(n(o)+l*c*.6,o-10,n(o)+l*c*.92,o+c*u),t.stroke();let d=2+Math.floor(c/17);for(let e=0;e<d;e++){let t=(e+.6)/d;r(n(o)+l*c*t,o-10+c*u*t*t+J(-5,5),H(17,9,t)*(.75+.5*a),l)}}})),_e=(e,t,n)=>{let r=new Co({map:e,alphaTest:.35,side:2,color:t,alphaToCoverage:!0}),i=new z(1,1),a=new Map,o=new gn;for(let e of n){let t=Math.floor(e.p.z/24);a.has(t)||a.set(t,[]),a.get(t).push(e)}for(let e of a.values()){e.sort((e,t)=>t.p.z-e.p.z);let t=new yi(i,r,e.length);e.forEach((e,n)=>{o.position.copy(e.p),o.rotation.y=e.ry,o.scale.set(e.w,e.h,1),o.updateMatrix(),t.setMatrixAt(n,o.matrix)}),t.computeBoundingSphere(),Y.add(t)}};ge.forEach(e=>_e(e,9414559,Array.from({length:100},()=>{let e=J(-330,-8);e<Jf[0]+5&&e>Jf[1]-3&&(e-=34);let t=J(15,27),n=(q()<.5?-1:1)*J(e<-226?13:9,34),r=hf(n,t*.47,e);return e<-274&&Math.abs(n)<16&&(r.x+=Math.sign(n)*12),{p:r,ry:J(-.3,.3),w:t*.46,h:t}}))),ge.forEach((e,t)=>_e(e,11847352,me.filter((e,n)=>n%3===t).flatMap((e,t)=>[0,1].map(n=>({p:e.p.clone().setY(e.h*.74),ry:(n?.72:-.72)+t%5*.1-.2,w:e.h*e.k*1.28,h:e.h*.78})))));let ve=Jd(1024,256,e=>{e.fillStyle=`#10201f`,e.beginPath(),e.moveTo(0,256);for(let t=0;t<=1024;t+=3)e.lineTo(t,60+150*Ld(t*.006+3,2,3)-60*Math.sin(t/1024*Math.PI)+5*q());e.lineTo(1024,256),e.fill()});for(let[e,t,n]of[[-120,-190,.6],[130,-200,-.6]]){let r=Z(new z(190,44),new Co({map:ve,transparent:!0,color:9414559}),[e,14,t],[0,n,0]);r.castShadow=r.receiveShadow=!1}let ye=Uf(20,[.5,.52,.52],.8,2.2),{dust:be,update:xe}=Wf(`2.4,1.15,.4`),Se=Gf(te,16747836),Ce=new gn,we=Kf(e=>e===r||e===be||e===de||e===pe||ye.owns(e)||ee.owns(e)),Te=Y.children.filter(e=>!t.has(e)),Ee=null;return{dispose(){Vf(Te),Ee?.dispose(),Y.environment=null},lamps:ee,shock:(e,t)=>ee.shock(e,t),update(e,t,i){we(i),ee.update(e,t,i),de.visible=pe.visible=i<-40&&i>-165,j.t.value=t,r.material.uniforms.t.value=t,Vd.getWorldPosition(r.position),Se(e,t,i);let a=hf(0,0,i-9);n.target.position.copy(a),n.position.copy(a).add(K(8,21,-42)),ce.t.value=t,i<-80&&i>-200&&(fe.forEach((e,n)=>{let r=(e.x+t*e.v+60)%120-60;Ce.position.set(r,-1.68+.03*Math.sin(t*1.7+e.ph),e.z),Ce.rotation.set(.05*Math.sin(t*1.3+e.ph),e.ph,.05*Math.cos(t+e.ph)),Ce.scale.setScalar(e.s),Ce.updateMatrix(),de.setMatrixAt(n,Ce.matrix),pe.setMatrixAt(n,Ce.matrix)}),de.instanceMatrix.needsUpdate=pe.instanceMatrix.needsUpdate=!0),ye.update(t,i),xe(t,i)},hue:()=>Qf.value.toArray(),mood(e,t,r){Qf.value.set(e,t,r),Y.fog.color.set(4152169).multiply(new L(e,t,r)),n.color.set(16762771).lerp(new L(e,t,r),.35),n.intensity=4*(e*.4+t*.4+r*.2)},async captureEnv(e,t){Ee=await qf(e,t,Ee)},floor:(e,t)=>t<Jf[0]&&t>Jf[1]?-99:0}}var tp=Math.PI*2,np=(e,t,n,r)=>{let i=Ld(e*5+31,n*5+t*3+r*3+17,5);return new L().setHSL(.02+.05*i,.5,H(.009,.034,i))},rp=(e,t,n)=>{let r=Ld(e*6+31,n*6+t*4+17,4);return new L().setHSL(.012+.022*r,.93,H(.07,.2,r))},ip=new L(.66,.15,.012),ap=new L(.02,.008,.005),op=new L(.3,.03,.008);function sp(e,t,n,r,i,a=28,o=12){let s=[],c=[],l=[],u=[];for(let u=0;u<=o;u++)for(let d=0;d<=a;d++){let f=d/a*2-1,p=u/o,m=f*1.62,h=1+.13*U(.55,1,p)+.06*(1-p)**3,g=.05*U(.86,1,p),_=Math.sin(m)*e*h,v=Math.cos(m)*t*h+g*t*2,y=(p-.5)*n*1.3-.1*n*Math.cos(m)*(1-p)+.16*n*Math.abs(f)**3*p;r?v-=.09*t*(Math.exp(-(((Math.abs(f)-.4)/.045)**2))+.5*Math.exp(-((f/.03)**2)))*U(0,.15,p)*(1-U(.85,.95,p)):(v*=-.6*(1+.1*Math.cos(f*9))*(.9+.1*U(0,.25,p)),_*=.84);let b=.012*(Ld(d*.6+i*9,u*.6,3)-.5);s.push(_+b,v+b,y),l.push(f,p);let x=r?np(_,v,y,i):new L().setHSL(.045,.75,(.05+.075*Ld(_*6+9,y*8+i*3,4))*(1-.72*Math.exp(-(((Math.abs(f)-.34)/.05)**2)))*(.35+.65*U(0,.16,p))*(1-.6*U(.6,1,Math.abs(f))));r&&x.lerp(new L(.5,.12,.014),Math.max(U(.93,1,p)*.75,U(.86,1,Math.abs(f)))*.9),c.push(x.r,x.g,x.b)}for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=e*(a+1)+t,r=n+1,i=n+a+1,o=i+1;u.push(n,i,r,r,i,o)}let d=new vr;return d.setAttribute(`position`,new R(s,3)),d.setAttribute(`color`,new R(c,3)),d.setAttribute(`uv`,new R(l,2)),d.setIndex(u),d.computeVertexNormals(),d}function cp(e,t,n,r,i=24,a=8){let o=new Xi(e),s=new lo(o,i,1,a),c=s.attributes.position,l=[];for(let e=0;e<=i;e++){let s=e/i,u=o.getPointAt(s),d=t(s);for(let t=0;t<=a;t++){let i=e*(a+1)+t;c.setXYZ(i,u.x+(c.getX(i)-u.x)*d,u.y+(c.getY(i)-u.y)*d,u.z+(c.getZ(i)-u.z)*d);let o=n.clone().lerp(r,U(.55,1,s));l.push(o.r,o.g,o.b)}}return s.setAttribute(`color`,new R(l,3)),s.computeVertexNormals(),s}var lp=e=>{let t=e.index?e.toNonIndexed():e.clone();return t.scale(-1,1,1),Qd(t)},up=(e,t)=>n=>{let r=1-.78*n**1.5;for(let t of e)r*=1+.42*Math.exp(-(((n-t)/.028)**2))-.16*Math.exp(-(((n-t-.05)/.03)**2));return t*r},dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp=new xo({color:1705218,emissive:16734740,emissiveIntensity:2.4,roughness:.1}),Sp=new Yr({transparent:!0,depthWrite:!1,fog:!1});function Cp(){let t=Jd(512,512,e=>{e.fillStyle=`#808080`,e.fillRect(0,0,512,512);for(let t=0;t<5200;t++)e.fillStyle=`rgba(0,0,0,${.15+q()*.4})`,e.beginPath(),e.arc(q()*512,q()*512,.5+q()**4*5,0,7),e.fill();e.strokeStyle=`#ffffff30`;for(let t=0;t<160;t++){let t=q()*512,n=q()*512;e.beginPath(),e.moveTo(t,n),e.lineTo(t+J(-30,30),n+J(10,60)),e.stroke()}},!1);t.wrapS=t.wrapT=e,t.repeat.set(2,1);let n={vertexColors:!0,side:2,bumpMap:t,bumpScale:2.2};dp=new So({...n,roughness:.34,clearcoat:1,clearcoatRoughness:.16}),mp=new So({...n,roughness:.42,clearcoat:.6,clearcoatRoughness:.3}),hp=new $d(sp(.86,.46,1,!0,1),dp,200),gp=new $d(sp(.86,.46,1,!1,1,20,6),mp,200);{let t=Array.from({length:34},()=>[q()*512,q()*256,q()]),n=(e,t)=>.5+.28*Math.sin(e/512*tp*2+1.7*Math.sin(t/256*tp))+.22*Math.sin(t/256*tp*2+e/512*tp*3),r=Array.from({length:131072},(e,n)=>{let r=n%512+5*Math.sin(n*.00137)+3*Math.sin(n%512*.19),i=Math.floor(n/512)+4*Math.sin(n%512*.11),a=1e9,o=1e9,s=0;for(let[e,n,c]of t){let t=Math.abs(r-e),l=Math.abs(i-n);t=Math.min(t,512-t),l=Math.min(l,256-l);let u=Math.hypot(t,l*1.25);u<a?(o=a,a=u,s=c):u<o&&(o=u)}return[o-a,s]}),i=e=>Jd(512,256,t=>{let i=t.createImageData(512,256),a=i.data;for(let t=0;t<131072;t++){let[i,o]=r[t],s=V(n(t%512,Math.floor(t/512))),c=t*4;if(e){let e=V(1-i/(2.5+7*s*s)),t=Math.exp(-i/(4+9*s))*s;a[c]=255*V(e*(.35+.65*s)+t*.3),a[c+1]=255*V(e*e*s*s*.5+t*.035),a[c+2]=255*e**4*s**4*.16}else{let e=.5+.35*o+.18*(q()-.5),t=1-.75*Math.exp(-i/3);a[c]=62*e*t,a[c+1]=27*e*t,a[c+2]=20*e*t}a[c+3]=255}t.putImageData(i,0,0)}),a=i(!1),o=i(!0);for(let t of[a,o])t.wrapS=t.wrapT=e;let s=X(16777215,.55,0,{map:a,emissiveMap:o,emissive:16777215,emissiveIntensity:1.9,side:2});fp=new $d(sp(.76,.39,.98,!0,5),s,60),pp=new $d(sp(.86,.46,1,!1,2,20,6),s,60)}let r=cp([K(-.26,-.03,0),K(.02,.02,0),K(.34,.2,0),K(.78,.42,.02),K(1.02,.42,.04),K(1.36,.02,.1),K(1.56,-.36,.17),K(1.78,-.96,.3),K(1.88,-1.22,.36)],up([.26,.43,.65,.83],.118),ip,ap,38),i=new so(.17,12,9);i.scale(1.15,.9,1),i.translate(-.02,0,0),i.setAttribute(`color`,new R(Array.from({length:i.attributes.position.count},()=>[.3,.05,.006]).flat(),3));let a=jd([r,i]);_p=new $d(a,dp,420),vp=new $d(lp(a),dp,420);let o=[],s=e=>{let t=e.index?e.toNonIndexed():e;o.push(t)};{let e=new so(1,48,32),t=e.attributes.position,n=[];for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=U(.1,-1,a);if(i*=i>0?.36-.1*o:.22,r*=1.02*(1-.24*o),a*=.98,i>.05){let e=U(.05,.22,i);i+=e*(.05*Math.exp(-(((Math.abs(r)-.42)/.13)**2))-.05*Math.exp(-((r/.05)**2))),i+=e*.02*Math.sin(a*24)*U(.2,.75,Math.abs(r))}t.setXYZ(e,r,i+.06,a-.55);let s=rp(r,i,a);s.lerp(new L(.02,.006,.004),.85*U(.25,.9,a)+.75*Math.exp(-((r/.03)**2))*U(0,.1,i)+.5*U(.05,-.1,i)),n.push(s.r,s.g,s.b)}e.setAttribute(`color`,new R(n,3)),e.computeVertexNormals(),s(e)}let c=e=>{s(e),o.push(lp(e))};c(cp([K(.3,-.24,-.9),K(.48,-.4,-1.32),K(.3,-.46,-1.6),K(.08,-.44,-1.62)],e=>.11*(1-e)**.6+.004,ip,ap,18,10)),c(cp([K(.36,.2,-1.25),K(.95,.72,-1.95),K(1.95,1.25,-2.15),K(3,1.35,-1.5),K(3.75,.95,-.7)],e=>.088*(1-.84*e)*(1+.2*Math.sin(e*190)),new L(.5,.055,.008),new L(.16,.02,.006),150,7)),yp=jd(o);let l=[];for(let e of[-1,1])for(let[t,n,r,i]of[[.55,.26,-1.13,.074],[.7,.21,-1,.058],[.67,.1,-1.12,.05],[.8,.09,-.95,.042]])l.push(new so(i,16,12).translate(e*t,n,r));bp=jd(l),Sp.map=Jd(256,256,e=>{let t=e.createRadialGradient(128,138,4,128,128,126);t.addColorStop(0,`#fff0c0`),t.addColorStop(.16,`#ffab3c`),t.addColorStop(.42,`#d23a08`),t.addColorStop(.72,`#3a0803`),t.addColorStop(1,`#0a0201`),e.fillStyle=t,e.beginPath(),e.arc(128,128,126,0,7),e.fill(),e.strokeStyle=`#1a0301a0`,e.lineWidth=5;for(let t=0;t<22;t++){let n=t/22*6.283;e.beginPath(),e.moveTo(128+Math.cos(n)*44,138+Math.sin(n)*44),e.lineTo(128+Math.cos(n)*126,128+Math.sin(n)*126),e.stroke()}}),Sp.color.setScalar(1.7);{let e=[],t=new L(.07,.012,.006);for(let t=0;t<20;t++){let n=t/20*6.283,r=Math.cos(n)*.42,i=-.34+Math.sin(n)*.24,a=t%2?.44:.62;e.push(cp([K(r*1.08,i-.02*Math.sign(i+.34),-1.12),K(r*.98,i,-1.25),K(r*a,-.34+(i+.34)*a,-1.32)],e=>.062*(1-e)**.8+.003,t%2?op:new L(.46,.2,.06),ap,8,7).toNonIndexed())}for(let t of[0,1])for(let[n,r]of[[0,.085],[.13,.07]]){let i=cp([K(.44+n,-.5,-.96),K(.5+n,-.66,-1.3),K(.3+n,-.7,-1.56),K(.12+n*1.4,-.62,-1.62)],up([.4,.72],r),ip,ap,18,8).toNonIndexed();e.push(t?lp(i):i)}let n=new co(.44,.075,10,36);n.scale(1.04,.62,1),n.translate(0,-.34,-1.14);let r=[];for(let e=0;e<n.attributes.position.count;e++)r.push(t.r,t.g,t.b);n.setAttribute(`color`,new R(r,3)),e.push(n.toNonIndexed()),Ep=jd(e)}wp=cp([K(0,0,0),K(.5,-.18,-.45),K(.54,-.34,-1.15),K(.1,-.44,-1.72),K(-.46,-.44,-1.88)],e=>.2*(1-e)**.5*(1+.22*Math.exp(-(((e-.36)/.05)**2)))+.004,op,ap,36,14),Tp=lp(wp),Dp.push(hp,gp,_p,vp,fp,pp)}var wp,Tp,Ep,Dp=[],Op=()=>{for(let e of Dp)e.begin()},kp=()=>{for(let e of Dp)e.end()},Ap=new Map,jp=(e,t)=>(Ap.has(e)||Ap.set(e,t()),Ap.get(e)),Mp=class e{P=[];U=[];step;constructor(e){this.step=e}static curve(t,n,r=.2){let i=new e(r),a=new Xi(t),o=new Xi(n);a.arcLengthDivisions=900;let s=Math.ceil(a.getLength()/r);for(let e=0;e<=s;e++)i.P.push(a.getPointAt(e/s)),i.U.push(o.getPoint(a.getUtoTmapping(e/s,0)).normalize());return i}get length(){return(this.P.length-1)*this.step}push(e,t){if(!this.P.length)this.P.push(e.clone()),this.U.push(t.clone());else for(let n=0;n<40;n++){let n=this.P[this.P.length-1],r=n.distanceTo(e);if(r<this.step)return;this.P.push(n.clone().lerp(e,this.step/r)),this.U.push(t.clone())}}at(e,t,n){let r=V(e/this.step,0,this.P.length-1),i=Math.min(this.P.length-2,Math.floor(r));i<0?(t.copy(this.P[0]),n.copy(this.U[0])):(t.lerpVectors(this.P[i],this.P[i+1],r-i),n.lerpVectors(this.U[i],this.U[i+1],r-i))}},Np=new Ht,Pp=new Ht,Fp=new Ht,Ip=K(),Lp=K(),Rp=K(),zp=K(),Bp=K(),Vp=K(),Hp=new Qt,Up=K();function Wp(e,t,n,r,i,a,o,s,c){let l=t?1:-1;Pp.makeRotationFromEuler(Hp.set(0,-a*l,o*l,`ZYX`)).scale(Up.set(s,s,s)).setPosition(n*l,r,i),Fp.multiplyMatrices(e,Pp),(t?_p:vp).add(Fp,c)}var Gp=class{head=new I;mouth=new gn;jaws=[];headMat;n;size;gap;track;s=0;alive;flash=0;gape=.2;walk=0;broken=new Set;visible=!0;last=0;bend=null;headLook=null;hq=new vt;first=!0;constructor(e,t,n,r=.76){this.n=this.alive=e,this.size=t,this.gap=t*r,this.track=n,this.headMat=dp.clone(),Y.add(this.head),this.head.scale.setScalar(t*1.18),Z(yp,this.headMat,[0,0,0],[0,0,0],this.head),Z(bp,xp,[0,0,0],[0,0,0],this.head).castShadow=!1,Z(Ep,this.headMat,[0,0,0],[0,0,0],this.head);let i=Z(jp(`喉`,()=>new Ri(.4,32)),Sp,[0,-.34,-1.19],[.22,Math.PI,0],this.head);i.scale.set(1.05,.6,1),i.castShadow=i.receiveShadow=!1;for(let e of[1,-1])this.jaws.push(Z(e>0?wp:Tp,this.headMat,[e*.62,-.18,.1],[0,0,0],this.head));this.mouth.position.set(0,-.35,-1.5),this.head.add(this.mouth)}segment(e,t,n){this.track.at(this.s-(e+.6)*this.gap,t,n),this.bend?.(e,t)}draw(e,t){if(this.head.visible=this.visible&&this.alive>0,!this.visible)return;this.walk+=Math.abs(this.s-this.last)/this.size,this.last=this.s,this.flash=Nd(this.flash,0,9,e);let n=new L().setRGB(1+this.flash*9,1+this.flash*5,1+this.flash*2.6);for(let e=0;e<this.alive;e++){this.segment(e,zp,Vp),this.track.at(this.s-(e-.4)*this.gap,Bp,Lp),this.bend?.(Math.max(0,e-1),Bp),Rp.subVectors(zp,Bp),Rp.lengthSq()<1e-6&&Rp.set(0,0,1),Rp.normalize(),Ip.crossVectors(Vp,Rp).normalize(),Lp.crossVectors(Rp,Ip).normalize();let r=this.size*H(1,.6,U(.45,1,e/this.n))*(e<2?.9:1);Np.makeBasis(Ip,Lp,Rp).scale(Up.set(r,r,this.gap*1.03)).setPosition(zp),(this.broken.has(e)?fp:hp).add(Np,n),(this.broken.has(e)?pp:gp).add(Np,n),Np.makeBasis(Ip,Lp,Rp).setPosition(zp);for(let i of[!0,!1]){let a=e*.62+this.walk*5.2+(i?0:Math.PI)+t*1.1;Wp(Np,i,.72*r,-.12*r,0,.42*Math.sin(a),.16*Math.max(0,Math.cos(a))-.05,r,n)}}this.track.at(this.s,zp,Vp),this.bend?.(0,zp),this.track.at(this.s-this.gap,Bp,Lp),this.bend?.(1,Bp),Rp.subVectors(Bp,zp),Rp.lengthSq()<1e-6&&Rp.set(0,0,1),Rp.normalize(),this.headLook&&(Lp.subVectors(zp,this.headLook).normalize(),Rp.lerp(Lp,.88).normalize(),Vp.lerp(K(0,1,0),.9).normalize()),Ip.crossVectors(Vp,Rp).normalize(),Lp.crossVectors(Rp,Ip).normalize();let r=new vt().setFromRotationMatrix(Np.makeBasis(Ip,Lp,Rp));this.hq.slerp(r,this.first?1:1-Math.exp(-9*e)),this.first=!1,this.head.position.copy(zp),this.head.quaternion.copy(this.hq);let i=this.gape+.05*Math.sin(t*9);this.jaws[0].rotation.y=-i,this.jaws[1].rotation.y=i,this.headMat.emissive.setRGB(this.flash*1.6,this.flash*.7,this.flash*.25)}dispose(){this.head.removeFromParent(),this.headMat.dispose()}},Kp=class e{g=new I;mat;thread;flash=0;open=0;static map=null;lid;constructor(){e.map??=Jd(1024,512,e=>{e.fillStyle=`#c9341a`,e.fillRect(0,0,1024,512);for(let t=0;t<1500;t++)e.fillStyle=`rgba(40,8,2,${q()*.1})`,e.beginPath(),e.ellipse(q()*1024,q()*512,5+q()*60,1+q()*5,q()*3,0,7),e.fill();e.strokeStyle=`#1a0502`,e.lineWidth=9;for(let t=0;t<12;t++){let t=q()*1024,n=q()*512;e.beginPath(),e.moveTo(t,n);for(let r=0;r<6;r++)e.lineTo(t+=J(-34,34),n+=J(8,40));e.lineWidth=J(1,5),e.stroke()}for(let t=0;t<512;t+=23)e.fillStyle=`#2a0e0477`,e.fillRect(0,t,1024,4);let t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,`#120502e0`),t.addColorStop(.35,`#0000`),t.addColorStop(1,`#120502d0`),e.fillStyle=t,e.fillRect(0,0,1024,512)}),this.mat=X(16777215,.8,0,{map:e.map,emissiveMap:e.map,emissive:16756848,emissiveIntensity:1.5}),zf(this.mat),Z(jp(`腹`,()=>Bf.shape().translate(0,.9,0)),this.mat,[0,0,0],[0,0,0],this.g).scale.setScalar(1.75),this.g.add(jp(`蜘蛛の頭`,()=>{let e=X(1182217,.35),t=new I;for(let n of[-.7,.7])Z(Yd([[0,-.06],[.25,-.06],[.27,0],[.25,.06],[0,.06]],24),e,[0,n,0],[0,0,0],t);let n=new so(.26,24,18);n.scale(1,.72,.9),Z(n,e,[0,-.74,.26],[0,0,0],t);for(let e=0;e<8;e++)Z(new so(e<2?.062:.036,14,10),xp,[(e%2?1:-1)*(.07+.045*Math.floor(e/2)),-.7+(e>3?.08:0)-.02*Math.floor(e/2),.5-.045*Math.floor(e/2)],[0,0,0],t).castShadow=!1;return Zd(t)}).clone()),this.lid=new I;let t=jp(`牙`,()=>cp([K(.09,-.86,.4),K(.14,-1.02,.52),K(.05,-1.16,.5)],e=>.045*(1-e)+.004,op,ap,12,8)),n=jp(`牙左`,()=>lp(t));Z(t,dp,[0,0,0],[0,0,0],this.lid),Z(n,dp,[0,0,0],[0,0,0],this.lid),this.g.add(this.lid),this.thread=Z(jp(`糸`,()=>$(.008,.008,1,5)),jp(`糸の色`,()=>X(14209216,.6)),[0,0,0]),Y.add(this.g)}draw(e,t,n){this.flash=Nd(this.flash,0,9,e),this.mat.emissiveIntensity=1.3+.25*Math.sin(t*11)+this.flash*5;let r=this.g.position,i=Math.max(.1,n-r.y-.7);this.thread.position.set(r.x,r.y+.7+i/2,r.z),this.thread.scale.y=i,this.g.updateMatrixWorld();let a=this.flash>.02?new L(1+this.flash*8,1+this.flash*4,1+this.flash*2):new L(.55,.45,.42);for(let e=0;e<4;e++)for(let n of[!0,!1])Wp(this.g.matrixWorld,n,.16,-.62,.12-e*.09,-.95+e*.62+.12*Math.sin(t*5+e*1.9+(n?0:2)),H(-1.25,.5,this.open)+.16*Math.sin(t*6.3+e*2.3+ +!!n),.92,a)}dispose(){this.g.removeFromParent(),this.thread.removeFromParent(),this.mat.dispose()}},qp=class e{g=new I;mat;elytra=[];wings=[];flash=0;armoured=!0;static geo=null;constructor(){if(!e.geo){let t=(e,t)=>{let n=e.attributes.position,r=[];for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));r.push(i.r,i.g,i.b)}return e.setAttribute(`color`,new R(r,3)),e},n=(e,t,n)=>np(e*1.4,t,n,4).multiplyScalar(.62),r=e=>e.index?e.toNonIndexed():e,i=[],a=new so(.72,32,22);a.scale(.92,.62,1.22),a.translate(0,-.06,.55),i.push(r(t(a,n)));let o=new so(.62,32,22);o.scale(1.02,.72,.72);{let e=o.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.1&&e.setY(t,e.getY(t)+.04*Math.cos(e.getX(t)*26));o.computeVertexNormals()}o.translate(0,.06,-.42),i.push(r(t(o,n)));let s=new so(.33,24,16);s.scale(1.1,.75,1),s.translate(0,-.05,-.95),i.push(r(t(s,n)));let c=new L(.05,.012,.006);i.push(r(cp([K(0,.05,-1.05),K(0,.2,-1.6),K(0,.72,-2.05),K(0,1.3,-2.05)],e=>.13*(1-.45*e),c,ap,26,10)));for(let e of[-1,1])for(let[t,n]of[[.42,.42],[.2,.62]])i.push(r(cp([K(0,1.22,-2.05),K(e*t*.6,1.42,-2.1),K(e*t,1.5+n*.4,-2)],e=>.075*(1-.7*e),c,ap,14,8)));i.push(r(cp([K(0,.45,-.7),K(0,.85,-1.05),K(0,.95,-1.5)],e=>.1*(1-.75*e)+.01,c,ap,16,8)));let l=new _a;for(let e=0;e<=30;e++){let t=-.25+e/30*(Math.PI+.5);l[e?`lineTo`:`moveTo`](Math.cos(t)*.86,Math.sin(t)*.86)}for(let e=30;e>=0;e--){let t=-.25+e/30*(Math.PI+.5);l.lineTo(Math.cos(t)*.76,Math.sin(t)*.76-.14*Math.sin(e/30*Math.PI))}let u=new to(l,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});u.rotateX(Math.PI),u.rotateZ(Math.PI),u.scale(.86,1.05,1),u.rotateX(-.25),u.translate(0,.62,-.78);let d=new so(.12,18,12);d.translate(0,.52,-.86);let f=new so(.76,26,22,G,Math.PI,0,1.75);f.scale(.97,.72,1.24);{let e=f.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,e.getY(t)+.018*Math.cos(e.getX(t)*40));f.computeVertexNormals()}t(f,(e,t,r)=>Math.abs(r*5%1-.5)<.12?new L(.42,.03,.02):n(e,t,r));let p=r(f).clone();p.scale(-1,1,1),Qd(p),e.geo={body:jd(i),gold:jd([u,d.toNonIndexed()]),el:p,elL:r(f)}}let t=e.geo;this.mat=dp.clone(),this.mat.clearcoatRoughness=.08,Z(t.body,this.mat,[0,0,0],[0,0,0],this.g),Z(t.gold,X(14724696,.3,.9,{emissive:5911046,emissiveIntensity:.7}),[0,0,0],[0,0,0],this.g);for(let e of[-1,1])Z(jp(`兜の目`,()=>new so(.07,14,10)),xp,[e*.27,.02,-1.16],[0,0,0],this.g).castShadow=!1;for(let e of[1,-1]){let n=Z(e>0?t.el:t.elL,this.mat,[0,.02,.5],[0,0,0],this.g);this.elytra.push(n);let r=Z(jp(`翅`+e,()=>new z(2,.85,8,4).rotateX(-G).translate(e*1.1,0,.25)),new So({color:16758896,transparent:!0,opacity:.32,side:2,roughness:.2,clearcoat:1,depthWrite:!1}),[e*.2,.36,.1],[0,0,0],this.g);r.castShadow=!1,this.wings.push(r)}Y.add(this.g)}crack(){this.armoured=!1;for(let e of this.elytra)e.visible=!1}draw(e,t){this.flash=Nd(this.flash,0,9,e),this.mat.emissive.setRGB(this.flash*1.5,this.flash*.7,this.flash*.3),this.elytra.forEach((e,t)=>{let n=t?-1:1;e.rotation.set(-.35,n*.35,n*.62)}),this.wings.forEach((e,n)=>{let r=n?-1:1;e.rotation.z=r*(.35+.75*Math.sin(t*74))}),this.g.updateMatrixWorld();for(let e=0;e<3;e++)for(let n of[!0,!1])Wp(this.g.matrixWorld,n,.4,-.3,-.4+e*.42,-.4+e*.45,-.5+.1*Math.sin(t*7+e*2),.72,ef)}dispose(){this.g.removeFromParent(),this.mat.dispose()}},Jp=null,Yp=class{g=new I;w=[];flash=0;ph=q()*9;constructor(){Jp??=Jd(256,256,e=>{e.beginPath(),e.moveTo(4,120),e.bezierCurveTo(60,10,200,-10,250,30),e.bezierCurveTo(246,100,180,136,130,140),e.bezierCurveTo(200,160,196,236,140,250),e.bezierCurveTo(70,240,20,190,4,136),e.closePath(),e.clip(),e.fillStyle=`#c8752c`,e.fillRect(0,0,256,256);for(let t=0;t<900;t++){e.strokeStyle=`rgba(${q()<.5?`60,20,6`:`255,210,140`},${q()*.35})`,e.beginPath();let t=q()*2.6-1.2,n=q()*250;e.moveTo(Math.cos(t)*n,128+Math.sin(t)*n),e.lineTo(Math.cos(t)*(n+14),128+Math.sin(t)*(n+14)),e.stroke()}e.lineWidth=9,e.strokeStyle=`#3a1206`;for(let t of[110,190])e.beginPath(),e.arc(0,128,t,-1.3,1.3),e.stroke();for(let[t,n,r]of[[176,60,24],[138,200,17]])e.fillStyle=`#170703`,e.beginPath(),e.arc(t,n,r,0,7),e.fill(),e.fillStyle=`#ffe0a0`,e.beginPath(),e.arc(t,n,r*.55,0,7),e.fill(),e.fillStyle=`#170703`,e.beginPath(),e.arc(t,n,r*.28,0,7),e.fill()});for(let e of[1,-1]){let t=Z(jp(`蛾の翅`+e,()=>new z(.8,.9,5,3).rotateX(-G).translate(.4,0,0).scale(e,1,1)),new xo({map:Jp,emissiveMap:Jp,emissive:16747066,emissiveIntensity:.55,alphaTest:.5,transparent:!1,side:2,roughness:.9}),[e*.05,0,0],[0,0,0],this.g);this.w.push(t)}Z(jp(`蛾の胴`,()=>new Li(.08,.42,6,12).rotateX(G)),X(11040837,.95),[0,0,0],[0,0,0],this.g);for(let e of[-1,1])Z(jp(`蛾の目`,()=>new so(.045,10,8)),xp,[e*.05,.03,-.3],[0,0,0],this.g).castShadow=!1;Y.add(this.g)}draw(e,t){this.flash=Nd(this.flash,0,9,e);let n=.25+.95*Math.sin(t*21+this.ph);this.w[0].rotation.z=n,this.w[1].rotation.z=-n;for(let e of this.w)e.material.emissiveIntensity=.55+this.flash*5}dispose(){this.g.removeFromParent()}},Xp=(e,t,n,r,i=K())=>{let a=e.z-r;return hf(t,n+mf(a),a,i)},Zp=new L(5,2.1,.6),Qp=new L(4,3,1.4),$p=class{u=0;hp=1;dead=!1;doomed=!1;gone=!1;strikeT=-1;stun=0;jolt=0;age=0;harmless=!1;minU=.03;score=100;name=`foe`;label=1;hidden=!1;g;ty;limit;constructor(e,t,n){this.g=e,this.ty=t,this.limit=n}get targetable(){return!this.dead&&!this.doomed&&!this.gone&&!this.hidden&&this.strikeT<0&&this.age>.25&&this.u>=this.minU}update(e,t){if(this.age+=e,this.stun=Math.max(0,this.stun-e),this.jolt=Nd(this.jolt,0,12,e),this.strikeT>=0)this.strikeT+=e,this.strikeT>.3&&!this.gone&&(this.gone=!0,this.landed());else if(!this.dead&&!this.doomed&&!this.hidden){let t=this.g.lock===this;this.stun||(this.u+=e/this.limit*(t?.6:1)),this.u>=1&&(this.harmless?(this.gone=!0,this.g.releaseIf(this)):(this.strikeT=0,this.g.releaseIf(this),this.g.snd.sfx(`hiss`,{v:.8})))}this.move(e,t)}landed(){this.g.damage()}flinch(){this.jolt=1}push(){this.u=Math.max(0,this.u-.42),this.stun=1.1,this.jolt=2.5}struck(){return this.hp--,this.hp>0?!1:(this.dead=!0,!0)}ends(){let e=V(this.strikeT/.3);return e*e}},em=[[6.6,6.7,21,0,1,0],[5.3,5.8,18.5,-.4,1,0],[4.45,4.4,15.5,-1,.15,0],[4.35,2.6,12.8,-1,.05,0],[3.9,1.5,11.6,-.6,.8,0],[2.6,1.7,10,0,1,0],[1.3,2.7,7.8,0,.5,1],[0,3.05,5.4,0,.75,.7]],tm=[[3.4,.28,24,0,1,0],[-1.6,.28,19,0,1,0],[2,.28,16.5,0,1,0],[-.6,.6,14,0,1,0],[.6,1.7,11.2,0,.8,.6],[.3,2.65,8.4,0,.5,1],[0,3.05,5.4,0,.75,.7]],nm=class extends $p{w;pos;up;p=K();q=K();side;slot;constructor(e,t,n,r,i,a=!1){super(e,t,n),this.side=r,this.slot=i,this.name=`larva`;let o=a?tm:em;this.pos=new Xi(o.map(t=>K(t[0]*(!a&&(e.snd.zone===`cedar`||e.snd.zone===`shrine`)?.7:1),t[1],t[2]))),this.up=new Xi(o.map(e=>K(e[3],e[4],e[5]))),this.w=new Gp(10,.52,new Mp(.08)),this.minU=.09,this.w.headLook=null}aim(e){return this.w.mouth.getWorldPosition(e)}move(e,t){let n=V(this.u),r=V(n+.02*Math.sin(n*40)),i=U(0,1,r)*.25+r*.75;this.pos.getPoint(i,this.p),this.up.getPoint(i,this.q);let a=this.p.x*this.side+this.slot*U(.6,1,i),o=this.p.y,s=this.p.z;if(a+=.22*Math.sin(t*5+this.slot)*U(.55,.8,i),o+=.12*Math.sin(t*3.3)*U(.8,1,i)+this.jolt*.1,s+=this.jolt*.22,this.strikeT>=0){let e=this.ends();a=H(a,0,e),o=H(o,3,e),s=H(s,.4,e),this.w.gape=.7}Xp(this.g,a,o,s,this.p),this.w.track.push(this.p,K(this.q.x*this.side,this.q.y,-this.q.z).normalize()),this.w.s=this.w.track.length,this.w.headLook=i>.42?Vd.getWorldPosition(K()):null,this.w.gape=Nd(this.w.gape,i>.8?.45:.15,5,.016)}draw(e,t){this.w.draw(e,t)}struck(){let e=this.aim(K()),t=K(),n=K();this.w.flash=1;for(let e=0;e<this.w.n;e++)this.w.segment(e,t,n),this.g.fx.shell(t,5,4.5,.2);return this.g.fx.shell(e,12,6,.24),this.g.fx.burst(e,46,9,Zp,.12,.6),this.g.fx.puff(e,K(0,1,0),.6,2.4,.9,.6),this.g.snd.sfx(`crack`,{v:.8,wet:.2}),super.struck()}dispose(){this.w.dispose()}},rm=class extends $p{m=new Kp;x;p=K();constructor(e,t,n,r){super(e,t,n),this.x=r,this.name=`spider`,this.label=1.5,this.score=130}aim(e){return e.copy(this.m.g.position).add(K(0,-.35,0))}move(e,t){let n=V(this.u),r=U(.02,.16,n),i=U(.12,1,n),a=this.x*H(1.5,1,i)+.5*Math.sin(t*1.5+this.x)*(1-.6*i),o=H(4.6,3.3-.25*Math.sin(i*9),r)+this.jolt*.12,s=H(17,5.2,i)+this.jolt*.25;if(this.m.open=r,this.strikeT>=0){let e=this.ends();a=H(a,0,e),o=H(o,3.1,e),s=H(s,.5,e)}Xp(this.g,a,o,s,this.p),this.m.g.position.copy(this.p);let c=Vd.getWorldPosition(K());this.m.g.lookAt(c.x,this.p.y,c.z),this.m.g.rotateZ(.12*Math.sin(t*2.1+this.x)),this.m.g.rotateX(-.12)}draw(e,t){this.m.draw(e,t,this.p.y+9)}struck(){let e=this.aim(K()).add(K(0,.35,0));return this.m.flash=1,this.g.fx.paper(e,16,5,.2),this.g.fx.shell(e,12,5,.14,new L(.5,.4,.4)),this.g.fx.burst(e,70,7,Zp,.16,.9,-1.5),this.g.fx.puff(e,K(0,1.4,0),.8,3,1.1,.7,9402982),this.g.fx.boom(e,26),this.g.snd.sfx(`burn`,{v:.95,wet:.2}),super.struck()}dispose(){this.m.dispose()}},im=class extends $p{m=new qp;x;p=K();refill;back=0;constructor(e,t,n,r,i){super(e,t,n),this.x=r,this.hp=2,this.refill=i,this.name=`kabuto`,this.score=220,this.label=1.9}aim(e){return this.m.g.localToWorld(e.set(0,.15,-.8))}move(e,t){this.back=Nd(this.back,0,2.2,e);let n=V(this.u),r=1-(1-V(n*2.6))**3,i=U(.35,1,n),a=H(this.x*5,this.x,r)+.6*Math.sin(t*1.3+this.x)*(1-i),o=H(9,3.5,r)+.35*Math.sin(t*2.3)+this.jolt*.1,s=H(44,H(11.5,6,i),r)+this.back*4+this.jolt*.2;if(this.strikeT>=0){let e=this.ends();a=H(a,0,e),o=H(o,3,e),s=H(s,.3,e)}Xp(this.g,a,o,s,this.p),this.m.g.position.copy(this.p);let c=Vd.getWorldPosition(K());this.m.g.lookAt(K().copy(this.p).multiplyScalar(2).sub(c)),this.m.g.rotateZ(.16*Math.cos(t*1.3+this.x)),this.m.g.rotateX(-.42)}draw(e,t){this.m.draw(e,t)}struck(){let e=this.aim(K());return this.m.flash=1,this.hp===2?(this.m.crack(),this.g.fx.shell(e,34,7,.32,new L(.6,.6,.7)),this.g.fx.burst(e,60,11,Qp,.1,.5),this.g.snd.sfx(`clang`,{v:.75,wet:.3}),this.back=1,this.u=Math.max(.3,this.u-.25),this.ty=this.refill(),this.g.toast(`鎧、砕いた`)):(this.g.fx.shell(e,40,8,.32),this.g.fx.burst(e,90,12,Zp,.15,.8),this.g.fx.puff(e,K(0,1,0),1,3.6,1.1,.7),this.g.fx.boom(e,30),this.g.snd.sfx(`crack`,{v:1,wet:.3,rate:.8})),super.struck()}dispose(){this.m.dispose()}},am=class extends $p{m=new Yp;a;r;p=K();constructor(e,t,n,r,i){super(e,t,n),this.a=r,this.r=i,this.name=`moth`,this.score=50,this.label=.55}aim(e){return e.copy(this.m.g.position)}move(e,t){let n=V(this.u),r=1-(1-n)**1.5,i=Math.cos(this.a+t*.35)*this.r*H(1.3,.85,n),a=3.7+Math.sin(this.a+t*.35)*this.r*.42+.25*Math.sin(t*4+this.a*3),o=H(30,5.4,r);if(this.strikeT>=0){let e=this.ends();i=H(i,0,e),a=H(a,3.1,e),o=H(o,.5,e)}Xp(this.g,i,a,o,this.p),this.m.g.position.copy(this.p);let s=Vd.getWorldPosition(K());this.m.g.lookAt(K().copy(this.p).multiplyScalar(2).sub(s)),this.m.g.rotateX(.9)}draw(e,t){this.m.draw(e,t)}struck(){return this.g.fx.burst(this.m.g.position,34,6,Zp,.12,.7,-2),this.g.fx.ring(this.m.g.position,1.8,.3),this.g.snd.sfx(`burn`,{v:.5,rate:1.5}),super.struck()}dispose(){this.m.dispose()}},om=class extends $p{o=new I;x;constructor(e,t,n,r){super(e,t,n),this.x=r,this.harmless=!0,this.name=`bell`,this.score=300;let i=X(14723912,.2,1);Z(Yd([[0,.56],[.09,.56],[.1,.44],...Array.from({length:22},(e,t)=>[.45*Math.sin(.22+t/21*2.92),.44*Math.cos(.22+t/21*2.92)])],44),i,[0,0,0],[0,0,0],this.o),Z(Yd([[.44,.03],[.485,.03],[.485,-.05],[.44,-.05]],40),i,[0,0,0],[0,0,0],this.o),Z($(.05,.05,6,8),X(12728870,.8),[0,3.5,0],[0,0,0],this.o),Zd(this.o),Y.add(this.o)}aim(e){return e.copy(this.o.position)}move(e,t){let n=V(this.u);Xp(this.g,this.x,H(7,3.9,U(0,.15,n))+5*U(.88,1,n),9.5,this.o.position),this.o.rotation.z=.2*Math.sin(t*2.4)}draw(){}struck(){return this.g.fx.burst(this.o.position,90,6,Qp,.13,1.1,-2),this.g.fx.ring(this.o.position,5,.6,Qp),this.g.snd.sfx(`luck`,{v:.8,wet:.5}),this.g.heal(),super.struck()}dispose(){this.o.removeFromParent()}},sm=class extends $p{ready=!1;onHit=null;rear=0;constructor(e,t=9){super(e,new Cf(`…`,`ん`),t),this.hidden=!0,this.name=`boss`,this.label=.2,this.score=500}say(e,t){this.ty=e,this.limit=t,this.u=0,this.hidden=this.doomed=!1}hush(){this.hidden=!0,this.g.releaseIf(this)}update(e,t){super.update(e,t),this.strikeT>.3&&(this.strikeT=-1,this.gone=!1,this.u=0,this.ty.reset())}landed(){this.g.damage(),this.g.fx.burst(this.aim(K()),40,7,Zp,.12,.5)}},cm=(e,t)=>t.map(([t,n,r])=>hf(t,n,e+r)),lm=class e extends sm{title=`大百足`;w;hold=0;speed=13;lungeT=0;recoil=0;sway=1;sp=K();constructor(e,t){super(e),this.w=t,t.bend=(e,t)=>this.bend(e,t)}bend(e,t){let n=Math.exp(-e*.13);if(n<.004)return;let r=this.age,i=this.sp;if(t.x+=n*this.sway*(.55*Math.sin(r*.9-e*.12)+.2*Math.sin(r*2.3)),t.y+=n*(this.sway*.35*Math.sin(r*1.3-e*.15)+this.recoil*.9+this.rear*1.2),t.z-=n*(this.recoil*3.2+this.rear*3),this.lungeT>0){let n=this.lungeT*this.lungeT*Math.exp(-e*.2);t.lerp(i,n*.93)}}static crossing(t){let n=t.z-33;return new e(t,new Gp(56,.95,Mp.curve(cm(n,[[-30,1,-7],[-20,5,-5],[-11,7,-1],[-6,7,0],[-2.5,8.7,.6],[1.5,9,.4],[5.6,7.2,0],[10,7.2,-3],[17,7,-8],[28,5,-14],[44,0,-22],[70,-6,-34]]),[K(-.4,1,0),K(-.3,1,0),K(0,1,.2),K(0,1,.3),K(-.3,1,.5),K(.2,1,.5),K(.3,1,.3),K(0,1,.2),K(0,1,0),K(.2,1,0),K(.4,1,0),K(.4,1,0)])))}static bridge(t){let n=new e(t,new Gp(56,1,Mp.curve(cm(t.z,[[-60,-6,-24],[-34,-4.5,-23],[-19,-3.2,-21],[-10.5,-.6,-19],[-6.6,4,-17.5],[-3.2,7,-16],[-.5,7.1,-13.2],[.2,5.9,-10.8],[4.4,4.6,-11.6],[9,.6,-14],[16,-4,-18],[34,-6,-26],[60,-6,-34],[100,-6,-40]]),[K(0,1,0),K(0,1,0),K(0,1,0),K(-.6,.7,-.4),K(-.8,.2,-.7),K(-.3,.8,-.6),K(0,1,0),K(0,1,.3),K(.3,1,.1),K(.6,.8,0),K(.4,1,0),K(0,1,0),K(0,1,0),K(0,1,0)])));return n.hold=n.nearest(hf(.2,5.9,t.z-10.8)),n}static final(t){let n=new e(t,new Gp(62,1,Mp.curve(cm(t.z-6.5,[[40,.4,-58],[28,.4,-50],[17,.4,-40],[9,.7,-33],[5.7,3.4,-28.2],[5.3,8.2,-27.6],[3.4,11.35,-27],[-.6,11,-26.8],[-3.7,10.4,-25.6],[-4,6.6,-23.4],[-2.7,2.6,-20.5],[-1,.75,-16.4],[1.5,.75,-12.6],[2.7,1.7,-9.6],[2.1,3.7,-8.6],[1,5.6,-8],[.1,6.2,-6.4],[-.35,5.6,-4.6]]),[K(0,1,0),K(0,1,0),K(0,1,0),K(0,1,.1),K(1,.1,.3),K(1,.1,.5),K(.3,1,.2),K(0,1,.3),K(-.4,1,.7),K(-.2,.4,1),K(0,.8,.9),K(0,1,.2),K(0,1,0),K(.25,.9,-.7),K(.2,.3,-1),K(.1,.5,-1),K(0,1,-.1),K(0,1,.45)])));return n.hold=n.w.track.length,n.w.s=6,n}nearest(e){let t=0,n=1e9;return this.w.track.P.forEach((r,i)=>{let a=r.distanceTo(e);a<n&&(n=a,t=i)}),t*this.w.track.step}pose(e){e&&(this.w.s=this.hold-.5,this.rear=-.15),this.w.gape=.8}aim(e){return this.w.mouth.getWorldPosition(e)}move(e,t){let n=this.hold;this.w.s=this.w.s<n?Math.min(n,this.w.s+this.speed*e*U(0,5,n-this.w.s+.8)):n,this.ready=n-this.w.s<.4,this.recoil=Nd(this.recoil,this.jolt*.06,4,e),this.lungeT=this.strikeT>=0?V(this.strikeT/.3):Nd(this.lungeT,0,5,e),Vd.getWorldPosition(this.sp),this.sp.y-=.35,this.sp.addScaledVector(Vd.getWorldDirection(K()),2.2),this.w.headLook=this.ready||n-this.w.s<9?Vd.getWorldPosition(K()):null;let r=this.hidden?.2:H(.25,.75,U(.6,1,this.u));this.w.gape=Nd(this.w.gape,this.strikeT>=0?.95:r,8,e)}draw(e,t){this.w.draw(e,t)}struck(){let e=this.aim(K()),t=K(),n=K(),r=this.w.broken.size;this.w.flash=1,this.recoil=1;for(let e=2+r*2;e<4+r*2;e++)this.w.broken.add(e),this.w.segment(e,t,n),this.g.fx.shell(t,20,8,.42),this.g.fx.burst(t,40,9,Zp,.17,.9);return this.g.fx.shell(e,16,9,.3),this.g.fx.burst(e,90,13,Zp,.17,.8),this.g.fx.paper(e,10,7,.24),this.g.fx.ring(e,7,.4),this.g.fx.boom(e,60),this.g.fx.puff(e,K(0,.6,0),1.4,4.5,1.2,.7),this.g.snd.sfx(`crack`,{v:1,wet:.4,rate:.72}),this.g.snd.sfx(`roar`,{v:.55,wet:.4,rate:1.25,delay:.08}),this.hidden=!0,this.doomed=!1,this.onHit?.(),!1}dispose(){this.w.dispose()}},um=e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||t.deleteAttribute(e);return t},dm=(e,t)=>{let n=e.attributes.position,r=[];for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));r.push(i.r,i.g,i.b)}return e.setAttribute(`color`,new R(r,3)),e},fm=new L(.17,.052,.024),pm=new L(.022,.012,.014),mm=new L(.5,.36,.22),hm=(e,t=1,n=0)=>{let r=e.attributes.position,i=e.attributes.normal,a=e.attributes.color;for(let e=0;e<r.count;e++){let o=r.getX(e),s=r.getY(e),c=r.getZ(e),l=Ld(o*11+n+c*7,s*11+17+c*5,4),u=Ld(o*38+n,(s+c)*38+5,2),d=t*(.05*(l-.5)+.03*(u-.5));r.setXYZ(e,o+i.getX(e)*d,s+i.getY(e)*d,c+i.getZ(e)*d);let f=.32+1.35*l*l+.5*(u-.4),p=U(.56,.72,l)*.45;a.setXYZ(e,H(a.getX(e)*f,.34,p*.5),H(a.getY(e)*f,.2,p*.5),H(a.getZ(e)*f+.006,.13,p*.5))}return e.computeVertexNormals(),e},gm=(e,t,n,r,i,a,o=0)=>{let s=Math.cos(o),c=Math.sin(o),l=((e-n)*s+(t-r)*c)/i,u=(-(e-n)*c+(t-r)*s)/a;return Math.exp(-(l*l+u*u))};function _m(e,t){let n=Math.abs(e),r=t+.6+.62*e*e,i=Math.exp(-((r/.045)**2))*U(.5,.36,n),a=gm(n,t,.37,.075,.27,.036,.42),o=.17*gm(n,t,.4,.245,.34,.095,.44)+.1*gm(n,t,.42,-.05,.22,.09,.34)+.075*gm(e,t,0,-.08,.1,.24)+.035*gm(n,t,.12,-.27,.09,.065)+.1*gm(n,t,.55,-.27,.19,.17,-.3)+.1*gm(n,t,.27,.6,.2,.17)+.07*gm(n,t,.76,.22,.09,.3)+.04*Math.exp(-(((r-.085)/.05)**2))*U(.46,.3,n)+.045*Math.exp(-(((r+.1)/.06)**2))*U(.46,.3,n)+.08*gm(e,t,0,-.9,.36,.07),s=Math.max(i,a,.85*gm(n,t,.31,-.42,.032,.21,.55),.8*gm(e,t,0,.6,.03,.24),.8*gm(n,t,.1,.27,.14,.03,.5),.6*gm(n,t,.55,.42,.26,.026,.42),.55*gm(n,t,.74,-.05,.028,.24,-.15),.5*gm(n,t,.6,-.56,.24,.026,-.5));return o-=.13*s,o+=.05*i*Math.cos(e*34)*U(.4,.2,n),[o,s,a]}var vm=1.17;function ym(e,t){let n=[],r=[],i=[],a=[],o=[];for(let o=0;o<=e;o++)for(let s=0;s<=t;s++){let c=(o/e)**.85,l=s/t*W,u=Math.sin(l),d=Math.cos(l),f=1+.045*U(.93,1,c)*Math.abs(Math.sin(l*13))**3,p=c*d*(1-.17*U(-.1,1,u))*f,m=c*u*(u>0?.96:.92)*f,[h,g,_]=_m(p,m),v=Ld(p*7+21,m*7+13,4),y=Ld(p*26+5,m*26+9,2),b=.4*(1-c**2.7)+(h+.03*(v-.5)+.02*y)*(1-c**6)-.06*U(.9,1,c);n.push(p*vm,m,b),i.push(p*.9,m*.9),a.push(g*(1-c**8),_);let x=V(.24+h*3.1+.55*(v-.5)),S=new L(.026,.013,.018).lerp(new L(.2,.062,.03),x);S.lerp(new L(.42,.24,.13),U(.62,1,x)*.55),S.lerp(pm,V(g*.9)),S.lerp(new L(.3,.1,.04),.6*U(.92,1,c)),r.push(S.r,S.g,S.b)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+t+1;n&&o.push(r,i,r+1),o.push(r+1,i,i+1)}let s=new vr;return s.setAttribute(`position`,new R(n,3)),s.setAttribute(`color`,new R(r,3)),s.setAttribute(`uv`,new R(i,2)),s.setAttribute(`gl`,new R(a,2)),s.setIndex(o),s.computeVertexNormals(),s}function bm(e){let t=[],n=new so(1,e?40:18,e?24:10);n.scale(.93*vm,.9,.36),n.translate(0,0,-.12),t.push(um(dm(n,(e,t)=>pm.clone().lerp(fm,.35*Ld(e*6+9,t*6+4,3)))));for(let e of[-1,1]){t.push(um(cp([K(e*.2,.8,.1),K(e*.25,1,.2),K(e*.27,1.1,.3)],()=>.05,fm,pm,8,8)));for(let n=0;n<3;n++)t.push(um(cp([K(e*(.34+n*.17),.78-n*.12,.12),K(e*(.4+n*.2),1.06-n*.13,.22)],e=>.06*(1-e)+.004,fm,mm,5,6)))}if(e)for(let e=0;e<74;e++){let n=J(0,W),r=e<50?J(.8,.97):J(.55,.85),i=Math.cos(n)*r*.94,a=Math.sin(n)*r*.9,[o,s]=_m(i,a);if(s>.35)continue;let c=J(.022,.06),l=Yd([[c,0],[c*.72,c*.75],[c*.42,c*1.05],[c*.3,c*.7],[0,c*.55]],8);l.rotateX(G),l.translate(i*vm,a,.4*(1-r**2.7)+o*(1-r**6)-.015),t.push(um(dm(l,(t,n,r)=>new L(.36,.36,.32).multiplyScalar(.55+.45*Ld(e,r*30,2)))))}return jd(t)}var xm=(e,t,n,r=0)=>{let i=e.attributes.position,a=-1e9,o=1e9;for(let e=0;e<i.count;e++)o=Math.min(o,Math.abs(i.getX(e)-t));for(let e=0;e<i.count;e++)Math.abs(i.getX(e)-t)<o+.02&&Math.abs(i.getZ(e)-r)<.09&&(a=Math.max(a,i.getY(e)*n));return a*n},Sm,Cm,wm,Tm,Em,Dm,Om,km=new xo({color:202268,emissive:5232895,emissiveIntensity:2.6,roughness:.1}),Am=`totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*.9+vec3(.05,.3,.5)*min(1.,dot(diffuseColor.rgb,vec3(.8)))*pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.5)*.7;`;function jm(){let e=dp.clone();e.customProgramCacheKey=()=>`海の殻`,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+Am)};let t=cp([K(0,0,0),K(.25,.012,0),K(.6,.01,0),K(1,0,0)],e=>.5*(.52+.5*U(0,.22,e)-.34*U(.35,.9,e)+.24*Math.exp(-(((e-.955)/.035)**2)))*Math.sqrt(V(e/.05))*Math.sqrt(V((1.001-e)/.03))+.004,fm,new L(.12,.035,.018),44,14);t.scale(1,1,.62),hm(t,.8,3);let n=[um(t)];for(let e=0;e<8;e++){let r=new Bi(.05,.2,5);r.translate(0,.1,0),r.rotateZ(-.5),r.translate(.14+e*.1,xm(t,.14+e*.1,1)-.06,0),n.push(um(dm(r,()=>mm)))}Sm=new $d(jd(n),e,420);let r=cp([K(0,0,0),K(.35,.09,0),K(.75,.05,0),K(1,-.07,0)],e=>.5*(1-.95*e**1.3)+.01,new L(.14,.045,.02),pm,20,10);r.scale(1,1,.55),hm(r,.6,8),Cm=new $d(r,e,200);let i=[],a=cp([K(0,0,0),K(.22,.02,0),K(.52,-.02,0),K(.86,-.16,0),K(1.2,-.12,0),K(1.42,.05,0)],e=>.4*(.34+.66*U(0,.24,e))*(1-U(.34,1,e)*.96)+.012,new L(.18,.05,.026),mm,64,26);a.scale(1,1,.62);{let e=a.attributes.position;for(let t=0;t<e.count;t++){let n=Ld(e.getX(t)*9+3,e.getY(t)*9+7,3)-.5;e.setY(t,e.getY(t)+.035*n),e.setZ(t,e.getZ(t)*(1+.24*n))}a.computeVertexNormals(),hm(a,1.1,21)}i.push(um(a));for(let e=0;e<8;e++){let t=new Bi(.036+e%3*.018,.11,6);t.translate(.72+e*.076,xm(a,.72+e*.076,1)+.022,0),i.push(um(dm(t,()=>mm)))}for(let e=0;e<5;e++){let t=new Bi(.045,.1,7),n=.26+e*.085;t.translate(0,.02,0),t.rotateZ(.1-e*.08),t.translate(n,xm(a,n,1),0),i.push(um(dm(t,()=>fm.clone().lerp(mm,.45))))}let o=jd(i);wm=new $d(o,e,40),Tm=new $d(Mm(o),e,40);let s=[],c=cp([K(-.04,0,0),K(.16,.13,0),K(.48,.17,0),K(.8,-.02,0)],e=>.17*(1-.93*e**1.4)+.006,new L(.15,.04,.02),mm,36,18);c.scale(1,1,.66),hm(c,.8,33),s.push(um(c));for(let e=0;e<6;e++){let t=new Bi(.034,.1,6);t.rotateZ(Math.PI),t.translate(.24+e*.085,xm(c,.24+e*.085,-1)-.018,0),s.push(um(dm(t,()=>mm)))}let l=jd(s);Em=new $d(l,e,40),Dm=new $d(Mm(l),e,40),Om=new $d(new so(1,12,9),km,60,!1),Dp.push(Sm,Cm,wm,Tm,Em,Dm,Om)}var Mm=e=>{let t=lp(e);return t.rotateY(Math.PI),t},Nm=K(),Pm=K(),Fm=K(),Im=new Ht,Lm=K(),Rm=K(),zm=K(),Bm=K(),Vm=K();function Hm(e,t,n,r,i,a){Nm.subVectors(n,t);let o=Nm.length()||1e-4;Nm.divideScalar(o),Fm.crossVectors(Nm,r).normalize(),Pm.crossVectors(Fm,Nm),Im.makeBasis(Nm,Pm,Fm).scale(Lm.set(o,i,i)).setPosition(t),e.add(Im,a)}function Um(e,t,n,r,i,a){Bm.subVectors(t,e);let o=V(Bm.length(),Math.abs(n-r)+.02,(n+r)*.998);Bm.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-s*s));return Vm.copy(i).addScaledVector(Bm,-i.dot(Bm)).normalize(),a.copy(e).addScaledVector(Bm,s).addScaledVector(Vm,c)}var Wm=class{g=new I;size;legs=[];flash=0;heat=0;glare=.5;visible=!0;claws=[{s:1,open:.3,at:K(1.45,1.35,.75),dir:K(-.35,1,.3),lost:!1},{s:-1,open:.3,at:K(-1.45,1.35,.75),dir:K(.35,1,.3),lost:!1}];floor=()=>0;onStep=null;stride=.24;mat;u={heat:{value:0},glare:{value:.5},t:{value:0}};first=!0;big;constructor(e,t=!1){this.size=e,this.big=t,this.g.scale.setScalar(e),this.mat=dp.clone(),this.mat.roughness=.42,this.mat.clearcoat=.8,this.mat.bumpScale=t?4:2,t||this.mat.color.setScalar(2.6);let n=this.u;this.mat.customProgramCacheKey=()=>`平家`,this.mat.onBeforeCompile=e=>{Object.assign(e.uniforms,{heat:n.heat,glare:n.glare,gt:n.t}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 gl;varying vec2 vGl;varying vec3 vOp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGl=gl;vOp=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float heat,glare,gt;varying vec2 vGl;varying vec3 vOp;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{vec2 gv=clamp(vGl,1e-4,1.);float w=.7+.3*sin(gt*3.+vOp.y*9.+vOp.x*5.),e=pow(gv.y,2.2),c=pow(gv.x,1.8)*heat*w;totalEmissiveRadiance+=vec3(.07,.62,1.)*(e*glare*3.4+c*2.2)+vec3(.5,.9,1.)*(pow(gv.y,7.)*glare*2.2+pow(gv.x,6.)*heat*heat*1.6);`+Am+`}`)},Z(jp(`甲`+t,()=>ym(t?96:22,t?168:44)),this.mat,[0,0,0],[0,0,0],this.g),Z(jp(`腹`+t,()=>bm(t)),dp,[0,0,0],[0,0,0],this.g),t&&this.g.add(jp(`矢`,Gm).clone());for(let e of[1,-1])for(let t=0;t<4;t++)this.legs.push({s:e,i:t,foot:K(),from:K(),to:K(),t:1,lost:!1});Y.add(this.g)}rest(e,t){let n=this.size,r=[[2.35,1.15],[2.95,-.1],[2.4,-1.35],[1,0]][e.i],i=this.yaw,a=e.s*r[0]*n,o=r[1]*n;return t.set(this.g.position.x+a*Math.cos(i)+o*Math.sin(i),0,this.g.position.z-a*Math.sin(i)+o*Math.cos(i)),t.y=this.floor(t.x,t.z),t}yaw=0;draw(e,t){if(this.g.visible=this.visible,this.flash=Nd(this.flash,0,9,e),this.u.heat.value=Nd(this.u.heat.value,this.heat+this.flash*2,7,e),this.u.glare.value=Nd(this.u.glare.value,this.glare,6,e),this.u.t.value=t,this.mat.emissive.setRGB(this.flash*.5,this.flash*.8,this.flash),!this.visible)return;this.g.updateMatrixWorld();let n=this.size,r=this.big?1:2.6,i=new L(r+this.flash*2.5,r+this.flash*5,r+this.flash*8),a=this.g.matrixWorld,o=K(0,1,0),s=n*(this.big?.32:.33);for(let r of this.legs){if(r.lost)continue;Rm.set(r.s*(.92-.05*r.i),.42-r.i*.34,-.2).applyMatrix4(a);let c=K(r.s,0,0).transformDirection(a);if(r.i===3){let e=K(r.s*1.34,-.62+.05*Math.sin(t*2+r.s),-.1).applyMatrix4(a),n=K(r.s*(1.62+.05*Math.sin(t*2.6)),-.2+.08*Math.sin(t*2.3+r.s),.24).applyMatrix4(a),l=K(r.s*1.42,.04+.08*Math.sin(t*2.3+r.s),.42).applyMatrix4(a);Hm(Sm,Rm,e,o,s*.5,i),Hm(Sm,e,n,o,s*.42,i),Hm(Cm,n,l,c,s*.3,i);continue}let l=this.rest(r,zm);if(this.first&&(r.foot.copy(l),r.to.copy(l)),r.t<1){r.t=Math.min(1,r.t+e/this.stride),r.to.lerp(l,.2);let t=r.t*r.t*(3-2*r.t);r.foot.lerpVectors(r.from,r.to,t),r.foot.y+=Math.sin(Math.PI*r.t)*.62*n,r.t===1&&this.onStep?.(r.foot)}else{let e=this.legs.some(e=>e!==r&&e.t<.6&&!e.lost&&(e.s===r.s&&Math.abs(e.i-r.i)===1||e.s!==r.s&&e.i===r.i)),t=Math.hypot(l.x-r.foot.x,l.z-r.foot.z)+Math.abs(l.y-r.foot.y)*.5;t>.55*n&&!e&&(r.from.copy(r.foot),r.to.copy(l).add(K(l.x-r.foot.x,0,l.z-r.foot.z).multiplyScalar(.35)),r.t=0),t>3.6*n&&r.foot.copy(l)}let u=r.foot,d=K(u.x-c.x*.16*n,u.y+.78*n,u.z-c.z*.16*n),f=Um(Rm,d,1.62*n,1.5*n,K(c.x*.5,1,c.z*.5),K());Hm(Sm,Rm,f,o,s,i),Hm(Sm,f,d,c,s*.72,i),Hm(Cm,d,u,c,s*.5,i)}this.first=!1;for(let e of this.claws){if(e.lost)continue;let r=K(e.s*.7,.66,.02).applyMatrix4(a),c=K(e.at.x+.05*Math.sin(t*1.7+e.s),e.at.y+.07*Math.sin(t*2.1+e.s*2),e.at.z).applyMatrix4(a),l=Um(r,c,.85*n,.8*n,K(e.s,-.25,-.1).transformDirection(a),K());Hm(Sm,r,l,o,s*.95,i),Hm(Sm,l,c,o,s*.86,i),Nm.copy(e.dir).transformDirection(a),Pm.copy(K(-e.s,.2,0).transformDirection(a)),Pm.addScaledVector(Nm,-Pm.dot(Nm)).normalize(),Fm.crossVectors(Nm,Pm);let u=n*(e.s>0?1.12:.98);Im.makeBasis(Nm,Pm,Fm).scale(Lm.set(u,u,u)).setPosition(c);let d=Im.clone();(e.s>0?wm:Tm).add(d,i);let f=e.open+.06*Math.sin(t*2.7+e.s*2);d.multiply(new Ht().makeRotationZ(f).setPosition(.6,.16,0)),(e.s>0?Em:Dm).add(d,i)}for(let e of[-1,1])Rm.set(e*.275,1.13,.33).applyMatrix4(a),Im.makeScale(.07*n,.07*n,.07*n).setPosition(Rm),Om.add(Im,ef)}hip(e,t=K()){return t.set(e.s*.9,.42-e.i*.34,-.1).applyMatrix4(this.g.matrixWorld)}dispose(){this.g.removeFromParent(),this.mat.dispose()}};function Gm(){let e=new I,t=X(3877920,.7),n=X(12104354,.9,0,{side:2}),r=new So({color:1452060,roughness:.25,clearcoat:.8,side:2}),i=X(9181714,.9,0,{side:2});for(let[r,i,a,o,s]of[[.62,.42,.5,-.5,.95],[-.5,.62,.75,.3,.8],[.74,-.42,-.1,-.85,.7],[-.78,-.12,.1,.9,.85],[-.62,.3,.55,.55,.6]]){let c=new I;if(c.position.set(r,i,.33-.18*Math.hypot(r,i)**3),c.rotation.set(-a+G,0,0),c.rotation.z=o,Z($(.011,.011,s,6),t,[0,s/2,0],[0,0,0],c),s>.65)for(let e=0;e<3;e++)Z(new z(.075,.2).translate(.038,0,0),n,[0,s-.13,0],[0,e*W/3,0],c);e.add(c)}{let n=new I;n.position.set(.36,.78,.2),n.rotation.set(.75,0,-.34),Z($(.018,.022,1.7,7),t,[0,.85,0],[0,0,0],n);let r=new z(.42,.95,6,14),a=r.attributes.position;for(let e=0;e<a.count;e++){let t=.5-a.getY(e)/.95,n=a.getX(e)/.42+.5;a.setZ(e,.09*Math.sin(t*7+n*2)),t>.98&&a.setY(e,a.getY(e)+.3*Ld(n*7,3,3))}r.computeVertexNormals(),Z(r,i,[.22,1.18,0],[0,0,0],n),e.add(n)}for(let t=0;t<9;t++){let n=Math.PI*(1.08+t/8*.84),i=J(.5,1.05),a=new z(J(.07,.13),i,2,12),o=a.attributes.position;for(let e=0;e<o.count;e++){let n=.5-o.getY(e)/i;o.setX(e,o.getX(e)*(1-.6*n)+.05*Math.sin(n*9+t)),o.setZ(e,.04*Math.sin(n*13+t*2))}a.computeVertexNormals(),a.translate(0,-i/2,0),Z(a,r,[Math.cos(n)*.92,Math.sin(n)*.86,.06],[.1,0,0],e)}return e}var Km=class{g=new I;flash=0;u={t:{value:0},f:{value:0},ph:{value:q()*9}};mats=[];constructor(){let e=this.u,t=`float pu=.5+.5*sin(t*2.6+ph);`,n=new yo({transparent:!0,depthWrite:!1,side:2,uniforms:e,vertexShader:`uniform float t,ph;varying vec3 n,v,o;void main(){${t}vec3 p=position;float k=smoothstep(.55,-.35,p.y);p.xz*=1.-.2*pu*k;p.y+=.1*pu*(1.-k)-.05*pu*k;o=position;vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform float t,f;varying vec3 n,v,o;void main(){float r=1.-abs(dot(normalize(n),v));float a=atan(o.z,o.x);float rib=pow(.5+.5*cos(a*16.),6.);float rim=pow(r,2.2);float low=smoothstep(-.1,-.42,o.y);vec3 c=vec3(.16,.62,.9)*(rim*1.5+rib*.16+low*.55)+vec3(1.3,.5,.14)*exp(-dot(o.xz,o.xz)*3.)*(1.-r)*(.55+.12*sin(t*9.))*smoothstep(.75,-.1,o.y);c+=vec3(.6,1.,1.2)*f*3.;gl_FragColor=vec4(c,clamp(rim*.8+rib*.12+low*.35+.2+f,0.,1.));}`}),r=Z(jp(`傘`,()=>Yd(Array.from({length:23},(e,t)=>{let n=t/22;return n<.8?[.86*Math.sin(n/.8*1.62),.72*Math.cos(n/.8*1.62)]:[.86-.12*((n-.8)/.2),-.04-.34*((n-.8)/.2)]}),48)),n,[0,0,0],[0,0,0],this.g);r.castShadow=r.receiveShadow=!1,r.renderOrder=2;let i=new yo({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:e,vertexShader:`attribute vec3 k;uniform float t,ph;varying float l,e;void main(){${t}l=k.x;e=k.z;vec3 p=position;float w=k.x*k.x*.5+k.x*.12;p.x+=w*(.55*sin(t*2.1+k.y*1.7-k.x*4.6+ph));p.z+=w*(.5*cos(t*1.8+k.y*2.3-k.x*4.1+ph));p.y+=.12*pu*k.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float f;varying float l,e;void main(){gl_FragColor=vec4((mix(vec3(.5,.36,.2),vec3(.1,.5,.8),smoothstep(0.,.5,l))+f)*pow(clamp(1.-l,0.,1.),1.1)*max(0.,1.-abs(e))*1.1,1.);}`}),a=Z(jp(`触手`,()=>{let e=[],t=[],n=[];for(let r=0;r<14;r++){let i=r/14*W,a=r%3==0,o=a?.18:.7,s=a?1.5:J(1.3,2.3),c=a?.13:.035,l=e.length/3;for(let n=0;n<=18;n++)for(let r of[-1,1]){let l=n/18,u=Math.cos(i)*o-Math.sin(i)*r*c*(1-.6*l)*(a?1+.5*Math.sin(n*1.7):1),d=Math.sin(i)*o+Math.cos(i)*r*c;e.push(u,-.3-l*s,d),t.push(l,i*2,r)}for(let e=0;e<18;e++){let t=l+e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}}let r=new vr;return r.setAttribute(`position`,new R(e,3)),r.setAttribute(`k`,new R(t,3)),r.setIndex(n),r}),i,[0,0,0],[0,0,0],this.g);a.castShadow=a.receiveShadow=!1,a.renderOrder=1,a.frustumCulled=!1;let o=Z(jp(`海月の火`,()=>new so(.17,18,14).scale(1,1.35,1)),jp(`海月の火の色`,()=>new Yr({color:new L(5,2.5,.8)})),[0,.02,0],[0,0,0],this.g);o.castShadow=!1,this.mats.push(n,i),Y.add(this.g)}draw(e,t){this.flash=Nd(this.flash,0,9,e),this.u.t.value=t,this.u.f.value=this.flash}dispose(){this.g.removeFromParent();for(let e of this.mats)e.dispose()}},qm=class{g=new I;flash=0;armoured=!0;c;shell;soft;mat;constructor(){let e=jp(`栄螺`,()=>{let e=new z(1,1,190,26),t=e.attributes.position,n=e.attributes.uv,r=[];for(let e=0;e<t.count;e++){let i=t.getX(e)+.5,a=(t.getY(e)+.5)*W,o=i*4.2*W,s=Math.exp((i-1)*3.35),c=V(Math.cos(a)),l=Math.max(0,Math.cos(o*1.75))**5*Math.exp(-((((a>Math.PI?a-W:a)-.5)/.34)**2))*U(.35,.7,i)*.85,u=.045*Math.cos(a*9)+.02*Math.sin(o*9),d=s*.6*(1+u+l),f=s*.52+d*Math.cos(a),p=1.62*(1-s)+d*Math.sin(a)*1.02-.1;t.setXYZ(e,Math.cos(o)*f,p,Math.sin(o)*f),n.setXY(e,i*14,a/2);let m=Ld(i*40,a*2+5,4),h=.5+.5*Math.sin(o*3+m*5),g=new L(.08,.075,.05).lerp(new L(.3,.26,.17),m).lerp(new L(.22,.07,.035),h*.5).lerp(new L(.7,.62,.48),V(l*.9));c<.1&&g.multiplyScalar(.7),r.push(g.r,g.g,g.b)}return e.setAttribute(`color`,new R(r,3)),e.computeVertexNormals(),e.rotateY(-.35),e});this.mat=dp.clone(),this.mat.roughness=.5,this.mat.clearcoat=.5,this.mat.color.setScalar(1.05),this.mat.customProgramCacheKey=()=>`栄螺`,this.mat.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+Am)},this.shell=Z(e,this.mat,[.04,.66,-.62],[-.42,.5,.3],this.g),this.shell.scale.setScalar(.92),this.soft=Z(jp(`中身`,()=>cp([K(0,0,0),K(0,.32,-.42),K(.12,.82,-.62),K(.4,1,-.4),K(.44,.76,-.16)],e=>.33*(1-.8*e)*(1+.1*Math.sin(e*44)),new L(.3,.1,.065),new L(.35,.17,.12),44,16)),this.mat,[0,.25,-.2],[0,0,0],this.g),this.soft.visible=!1,this.c=new Wm(.5),this.c.claws[0].at.set(1.2,.7,1.3),this.c.claws[1].at.set(-1.05,.62,1.2);for(let e of this.c.claws)e.dir.set(-e.s*.3,.35,1);Y.add(this.g)}crack(){this.armoured=!1,this.shell.visible=!1,this.soft.visible=!0}draw(e,t){this.flash=Nd(this.flash,0,9,e),this.mat.emissive.setRGB(this.flash*.5,this.flash*.8,this.flash),this.c.flash=this.flash,this.c.draw(e,t)}dispose(){this.g.removeFromParent(),this.c.dispose(),this.mat.dispose()}},Jm=class{g=new I;w=[];flash=0;ph=q()*9;wm;constructor(){let e=jp(`ひれ`,()=>Jd(256,128,e=>{e.beginPath(),e.moveTo(2,40),e.bezierCurveTo(60,4,190,-6,254,22),e.bezierCurveTo(236,60,150,112,60,126),e.bezierCurveTo(30,110,6,80,2,58),e.closePath(),e.clip();let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,`#d6ecf2`),t.addColorStop(.5,`#5f9cb8`),t.addColorStop(1,`#24506e`),e.fillStyle=t,e.fillRect(0,0,256,128),e.strokeStyle=`#0d2a3cb0`;for(let t=0;t<15;t++)e.lineWidth=2.4,e.beginPath(),e.moveTo(2,48),e.lineTo(260,-10+t*13+t*t*.5),e.stroke();e.fillStyle=`#0d2a3c80`;for(let t=0;t<16;t++)e.beginPath(),e.arc(70+q()*160,14+q()*70,3+q()*5,0,7),e.fill()}));Z(jp(`飛魚の身`,()=>{let e=cp([K(0,0,-.62),K(0,.015,-.3),K(0,.01,.15),K(0,.02,.56)],e=>.125*Math.sin(Math.PI*V(e*.88+.09))**.62+.006,ef,ef,26,14);e.scale(.82,1.12,1),dm(e,(e,t,n)=>new L(.5,.62,.68).lerp(new L(.015,.07,.14),U(-.01,.06,t)).multiplyScalar(.8+.4*Ld(e*40,n*30,2)));let t=new vr;return t.setAttribute(`position`,new R([0,.02,.5,0,.3,.86,0,.05,.68,0,.02,.5,0,0,.68,0,-.36,.94],3)),t.setAttribute(`uv`,new R(Array(12).fill(.5),2)),t.computeVertexNormals(),dm(t,()=>new L(.1,.24,.32)),jd([um(e),t])}),jp(`飛魚の色`,()=>new So({vertexColors:!0,metalness:.55,roughness:.24,clearcoat:1,side:2,emissive:797240,emissiveIntensity:.8})),[0,0,0],[0,0,0],this.g);for(let e of[-1,1])Z(jp(`飛魚の目`,()=>new so(.032,10,8)),km,[e*.075,.035,-.47],[0,0,0],this.g).castShadow=!1;this.wm=new xo({map:e,emissiveMap:e,emissive:10475758,emissiveIntensity:.5,side:2,alphaTest:.5,roughness:.4});for(let e of[1,-1])this.w.push(Z(jp(`翼`+e,()=>new z(1,.46,6,3).rotateX(-G).translate(.5,0,.12).scale(e,1,1)),this.wm,[e*.06,.03,-.2],[0,0,0],this.g)),this.w.push(Z(jp(`腹びれ`+e,()=>new z(.4,.22,2,2).rotateX(-G).translate(.2,0,.06).scale(e,1,1)),this.wm,[e*.05,-.03,.26],[0,0,0],this.g));Y.add(this.g)}draw(e,t){this.flash=Nd(this.flash,0,9,e),this.wm.emissiveIntensity=.5+this.flash*5;let n=.2+.16*Math.sin(t*34+this.ph)+.08*Math.sin(t*3+this.ph);this.w.forEach((e,t)=>e.rotation.z=(t<2?1:-1)*n)}dispose(){this.g.removeFromParent(),this.wm.dispose()}},Ym=class{rt=new zt(640,360,{type:g});mat=new Ht;eye=new ds;n=0;y;hide;constructor(e,t){this.y=e,this.hide=t}draw(e,t){if(this.n++%[1,2,2,3,4][t])return;let n=K(0,1,0),r=K(0,this.y,0),i=K().setFromMatrixPosition(Vd.matrixWorld),a=new Ht().extractRotation(Vd.matrixWorld),o=r.clone().sub(i);if(o.y>0)return;o.reflect(n).negate().add(r);let s=K(0,0,-1).applyMatrix4(a).add(i),c=r.clone().sub(s).reflect(n).negate().add(r),l=this.eye;l.position.copy(o),l.up.set(0,1,0).applyMatrix4(a).reflect(n),l.lookAt(c),l.near=Vd.near,l.far=Vd.far,l.updateMatrixWorld(),l.projectionMatrix.copy(Vd.projectionMatrix),this.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse);let u=new Tr().setFromNormalAndCoplanarPoint(n,r).applyMatrix4(l.matrixWorldInverse),d=new Lt(u.normal.x,u.normal.y,u.normal.z,u.constant),f=new Lt,p=l.projectionMatrix.elements;f.set((Math.sign(d.x)+p[8])/p[0],(Math.sign(d.y)+p[9])/p[5],-1,(1+p[10])/p[14]),d.multiplyScalar(2/d.dot(f)),p[2]=d.x,p[6]=d.y,p[10]=d.z+1-.003,p[14]=d.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let m=this.hide().filter(e=>e.visible),h=e.getRenderTarget(),g=e.shadowMap.needsUpdate;for(let e of m)e.visible=!1;e.shadowMap.needsUpdate=!1,e.setRenderTarget(this.rt),e.clear(),e.render(Y,l),e.setRenderTarget(h),e.shadowMap.needsUpdate=g;for(let e of m)e.visible=!0}dispose(){this.rt.dispose()}},Xm=-1.6,Zm=-227,Qm=3.1,$m=[-197,-219],eh={x:e=>3.4*Math.cos((e+212)*.0205),slope:e=>-.0697*Math.sin((e+212)*.0205),deck:()=>0},th=e=>H(Qm,7.4,U($m[0]+.4,$m[0]-.4,e)*U($m[1]-.4,$m[1]+.4,e)),nh={value:new F(1,1,1)},rh=`uniform vec3 g,md;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
    vec3 sky(vec3 v){float e=max(v.y,0.),s=max(0.,dot(v,g));vec2 q=v.xz/(e+.2);
    vec3 c=mix(vec3(.046,.098,.136),vec3(.006,.015,.04),smoothstep(0.,.55,e));c+=vec3(.42,.62,.8)*(pow(s,6.)*.085+pow(s,40.)*.13+pow(s,240.)*.16);c+=vec3(.3,.46,.56)*exp(-e*26.)*pow(max(0.,dot(normalize(v.xz+1e-5),normalize(g.xz))),14.)*.34;
    vec2 sp=v.xy/max(.2,-v.z)*70.;float st=h(floor(sp)),sd=length(fract(sp)-.5-.3*(vec2(h(floor(sp)+3.),h(floor(sp)+9.))-.5));c+=vec3(.7,.85,1.)*step(.955,st)*smoothstep(.16,0.,sd)*(.35+.4*sin(t*2.+st*900.))*smoothstep(.1,.4,e)*(1.-pow(s,12.));
    vec3 rt=normalize(cross(vec3(0.,1.,0.),g)),up=cross(g,rt);vec2 mp=vec2(dot(v,rt),dot(v,up))/.062;float md2=length(mp),disc=smoothstep(1.02,.97,md2)*step(0.,dot(v,g)),mar=smoothstep(.36,.68,fb(mp*1.25+vec2(4.2,1.3)));
    float cl=smoothstep(.4,.78,fb(q*vec2(.95,1.5)+vec2(3.+t*.008,1.))),nr=pow(s,9.),th=cl*smoothstep(.0,.16,e);
    vec3 moon=mix(vec3(1.22,1.17,1.02),vec3(.4,.48,.53),mar*.92)*(1.-.24*md2*md2);
    c=mix(c,moon,disc*(1.-.72*th));float rim=cl*(1.-cl)*4.;
    c=mix(c,mix(vec3(.02,.042,.07),vec3(.22,.33,.4),nr*.8)+vec3(.5,.66,.74)*rim*(nr*1.05+pow(s,60.)*.7+.035),th*.74*(1.-disc*.45));return md*max(c,0.);}
`;function ih(e,t,n,r=26,i=12,a=0,o=1){let s=new z(1,1,r,i),c=s.attributes.position,l=s.attributes.uv;for(let r=0;r<c.count;r++){let i=H(a,o,c.getX(r)+.5),s=c.getY(r)*2,u=t*(.72+.28*Math.sin(Math.min(1,i*1.7)*G))*(1-U(.5,1,i)**1.7*.97),d=n*(1+.16*(1-i)**2+.95*U(.55,1,i)**2),f=Math.sign(s)*Math.abs(s)**.8;c.setXYZ(r,u*Math.sin(f*1.45)*(.9+.1*Math.abs(s)),d*(1-Math.cos(f*1.5))*.98+.5*n*U(.8,1,i)**2,(i-.5)*e),l.setXY(r,i*e*.35,s*t*.6)}return s.computeVertexNormals(),s}function ah(){let t=new Set(Y.children);Bd(K(0,.178,-1),[.36,.54,.7],[.5,.68,.86]),Y.fog.density=.0115,Y.add(new $o(7181496,1056799,.8));let n=new vs(12770559,2.7);Y.add(n,n.target),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-19,right:19,top:22,bottom:-14,near:5,far:100}),n.shadow.bias=-5e-4,n.shadow.normalBias=.035;let r=new si(new so(380,40,26),new yo({side:1,depthWrite:!1,uniforms:{g:{value:Rd},md:nh,t:{value:0}},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;${rh}void main(){gl_FragColor=vec4(sky(normalize(d)),1.);}`}));r.frustumCulled=!1,r.renderOrder=-1,Y.add(r);let i=Kd(`japanese_cedar_planks`,[1,1],{color:9080720}),a=Kd(`japanese_cedar_planks`,[1,1],{color:6249816}),o=Kd(`japanese_cedar_planks`,[1,1],{color:8618618}),s=Kd(`grey_roof_tiles_02`,[2,1],{color:5858414}),c=Kd(`damaged_plaster`,[1,.7],{color:9277836}),l=Kd(`hinoki_planks`,[1,1],{color:13123615,emissive:2886148}),u=Kd(`cobblestone_large_01`,[.6,.6],{color:7634816}),d=Kd(`japanese_cedar_bark`,[1,2],{color:7304304,side:2}),f=Kd(`japanese_cedar_bark`,[1,3],{color:9212041}),p=X(1052432,.32),m=X(13211466,.3,1),h=X(1447706,.8),g=X(3752780,.6),_=X(10588524,.95),v=X(15328986,.9,0,{side:2});i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      float pd=smoothstep(.45,.66,.5+.26*sin(vMapUv.x*1.7+sin(vMapUv.y*2.3)*1.4)+.26*sin(vMapUv.y*3.1+vMapUv.x*.9));roughnessFactor=mix(.82,.24,pd);diffuseColor.rgb*=mix(.7,.4,pd);`).replace(`#include <opaque_fragment>`,`outgoingLight-=reflectedLight.directSpecular*.62;
#include <opaque_fragment>`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,pd*.8));`)};let y=Kd(`japanese_cedar_bark`,[1,2],{color:8684668});y.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vWy;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWy=(modelMatrix*vec4(position,1.)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vWy;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
float wet=smoothstep(-.55,-1.05,vWy);diffuseColor.rgb*=mix(1.,.24,wet);roughnessFactor=mix(roughnessFactor,.16,wet);`)};let b=Jd(512,256,e=>{let t=e.createRadialGradient(220,170,10,220,170,340);t.addColorStop(0,`#ffe7b4`),t.addColorStop(.4,`#ee9c4c`),t.addColorStop(1,`#6e2f12`),e.fillStyle=t,e.fillRect(0,0,512,256);for(let t=0;t<400;t++)e.fillStyle=`rgba(${q()<.5?`60,20,5`:`255,230,180`},${q()*.05})`,e.fillRect(q()*512,q()*256,4+q()*60,1+q()*3);e.fillStyle=`#1c0e06`;for(let t=0;t<=512;t+=43)e.fillRect(t-2,0,t%129<2?9:3,256);for(let t of[0,86,172,252])e.fillRect(0,t-2,512,4)}),x=new Yr({map:b,color:new L(1.25,1.08,.92)}),S=new Yr({map:b,color:new L(.5,.4,.33)}),C=X(658705,.35),w=X(461067,1),T=new Bf(260,[[`潮`,`#f0a24c`,`#3a0d06`],[`海`,`#cf3b1c`,`#1a0502`],[`潮宮`,`#f3dfb4`,`#1c0b06`,`#b3200f`]]),E=[],D=(e,t=1)=>E.push({p:e,k:t}),ee=new Yr({map:Jd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.3,`#ffffff8c`),t.addColorStop(.65,`#ffffff24`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,128,128)}),color:new L(.3,.13,.04),transparent:!0,blending:2,depthWrite:!1,fog:!1});{let e=new I,t=0;for(let n=17;n>-262;n-=.47){let r=th(n),s=gf(n,J(-.06,.06),-.05+J(-.012,.012));if(s.rotation.z=J(-.008,.008),s.rotation.y+=J(-.012,.012),Z(Q(r*2+J(-.16,.2),.1,.42,0),i,[0,0,0],[0,0,0],s),e.add(s),t%7==0)for(let i of[-1,1]){let a=t/7%2==0,s=a?J(.62,.95):.1,c=gf(n,i*(r+.02));if(Z($(.15,.17,5+s,12),y,[0,s-(5+s)/2,0],[J(-.03,.03),q()*6,J(-.03,.03)],c),a){Z($(.155,.15,.05,12),o,[0,s+.02,0],[0,0,0],c);for(let e=0;e<3;e++)Z(new co(.168,.026,6,16),_,[0,s-.24-e*.05,0],[G+J(-.06,.06),0,0],c)}Z(Q(.2,.26,3.4,.02),o,[0,-.24,1.6],[0,0,0],c),e.add(c)}if(t%14==0){let t=gf(n,0,-.62);Z(Q(r*2,.2,.2,.02),a,[0,0,0],[0,0,0],t),e.add(t)}++t%70==0&&(Y.add(Zd(e)),e=new I)}Y.add(Zd(e))}{let e=new I,t=0;for(let n=7;n>-196;n-=8.6,t++){let r=t%2?1:-1;if(n<-99&&n>-153)continue;let i=gf(n,r*3.08);Z($(.075,.1,3.9,10),o,[0,1.95,0],[0,0,r*.02],i),Z(Q(1.1,.09,.09,.01),o,[-r*.4,3.6,0],[0,0,r*.05],i),Z($(.03,.03,.8,6),h,[-r*.26,3.36,0],[0,0,r*.9],i),Z(Yd([[.13,0],[.1,.05],[0,.12]],10),h,[0,3.9,0],[0,0,0],i),e.add(i),T.add(hf(r*2.3,3.6,n),.95,t%3==0?2:t%3==1?0:1),Z(new z(4.2,4.2),ee,[-r*.8,.03,0],[-G,0,0],i).castShadow=!1,D(hf(r*1.9,2.5,n),1),t%5==4&&(Y.add(Zd(e)),e=new I)}Y.add(Zd(e))}let te=(e,t,n,r,i,o,s=[0,0,0])=>{let c=new I;c.position.set(o[0],o[1],o[2]),c.rotation.set(s[0],s[1],s[2]),Z(ih(e,t,n),r,[0,0,0],[0,0,0],c);let l=r=>Xd(Array.from({length:14},(i,a)=>{let o=a/13,s=t*(.72+.28*Math.sin(Math.min(1,o*1.7)*G))*(1-U(.5,1,o)**1.7*.97),c=n*(1+.16*(1-o)**2+.95*U(.55,1,o)**2);return K(r*s*.995,c*.95+.5*n*U(.8,1,o)**2,(o-.5)*e)}),.045,26,6);for(let e of[-1,1])Z(l(e),a,[0,0,0],[0,0,0],c);for(let r of[.22,.42,.62])Z(Q(t*1.8*(r>.5?.86:1),.06,.2,0),a,[0,n*.72,(r-.5)*e],[0,0,0],c);return Z(Q(t*1.44,n*1.05,.07,0),a,[0,n*.58,-e/2+.03],[0,0,0],c),i.add(c),c},ne=Kd(`hinoki_planks`,[1,1],{color:7959658,side:2}),re=X(16777215,.95,0,{side:2,transparent:!1,alphaTest:.4,map:Jd(256,256,e=>{e.clearRect(0,0,256,256),e.strokeStyle=`#5d8a86`,e.lineWidth=3;for(let t=-256;t<512;t+=21)for(let n of[1,-1])e.beginPath(),e.moveTo(t,n>0?0:256),e.lineTo(t+256,n>0?256:0),e.stroke()})}),O=new So({color:3111528,roughness:.06,clearcoat:1,emissive:735792,emissiveIntensity:.9}),ie=[[`大漁`,`#b3261a`,`#f6ecd2`,`#1d3f6e`],[`潮宮`,`#1d3f6e`,`#f6ecd2`,`#b3261a`],[`海上安全`,`#e9dfc6`,`#8f1d12`,`#1d3f6e`]].map(([e,t,n,r])=>X(16777215,.9,0,{side:2,map:Jd(600,380,i=>{i.fillStyle=t,i.fillRect(0,0,600,380);for(let e=0;e<3;e++)for(let t=-1;t<9;t++)for(let n=0;n<3;n++)i.beginPath(),i.arc(t*80+e%2*40,390-e*30+n*4,40-n*13,Math.PI,0),i.fillStyle=n%2?`#f6ecd2`:r,i.fill();for(let e=0;e<500;e++)i.fillStyle=`rgba(0,0,0,${q()*.06})`,i.fillRect(q()*600,0,1+q()*3,380);i.fillStyle=n,i.textAlign=`center`,i.textBaseline=`middle`;let a=[...e],o=560/a.length;i.font=Rf(Math.min(230,o*.98)),a.forEach((e,t)=>i.fillText(e,300+(t-(a.length-1)/2)*o,158))})})),k=(e,t,n,r)=>{let i=J(4.7,5.5),l=J(6.4,7.6),u=J(2.3,2.6),d=J(1.9,2.3),f=gf(e,t*(Qm+r)),p=new I,m=u+d,_=(n*7+(t>0?3:0))%5<3,v=n%3==0?c:n%3==1?o:a,b=i*J(.27,.33),E=i/2;p.rotation.y=-t*G,f.add(p);for(let e of[-E,E])for(let t of[0,-l*.5,-l])Z($(.16,.18,4.4,10),y,[e,-2.25,t-.05],[0,0,0],p);Z(new z(i,u+1.6),w,[0,u/2-.6,-l*.62],[0,0,0],p);for(let e of[-E,E])Z(Q(.14,u+.5,l,0),o,[e,u/2-.25,-l/2],[0,0,0],p);let ie=i*.62,k=(i-ie)/2;for(let e of[-1,1])Z(Q(k,u+.35,.12,0),v===c?o:v,[e*(E-k/2),u/2-.17,0],[0,0,0],p);Z(Q(i+.1,.24,.24),a,[0,u-.02,.02],[0,0,0],p);for(let e of[-1,1])Z(Q(.16,u+.5,.18),a,[e*ie*.5,u/2-.2,.03],[0,0,0],p);Z(Q(i,.12,l*.3,0),o,[0,-.24999999999999997,-l*.48],[0,0,0],p),_&&(Z(new z(ie*.7,u*.55),S,[0,u*.52,-l*.6],[0,0,0],p).castShadow=!1),(n+ +(t>0))%2&&te(4.6,.72,.6,ne,p,[J(-.3,.3),-1.58,-.6+J(-.6,.3)],[0,0,J(-.04,.04)]),Z(Q(i,d+.2,.14,0),v,[0,u+d/2,-.05],[0,0,0],p);for(let e of[-E,E])Z(Q(.14,d,l,0),v,[e,u+d/2,-l/2],[0,0,0],p);for(let e of[-E,-i/6,i/6,E])Z(Q(.15,d+.2,.2),a,[e,u+d/2,0],[0,0,0],p);let ae=(n*5+(t>0?2:0))%4,A=ae===0?C:ae===3?S:x;Z(new z(i*.62,d*.56),A,[0,u+d*.56,.035],[0,0,0],p).castShadow=!1;for(let e=0;e<13;e++)Z(new Ii(.04,d*.58,.04),h,[-i*.31+e*i*.62/12,u+d*.56,.08],[0,0,0],p).castShadow=!1;for(let e of[.27,.85])Z(Q(i*.68,.09,.14,0),a,[0,u+d*e,.05],[0,0,0],p);for(let e of[.3,.68]){Z(new z(1.15,d*.5),(n+ +(e>.5))%3?x:S,[t*(E+.08),u+d*.55,-l*e],[0,t*G,0],p).castShadow=!1;for(let n=0;n<6;n++)Z(new Ii(.04,d*.54,.04),h,[t*(E+.11),u+d*.55,-l*e-.575+n*.23],[0,0,0],p).castShadow=!1;for(let n of[.28,.82])Z(Q(.12,.08,1.35,0),a,[t*(E+.08),u+d*n,-l*e],[0,0,0],p)}for(let e of[.02,.5,.98])Z(Q(.2,u+d,.16),a,[t*E,(u+d)/2,-l*e],[0,0,0],p);Z(Q(.2,.18,l,0),a,[t*E,u,-l/2],[0,0,0],p);{let e=.95,t=.42;Z(new z(i+.4,e),s,[0,u+.2,.4],[-G+t,0,0],p);for(let n=0;n<18;n++)Z($(.055,.055,e,6,!0),g,[-E-.1+n*(i+.2)/17,u+.24,.4],[G+t,0,0],p).castShadow=!1;Z(Q(i+.4,.07,.07,0),g,[0,u+.02,.82],[0,0,0],p)}if(n%2){for(let e of[.52,.86])Z(Q(i*.86,.06,.07,0),a,[0,u+e,.78],[0,0,0],p);for(let e=0;e<7;e++)Z(Q(.05,.5,.05,0),a,[-i*.43+e*i*.86/6,u+.62,.78],[0,0,0],p)}let oe=.55,se=Math.hypot(E+oe,b*(1+oe/E)),ce=Math.atan2(b,E),le=l+1.5;for(let e of[-1,1]){let t=new I;t.position.set(e*(E+oe)*.5,m+b-b*(1+oe/E)/2+.12,-l/2+.35),t.rotation.z=-e*ce,p.add(t);let n=new z(se,le),r=n.attributes.uv;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e);r.setXY(e,n*le*.42,t*se*.5)}Z(n,s,[0,.03,0],[-G,0,0],t),Z(Q(se,.07,le-.1,0),a,[0,-.05,0],[0,0,0],t);for(let e=0;e<25;e++)Z($(.065,.065,se,6,!0),g,[0,.06,-le/2+.12+e*(le-.24)/24],[0,0,G],t).castShadow=!1;Z(Q(se,.24,.08,.01),a,[0,-.08,le/2],[0,0,0],t)}{let e=new ao(new _a([new P(-E,0),new P(E,0),new P(0,b)])),t=e.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,t.getY(e)*.6,t.getX(e)*.6);Z(e,v,[0,m,0],[0,0,0],p),Z(Q(.5,.4,.06,0),h,[0,m+b*.36,.02],[0,0,0],p)}if(Z($(.15,.15,le+.1,10),g,[0,m+b+.2,-l/2+.35],[G,0,0],p),Z(Q(.42,.5,.12,.03),g,[0,m+b+.24,le/2-l/2+.4],[0,0,0],p),n%3!=2&&(T.add(f.localToWorld(p.localToWorld(K(ie*.5+.32,u-.12,.45)).sub(f.position).applyQuaternion(f.quaternion.clone().invert())),.8,n%2?0:2),D(hf(t*(Qm+r-1),1.7,e),.8),Z(new z(2.8,2.8),ee,[ie*.5+.2,u-.9,.1],[0,0,0],p).castShadow=!1),n%3==1){let e=new z(1.7,1.7,10,10),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e);t.setXYZ(e,r,i+.24*(r/.85)**2*(.5+i/1.7),.07*Math.sin(r*9+i*3)),n.setXY(e,n.getX(e)*2.4,n.getY(e)*2.4)}e.computeVertexNormals(),Z(e,re,[-E+.75,u-.95,.3],[0,0,0],p);for(let e=0;e<4;e++)Z(new so(J(.13,.19),18,14),O,[-E+.25+e*.36,u-.55-Math.abs(e-1.5)*-.14-.4,.42],[0,0,0],p)}return f.updateMatrixWorld(!0),f};{let e=new I,t=0;for(let n=9;n>-88;n-=6.15,t++){for(let r of[-1,1])if(r>0?t<1||t>7:t<9||t>14)e.add(k(n+J(-.2,.2),r,t*2+ +(r>0),J(1.5,2.3)));else{let i=gf(n,r*5.1,-1.55);te(5.4,.8,.66,ne,i,[r*.4,0,0],[0,J(-.2,.2),.02]),t%2&&te(4.6,.7,.6,ne,i,[r*4.6,0,-1.4],[0,J(.2,.6),-.03]),e.add(i)}t%3==2&&(Y.add(Zd(e)),e=new I)}Y.add(Zd(e))}{let e=new I;[-2,-19,-33,-47,-62,-78,-92].forEach((t,n)=>{let r=n%2?-1:1,i=gf(t,r*3.35);Z($(.035,.055,6.6,8),o,[0,2.6,0],[0,0,-r*.06],i);let a=new z(2.3,1.45,22,10),s=a.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e)/2.3+.5;s.setZ(e,.2*Math.sin(t*8+n*2+s.getY(e))*t),s.setY(e,s.getY(e)-.28*t*t)}if(a.computeVertexNormals(),r>0){a.attributes.uv;for(let e=0;e<s.count;e++)s.setZ(e,.2*Math.sin((.5-s.getX(e)/2.3)*8+n*2+s.getY(e))*(.5-s.getX(e)/2.3));a.computeVertexNormals()}Z(a,ie[n%3],[-r*1.2,5,0],[0,0,0],i),e.add(i)}),Y.add(Zd(e))}let ae=(e,t,n,r,i,a,o)=>{let s=new Ii(e,t,n,40,1,1),c=s.attributes.position,l=s.attributes.uv;for(let t=0;t<c.count;t++){let n=c.getX(t);c.setY(t,c.getY(t)+r*(Math.abs(n)/(e/2))**2.4),l.setXY(t,c.getY(t)*.6,n*.6)}s.computeVertexNormals(),Z(s,a,[0,i,0],[0,0,0],o)},A=Kd(`hinoki_planks`,[1,1],{color:13123615,emissive:2886148});A.onBeforeCompile=y.onBeforeCompile;{let e=new I;[...Array(8).keys()].forEach(t=>{let n=-100-t*5.4-(t>3?17:0),r=gf(n),i=5.3+t%2*.25;for(let e of[-1,1])Z($(.2,.26,i+2.6,22),A,[e*3.85,(i-2.6)/2,0],[0,0,e*.022],r),Z($(.33,.36,.7,20),p,[e*3.94,-1.25,0],[0,0,0],r),Z($(.27,.27,.07,20),m,[e*3.92,-.8400000000000001,0],[0,0,0],r);Z(Q(8.7,.34,.24,.02),l,[0,i-.95,0],[0,0,0],r),ae(9.7,.36,.42,.42,i+.12,l,r),ae(10.3,.17,.66,.47,i+.38,p,r),Z(Q(.5,.78,.09,.02),p,[0,i-.44,.17],[-.12,0,0],r);for(let e of[-1,1])T.add(hf(e*2.5,i-1.12,n),.82,t%2?2:0);t%2&&D(hf(0,i-1.7,n),1.1),e.add(r),t%3==2&&(Y.add(Zd(e)),e=new I)}),Y.add(Zd(e))}let oe=(e,t=1)=>{let n=new I;n.scale.setScalar(t),e.add(n),Z(Yd([[.95,-1.2],[.8,.2],[.7,.28],[.7,.46],[.44,.56],[.26,.9],[.22,1.5],[.3,1.9],[.62,2.1],[.62,2.26],[0,2.26]],6),u,[0,0,0],[0,0,0],n);for(let e=0;e<4;e++)Z(Q(.12,.66,.12),u,[e&1?.3:-.3,2.6,e&2?.3:-.3],[0,0,0],n);Z(new Ii(.54,.6,.54),x,[0,2.58,0],[0,0,0],n).castShadow=!1,Z(Yd([[1,2.86],[.96,2.98],[.5,3.22],[.2,3.42],[.26,3.6],[.13,3.8],[0,3.9]],6),u,[0,0,0],[0,0,0],n)};{let e=new I;for(let t=0;t<9;t++)for(let n of[-1,1]){let r=gf(-97-t*6.6+n,n*(7.5+t%3*2.2),Xm);r.rotation.y+=J(-.4,.4),oe(r,J(.72,.95)),e.add(r),t%4==3&&n>0&&(Y.add(Zd(e)),e=new I)}Y.add(Zd(e))}let se=Jd(256,512,e=>{e.fillStyle=`#8e1c14`,e.fillRect(0,0,256,512);for(let t=0;t<700;t++)e.fillStyle=`rgba(${q()<.5?`20,4,4`:`210,90,70`},${q()*.12})`,e.fillRect(q()*256,0,1+q()*3,512);e.fillStyle=`#e8d9b8c0`,e.save(),e.translate(128,170);for(let t of[-1,1])e.save(),e.scale(t,1),e.beginPath(),e.moveTo(3,40),e.bezierCurveTo(70,44,92,-10,60,-66),e.bezierCurveTo(40,-30,12,-10,3,40),e.fill(),e.beginPath(),e.ellipse(26,72,24,9,.35,0,7),e.fill(),e.restore();e.restore(),e.globalCompositeOperation=`destination-out`;for(let t=0;t<256;t+=3){let n=512-200*Ld(t*.045,3,4)**1.5*(.5+t/256);e.fillRect(t,n,4,512)}for(let t=0;t<9;t++)e.beginPath(),e.ellipse(q()*256,180+q()*300,4+q()*12,12+q()*34,q()-.5,0,7),e.fill()}),ce=X(16777215,.92,0,{side:2,map:se,alphaTest:.5,emissiveMap:se,emissive:4198410,emissiveIntensity:.5}),le=(e,t,n,r=[0,0,0],i=0)=>{let a=new I;a.position.set(t[0],t[1],t[2]),a.rotation.set(r[0],r[1],r[2]),Z($(.04,.055,n,8),f,[0,n/2,0],[0,0,0],a),Z($(.025,.025,n*.3,6),f,[n*.13,n*.98,0],[0,0,G],a);let o=new z(n*.27,n*.72,8,22),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getY(e),r=s.getX(e)/(n*.27)+.5,a=.5-t/(n*.72);s.setZ(e,n*.05*Math.sin(a*6+i+r*2)*(.3+a)),s.setX(e,s.getX(e)+n*.05*a*a*Math.sin(i))}o.computeVertexNormals(),Z(o,ce,[n*.15,n*.61,0],[0,0,0],a),e.add(a)},ue=(e,t,n,r,i,a)=>{let o=gf(e,t,Xm),s=new I;s.rotation.set(i*.4,r,i),o.add(s);let c=n*.17,l=n*.15;Z(ih(n,c,l,30,14,.52,1),d,[0,-l*.3,0],[0,0,0],s);for(let e=0;e<15;e++){let t=.03+e/14*.52,r=c*(.72+.28*Math.sin(Math.min(1,t*1.7)*G)),i=[J(.5,1.12),J(.5,1.12)];for(let e of[-1,1]){let a=i[e<0?0:1];Z(Xd(Array.from({length:8},(i,o)=>{let s=o/7*1.42*a;return K(e*r*Math.sin(s)*1.02,l*1.5*(1-Math.cos(s))-l*.3,(t-.5)*n+J(-.03,.03))}),n/12*.085,12,6),f,[0,0,0],[0,0,0],s)}}Z(Q(.28,.3,n*.62,.02),f,[0,-l*.24,-n*.2],[0,0,0],s);for(let e of[-1,1])for(let t of[.5,.86])q()<.75&&Z(Xd([0,.18,.36,.56].map(r=>{let i=c*(.72+.28*Math.sin(Math.min(1,r*1.7)*G));return K(e*i*Math.sin(t*1.42),l*1.5*(1-Math.cos(t*1.42))-l*.3+J(-.06,.06),(r-.5)*n)}),.07,14,5),f,[0,0,0],[0,0,0],s);if(a){let e=n*J(.62,.8),t=new I;t.position.set(0,0,-n*.03),t.rotation.z=J(-.16,.16)-i,t.rotation.x=J(-.12,.12),s.add(t),Z($(.1,.19,e,12),f,[0,e/2,0],[0,0,0],t),Z($(.07,.07,n*.42,8),f,[.1,e*.82,.16],[0,.3,G+.16],t);for(let r of[-1,1])Z($(.012,.012,e*.9,4),_,[r*n*.09,e*.42,0],[0,0,r*.24],t);le(t,[.12,e*.3,.2],e*.5,[0,.4,0],a)}return le(s,[c*.4,l*.3,n*.18],3.4,[.1,.3,-i+.14],a+2),n>13&&le(s,[-c*.5,l*.3,-n*.24],2.9,[-.1,-.2,-i-.2],a+4),o.updateMatrixWorld(!0),o},de=[];{let e=new I;[[-155,-9.5,14,.5,.2,1],[-160,9.2,13,-.7,-.26,2],[-169,-8.4,12,2.6,.32,0],[-174,10.5,16,.35,-.16,3],[-184,-10.6,17,-.4,.2,4],[-189,9.4,12,2.4,-.3,0],[-203,15.5,15,-.5,-.2,5],[-208,-16.5,16,.6,.18,6]].forEach((t,n)=>{e.add(ue(t[0],t[1],t[2],t[3],t[4],t[5]));for(let e=0;e<5;e++)de.push({p:hf(t[1]+J(-3,3),Xm+J(.7,3.6),t[0]+J(-4,4)),s:J(.5,1.1),c:[.24,.85,1.15],f:1});n%2&&(Y.add(Zd(e)),e=new I)}),Y.add(Zd(e))}for(let e=-156;e>-196;e-=9.5)de.push({p:hf((q()<.5?-1:1)*J(3.6,5),J(.4,1.6),e),s:.8,c:[.24,.85,1.15],f:1});{let e=new I,t=$m[0]-.6,n=$m[1]+.6,r=7.35,i=(t,n)=>{let r=gf(n,t);Z($(.1,.11,1.25,16),l,[0,.55,0],[0,0,0],r),Z(Yd([[0,.34],[.03,.27],[.1,.16],[.1,.08],[.06,.05],[.12,.02],[.12,-.05]],18),m,[0,1.2,0],[0,0,0],r),e.add(r)};for(let a of[-1,1]){for(let e=0;e<=7;e++)i(a*r,H(t,n,e/7));for(let[i,o]of[[.98,.055],[.56,.04]])Z(Xd(Array.from({length:12},(e,o)=>hf(a*r,i,H(t,n,o/11))),o,24,8),l,[0,0,0],[0,0,0],e);for(let o of[t,n]){i(a*3.7,o);for(let[t,n]of[[.98,.055],[.56,.04]])Z(Xd([hf(a*3.7,t,o),hf(a*5.5,t,o),hf(a*r,t,o)],n,8,8),l,[0,0,0],[0,0,0],e)}for(let t of[$m[0]-3,$m[1]+3.4]){let n=gf(t,a*6.2);oe(n,.62),e.add(n),D(hf(a*5.2,2.2,t),.9)}}Y.add(Zd(e))}{let e=gf(Zm),t=1.12,n=5.1;e.scale.setScalar(1.3),e.position.y=.5;let r=l.clone(),i=A.clone();for(let e of[r,i])e.emissive.set(4329735);i.onBeforeCompile=y.onBeforeCompile;for(let a of[-1,1]){let o=new zi(.62,.92,15.5*t,40,14),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=Math.atan2(s.getZ(e),s.getX(e)),n=s.getY(e),r=1+.05*Math.sin(t*3+n*.5)+.03*Math.sin(t*5-n);s.setX(e,s.getX(e)*r),s.setZ(e,s.getZ(e)*r)}o.computeVertexNormals(),Z(o,i,[a*n*t,5.2*t,0],[0,0,a*.03],e);for(let r of[-1,1]){let o=a*n*t*1.03,s=r*3.3;Z($(.36,.42,7.9,26),i,[o,1.6,s],[r*-.02,0,0],e),Z($(.5,.5,.1,26),m,[o,5.45,s],[0,0,0],e);let c=new I;c.position.set(o,5.66,s),e.add(c);for(let e of[-1,1])Z(Q(1,.09,1.5,.01),p,[e*.4,.12,0],[0,0,-e*.42],c);Z(Q(.16,.16,1.6,.02),p,[0,.36,0],[0,0,0],c)}for(let i of[1.5,4.3])Z(Q(.34,.52,7.8,.03),r,[a*n*t*1.03,i,0],[0,0,0],e)}Z(Q(14.4,.86,.55,.03),r,[0,9.1,0],[0,0,0],e),ae(18,.95,1,1.2,12.1,r,e),ae(19.2,.42,1.5,1.34,12.78,p,e),ae(19.4,.1,1.7,1.36,13.04,g,e),Z(Q(1.5,2.1,.2,.03),p,[0,10.6,.42],[-.12,0,0],e),Z(new z(1.22,1.8),X(16777215,.45,.3,{map:Jd(256,378,e=>{e.fillStyle=`#16303a`,e.fillRect(0,0,256,378),e.strokeStyle=`#cfa050`,e.lineWidth=9,e.strokeRect(12,12,232,354),e.fillStyle=`#e2b665`,e.font=Rf(128),e.textAlign=`center`,e.fillText(`潮`,128,168),e.fillText(`宮`,128,314)}),emissive:3811856,emissiveIntensity:.6}),[0,10.6,.53],[-.12,0,0],e);for(let t=0;t<3;t++)Z(Xd(Array.from({length:70},(e,n)=>{let r=n/69,i=.12+.2*Math.sin(Math.PI*r),a=r*46+t*W/3;return K(H(-5.2,5.2,r),8.6-.75*Math.sin(Math.PI*r)+Math.cos(a)*i,.5+Math.sin(a)*i)}),.16,190,8),_,[0,0,0],[0,0,0],e);for(let t of[-3.1,-1.05,1.05,3.1]){let n=8.4-.75*Math.sin(Math.PI*(t+5.2)/10.4);for(let r=0;r<4;r++)Z(new z(.36,.44),v,[t+(r%2?.17:-.03),n-.3-r*.33,.62+.02*r],[.1,.25,r%2?.25:-.25],e)}for(let e of[-1,1])for(let t of[.42,.72])T.add(hf(e*5.6*t*1.3,11.6,-226.9),1.4,t>.6?1:2);Y.add(Zd(e)),D(hf(0,5,-222),.8)}let fe=Jd(1024,256,e=>{e.fillStyle=`#0b1a22`,e.beginPath(),e.moveTo(0,256);for(let t=0;t<=1024;t+=3){let n=Math.sin(t/1024*Math.PI)**.7;e.lineTo(t,256-n*(70+150*Ld(t*.007+3,2,3))-6*q()*n)}e.lineTo(1024,256),e.fill()});for(let[e,t,n,r,i]of[[-118,-150,.9,170,34],[126,-190,-.9,190,40],[-170,-270,.5,150,26],[90,-330,-.2,110,13],[-88,-345,.2,90,10]]){let a=Z(new z(r,i),new Yr({map:fe,transparent:!0,color:10469580,depthWrite:!1}),[e,Xm+i/2-1,t],[0,n,0]);a.castShadow=a.receiveShadow=!1;for(let i=0;i<7;i++){let i=J(-.36,.36)*r;de.push({p:K(e+Math.cos(n)*i,Xm+J(.6,3),t-Math.sin(n)*i+2),s:J(.8,1.3),c:[1.5,.72,.26],f:0})}}for(let e=0;e<9;e++){let t=(e%2?1:-1)*(45+Math.abs(J(-70,70))),n=J(-330,-120);for(let e=0;e<3;e++)de.push({p:K(t+e*1.5,1,n),s:1.9,c:[1.7,1.35,.9],f:0})}let j=Jd(256,256,e=>{let t=new Float32Array(65536),n=e.createImageData(256,256);for(let e=0;e<65536;e++)t[e]=Ld(e%256/256*8,Math.floor(e/256)/256*8,4,8);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=(e,n)=>t[(n+256)%256*256+(e+256)%256],a=K((i(r-1,e)-i(r+1,e))*7,(i(r,e-1)-i(r,e+1))*7,1).normalize();n.data.set([(a.x+1)*127.5,(a.y+1)*127.5,(a.z+1)*127.5,255],(e*256+r)*4)}e.putImageData(n,0,0)},!1);j.wrapS=j.wrapT=e;let pe=[],me=new Ym(Xm,()=>[ge,be,...pe]),he={g:{value:Rd},md:nh,t:{value:0},nm:{value:j},mir:{value:me.rt.texture},mm:{value:me.mat},fogColor:{value:new L},fogDensity:{value:0},glowDir:zd.glowDir,glowCol:zd.glowCol},ge=new si(new z(700,700),new yo({fog:!0,uniforms:he,vertexShader:`#include <fog_pars_vertex>
uniform mat4 mm;varying vec3 w;varying vec4 mq;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;mq=mm*p;vec4 mvPosition=viewMatrix*p;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec3 w;varying vec4 mq;uniform sampler2D nm,mir;uniform vec3 g,md;uniform float t;
    #include <fog_pars_fragment>
    void main(){{vec3 v=w-cameraPosition;float d=length(v);v/=d;
    vec2 a=texture2D(nm,w.xz*vec2(.021,.03)+vec2(t*.006,t*.012)).xy-.5,b=texture2D(nm,w.xz*vec2(.075,.12)+vec2(-t*.014,t*.026)).xy-.5,c=texture2D(nm,w.xz*vec2(.27,.46)+vec2(t*.04,t*.05)).xy-.5;
    vec2 k=a*.5+b*.42*smoothstep(150.,20.,d)+c*.3*exp(-d*.045);vec3 m=normalize(vec3(k.x*.62,1.,k.y*.8));
    float f=.03+.97*pow(1.-clamp(dot(-v,m),0.,1.),4.2);
    // 映り込み: 波の斜面が見る向きに揃うので、縦に長く伸びて崩れる
    vec2 u=mq.xy/mq.w,o=vec2(k.x*.05,k.y*.16)/(1.+d*.012);float len=.055/(1.+d*.02);vec3 q=vec3(0.);for(int i=0;i<5;i++){float e=(float(i)-2.)*.5;q+=min(texture2D(mir,clamp(u+o*(1.+.35*e)+vec2(k.x*.012*e,len*e),.002,.998)).rgb,vec3(5.));}q*=.2;
    // 月の道: 細かな波の面が月を返す粒
    vec3 r=reflect(v,normalize(vec3(m.x*1.9,1.,m.z*1.5)));float s=max(0.,dot(r,g));vec3 moon=vec3(.86,.98,1.)*(pow(s,190.)*2.6+pow(s,24.)*.075);
    vec3 col=mix(vec3(.004,.02,.028)+vec3(.0,.022,.026)*smoothstep(.0,.35,k.y+k.x),q,f)+moon*md*smoothstep(1.5,14.,d);
    gl_FragColor=vec4(col,1.);}
    #include <fog_fragment>
    }`}));ge.rotation.x=-G,ge.position.y=Xm,ge.frustumCulled=!1,Y.add(ge);let _e=new vr;_e.setAttribute(`position`,new R(de.flatMap(e=>[e.p.x,e.p.y,e.p.z]),3)),_e.setAttribute(`color`,new R(de.flatMap(e=>e.c),3)),_e.setAttribute(`k`,new R(de.flatMap(e=>[e.s,e.f]),2));let ve=new ki(_e,new yo({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},h:{value:900}},vertexShader:`attribute vec3 color;attribute vec2 k;uniform float t,h;varying vec3 c;varying float f,o;void main(){vec3 p=position;o=fract(p.x*3.7+p.z*1.3)*6.28;f=k.y;p+=k.y*vec3(.5*sin(t*.5+o),.3*sin(t*.8+o*2.),.4*cos(t*.4+o));vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=max(1.,-m.z);c=color*(k.y>.5?(.6+.4*sin(t*2.3+o*3.))*smoothstep(80.,30.,d)*smoothstep(1.5,5.,d):.85+.15*sin(t*1.3+o));gl_PointSize=clamp(h*k.x*(k.y>.5?1.15:.9)/d,k.y>.5?0.:4.,150.);}`,fragmentShader:`uniform float t;varying vec3 c;varying float f,o;void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;if(f>.5){p.x+=.07*sin(p.y*13.-t*5.+o)*smoothstep(-.2,.5,p.y);p.x*=1.+1.6*smoothstep(-.15,.45,p.y);p.y*=mix(1.15,.72,step(0.,p.y+.12));p.y+=.1;}float r=length(p);float a=smoothstep(.42,0.,r);gl_FragColor=vec4(c*(a*a*.5+smoothstep(.13,.02,r)*1.5),1.);}`}));ve.frustumCulled=!1,Y.add(ve);let ye=Uf(18,[.3,.4,.46],-.9,.7),be=new gn,{dust:xe,update:Se}=Wf(`.25,.95,.9`,120,2.4),Ce=Gf(E,16749638),we=new Set([r,xe,ge,ve]),Te=Kf(e=>we.has(e)||ye.owns(e)||T.owns(e),170),Ee=Y.children.filter(e=>!t.has(e)),De=null;return nf.draw=(e,t)=>me.draw(e,t),{dispose(){nf.draw=null,me.dispose(),Vf(Ee),De?.dispose(),Y.environment=null},lamps:T,shock:(e,t)=>T.shock(e,t),update(e,t,i){Te(i),T.update(e,t,i);let a=r.material.uniforms;a.t.value=he.t.value=t,Vd.getWorldPosition(r.position),ge.position.x=Math.round(r.position.x),ge.position.z=Math.round(i/10)*10-120;let o=ve.material.uniforms;o.t.value=t,o.h.value=innerHeight,Ce(e,t,i);let s=hf(0,0,i-9);n.target.position.copy(s),n.position.copy(s).add(K(3,20,-44)),ye.update(t,i),Se(t,i)},hue:()=>nh.value.toArray(),mood(e,t,r){nh.value.set(e,t,r),Y.fog.color.set(2046278).multiply(new L(e,t,r)),n.color.set(12770559).lerp(new L(e,t,r),.3),n.intensity=2.7*(e*.4+t*.4+r*.2)},async captureEnv(e,t){pe=t,ge.visible=!1,De=await qf(e,t,De,.9),ge.visible=!0},floor:(e,t)=>Math.abs(e-ff(t))<th(t)+.2?0:-99}}var oh=new L(.8,1.6,2),sh=new L(.5,2.6,4),ch=new L(5,2.1,.6),lh=new L(.8,.75,.62),uh=()=>Vd.getWorldPosition(K()),dh=K(),fh=K(),ph=K(),mh=new Ht,hh=(e,t,n=0)=>(ph.copy(t).normalize(),fh.set(Math.sin(n),Math.cos(n),0),dh.crossVectors(fh,ph).normalize(),fh.crossVectors(ph,dh),e.setFromRotationMatrix(mh.makeBasis(dh,fh,ph))),gh=(e,t)=>Math.abs(e-ff(t))<th(t)?.02:Xm-.5,_h=[[4.6,-1.7,21,0],[3.6,-.5,19.6,.1],[2.9,.34,18.6,.3],[.6,.34,17,.45],[2,.36,14.6,.5],[.9,.9,12,.6],[.4,1.75,9,.85],[.15,2.45,6.6,1],[0,2.75,5.1,1]],vh=class extends $p{c=new Wm(.46);side;slot;p=K();pos=new Xi(_h.map(e=>K(e[0],e[1],e[2])));wet=!1;constructor(e,t,n,r){super(e,t,n),this.side=r<0?-1:1,this.slot=r,this.name=`crab`,this.minU=.1,this.c.stride=.11,this.c.floor=(e,t)=>gh(e,t)+Math.max(0,this.c.g.position.y-.62)}aim(e){return e.copy(this.c.g.position).add(K(0,.12,0))}move(e,t){let n=V(this.u),r=V(n+.018*Math.sin(n*46));this.pos.getPoint(r,this.p);let i=this.p.x*this.side+this.slot*U(.5,.95,r),a=this.p.y+this.jolt*.06,o=this.p.z+this.jolt*.2,s=U(.55,.85,r);if(a+=.08*Math.sin(t*4+this.slot)*s,i+=.12*Math.sin(t*3+this.slot*2)*s,this.strikeT>=0){let e=this.ends();i=H(i,0,e),a=H(a,2.9,e),o=H(o,.5,e)}Xp(this.g,i,a,o,this.p),this.c.g.position.copy(this.p);let c=uh().sub(this.p).normalize();c.y+=H(1.25,.12,s),hh(this.c.g.quaternion,c,.16*Math.sin(t*5+this.slot)),this.c.yaw=pf(this.g.z-o);let l=this.strikeT>=0||s>.7?.35+.35*Math.abs(Math.sin(t*7+this.slot)):.2;for(let e of this.c.claws)e.open=l,e.at.set(e.s*H(1.15,1.35,s),H(.95,1.3,s),H(.5,.8,s)),e.dir.set(-e.s*.45,1,H(.1,.55,s));this.c.glare=.5+s*.7,!this.wet&&this.p.y>-.3&&(this.wet=!0,this.g.fx.splash(Xp(this.g,this.p.x>ff(this.p.z)?3.6:-3.6,Xm,o),.35))}draw(e,t){this.c.draw(e,t)}struck(){let e=this.aim(K());return this.c.flash=1,this.g.fx.shell(e,34,7,.2),this.g.fx.burst(e,44,9,sh,.1,.55),this.g.fx.burst(e,20,6,ch,.1,.4),this.g.fx.puff(e,K(0,1,0),.6,2.4,.9,.55,11123906),this.g.snd.sfx(`crack`,{v:.8,wet:.2,rate:1.15}),super.struck()}dispose(){this.c.dispose()}},yh=class extends $p{m=new Km;x;p=K();wet=!1;constructor(e,t,n,r){super(e,t,n),this.x=r,this.name=`jelly`,this.label=1.05,this.score=130,this.minU=.1}aim(e){return e.copy(this.m.g.position).add(K(0,.05,0))}move(e,t){let n=V(this.u),r=U(0,.3,n),i=U(.08,1,n),a=.14*Math.sin(t*2.6),o=this.x*H(3.4,1,U(0,.55,n))+.4*Math.sin(t*1.1+this.x),s=H(-2.4,3.75,r)+a-.35*i+this.jolt*.1,c=H(20,5.6,i)+this.jolt*.25;if(this.strikeT>=0){let e=this.ends();o=H(o,0,e),s=H(s,3.1,e),c=H(c,.5,e)}Xp(this.g,o,s,c,this.p),this.m.g.position.copy(this.p),this.m.g.rotation.set(.12*Math.sin(t*1.3+this.x),t*.2,.16*Math.sin(t*1.1+this.x)),!this.wet&&s>-1.6&&(this.wet=!0,this.g.fx.splash(Xp(this.g,o,Xm,c),.3))}draw(e,t){this.m.draw(e,t)}struck(){let e=this.aim(K());return this.m.flash=1,this.g.fx.burst(e,90,6,sh,.14,1,-2.5),this.g.fx.burst(e,40,8,ch,.15,.7,-2),this.g.fx.ring(e,3,.4,sh),this.g.fx.puff(e,K(0,.8,0),.8,3,1,.5,8828100),this.g.fx.boom(e,26,6738175),this.g.snd.sfx(`bubble`,{v:.9,wet:.3}),this.g.snd.sfx(`burn`,{v:.5,rate:1.2}),super.struck()}dispose(){this.m.dispose()}},bh=class extends $p{m=new qm;x;refill;back=0;p=K();constructor(e,t,n,r,i){super(e,t,n),this.x=r,this.hp=2,this.refill=i,this.name=`yado`,this.score=220,this.label=1.45,this.m.g.scale.setScalar(1.12),this.m.c.floor=gh,this.m.c.stride=.16,this.minU=.06}aim(e){return e.copy(this.m.g.position).add(K(0,this.m.armoured?.95:.6,.2))}move(e,t){this.back=Nd(this.back,0,2.2,e);let n=V(this.u),r=1-(1-n)**1.7,i=U(.38,.95,n),a=H(this.x*1.7+2.6*Math.sign(this.x||1)*(1-U(0,.2,n)),this.x,r)+.25*Math.sin(t*1.1),o=.36+.05*Math.abs(Math.sin(t*6))+i*1.35,s=H(27,9.2,r)+this.back*3.4+this.jolt*.2;if(this.strikeT>=0){let e=this.ends();a=H(a,0,e),o=H(o,2.4,e),s=H(s,.4,e)}Xp(this.g,a,o,s,this.p);let c=this.m.g;c.position.copy(this.p);let l=uh();c.rotation.set(0,Math.atan2(l.x-this.p.x,l.z-this.p.z)+.1*Math.sin(t*1.4),.05*Math.sin(t*6));let u=this.m.c;u.g.position.copy(this.p).add(K(0,.18,0));let d=l.sub(this.p).normalize();d.y=1.5,hh(u.g.quaternion,d),u.yaw=pf(this.g.z-s);for(let e of u.claws)e.open=.25+.3*Math.abs(Math.sin(t*4+e.s))*U(.4,1,n);u.glare=1}draw(e,t){this.m.draw(e,t)}struck(){let e=this.aim(K());return this.m.flash=1,this.hp===2?(this.m.crack(),this.g.fx.shell(e,60,8,.4,lh),this.g.fx.burst(e,60,11,oh,.1,.5),this.g.fx.puff(e,K(0,1,0),.8,3,.9,.5),this.g.snd.sfx(`clang`,{v:.6,wet:.3,rate:.7}),this.g.snd.sfx(`crack`,{v:.8,wet:.2,rate:.7}),this.back=1,this.u=Math.max(.3,this.u-.25),this.ty=this.refill(),this.g.toast(`殻、割った`)):(this.g.fx.shell(e,40,8,.26),this.g.fx.burst(e,90,11,sh,.14,.8),this.g.fx.burst(e,40,8,ch,.14,.6),this.g.fx.puff(e,K(0,1,0),1,3.6,1.1,.6,11123906),this.g.fx.boom(e,30,6738175),this.g.snd.sfx(`crack`,{v:1,wet:.3})),super.struck()}dispose(){this.m.dispose()}},xh=class extends $p{m=new Jm;a;p=K();q=K();wet=!1;side;constructor(e,t,n,r){super(e,t,n),this.a=r,this.side=Math.cos(r)<0?-1:1,this.name=`fish`,this.score=50,this.label=.72,this.minU=.09,this.m.g.scale.setScalar(1.75)}aim(e){return e.copy(this.m.g.position)}move(e,t){let n=V(this.u),r=1-(1-n)**1.45,i=U(0,.2,n),a=Math.sin(this.a*3+t*.7),o=H(this.side*5.4,Math.cos(this.a+t*.18)*2.9*H(1.15,.8,n),U(0,.35,n)),s=H(-2,3.6+Math.sin(this.a+t*.18)*1.15,i)+.3*Math.sin(t*1.9+this.a*2)*i+1.2*Math.sin(Math.PI*V(n/.3)),c=H(31,5.4,r);if(this.strikeT>=0){let e=this.ends();o=H(o,0,e),s=H(s,3.1,e),c=H(c,.5,e)}this.q.copy(this.p),Xp(this.g,o,s,c,this.p),this.m.g.position.copy(this.p);let l=this.q.lengthSq()?this.p.clone().sub(this.q):K(0,0,1);l.lengthSq()>1e-7&&(l.normalize(),l.lerp(uh().sub(this.p).normalize(),.35),this.m.g.up.set(0,1,0),this.m.g.lookAt(this.p.x-l.x,this.p.y-l.y,this.p.z-l.z),this.m.g.rotateX(.34),this.m.g.rotateZ(.5*a)),!this.wet&&s>-1.6&&(this.wet=!0,this.g.fx.splash(Xp(this.g,o,Xm,c),.28))}draw(e,t){this.m.draw(e,t)}struck(){let e=this.m.g.position;return this.g.fx.burst(e,34,6,oh,.11,.7,-3),this.g.fx.burst(e,14,5,ch,.1,.4),this.g.fx.ring(e,1.8,.3,sh),this.g.snd.sfx(`burn`,{v:.45,rate:1.6}),this.g.snd.sfx(`bubble`,{v:.4,rate:1.5}),super.struck()}dispose(){this.m.dispose()}},Sh=class e extends sm{title=`平家蟹`;c;hold=1;speed=1;k=0;hits=0;watch=!0;fall=-1;path;lunge=0;recoil=0;p=K();low=0;arm=0;side=!1;constructor(e,t,n,r){super(e),this.c=new Wm(t,!0),this.path=new Xi(n.map(([e,t,n])=>hf(e,t,r+n)),!1,`catmullrom`,.3),this.c.floor=gh,this.c.onStep=t=>{let n=t.y<-.5;e.fx.puff(t.clone().setY(n?Xm:.1),K(0,.8,0),.4,2,.8,.4,11455442),n&&e.fx.splash(t.clone().setY(Xm),.32),e.snd.sfx(`don`,{v:.34,rate:.62,wet:.3}),e.quake(.1)}}static crossing(t){let n=new e(t,2.5,[[34,4.5,-12],[15,9.4,-6],[0,9.9,-4],[-15,9.4,-7],[-40,4,-16]],t.z-34);return n.side=!0,n.c.stride=.42,n.c.floor=(e,t)=>Math.abs(e-ff(t))<3.1?.02:Xm-.6,n.speed=.2,n}static rise(t){let n=new e(t,1.95,[[10,-6,-20],[8.5,-1.5,-17.5],[4.2,3.9,-14.6],[.8,4.15,-12.8],[-6,3.8,-14.5],[-11,-2,-19],[-13,-8,-23]],t.z);return n.hold=3/6,n.speed=.34,n}static final(t){let n=new e(t,2.3,[[5,-7,-37],[4.4,-1.5,-33],[2,4.4,-28],[-.8,4.7,-20],[0,4.55,-14.2]],t.z);return n.speed=.3,n}aim(e){return this.c.g.localToWorld(e.set(0,-.05,.75))}pose(e){e&&(this.k=this.hold-.02,this.c.heat=.55),this.c.glare=1.5;for(let e of this.c.claws)e.open=.85}move(e,t){let n=this.hold;this.k=this.k<n?Math.min(n,this.k+this.speed*e*U(0,.16,n-this.k+.03)):n,this.ready=n-this.k<.012,this.path.getPoint(V(this.k),this.p);let r=this.c.size,i=+!!this.ready;this.recoil=Nd(this.recoil,this.jolt*.05,4,e),this.low=Nd(this.low,+(this.rear>0),3,e),this.lunge=this.strikeT>=0?V(this.strikeT/.3):Nd(this.lunge,0,5,e);let a=this.hidden?0:U(.55,1,this.u);this.arm=Nd(this.arm,this.strikeT>=0?1.4:a,6,e);let o=this.p;o.y+=i*(.16*Math.sin(t*1.25)-this.low*1.5-.1*this.hits*.4),o.x+=i*.4*Math.sin(t*.8)*(1-this.low);let s=uh(),c=s.clone().sub(o).normalize();o.addScaledVector(c,-this.recoil*2.6-this.low*2.4+this.lunge*this.lunge*4.2),o.y-=this.lunge*this.lunge*.7,this.fall>=0&&(this.fall+=e,o.y=Math.max(this.c.floor(o.x,o.z)+r*.86,o.y-11*this.fall*this.fall)),this.c.g.position.copy(o),this.c.yaw=pf(o.z);let l=c.clone();this.side?l.set(l.x*.3,.75,1):(l.y+=.16+this.recoil*.5-this.lunge*.25,l.x+=.1*Math.sin(t*.9)),hh(this.c.g.quaternion,l,.05*Math.sin(t*1.1)+(this.side?.1*Math.sin(t*2.4):.12*this.recoil)),this.c.claws.forEach((n,i)=>{let c=Math.sin(t*1.3+i*2.2),l=this.arm,u=i===(this.hits&1)?this.lunge:0;n.at.set(n.s*(1.62-.25*l),.85+.6*l+.12*c-this.low*.7-u*1.5,.62+.3*l+u*(s.distanceTo(o)/r-1.9)),n.dir.set(-n.s*(.42+.2*l-u*.2),1-u*1.1,.22+.25*l+u),n.open=Nd(n.open,this.strikeT>=0?.05:.22+.6*a+.12*Math.max(0,c),10,e)}),this.c.glare=this.hidden?.55:.8+a*1.2,this.c.heat=Math.min(1.1,this.hits*.12)+a*.15}draw(e,t){this.c.draw(e,t)}shed(e=!1){let t=this.g,n=[2,5,0,7,4,1,6,3].map(e=>this.c.legs[e]).find(e=>!e.lost);if(!n||!e&&this.c.legs.filter(e=>!e.lost).length<=4)return;n.lost=!0;let r=this.c.hip(n),i=r.clone().lerp(n.foot,.4).add(K(0,1.4,0));for(let e of[r,i,n.foot])t.fx.shell(e,12,8,.4),t.fx.burst(e,34,8,sh,.15,.8)}struck(){let e=this.g,t=this.aim(K());if(this.c.flash=1,this.recoil=1,this.hits++,this.hits%2==0&&this.shed(),this.hits===7){this.c.claws[1].lost=!0;let t=this.c.g.localToWorld(K(-1.5,1.2,.7));e.fx.shell(t,40,10,.5),e.fx.burst(t,70,11,sh,.18,.9)}return e.fx.shell(t,26,10,.34),e.fx.burst(t,90,13,sh,.17,.8),e.fx.burst(t,50,10,ch,.16,.6),e.fx.paper(t,10,7,.24),e.fx.ring(t,7,.4,sh),e.fx.boom(t,60,9428223),e.fx.puff(t,K(0,.6,0),1.4,4.5,1.2,.6,11123906),e.snd.sfx(`crack`,{v:1,wet:.4,rate:.62}),e.snd.sfx(`clang`,{v:.35,wet:.4,rate:.5}),e.snd.sfx(`roar`,{v:.5,wet:.4,rate:.95,delay:.08}),this.hidden=!0,this.doomed=!1,this.onHit?.(),!1}landed(){super.landed(),this.g.snd.sfx(`snip`,{v:1,wet:.2,rate:.7})}dispose(){this.c.dispose()}},Ch=e=>()=>e.foes.every(e=>e.name===`boss`||e.dead||e.gone);function*wh(e,t,n=6.2){e.stop=t,e.cruise=n,yield()=>e.z<=t+5}var Th={larva:{base:3.3,make:(e,t,n,r)=>new nm(e,t,n,r<0?-1:1,r)},ground:{base:3.3,make:(e,t,n,r)=>new nm(e,t,n,r<0?-1:1,r,!0)},spider:{base:3.3,make:(e,t,n,r)=>new rm(e,t,n,r)},kabuto:{base:3.3,toll:9,more:1.5,make:(e,t,n,r)=>new im(e,t,n,r,()=>e.word(`mid`))},crab:{base:3.3,make:(e,t,n,r)=>new vh(e,t,n,r)},jelly:{base:3.3,make:(e,t,n,r)=>new yh(e,t,n,r)},yado:{base:3.3,toll:9,more:1.5,make:(e,t,n,r)=>new bh(e,t,n,r,()=>e.word(`mid`))},fish:{base:2.7,make:(e,t,n,r,i)=>new xh(e,t,n,i)},moth:{base:2.6,make:(e,t,n,r,i,a)=>new am(e,t,n,i,3.1+a%2*.9)}};function Eh(e,t){let n=e.pace/e.diff.kps,{swarm:r,extra:i}=e.def.mob;if(n>1.12&&e.z<-34){let e=t[0].k===r;t=[...t,e?{k:r,tier:`tiny`,x:0}:{k:i[0],tier:`short`,x:.9}],n>1.5&&t.push(e?{k:r,tier:`tiny`,x:0}:{k:i[1],tier:`short`,x:-1.2})}let a=0,o=t.length,s=Math.min(1.1,n**-.6);e.cruise=.9,t.forEach((t,n)=>{let r=Th[t.k],i=e.word(t.tier);a+=i.length+(r.toll??0)+1.6;let c=r.base*e.diff.slack*s*e.tight+a/e.pace*(.5+.5*e.tight);e.foes.push(r.make(e,i,c+(r.more??0),t.x,n/o*6.283,n))}),e.snd.sfx(`skitter`,{v:.6,pan:Math.sign(t[0].x)*.6})}function Dh(e,t,n){let r=new Cf(n[0],n[1]);t.say(r,3*e.diff.slack*Math.min(1.1,(e.diff.kps/e.pace)**.6)*e.tight+r.length/e.pace*1.02)}var Oh=e=>document.querySelector(e),kh=e=>`<i>${e.typed}</i>${e.done?``:e.remain}`,Ah=[`〇`,`一`,`二`,`三`,`四`,`五`,`六`,`七`,`八`,`九`],jh=e=>e>=100?(e>=200?Ah[Math.floor(e/100)]:``)+`百`+(e%100?jh(e%100):``):e>=10?(e>=20?Ah[Math.floor(e/10)]:``)+`十`+(e%10?Ah[e%10]:``):Ah[e],Mh=class{tags=new Map;box=Oh(`#tags`);sight=Oh(`#sight`);arc=Oh(`#sight .arc`);sx=0;sy=0;sa=0;ss=1;lives=-1;shown=0;v=new F;U=9;size=()=>{this.U=Math.min(innerWidth*.01,innerHeight*.0178)};constructor(){this.size(),addEventListener(`resize`,this.size),this.arc.style.strokeDasharray=`389.6`}show(e,t){Oh(`#`+e).toggleAttribute(`hidden`,!t)}score(e,t){this.shown!==e&&(this.shown=Math.min(e,this.shown+Math.max(1,Math.ceil((e-this.shown)*Math.min(1,t*11)))),e<this.shown&&(this.shown=e),Oh(`#pts`).textContent=String(this.shown).padStart(6,`0`))}setLives(e,t){e!==this.lives&&(this.lives=e,Oh(`#lives`).innerHTML=Array.from({length:t},(t,n)=>`<i class="${n<e?e===1?`low`:``:`off`}"></i>`).join(``))}combo(e){if(Oh(`#combo`).classList.toggle(`on`,e>=2),e>=2){let t=Oh(`#cb`);t.textContent=String(e),t.animate([{transform:`scale(1.5)`},{transform:`none`}],{duration:180,easing:`ease-out`})}}boss(e,t=``){if(this.show(`boss`,e>=0),t&&(Oh(`#boss span`).textContent=t),e>=0)for(let t of[`u`,`s`])Oh(`#boss `+t).style.transform=`scaleX(${e})`}signs=new Map;sign(e,t,n){this.signs.set(e,{a:n,r:[t.offsetLeft-(e===`toast`?t.offsetWidth/2:0),t.offsetTop,t.offsetWidth,t.offsetHeight]})}toast(e,t=``,n=!1){let r=Oh(`#toast`);r.textContent=e,r.classList.toggle(`low`,n),r.style.color=t;for(let e of r.getAnimations())e.cancel();this.sign(`toast`,r,r.animate([{opacity:0,transform:`translateX(-50%) scale(1.35)`},{opacity:1,transform:`translateX(-50%)`,offset:.12},{opacity:1,transform:`translateX(-50%)`,offset:.6},{opacity:0,transform:`translateX(-50%) translateY(-14px)`}],{duration:950,easing:`ease-out`}))}hint(e){let t=Oh(`#hint`);e&&(t.innerHTML=e.replace(`Space`,`<kbd>Space</kbd>`)),t.classList.toggle(`on`,!!e)}act(e,t,n=!1){let r=Oh(`#act`);Oh(`#act p`).textContent=e;let i=Oh(`#act h2`);i.textContent=t,i.classList.toggle(`long`,n||t.length>6);for(let e of r.getAnimations())e.cancel();this.sign(`act`,r,r.animate([{opacity:0,transform:`translateX(-24px)`},{opacity:1,transform:`none`,offset:.14},{opacity:1,transform:`none`,offset:.76},{opacity:0,transform:`translateX(16px)`}],{duration:2900,easing:`ease-out`}))}hush(){let e=Oh(`#act`);if(!e.getAnimations().length)return;let t=getComputedStyle(e).opacity;for(let t of e.getAnimations())t.cancel();e.animate([{opacity:t},{opacity:0}],{duration:160})}wipe(){let e=Oh(`#wipe`);for(let t of e.getAnimations())t.cancel();e.animate([{transform:`translateX(-104%)`},{transform:`translateX(0)`,offset:.42,easing:`linear`},{transform:`translateX(0)`,offset:.56,easing:`ease-in`},{transform:`translateX(104%)`}],{duration:1e3,easing:`ease-out`})}shake(e){let t=this.tags.get(e);t&&(t.el.classList.remove(`shake`),t.el.offsetWidth,t.el.classList.add(`shake`))}clear(){for(let e of this.tags.values())e.el.remove();this.tags.clear(),this.sight.style.opacity=`0`,this.sa=0}update(e,t,n,r){let i=innerWidth,a=innerHeight,o=[];for(let n of e){if(!n.targetable)continue;let e=this.tags.get(n);if(!e){let t=document.createElement(`div`);t.className=`tag`,t.innerHTML=`<b></b><span></span><u></u>`,this.box.append(t),e={el:t,b:t.children[0],s:t.children[1],l:t.children[2],fx:0,fy:0,txt:``,x:0,y:0,w:0,h:0,tx:0,ty:0,ax:0,ay:0,slot:-1,next:0,fresh:!0,lock:!1},this.tags.set(n,e)}let r=n===t,s=n.ty.text+`|`+n.ty.typed+`|`+r+`|`+n.ty.remain;s!==e.txt&&(e.txt=s,e.b.textContent=n.ty.text,e.s.innerHTML=kh(n.ty),e.lock!==r&&(e.slot=-1),e.el.classList.toggle(`lock`,r),e.w=e.el.offsetWidth,e.h=e.el.offsetHeight),e.el.classList.toggle(`near`,!n.harmless&&n.u>.76),e.lock=r,n.aim(this.v),r||(this.v.y+=n.label),this.v.project(Vd);let c=(this.v.x+1)/2*i,l=(1-this.v.y)/2*a;this.v.z>1&&(c=i/2,l=a*.3),e.ax=c,e.ay=l,o.push([n,e])}o.sort((e,t)=>e[1].lock?-1:t[1].lock?1:t[0].u-e[0].u);let s=this.U*1.3,c=this.U*.9,l=[],u=a*.115,d=a*.62;for(let{a:e,r:t}of this.signs.values())e.playState===`running`&&l.push(t);for(let[e,t]of o){let{ax:n,ay:r}=t,o=t.lock?this.U*5.4:this.U*1.6,f=t.lock&&t.w>i*.3;e.aim(this.v).project(Vd),t.fx=(this.v.x+1)/2*i,t.fy=(1-this.v.y)/2*a;let p=t.lock?r:Math.max(r,(1-this.v.y)/2*a),m=f?[[(i-t.w)/2,Math.max(r+o*.95,a*.46)],[(i-t.w)/2,r-o-t.h]]:e.name===`boss`&&!t.lock?[[n+this.U*10.6,r-t.h/2],[n-this.U*10.6-t.w,r-t.h/2]]:t.lock?[[n+o,r-t.h/2],[n-o-t.w,r-t.h/2],[n-t.w/2,r-o-t.h],[n-t.w/2,r+o]]:[[n-t.w/2,r-t.h],[n+o*1.4,p-t.h/2],[n-o*1.4-t.w,p-t.h/2],[n-t.w/2,r-t.h*2.15],[n+o*1.4,r-t.h*1.6],[n-o*1.4-t.w,r-t.h*1.6],[n-t.w/2,p+o]],h=1e9,g=(e,n,r,a)=>{let o=V(e,14,Math.max(14,i-t.w-14)),f=V(n,u,d-t.h),p=a+(Math.abs(o-e)+Math.abs(f-n))/(this.U*16);for(let e of l){let n=Math.min(o+t.w,e[0]+e[2])-Math.max(o,e[0])+s,r=Math.min(f+t.h,e[1]+e[3])-Math.max(f,e[1])+c;n>0&&r>0&&(p+=2+n*r/(t.w*t.h))}p<h&&(h=p,t.next=r,t.tx=o,t.ty=f)};if(m.forEach(([e,n],r)=>g(e,n,r,r*.05+(r===t.slot?-.55:0))),h>=2)for(let e=-4;e<=4;e++)for(let i=-5;i<=3;i++)g(n-t.w/2+e*t.w*.55,r-t.h+i*t.h*.6,-1,.4+Math.hypot(e*t.w*.55,i*t.h*.6)/(this.U*40));t.slot=t.next,l.push([t.tx,t.ty,t.w,t.h]),t.lock&&l.push([n-this.U*4,r-this.U*4,this.U*8,this.U*8])}for(let[e,t]of o){!t.fresh&&Math.hypot(t.tx-t.x,t.ty-t.y)>this.U*4.5&&(t.fresh=!0,t.lock||t.el.animate([{opacity:.25},{opacity:1}],{duration:120}));let n=t.fresh?1:1-Math.exp(-(t.lock?26:20)*r);t.fresh=!1,t.x+=(t.tx-t.x)*n,t.y+=(t.ty-t.y)*n,t.el.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;let i=V(t.fx,t.x,t.x+t.w),a=V(t.fy,t.y,t.y+t.h),o=t.fx-i,s=t.fy-a,c=Math.hypot(o,s);t.lock||e.name===`boss`||c<this.U*3.2?t.l.style.opacity=`0`:(t.l.style.opacity=``,t.l.style.width=`${(c-this.U*.9).toFixed(1)}px`,t.l.style.transform=`translate(${(i-t.x).toFixed(1)}px,${(a-t.y).toFixed(1)}px) rotate(${Math.atan2(s,o).toFixed(3)}rad)`)}for(let[e,t]of this.tags)o.some(([t])=>t===e)||(t.el.remove(),this.tags.delete(e));if(t){t.aim(this.v).project(Vd);let e=(this.v.x+1)/2*i,o=(1-this.v.y)/2*a;this.sa<.05&&(this.sx=e,this.sy=o,this.ss=1.9);let s=1-Math.exp(-26*r);this.sx+=(e-this.sx)*s,this.sy+=(o-this.sy)*s,this.ss=Nd(this.ss,1,16,r),this.sa=Nd(this.sa,1,20,r),this.arc.style.strokeDashoffset=String(389.6*(1-V(n))),this.sight.classList.toggle(`hot`,n<.28)}else this.sa=Nd(this.sa,0,18,r);this.sight.style.opacity=this.sa.toFixed(2);let f=this.U*7.5;this.sight.style.transform=`translate(${(this.sx-f).toFixed(1)}px,${(this.sy-f).toFixed(1)}px) scale(${this.ss.toFixed(3)})`}},Nh=[`start`,`town`,`swarm`,`bridge`,`cedar`,`final`],Ph={start:4,town:-46,swarm:-88,bridge:-116,cedar:-150,final:-178};function*Fh(e,t,n){let r=lm.bridge(e);e.foes.push(r),e.boss=r,e.fx.splash(hf(-10.5,-1.6,e.z-19),1.7),e.snd.sfx(`splash`,{v:1,pan:-.5,wet:.3}),e.snd.sfx(`roar`,{v:1,wet:.5,delay:.3}),e.quake(.7),e.snd.music(3),yield()=>r.ready,yield .35,e.bossBar(n(0));for(let i=0;i<t.length;i++){Dh(e,r,t[i]);let a=!1;r.onHit=()=>a=!0,yield()=>a,e.bossBar(n(i+1)),i<t.length-1&&(yield .9)}e.snd.sfx(`roar`,{v:.9,wet:.6,rate:.8}),r.hold=r.w.track.length,r.speed=17,yield 1,e.fx.splash(hf(12,-1.6,e.z-16),1.8),e.snd.sfx(`splash`,{v:1,pan:.6,wet:.3}),e.quake(.4),yield 2.9,e.drop(r),e.boss=null,e.bossBar(-1),e.snd.music(1)}function*Ih(e,t,n,r){let i=lm.final(e);i.speed=15,e.foes.push(i),e.boss=i,e.snd.sfx(`skitter`,{v:.8,wet:.5}),yield 1.3,e.snd.sfx(`roar`,{v:1,wet:.6,rate:.9}),e.quake(.7),e.snd.music(3),yield()=>i.ready,e.bossBar(n(0)),yield .4;for(let a=0;a<t.length;a++){let o=a===t.length-1;Dh(e,i,t[a]),o&&e.act(`とどめ`,`一文字も落とすな`);let s=!1;if(i.onHit=()=>{s=!0,o&&(e.hud.hush(),e.slowmo(.16,1.5),tf.punch=1)},yield()=>s,e.bossBar(n(a+1)),o)break;yield .8,r.includes(a)&&(i.hidden=!0,i.rear=1,e.toast(`子を呼んだ`),yield .6,Eh(e,a===r[0]?[{k:`larva`,tier:`short`,x:-1.8},{k:`ground`,tier:`short`,x:0},{k:`larva`,tier:`mid`,x:1.8}]:[0,1,2,3,4,5].map(()=>({k:`moth`,tier:`tiny`,x:0}))),e.cruise=0,yield Ch(e),i.rear=0,yield .7)}e.snd.music(0),e.snd.sfx(`roar`,{v:1,wet:.7,rate:.7}),e.finale=!0;let a=K(),o=K(),s=new L(5,2.2,.6);for(yield .9;i.w.alive>0;)i.w.alive--,i.w.segment(i.w.alive,a,o),e.fx.burst(a,26,9,s,.2,.9),e.fx.shell(a,5,8,.45),i.w.alive%3==0&&(e.fx.puff(a,K(0,1,0),1,4,1.1,.6),e.fx.boom(a,40),e.snd.sfx(`crack`,{v:.6,wet:.4,rate:.7+(1-i.w.alive/62)*.7}),e.quake(.18)),yield i.w.alive>20?.03:.05;i.w.head.getWorldPosition(a),e.fx.burst(a,340,22,s.clone().multiplyScalar(.42),.24,1.7),e.fx.burst(a,60,7,s,.3,.5);for(let t=0;t<9;t++)e.fx.puff(a,K().randomDirection().multiplyScalar(4),1.6,7,1.5,.6,10119754);e.fx.shell(a,70,13,.5),e.fx.ring(a,20,.6),e.fx.paper(a,50,12,.26),e.fx.boom(a,160),tf.flash=1.3,e.snd.shot(0,1.1),e.snd.sfx(`don`,{v:1,wet:.7,rate:.7}),e.quake(1.2),e.rig.beat(),e.boss=null,e.bossBar(-1),e.drop(i),e.slowmo(.35,1.1),yield 1.8}var Lh=[`暮六つ`,`宵五つ`,`夜四つ`,`夜九つ`,`暁八つ`,`暁七つ`],Rh=[[1,1,1],[.8,.86,1.02],[.6,.72,1.05],[.46,.62,1.06],[.56,.62,.98],[1,.8,.84]],zh=[2,-46,-112,-150,-60,-178];function*Bh(e){let t=e=>e[Math.floor(Math.random()*e.length)],n=(e,t)=>{let n=[...e];return Array.from({length:t},()=>n.splice(Math.floor(Math.random()*n.length),1)[0])},r=e=>{let n=Math.min(6,2+Math.floor(e/4)+ +(Math.random()<.5)),r=e<1?[`larva`,`ground`]:e<2?[`larva`,`ground`,`spider`]:[`larva`,`ground`,`spider`,`spider`,`kabuto`],i=0;return Array.from({length:n},(a,o)=>{let s=t(r);return s===`kabuto`&&i++&&(s=`larva`),{k:s,tier:Math.random()<.55?`short`:e>7&&Math.random()<.4?`long`:`mid`,x:n<2?0:-1.9+3.8*o/(n-1)}})},i=e=>Array.from({length:e},()=>({k:`moth`,tier:`tiny`,x:0}));for(let t=0;;t++){let a=t%6,o=Math.floor(t/6);if(e.koku=t,e.tight=Math.max(.4,.94**t),e.check=`start`,t&&(e.wipe(),yield .42,e.z=zh[a]),e.world.mood(Rh[a][0],Rh[a][1],Rh[a][2]),e.stop=e.z,e.cruise=0,t&&(yield .35),e.act(o?`${jh(o+1)}夜目`:`${jh(t+1)}の刻`,Lh[a]),e.snd.zone=a===2?`bridge`:a===3?`cedar`:a===5?`shrine`:`street`,e.snd.music(a===2||a===5?1:2),a===2)Eh(e,i(4+Math.min(4,o*2))),e.cruise=1.4,e.stop=-122,yield Ch(e),yield*wh(e,-139,6.4),yield()=>e.z<-138.4,yield .4,yield*Fh(e,n(kf,3),e=>1-e/3);else if(a===5){yield*wh(e,-192.5,5),yield()=>e.z<-192.2,e.cruise=0;let t=n(Af,Math.min(5,3+o));yield*Ih(e,t,e=>1-e/t.length,[1]),e.finale=!1,e.heal(),e.bonus(2e3*(o+1),`夜が明けた`),yield 2.2}else{(a===3||a===1)&&e.foes.push(new om(e,new Cf(jf[0],jf[1]),13,a===3?-2.2:2.4));for(let n=0;n<3;n++)yield*wh(e,e.z-(a===3?7:11)),Eh(e,n===1&&t>3&&Math.random()<.5?i(4+Math.min(3,o)):r(t)),yield Ch(e),yield .4}}}function*Vh(e,t){let n=e=>Nh.indexOf(t)<=Nh.indexOf(e);e.z=Ph[t];let r=t=>e.check=t;if(n(`start`)){r(`start`),e.act(`第一幕`,`門前町`),e.snd.music(1),e.stop=-30,e.cruise=4.6,yield 1.6;let t=lm.crossing(e);t.hold=t.w.track.length,t.speed=15,e.foes.push(t),e.snd.sfx(`roar`,{v:.7,wet:.6,rate:.85}),e.snd.sfx(`skitter`,{v:.8,wet:.3}),e.quake(.5),e.cruise=2.6,yield 2.4,e.quake(.35),e.snd.sfx(`skitter`,{v:.7,wet:.3,rate:.8}),yield 2.8,e.drop(t),yield*wh(e,-15),e.hint(`浮かんだ言葉をローマ字で打つ。打ち切ると撃つ`),Eh(e,[{k:`ground`,tier:`short`,x:.1}]),yield Ch(e),e.hint(``),yield .5,yield*wh(e,-24),Eh(e,[{k:`larva`,tier:`short`,x:-1.4},{k:`larva`,tier:`short`,x:1.4}]),yield Ch(e),yield .4,yield*wh(e,-38),e.hint(`頭文字を打った敵に、狙いがつく`),Eh(e,[{k:`larva`,tier:`short`,x:1.7},{k:`ground`,tier:`mid`,x:-.2},{k:`larva`,tier:`short`,x:-1.8}]),yield Ch(e),e.hint(``),yield .4}if(n(`town`)&&(r(`town`),e.snd.music(2),yield*wh(e,-54),Eh(e,[{k:`spider`,tier:`short`,x:-1.5},{k:`spider`,tier:`mid`,x:1.5}]),yield Ch(e),e.hint(`連撃で太鼓がたまる。満ちたら Space で敵を押し返す`),yield .5,yield*wh(e,-70),Eh(e,[{k:`larva`,tier:`short`,x:-1.9},{k:`spider`,tier:`mid`,x:1.4},{k:`ground`,tier:`short`,x:0}]),yield Ch(e),e.hint(``),yield .4,yield*wh(e,-82),e.act(`兜虫`,`鎧を砕け`),Eh(e,[{k:`kabuto`,tier:`mid`,x:.2}]),yield Ch(e),yield .4),n(`swarm`)){r(`swarm`),e.snd.music(2),e.stop=-122,e.act(`火取虫`,`乱れ撃ち`);for(let t=0;t<2;t++)Eh(e,Array.from({length:t?6:5},()=>({k:`moth`,tier:`tiny`,x:0}))),e.cruise=2.6,yield Ch(e),yield .35;yield*wh(e,-114),Eh(e,[{k:`kabuto`,tier:`short`,x:-1.7},{k:`larva`,tier:`mid`,x:1.7}]),yield Ch(e),yield .4}n(`bridge`)&&(r(`bridge`),e.act(`第二幕`,`太鼓橋`),e.snd.music(1),e.snd.zone=`bridge`,yield*wh(e,-139,6.4),yield()=>e.z<-138.4,yield .4,yield*Fh(e,kf,e=>1-e/(kf.length+Af.length))),n(`cedar`)&&(r(`cedar`),e.act(`第三幕`,`杉並木`),e.snd.zone=`cedar`,e.snd.music(1),yield*wh(e,-164),e.snd.music(2),e.foes.push(new om(e,new Cf(jf[0],jf[1]),13,-2.2)),Eh(e,[{k:`spider`,tier:`mid`,x:1.7},{k:`spider`,tier:`short`,x:-.6}]),yield Ch(e),yield .4,yield*wh(e,-172),Eh(e,[{k:`larva`,tier:`short`,x:-1.9},{k:`kabuto`,tier:`mid`,x:.4},{k:`larva`,tier:`short`,x:2}]),yield Ch(e),yield .4,yield*wh(e,-181),Eh(e,[{k:`moth`,tier:`tiny`,x:0},{k:`spider`,tier:`mid`,x:-1.6},{k:`moth`,tier:`tiny`,x:0},{k:`spider`,tier:`long`,x:1.6}]),yield Ch(e),yield .4),r(`final`),e.act(`終幕`,`響宮 大鳥居`),e.snd.zone=`shrine`,e.snd.music(0),yield*wh(e,-192.5,5),yield()=>e.z<-192.2,e.cruise=0,yield*Ih(e,Af,e=>1-(kf.length+e)/(kf.length+Af.length),[1,3]),e.toast(`祓い、完了`),e.snd.music(1),e.stop=-231,e.cruise=7.5;for(let t=1;t<=12;t++){let n=t/12;e.world.mood(1-.42*n,1-.36*n,1-.2*n),yield .06}let i=[16742970,16765562,16730682,10146047,16756896].map(e=>new L(e).multiplyScalar(3.2)),a=0;e.fire=()=>{let t=Vd.getWorldDirection(K()),n=K(-t.z,0,t.x);e.fx.firework(Vd.getWorldPosition(K()).addScaledVector(t,122).addScaledVector(n,-48+a*37%97).add(K(0,33+a*7%14,0)),i[a++%5])},yield 3.2;for(let t=0;t<7;t++)e.fire(),yield .5;yield .7,e.clear()}var Hh={id:`hibiku`,name:`響宮`,kana:`ひびきみや`,note:`暮れの門前町と大百足`,route:Zf,build:ep,air:`street`,song:0,words:Nf,mob:{swarm:`moth`,extra:[`ground`,`larva`]},script:(e,t)=>Vh(e,Nh.find(e=>e===t)??`start`),night:Bh,hours:Lh,dawn:`夜明けは暁七つの先にあり。`,demo:[`town`,`bridge`,`cedar`],portrait:{z:-192.5,boss:lm.final}},Uh={tiny:[[`帆`,`ほ`],[`藻`,`も`],[`貝`,`かい`],[`磯`,`いそ`],[`蟹`,`かに`],[`鯵`,`あじ`],[`舵`,`かじ`],[`鮫`,`さめ`],[`潮`,`しお`],[`波`,`なみ`],[`凪`,`なぎ`],[`沖`,`おき`],[`櫓`,`ろ`],[`網`,`あみ`],[`烏賊`,`いか`],[`蛸`,`たこ`],[`鯖`,`さば`],[`泡`,`あわ`],[`海`,`うみ`],[`島`,`しま`],[`浜`,`はま`],[`瀬`,`せ`],[`江`,`え`],[`津`,`つ`],[`夜`,`よ`],[`輪`,`わ`],[`牙`,`が`],[`目`,`め`],[`矢`,`や`],[`火`,`ひ`],[`縁`,`ふち`],[`鵜`,`う`],[`餌`,`えさ`],[`鯉`,`こい`],[`夢`,`ゆめ`],[`土手`,`どて`]],short:[[`桟橋`,`さんばし`],[`灯台`,`とうだい`],[`漁火`,`いさりび`],[`海月`,`くらげ`],[`珊瑚`,`さんご`],[`人魚`,`にんぎょ`],[`竜宮`,`りゅうぐう`],[`浦島`,`うらしま`],[`亀`,`かめ`],[`小舟`,`こぶね`],[`船頭`,`せんどう`],[`釣り竿`,`つりざお`],[`大漁`,`たいりょう`],[`満潮`,`まんちょう`],[`渦潮`,`うずしお`],[`難破`,`なんぱ`],[`幽霊`,`ゆうれい`],[`磯撫で`,`いそなで`],[`貝殻`,`かいがら`],[`真珠`,`しんじゅ`],[`帆柱`,`ほばしら`],[`錨`,`いかり`],[`港`,`みなと`],[`海鳴り`,`うみなり`],[`夜釣り`,`よづり`],[`月影`,`つきかげ`],[`潮風`,`しおかぜ`],[`白波`,`しらなみ`],[`鯨`,`くじら`],[`海老`,`えび`],[`栄螺`,`さざえ`],[`雲丹`,`うに`],[`昆布`,`こんぶ`],[`若布`,`わかめ`],[`干物`,`ひもの`],[`鴎`,`かもめ`],[`千鳥`,`ちどり`],[`浮き輪`,`うきわ`],[`銛`,`もり`],[`海女`,`あま`],[`河豚`,`ふぐ`],[`鰹`,`かつお`],[`鮪`,`まぐろ`],[`月光`,`げっこう`],[`財宝`,`ざいほう`],[`牡蠣`,`かき`],[`波間`,`なみま`],[`黒潮`,`くろしお`],[`乙姫`,`おとひめ`],[`目刺し`,`めざし`],[`入り江`,`いりえ`],[`蛸壺`,`たこつぼ`],[`潮時`,`しおどき`],[`岬`,`みさき`],[`鱗`,`うろこ`],[`碇綱`,`いかりづな`],[`櫂`,`かい`],[`浅瀬`,`あさせ`],[`深海`,`しんかい`],[`闇夜`,`やみよ`]],mid:[[`海坊主`,`うみぼうず`],[`舟幽霊`,`ふなゆうれい`],[`夜光虫`,`やこうちゅう`],[`宝船`,`たからぶね`],[`玉手箱`,`たまてばこ`],[`竜宮城`,`りゅうぐうじょう`],[`不知火`,`しらぬい`],[`伊勢海老`,`いせえび`],[`舟盛り`,`ふなもり`],[`潮干狩り`,`しおひがり`],[`満月の夜`,`まんげつのよる`],[`平家蟹`,`へいけがに`],[`壇ノ浦`,`だんのうら`],[`八百比丘尼`,`やおびくに`],[`磯の香り`,`いそのかおり`],[`大漁旗`,`たいりょうばた`],[`海の家`,`うみのいえ`],[`貝合わせ`,`かいあわせ`],[`宿借り`,`やどかり`],[`釣り日和`,`つりびより`],[`沈没船`,`ちんぼつせん`],[`帆掛け船`,`ほかけぶね`],[`波乗り`,`なみのり`],[`蜃気楼`,`しんきろう`],[`三日月`,`みかづき`],[`羅針盤`,`らしんばん`],[`水平線`,`すいへいせん`],[`琵琶法師`,`びわほうし`],[`赤い旗`,`あかいはた`],[`海鮮丼`,`かいせんどん`],[`飛び魚`,`とびうお`],[`船酔い`,`ふなよい`],[`鯛焼き`,`たいやき`],[`桜貝`,`さくらがい`],[`浮き袋`,`うきぶくろ`],[`月見酒`,`つきみざけ`],[`荒波`,`あらなみ`],[`嵐の前`,`あらしのまえ`],[`潮の目`,`しおのめ`],[`銀の鱗`,`ぎんのうろこ`],[`深い霧`,`ふかいきり`],[`ひょうたん島`,`ひょうたんじま`],[`毛蟹`,`けがに`],[`栄螺の壺焼き`,`さざえのつぼやき`],[`ねじり鉢巻`,`ねじりはちまき`]],long:[[`海老で鯛を釣る`,`えびでたいをつる`],[`水を得た魚`,`みずをえたうお`],[`立て板に水`,`たていたにみず`],[`大船に乗る`,`おおぶねにのる`],[`猫に鰹節`,`ねこにかつおぶし`],[`腐っても鯛`,`くさってもたい`],[`月とすっぽん`,`つきとすっぽん`],[`焼け石に水`,`やけいしにみず`],[`寝耳に水`,`ねみみにみず`],[`海千山千`,`うみせんやません`],[`一網打尽`,`いちもうだじん`],[`順風満帆`,`じゅんぷうまんぱん`],[`呉越同舟`,`ごえつどうしゅう`],[`波乱万丈`,`はらんばんじょう`],[`背水の陣`,`はいすいのじん`],[`網にかかる`,`あみにかかる`],[`乗りかかった船`,`のりかかったふね`],[`月夜の蟹`,`つきよのかに`],[`渡る世間`,`わたるせけん`],[`逃がした魚`,`にがしたさかな`],[`花鳥風月`,`かちょうふうげつ`],[`舵を切る`,`かじをきる`]]},Wh=[[`横槍を入れる`,`よこやりをいれる`],[`横紙破り`,`よこがみやぶり`],[`横車を押す`,`よこぐるまをおす`]],Gh=[[`泡を食う`,`あわをくう`],[`波の下にも都`,`なみのしたにもみやこ`],[`祇園精舎の鐘の声`,`ぎおんしょうじゃのかねのこえ`],[`驕る平家は久しからず`,`おごるへいけはひさしからず`],[`海の藻屑`,`うみのもくず`],[`蟹は甲羅に似せて穴を掘る`,`かにはこうらににせてあなをほる`]];[...Uh.tiny,...Uh.short,...Uh.mid,...Uh.long,...Wh,...Gh];var Kh=[`start`,`town`,`swarm`,`bridge`,`cedar`,`final`],qh={start:4,town:-42,swarm:-80,bridge:-98,cedar:-146,final:-178},Jh=new L(.5,2.4,3.8),Yh=e=>Array.from({length:e},()=>({k:`fish`,tier:`tiny`,x:0}));function*Xh(e,t,n){let r=Sh.rise(e);e.foes.push(r),e.boss=r,e.fx.splash(hf(8.5,Xm,e.z-17),1.8),e.snd.sfx(`splash`,{v:1,pan:.5,wet:.3}),e.snd.sfx(`roar`,{v:1,wet:.5,delay:.4,rate:.75}),e.quake(.7),e.snd.music(3),e.act(`平家蟹`,`横歩きの怨霊`,!0),yield .7,e.fx.splash(hf(6.2,Xm,e.z-15),1.4),yield()=>r.ready,yield .5,e.hud.hush(),e.snd.sfx(`snip`,{v:.9,wet:.4,rate:.6}),yield .35,e.bossBar(n(0));for(let i=0;i<t.length;i++){Dh(e,r,t[i]);let a=!1;r.onHit=()=>a=!0,yield()=>a,e.bossBar(n(i+1)),i<t.length-1&&(yield .9)}e.snd.sfx(`roar`,{v:.9,wet:.6,rate:.65}),r.hold=1,r.ready=!1,r.speed=.36,yield 1,e.fx.splash(hf(-10,Xm,e.z-18),1.9),e.snd.sfx(`splash`,{v:1,pan:-.6,wet:.3}),e.quake(.4),yield .8,e.drop(r),e.boss=null,e.bossBar(-1),e.snd.music(1),yield .8}function*Zh(e,t,n,r,i=0){let a=Sh.final(e);a.hits=i,e.foes.push(a),e.boss=a,e.fx.splash(hf(4,Xm,e.z-34),1.9),e.snd.sfx(`splash`,{v:1,wet:.6}),yield 1.2,e.snd.sfx(`roar`,{v:1,wet:.6,rate:.7}),e.quake(.7),e.snd.music(3),yield()=>a.ready,e.snd.sfx(`snip`,{v:1,wet:.5,rate:.55}),e.bossBar(n(0)),yield .4;for(let i=0;i<t.length;i++){let o=i===t.length-1;Dh(e,a,t[i]),o&&e.act(`とどめ`,`一文字も落とすな`);let s=!1;if(a.onHit=()=>{s=!0,o&&(e.hud.hush(),e.slowmo(.16,1.5),tf.punch=1,tf.dim=.75)},yield()=>s,e.bossBar(n(i+1)),o)break;yield .8,r.includes(i)&&(a.hidden=!0,a.rear=1,e.toast(`海が騒ぐ`),e.snd.sfx(`bubble`,{v:1,wet:.5,rate:.7}),yield .6,Eh(e,i===r[0]?[{k:`crab`,tier:`short`,x:-1.8},{k:`jelly`,tier:`short`,x:1.6},{k:`crab`,tier:`mid`,x:.6}]:Yh(6)),e.cruise=0,yield Ch(e),a.rear=0,yield .7)}e.snd.music(0),e.snd.sfx(`roar`,{v:1,wet:.7,rate:.55}),e.finale=!0;let o=K();yield .8;for(let t=0;t<9;t++){if(t<8)a.shed(!0);else for(let t of a.c.claws)if(!t.lost){t.lost=!0;let n=a.c.g.localToWorld(t.at.clone());e.fx.shell(n,50,10,.5),e.fx.burst(n,80,12,Jh,.18,1)}a.hits+=.6,a.aim(o),e.fx.boom(o,40,9428223),e.snd.sfx(`crack`,{v:.8,wet:.4,rate:.6+t*.06}),e.quake(.26),yield .24-t*.012}a.fall=0,yield .42,a.aim(o),e.quake(.9),e.snd.sfx(`don`,{v:1,wet:.5,rate:.6}),e.snd.sfx(`splash`,{v:.9,wet:.4});for(let t of[-8.6,8.6])e.fx.splash(hf(t,Xm,o.z),1.7);e.fx.shell(o.clone().setY(.4),40,7,.4);for(let t=0;t<6;t++)e.fx.puff(o.clone().setY(.3),K((t-2.5)*2.4,.7,1),.8,3.6,.9,.5,11123906);yield .55,a.c.glare=3,a.c.flash=1.4,yield .3,a.aim(o),e.fx.burst(o,320,20,Jh.clone().multiplyScalar(.45),.24,1.8),e.fx.burst(o,90,9,new L(5,2.2,.6),.26,.8),e.fx.shell(o,130,14,.7);for(let t=0;t<9;t++)e.fx.puff(o,K().randomDirection().multiplyScalar(4),1.6,7,1.5,.55,8365232);e.fx.ring(o,20,.6),e.fx.paper(o,40,12,.26),e.fx.boom(o,160,12577535),tf.flash=1.3,e.snd.shot(0,1.1),e.snd.sfx(`don`,{v:1,wet:.7,rate:.7}),e.quake(1.2),e.rig.beat(),e.boss=null,e.bossBar(-1),e.drop(a),e.slowmo(.35,1.1);for(let t=0;t<26;t++){for(let t=0;t<7;t++)e.fx.spark(o.clone().add(K((Math.random()-.5)*7,(Math.random()-.5)*3-1,(Math.random()-.5)*5)),K((Math.random()-.5)*1.2,2.5+Math.random()*3,-1.5),Jh,.3+Math.random()*.25,2.4+Math.random()*1.6,1.6,.4);yield .07}}var Qh=[`夕凪`,`上げ潮`,`満ち潮`,`引き潮`,`干潮`,`朝凪`],$h=[[1,1,1],[.86,.94,1.04],[.7,.86,1.08],[.56,.74,1.04],[.7,.8,.96],[1.16,.98,.94]],eg=[2,-42,-98,-148,-58,-178];function*tg(e){let t=e=>e[Math.floor(Math.random()*e.length)],n=(e,t)=>{let n=[...e];return Array.from({length:t},()=>n.splice(Math.floor(Math.random()*n.length),1)[0])},r=e=>{let n=Math.min(6,2+Math.floor(e/4)+ +(Math.random()<.5)),r=e<1?[`crab`]:e<2?[`crab`,`crab`,`jelly`]:[`crab`,`crab`,`jelly`,`jelly`,`yado`],i=0;return Array.from({length:n},(a,o)=>{let s=t(r);return s===`yado`&&i++&&(s=`crab`),{k:s,tier:Math.random()<.55?`short`:e>7&&Math.random()<.4?`long`:`mid`,x:n<2?0:-1.9+3.8*o/(n-1)}})};for(let t=0;;t++){let i=t%6,a=Math.floor(t/6);if(e.koku=t,e.tight=Math.max(.4,.94**t),e.check=`start`,t&&(e.wipe(),yield .42,e.z=eg[i]),e.world.mood($h[i][0],$h[i][1],$h[i][2]),e.stop=e.z,e.cruise=0,t&&(yield .35),e.act(a?`${jh(a+1)}夜目`:`${jh(t+1)}の潮`,Qh[i]),e.snd.zone=i===3?`hulk`:`sea`,e.snd.music(i===2||i===5?1:2),i===2)Eh(e,Yh(4+Math.min(4,a*2))),e.cruise=1.4,e.stop=-104,yield Ch(e),yield*wh(e,-118,6.4),yield()=>e.z<-117.4,yield .4,yield*Xh(e,n(Wh,3),e=>1-e/3);else if(i===5){yield*wh(e,-192.5,5),yield()=>e.z<-192.2,e.cruise=0;let t=n(Gh,Math.min(5,3+a));yield*Zh(e,t,e=>1-e/t.length,[1]),e.finale=!1,e.heal(),e.bonus(2e3*(a+1),`夜が明けた`),yield .6}else{(i===3||i===1)&&e.foes.push(new om(e,new Cf(jf[0],jf[1]),13,i===3?-2.2:2.4));for(let n=0;n<3;n++)yield*wh(e,e.z-(i===3?7:11)),Eh(e,n===1&&t>3&&Math.random()<.5?Yh(4+Math.min(3,a)):r(t)),yield Ch(e),yield .4}}}function*ng(e,t){let n=e=>Kh.indexOf(t)<=Kh.indexOf(e),r=t=>e.check=t;if(e.z=qh[t],n(`start`)){r(`start`),e.act(`第一幕`,`舟屋の桟橋`),e.snd.music(1),e.stop=-30,e.cruise=4.4,yield 1.6;let t=Sh.crossing(e);e.foes.push(t),e.snd.sfx(`roar`,{v:.7,wet:.7,rate:.6}),e.quake(.5),e.cruise=2.4,yield 2.6,e.snd.sfx(`snip`,{v:.6,wet:.6,rate:.5}),yield 2.9,e.drop(t),yield*wh(e,-15),Eh(e,[{k:`crab`,tier:`short`,x:.9},{k:`crab`,tier:`short`,x:-1.3}]),yield Ch(e),yield .5,yield*wh(e,-25),e.act(`灯海月`,`灯を抱いて漂う`),Eh(e,[{k:`jelly`,tier:`short`,x:-1.5},{k:`jelly`,tier:`mid`,x:1.5}]),yield Ch(e),yield .4,yield*wh(e,-36),Eh(e,[{k:`crab`,tier:`short`,x:1.8},{k:`jelly`,tier:`mid`,x:-.3},{k:`crab`,tier:`short`,x:-1.9}]),yield Ch(e),yield .4}if(n(`town`)&&(r(`town`),e.snd.music(2),yield*wh(e,-50),e.act(`栄螺鬼`,`殻を割れ`),Eh(e,[{k:`yado`,tier:`mid`,x:-.3}]),yield Ch(e),yield .4,yield*wh(e,-63),e.foes.push(new om(e,new Cf(jf[0],jf[1]),13,2.3)),Eh(e,[{k:`crab`,tier:`short`,x:-1.8},{k:`jelly`,tier:`mid`,x:.4},{k:`crab`,tier:`mid`,x:1.9}]),yield Ch(e),yield .4,yield*wh(e,-74),Eh(e,[{k:`yado`,tier:`short`,x:1.4},{k:`jelly`,tier:`short`,x:-1.5},{k:`jelly`,tier:`mid`,x:.2}]),yield Ch(e),yield .4),n(`swarm`)){r(`swarm`),e.snd.music(2),e.stop=-100,e.act(`飛魚`,`乱れ撃ち`);for(let t=0;t<3;t++)Eh(e,Yh(t?6:5)),e.cruise=2.4,yield Ch(e),yield .35}n(`bridge`)&&(r(`bridge`),e.act(`第二幕`,`海中参道`),e.snd.music(1),yield*wh(e,-105),Eh(e,[{k:`crab`,tier:`mid`,x:-1.7},{k:`fish`,tier:`tiny`,x:0},{k:`crab`,tier:`short`,x:1.7},{k:`fish`,tier:`tiny`,x:0}]),yield Ch(e),yield .3,yield*wh(e,-118,5.4),yield()=>e.z<-117.4,yield .4,yield*Xh(e,Wh,e=>1-e/(Wh.length+Gh.length))),n(`cedar`)&&(r(`cedar`),e.act(`第三幕`,`平家の沈み船`),e.snd.zone=`hulk`,e.snd.music(1),yield*wh(e,-159),e.snd.music(2),e.foes.push(new om(e,new Cf(jf[0],jf[1]),13,2.4)),Eh(e,[{k:`jelly`,tier:`mid`,x:-1.6},{k:`jelly`,tier:`short`,x:.3},{k:`crab`,tier:`short`,x:1.9}]),yield Ch(e),yield .4,yield*wh(e,-169),Eh(e,[{k:`crab`,tier:`short`,x:-1.9},{k:`yado`,tier:`mid`,x:.3},{k:`crab`,tier:`mid`,x:2}]),yield Ch(e),yield .4,yield*wh(e,-180),Eh(e,[{k:`fish`,tier:`tiny`,x:0},{k:`jelly`,tier:`long`,x:-1.6},{k:`fish`,tier:`tiny`,x:0},{k:`jelly`,tier:`mid`,x:1.6},{k:`fish`,tier:`tiny`,x:0}]),yield Ch(e),yield .4),r(`final`),e.act(`終幕`,`潮宮 沖の大鳥居`),e.snd.zone=`sea`,e.snd.music(0),yield*wh(e,-192.5,5),yield()=>e.z<-192.2,e.cruise=0,yield*Zh(e,Gh,e=>1-(Wh.length+e)/(Wh.length+Gh.length),[1,3],Wh.length),e.toast(`鎮め、完了`,``,!0),e.snd.music(1),e.stop=-233,e.cruise=7.5;for(let t=1;t<=12;t++){let n=t/12;e.world.mood(1-.36*n,1-.3*n,1-.18*n),yield .06}let i=[16742970,16765562,6742271,10146047,16756896].map(e=>new L(e).multiplyScalar(3.2)),a=0;e.fire=()=>{let t=Vd.getWorldDirection(K()),n=K(-t.z,0,t.x);e.fx.firework(Vd.getWorldPosition(K()).addScaledVector(t,128).addScaledVector(n,-52+a*37%105).add(K(0,30+a*7%15,0)),i[a++%5])},yield 3.2;for(let t=0;t<7;t++)e.fire(),yield .5;yield .7,e.clear()}var rg=[Hh,{id:`shiomiya`,name:`潮宮`,kana:`しおみや`,note:`月夜の海と平家蟹`,route:eh,build:ah,air:`sea`,song:1,words:Uh,mob:{swarm:`fish`,extra:[`crab`,`crab`]},script:(e,t)=>ng(e,Kh.find(e=>e===t)??`start`),night:tg,hours:Qh,dawn:`夜明けは朝凪の先にあり。`,demo:[`town`,`bridge`,`cedar`],portrait:{z:-192.5,boss:Sh.final}}],ig=e=>`600 ${e}px "Spline Sans Mono"`,ag=[`qwertyuiop-`,`asdfghjkl`,`zxcvbnm`],og=class{root=new I;keys=new Map;keyParts=[];o=new gn;machine=new I;gun=new I;barrel=new I;hammer=new I;muzzleP=new gn;needle=new I;dial;glyph;cards=[];letters=new Map;belt;lanterns=[];studs=[];skin;drum=new I;drumHit=0;kick=0;kickV=0;rise=0;riseV=0;jam=0;cock=0;slam=0;heat=0;q=new vt;qi=new vt;flash;fl=0;constructor(){let t=this.root;Vd.add(t);let n=new ps(16758904,8,5,.9,.9,1.4);n.position.set(-1.1,1,-.2),n.target.position.set(.15,-.55,-1.3),Vd.add(n,n.target);let r=Jd(256,256,e=>{e.fillStyle=`#808080`,e.fillRect(0,0,256,256);for(let t=0;t<1500;t++)e.fillStyle=`rgba(0,0,0,${.1+q()*.3})`,e.beginPath(),e.arc(q()*256,q()*256,.4+q()**4*2.5,0,7),e.fill()},!1);r.wrapS=r.wrapT=e;let i=new So({color:5902090,roughness:.32,clearcoat:1,clearcoatRoughness:.12,bumpMap:r,bumpScale:.25}),a=new So({color:855824,roughness:.42,metalness:.4,clearcoat:.8,clearcoatRoughness:.22,bumpMap:r,bumpScale:.35}),s=X(13211466,.3,1),c=X(1971466,.8,.2),l=X(1836548,.75),u=X(12159557,.28,1),d=X(1513498,.38,.85),f=X(1052174,.32),p=X(12167564,.35,.9),m=Kd(`rusty_metal_02`,[1,1],{color:7172211,metalness:.75}),h=new I;t.add(h),Z($(.055,.055,4.4,32),i,[0,-.66,-1.62],[0,0,G],h);for(let e of[-1.32,-.72,.98,1.5]){Z($(.0605,.0605,.13,32),s,[e,-.66,-1.62],[0,0,G],h);for(let t of[-.066,.066])Z(new co(.061,.006,8,32),s,[e+t,-.66,-1.62],[0,G,0],h);for(let t=0;t<5;t++)Z(new so(.009,10,8),u,[e,-.66+.06*Math.sin(.4+t*.55),-1.62+.06*Math.cos(.4+t*.55)],[0,0,0],h)}for(let e=0;e<12;e++)Z(Yd([[.018,-.2],[.026,-.12],[.044,-.07],[.03,-.02],[.02,.1]],20),i,[-2.1+e*.39,-.8,-1.62],[0,0,0],h);Z(Q(4.4,.09,.1,.02),l,[0,.83,-1.35],[.2,0,0],h);for(let e=0;e<7;e++)Z(Q(.13,.095,.105,.012),c,[-2.1+e*.7,.83,-1.35],[.2,0,0],h);let g=this.machine;g.position.set(-.06,-.535,-1.16),g.rotation.x=.42,g.scale.setScalar(.88),t.add(g);let _=new I;g.add(_),Z(new Ad(.92,.15,.36,5,.04),a,[0,-.05,.05],[0,0,0],_),Z(new Ad(.76,.17,.16,5,.045),a,[0,.055,-.2],[0,0,0],_),Z(Q(.5,.012,.03,.004),u,[.02,.142,-.21],[0,0,0],_),Z(Q(.46,.004,.012),f,[.02,.149,-.21],[0,0,0],_);for(let e of[-1,1])Z(new Ii(.86,.002,.004),s,[0,.026,.05+e*.15],[0,0,0],_),Z(new Ii(.004,.002,.3),s,[e*.43,.026,.05],[0,0,0],_);Z(new z(.34,.062),new xo({transparent:!0,metalness:.4,roughness:.4,color:14857574,emissive:11565616,emissiveIntensity:.45,map:Jd(1024,186,e=>{e.fillStyle=`#fff`,e.font=Rf(128),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`言霊式一号`,512,98)})}),[0,.088,-.118],[0,0,0],_).castShadow=!1;for(let[e,t]of[[-.42,.19],[.42,.19],[-.42,-.08],[.42,-.08]])Z($(.015,.015,.01,6),u,[e,.03,t],[0,q(),0],_),Z(new Ii(.022,.003,.004),f,[e,.0355,t],[0,q()*3,0],_);for(let e=0;e<150;e++){let e=q()<.5,t=q()<.5?-1:1;Z(new Ii(.002+q()*.02,.0012,6e-4+q()*.0015),p,e?[J(-.44,.44),.0195-q()*.004,.222-q()*.006]:[t*(.35+q()*.02),.136-q()*.004,J(-.27,-.13)],[0,q()*.4,0],_)}Zd(_);let v=ag.join(``).length;for(let[e,t]of[[$(.006,.006,.07,8).translate(0,-.035,0),u],[$(.03,.027,.012,28),d],[new co(.0285,.0032,8,32).rotateX(G).translate(0,.007,0),X(13223096,.22,1)]]){let n=new yi(e,t,v);n.castShadow=n.receiveShadow=!1,this.keyParts.push(n),g.add(n)}let y=0,b=new Ri(.0262,28).rotateX(-G);ag.forEach((e,t)=>[...e].forEach((n,r)=>{let i=(r-((t?e.length:10)-1)/2)*.076+[0,.008,-.012][t],a=.078-t*.019,o=-.045+t*.071,s=Jd(128,128,e=>{e.fillStyle=`#e9dfc6`,e.fillRect(0,0,128,128),e.fillStyle=`#1a1410`,e.font=ig(72),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n===`-`?`ー`:n.toUpperCase(),64,68),e.fillStyle=`#6a4a2020`;for(let t=0;t<30;t++)e.fillRect(q()*128,q()*128,q()*20,2)}),c=new So({map:s,emissiveMap:s,roughness:.25,clearcoat:1,emissive:16751152,emissiveIntensity:0}),l=Z(b,c,[i,a,o],[0,0,0],g);l.castShadow=!1,this.keys.set(n,{i:y++,x:i,y:a,z:o,d:0,cap:l,mat:c})}));let x=this.gun;x.position.set(.5,-.5,-1.18),t.add(x),x.add(this.barrel);let S=(e,t,n,r=[0,0,0],i=this.barrel)=>Z(e,t,n,r,i);S($(.062,.082,1,8),m,[0,0,-.55],[-G,Math.PI/8,0]),S(Yd([[.043,0],[.09,0],[.098,.02],[.094,.055],[.07,.085],[.062,.1]],40),u,[0,0,-1.09],[G,0,0]),S($(.043,.043,.012,28),qd(0),[0,0,-1.09],[G,0,0]);for(let e of[-.12,-.42,-.74]){S($(.092+.008*e,.094+.008*e,.055,36),u,[0,0,e],[-G,0,0]);for(let t of[-.029,.029])S(new co(.092+.008*e,.005,8,36),s,[0,0,e+t]);for(let t=0;t<9;t++)S(new so(.0065,10,8),s,[Math.cos(t/9*W)*(.093+.008*e),Math.sin(t/9*W)*(.093+.008*e),e])}S($(.022,.022,.86,18),d,[0,-.105,-.5],[G,0,0]),S(Q(.016,.012,.98,.003),d,[0,.082,-.52]);for(let e=0;e<24;e++)S(Q(.02,.006,.012,.002),d,[0,.09,-.1-e*.036]);S(Q(.012,.045,.018,.004),u,[0,.108,-1]);for(let e=0;e<90;e++){let e=J(.3,2.8),t=-.1-q()*.9;S(new Ii(.001+q()*.004,.001,.004+q()*.03),p,[Math.cos(e)*.074,Math.sin(e)*.074,t],[0,0,e-G])}S(new Ad(.19,.2,.36,5,.03),a,[0,-.01,.1]),S(Q(.15,.03,.26,.01),d,[0,.1,.09]),S($(.1,.1,.05,36),u,[0,0,.29],[G,0,0]),S($(.065,.075,.05,36),d,[0,0,.325],[G,0,0]);let C=new I;x.add(C);for(let e of[-1,1]){S($(.05,.05,.03,30),u,[e*.108,-.02,.06],[0,0,G]),S($(.028,.028,.045,6),d,[e*.112,-.02,.06],[0,0,G]);for(let[t,n]of[[.06,-.04],[.06,.22],[-.08,-.04],[-.08,.22]])S(new so(.011,12,8),u,[e*.096,t,n]);S(Q(.024,.34,.09,.01),m,[e*.14,-.17,.06],[0,0,0],C)}this.hammer.userData.live=!0,this.hammer.position.set(0,.1,.18),this.barrel.add(this.hammer),S(Xd([K(0,0,0),K(0,.07,.035),K(0,.12,.1),K(0,.1,.17)],.017,24,12),u,[0,0,0],[0,0,0],this.hammer),S(new so(.028,18,12),u,[0,.1,.17],[0,0,0],this.hammer),Zd(this.hammer);let w=document.createElement(`canvas`);w.width=768,w.height=160;let T=new Mi(w);T.generateMipmaps=!1,T.minFilter=o,T.colorSpace=He,this.glyph={g:w.getContext(`2d`),t:T,m:new Yr({transparent:!0,depthWrite:!1,blending:2,map:T,color:new L(2.2,1.8,1.5)})};let E=S(new z(.27,.056),this.glyph.m,[-.079,.012,-.275],[0,-G,0]);E.userData.live=!0,E.castShadow=!1,this.muzzleP.position.set(0,0,-1.16),this.barrel.add(this.muzzleP);let D=Jd(256,256,e=>{e.translate(128,128);for(let t=0;t<26;t++){let t=q()*W,n=50+q()*76;e.save(),e.rotate(t);let r=e.createLinearGradient(0,0,n,0);r.addColorStop(0,`#fff`),r.addColorStop(.4,`#ffc36a`),r.addColorStop(1,`#ff5a0000`),e.fillStyle=r,e.beginPath(),e.moveTo(0,-9),e.lineTo(n,0),e.lineTo(0,9),e.fill(),e.restore()}let t=e.createRadialGradient(0,0,0,0,0,80);t.addColorStop(0,`#fff`),t.addColorStop(.4,`#ffd89a`),t.addColorStop(1,`#ff7a0000`),e.fillStyle=t,e.fillRect(-128,-128,256,256)});this.flash=new Hr(new Or({map:D,blending:2,depthWrite:!1,transparent:!0,fog:!1,color:new L(3,2.2,1.5)})),this.flash.visible=!1,this.flash.userData.live=!0,this.muzzleP.add(this.flash),this.muzzleP.userData.live=!0,Zd(this.barrel),Zd(C),this.belt=new Xi([K(.03,-.45,-1.4),K(.12,-.375,-1.4),K(.22,-.345,-1.38),K(.32,-.365,-1.33),K(.41,-.44,-1.25)]);for(let e of ag.join(``))this.letters.set(e,X(16777215,.9,0,{map:Jd(164,230,t=>{t.fillStyle=`#e4d6b2`,t.fillRect(0,0,164,230);for(let e=0;e<60;e++)t.fillStyle=`rgba(80,50,20,${q()*.09})`,t.fillRect(q()*164,q()*230,q()*40,q()*6);t.strokeStyle=`#a3261a`,t.lineWidth=7,t.strokeRect(11,11,142,208),t.fillStyle=`#1a120d`,t.font=ig(128),t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e===`-`?`ー`:e,82,112)})}));for(let e=0;e<12;e++){let e=new I,n=Z(new Ad(.082,.115,.006,2,.002),this.letters.get(`a`),[0,0,0],[0,0,0],e);for(let t of[-1,1])Z($(.006,.006,.018,8),u,[.043,t*.035,0],[0,0,G],e);e.visible=!1,t.add(e),this.cards.push({g:e,face:n,at:0,to:0,pop:0,live:!1})}{let e=new I;e.position.set(-.8,-.5,-1.25),e.rotation.set(-.28,.32,0),t.add(e),Z(Yd([[0,-.05],[.15,-.05],[.172,-.02],[.176,.02],[.16,.036],[.146,.03]],56),u,[0,0,0],[G,0,0],e);let n=Jd(512,512,e=>{e.fillStyle=`#e6d9b8`,e.fillRect(0,0,512,512);let t=e.createRadialGradient(256,256,90,256,256,256);t.addColorStop(0,`#0000`),t.addColorStop(1,`#5a3a1677`),e.fillStyle=t,e.fillRect(0,0,512,512),e.translate(256,256),e.fillStyle=`#b0301e`,e.beginPath(),e.arc(0,0,226,-G-1.256,-G),e.arc(0,0,196,-G,-G-1.256,!0),e.fill(),e.fillStyle=`#1c1510`;for(let t=0;t<50;t++)e.save(),e.rotate(t/50*W),e.fillRect(-2,-224,t%10?3:8,t%10?16:36),e.restore();e.font=Rf(66),e.textAlign=`center`,e.textBaseline=`middle`,[`五`,`四`,`三`,`二`,`一`].forEach((t,n)=>{let r=-G+n/5*W;e.fillText(t,Math.cos(r)*142,Math.sin(r)*142)})});this.dial=X(16777215,.75,0,{map:n,emissiveMap:n,emissive:16734768,emissiveIntensity:0}),Z(new Ri(.149,48),this.dial,[0,0,.026],[0,0,0],e),this.needle.position.z=.034,this.needle.userData.live=!0,e.add(this.needle),Z(new to(new _a([[-.006,-.03],[.006,-.03],[.003,.115],[0,.128],[-.003,.115]].map(([e,t])=>new P(e,t))),{depth:.003,bevelEnabled:!1}),f,[0,0,0],[0,0,0],this.needle),Z($(.014,.014,.012,20),u,[0,0,.004],[G,0,0],this.needle),Z($(.03,.05,.3,20),u,[0,-.28,-.04],[0,0,0],e),Zd(e)}{let e=this.drum;e.position.set(1,-.62,-1.38),e.rotation.set(.72,0,.12),t.add(e);let n=new I;e.add(n),Z(Yd([[.2,-.14],[.235,-.06],[.24,0],[.235,.06],[.2,.14]],40),i,[0,0,0],[0,0,0],n),Z(new co(.205,.016,10,44),X(14207400,.8),[0,.13,0],[G,0,0],n);for(let e=0;e<10;e++){let t=e/10*W;Z(Xd([K(Math.cos(t)*.215,.13,Math.sin(t)*.215),K(Math.cos(t+.31)*.245,0,Math.sin(t+.31)*.245),K(Math.cos(t+.62)*.215,-.13,Math.sin(t+.62)*.215)],.009,10,6),X(11544602,.85),[0,0,0],[0,0,0],n)}Zd(n);let r=Jd(256,256,e=>{e.fillStyle=`#dccba4`,e.fillRect(0,0,256,256);let t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,`#0000`),t.addColorStop(1,`#4a2c1088`),e.fillStyle=t,e.fillRect(0,0,256,256),e.fillStyle=`#17100c`,e.font=Rf(150),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`響`,128,138)});this.skin=X(16777215,.7,0,{map:r,emissiveMap:r,emissive:16752704,emissiveIntensity:0}),Z(new Ri(.2,44).rotateX(-G),this.skin,[0,.142,0],[0,0,0],e).castShadow=!1;for(let t=0;t<8;t++){let n=-G+t/8*W,r=X(13211466,.3,.8,{emissive:16752688,emissiveIntensity:0});this.studs.push(r),Z(new so(.0165,14,10),r,[Math.cos(n)*.205,.152,Math.sin(n)*.205],[0,0,0],e).castShadow=!1}}for(let n of[-1,1]){let r=new I;r.position.set(n*1.36,.96,-1.55),r.scale.setScalar(.55),r.rotation.y=-n*.35,t.add(r);let i=Jd(1024,512,e=>{e.fillStyle=n<0?`#f0a24c`:`#cf3b1c`,e.fillRect(0,0,1024,512);for(let t=0;t<1200;t++)e.fillStyle=`rgba(70,20,5,${q()*.07})`,e.beginPath(),e.ellipse(q()*1024,q()*512,5+q()*50,1+q()*5,q()*3,0,7),e.fill();e.fillStyle=n<0?`#3a0d06`:`#1a0502`,e.font=Rf(250),e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[256,768])e.fillText(n<0?`響`:`祭`,t,262);for(let t=0;t<512;t+=23)e.fillStyle=`#2a0e0466`,e.fillRect(0,t,1024,3);let t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,`#120502d8`),t.addColorStop(.32,`#12050218`),t.addColorStop(1,`#120502b0`),e.fillStyle=t,e.fillRect(0,0,1024,512)});i.wrapS=e,i.offset.x=n<0?.02:-.03,Z(Bf.shape(),zf(X(16777215,.85,0,{map:i,emissiveMap:i,emissive:16763024,emissiveIntensity:1.05})),[0,0,0],[0,0,0],r).castShadow=!1;for(let e of[-.41,.41])Z(Yd([[0,-.03],[.14,-.03],[.15,0],[.14,.03],[0,.03]],24),f,[0,e-.9,0],[0,0,0],r);Z($(.008,.008,.5,5),f,[0,-.24,0],[0,0,0],r);let a=X(9051922,.9);for(let e=0;e<9;e++)Z($(.005,.003,.26,4),a,[Math.cos(e)*.02,-1.46,Math.sin(e)*.02],[J(-.1,.1),0,J(-.1,.1)],r);this.lanterns.push({g:r,a:0,v:0,s:n})}Zd(h),t.traverse(e=>{e.castShadow=e.receiveShadow=!1}),this.setWord(``,0)}muzzle(e=K()){return this.muzzleP.getWorldPosition(e)}setWord(e,t){let{g:n,t:r}=this.glyph,i=[...e].slice(0,9),a=Math.max(4.6,i.length),o=Math.min(128,750/a);n.clearRect(0,0,768,160),n.font=Rf(o),n.textBaseline=`middle`,i.forEach((e,r)=>{let a=V(t*i.length-r);n.shadowBlur=16,n.shadowColor=a>.6?`#ff7a1a`:`transparent`,n.fillStyle=a>0?`rgb(${H(70,255,a)},${H(38,179,a)},${H(18,71,a)})`:`#3a2010`,n.fillText(e,14+r*o*1.12,84)}),r.needsUpdate=!0}press(e){let t=this.keys.get(e);t&&(t.d=1,t.mat.emissiveIntensity=.95);for(let e of this.cards)e.live&&(e.to-=.2);let n=this.cards.find(e=>!e.live);n&&(n.live=!0,n.to=.86,n.at=.86,n.pop=0,n.face.material=this.letters.get(e)??n.face.material)}miss(e){let t=this.keys.get(e);t&&(t.d=.55),this.jam=1}clearBelt(){for(let e of this.cards)e.live=!1,e.g.visible=!1}fire(e=1){this.kickV+=3.6*e,this.riseV+=5.2*e,this.fl=1,this.heat=1,this.slam=1,this.cock=0;for(let t of this.lanterns)t.v+=t.s*1.6*e;this.clearBelt(),this.flash.material.rotation=Math.random()*6}beat(){this.drumHit=1;for(let e of this.lanterns)e.v+=e.s*2.4}update(e,t,n){for(let t of this.keys.values()){t.d=Nd(t.d,0,13,e),t.mat.emissiveIntensity=Nd(t.mat.emissiveIntensity,0,7,e);let n=t.y-.019*t.d;t.cap.position.y=n+.0095,this.o.position.set(t.x,n,t.z),this.o.updateMatrix();for(let e of this.keyParts)e.setMatrixAt(t.i,this.o.matrix)}for(let e of this.keyParts)e.instanceMatrix.needsUpdate=!0;if(this.jam=Nd(this.jam,0,9,e),this.machine.position.x=-.06+.006*this.jam*Math.sin(t*95),this.machine.rotation.z=.012*this.jam*Math.sin(t*80),this.kickV+=(-this.kick*330-this.kickV*20)*e,this.kick+=this.kickV*e,this.riseV+=(-this.rise*210-this.riseV*15)*e,this.rise+=this.riseV*e,this.barrel.position.z=V(this.kick,-.05,.3),this.barrel.rotation.x=V(this.rise,-.1,.5)*.62,n.target){let e=Vd.worldToLocal(n.target.clone()).sub(this.gun.position);e.z>-.6&&(e.z=-.6),this.qi.setFromUnitVectors(K(0,0,-1),e.normalize())}else this.qi.setFromEuler(new Qt(.17+.015*Math.sin(t*.9),.03+.02*Math.sin(t*.7),0));this.q.slerp(this.qi,1-Math.exp(-(n.target?15:4)*e)),this.gun.quaternion.copy(this.q),this.cock=Nd(this.cock,n.progress,22,e),this.slam=Nd(this.slam,0,30,e),this.hammer.rotation.x=-.75+.95*this.cock-.3*this.slam,this.needle.rotation.z=-V(n.elapsed)*W,this.dial.emissiveIntensity=n.urgent?.35+.35*Math.sin(t*22):Nd(this.dial.emissiveIntensity,0,8,e),this.heat=Nd(this.heat,0,1.6,e),this.glyph.m.color.setRGB(2.2+3*this.heat,1.8+1.4*this.heat,1.5);for(let t of this.cards){if(!t.live)continue;if(t.at=Nd(t.at,t.to,18,e),t.pop=Math.min(1,t.pop+e*9),t.at<-.04){t.live=!1,t.g.visible=!1;continue}let n=V(t.at),r=this.belt.getPointAt(n),i=this.belt.getTangentAt(n),a=1-(1-t.pop)**3;t.g.visible=!0,t.g.position.copy(r),t.g.position.y+=-.1*(1-a)+.05*Math.sin(Math.PI*t.pop),t.g.rotation.set(-.25-(1-a)*1.4,0,Math.atan2(i.y,i.x)),t.g.scale.setScalar(.66*H(.4,1,a)*U(-.04,.08,t.at))}this.fl=Math.max(0,this.fl-e*11),this.flash.visible=this.fl>0,this.flash.scale.setScalar(.35+.75*(1-this.fl)**.5),this.flash.material.opacity=this.fl;let r=n.gauge*8;this.studs.forEach((i,a)=>{i.emissiveIntensity=Nd(i.emissiveIntensity,V(r-a)*(n.gauge>=1?2.2+1.2*Math.sin(t*8-a*.8):1.5),10,e)}),this.drumHit=Nd(this.drumHit,0,7,e),this.skin.emissiveIntensity=(n.gauge>=1?.22+.12*Math.sin(t*6):0)+1.6*this.drumHit,this.drum.position.y=-.62-.05*this.drumHit,this.drum.scale.set(1+.06*this.drumHit,1-.12*this.drumHit,1+.06*this.drumHit);for(let n of this.lanterns)n.v+=(-n.a*26-n.v*1.8)*e,n.a+=n.v*e,n.g.rotation.z=n.a*.35+.03*Math.sin(t*1.3+n.s),n.g.rotation.x=.025*Math.sin(t*1.7+n.s*2)}},sg=2600,cg=class{p=new Float32Array(sg*3);c=new Float32Array(sg*3);s=new Float32Array(sg);v=new Float32Array(sg*3);life=new Float32Array(sg);max=new Float32Array(sg);k0=new Float32Array(sg);grav=new Float32Array(sg);drag=new Float32Array(sg);at=0;geo=new vr;mat;shards;bits=[];scraps;papers=[];smoke=[];si=0;rings=[];words=[];trail;trailLife=0;obj=new gn;rockets=[];onBoom=null;floor=()=>0;light=new hs(16751168,0,16,1.6);constructor(){this.geo.setAttribute(`position`,new ir(this.p,3)),this.geo.setAttribute(`color`,new ir(this.c,3)),this.geo.setAttribute(`vel`,new ir(this.v,3)),this.geo.setAttribute(`size`,new ir(this.s,1)),this.mat=new yo({transparent:!0,depthWrite:!1,blending:2,uniforms:{h:{value:900}},vertexShader:`attribute float size;attribute vec3 color,vel;varying vec3 k;varying vec4 e;uniform float h;
      // 火の粉は速さに比例して尾を引く。大きい粒（花火）ほど長く
      void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=max(.3,-m.z),b=h*size/z;vec3 v=(modelViewMatrix*vec4(vel,0.)).xyz;vec2 d=(v.xy+m.xy*v.z/z)*h*.94/z*mix(.022,.085,smoothstep(.35,.7,size));float l=min(length(d),110.);gl_PointSize=min(140.,b+l);float S=max(gl_PointSize,.01);e=vec4(l>.5?normalize(d):vec2(1.,0.),l/S*.5,b/S*.5);k=color*min(1.,.45+b/(b+l*.35));}`,fragmentShader:`varying vec3 k;varying vec4 e;void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float x=dot(p,e.xy),y=dot(p,vec2(-e.y,e.x)),u=clamp((x+e.z)/max(2.*e.z,.001),0.,1.);float r=length(vec2(x-clamp(x,-e.z,e.z),y))/(e.w*mix(.45,1.,u));float a=smoothstep(1.,0.,r);gl_FragColor=vec4(k*(a*a*1.4*mix(.12,1.,u*u)),1.);}`});let e=new ki(this.geo,this.mat);e.frustumCulled=!1,Y.add(e,this.light);let t=new so(1,7,5,0,1.5,.5,1);{let e=t.attributes.position,n=[];for(let t=0;t<e.count;t++){e.setXYZ(t,e.getX(t)*J(.8,1.2)-.5,e.getY(t)-.5,e.getZ(t)*J(.8,1.2)-.5);let r=q();n.push(H(.09,.42,r),H(.014,.1,r),H(.006,.015,r))}t.setAttribute(`color`,new R(n,3)),t.computeVertexNormals()}this.shards=new $d(t,dp,320);let n=Jd(80,120,e=>{e.fillStyle=`#e2d4b0`,e.fillRect(0,0,80,120),e.strokeStyle=`#a3261a`,e.lineWidth=5,e.strokeRect(7,7,66,106),e.fillStyle=`#1a120d`,e.font=Rf(44),e.textAlign=`center`,e.fillText(`封`,40,76)});this.scraps=new $d(new z(1,1.5),X(16777215,.9,0,{map:n,side:2}),140,!1);let r=Jd(128,128,e=>{for(let t=0;t<40;t++){let t=q()*W,n=q()*34,r=14+q()*24,i=e.createRadialGradient(64+Math.cos(t)*n,64+Math.sin(t)*n,0,64+Math.cos(t)*n,64+Math.sin(t)*n,r);i.addColorStop(0,`#ffffff26`),i.addColorStop(1,`#fff0`),e.fillStyle=i,e.fillRect(0,0,128,128)}});for(let e=0;e<46;e++){let e=new Hr(new Or({map:r,transparent:!0,depthWrite:!1,opacity:0}));e.visible=!1,Y.add(e),this.smoke.push({o:e,v:K(),life:0,max:1,s0:1,s1:1,a:1})}let i=Jd(256,256,e=>{let t=e.createRadialGradient(128,128,84,128,128,127);t.addColorStop(0,`#fff0`),t.addColorStop(.4,`#ffffff0c`),t.addColorStop(.72,`#ffffff48`),t.addColorStop(.84,`#ffffffe0`),t.addColorStop(.9,`#ffffff50`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,256,256)});for(let e=0;e<10;e++){let e=new Hr(new Or({map:i,transparent:!0,depthWrite:!1,blending:2,fog:!1,depthTest:!1}));e.renderOrder=4,e.visible=!1,Y.add(e),this.rings.push({o:e,life:0,max:1,s:1})}this.trail=new si(new zi(.03,.01,1,8,1,!0).rotateX(-Math.PI/2),new Yr({color:new L(6,3.2,1.2),transparent:!0,depthWrite:!1,blending:2,fog:!1})),this.trail.visible=!1,this.trail.frustumCulled=!1,Y.add(this.trail)}spark(e,t,n,r,i,a=-6,o=1.6){let s=this.at;this.at=(this.at+1)%sg,this.p.set([e.x,e.y,e.z],s*3),this.v.set([t.x,t.y,t.z],s*3),this.c.set([n.r,n.g,n.b],s*3),this.k0[s]=r,this.life[s]=this.max[s]=i,this.grav[s]=a,this.drag[s]=o}burst(e,t,n,r,i=.09,a=.7,o=-7){let s=K();for(let c=0;c<t;c++)s.randomDirection().multiplyScalar(n*(.25+Math.random())),this.spark(e,s,r,i*(.4+Math.random()),a*(.4+Math.random()*.8),o)}shell(e,t,n,r,i=new L(1,1,1)){for(let a=0;a<t;a++)this.bits.length>310&&this.bits.shift(),this.bits.push({p:e.clone().add(K().randomDirection().multiplyScalar(r)),v:K().randomDirection().multiplyScalar(n*(.4+Math.random())).add(K(0,n*.5,0)),r:new Qt(Math.random()*6,Math.random()*6,0),w:K().randomDirection().multiplyScalar(12),s:r*(.3+Math.random()*.7),life:1.6+Math.random(),c:i})}paper(e,t,n,r=.13){for(let i=0;i<t;i++)this.papers.length>130&&this.papers.shift(),this.papers.push({p:e.clone(),v:K().randomDirection().multiplyScalar(n*(.4+Math.random())).add(K(0,n*.4,0)),r:new Qt(Math.random()*6,Math.random()*6,Math.random()*6),w:K().randomDirection().multiplyScalar(9),s:r*(.6+Math.random()*.6),life:1.8+Math.random()*1.4,ph:Math.random()*9})}puff(e,t,n,r,i,a,o=12169894){let s=this.smoke[this.si];this.si=(this.si+1)%this.smoke.length,s.o.position.copy(e),s.v.copy(t),s.life=s.max=i,s.s0=n,s.s1=r,s.a=a,s.o.visible=!0;let c=s.o.material;c.opacity=0,c.color.set(o),c.rotation=Math.random()*6}ring(e,t,n,r=new L(2.6,1.1,.3)){if(t>=5&&rf.hit(e,V(t/16,.3,1),V(t*.06,.35,1.5),n),t>=12)return;let i=this.rings.reduce((e,t)=>e.life<t.life?e:t);i.o.position.copy(e),i.life=i.max=n,i.s=t,i.o.visible=!0;let a=i.o.material;a.opacity=0,a.color.copy(r)}shoot(e,t,n,r,i){let a=96*[...e].length+40,s=Jd(a,150,t=>{t.font=Rf(92),t.textAlign=`center`,t.textBaseline=`middle`,t.shadowColor=`#ff8a20`,t.shadowBlur=22,t.fillStyle=`#fff3d6`;for(let n=0;n<2;n++)t.fillText(e,a/2,80)});s.generateMipmaps=!1,s.minFilter=o;let c=new Hr(new Or({map:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,fog:!1,color:new L(2.4,1.7,.9)}));c.renderOrder=5,Y.add(c),this.words.push({o:c,from:t.clone(),to:n,t:0,dur:r,hit:i,done:!1,asp:a/150});let l=n();this.trail.position.copy(t).lerp(l,.5),this.trail.scale.set(1,1,t.distanceTo(l)),this.trail.lookAt(l),this.trailLife=1,this.trail.visible=!0}splash(e,t){let n=new L(.75,.95,1.1);for(let r=0;r<90*t;r++){let r=Math.random()*W,i=1+Math.random()*3.5*t;this.spark(e.clone().add(K(Math.cos(r)*.7,0,Math.sin(r)*.7)),K(Math.cos(r)*i,4+Math.random()*8*t,Math.sin(r)*i),n,.13,1.1+Math.random()*.5,-11,.5)}for(let n=0;n<6;n++)this.puff(e.clone().add(K(J(-1.5,1.5),.6,J(-1,1))),K(J(-1,1),3,0),1.5,5.5*t,1.2,.8,12571610)}firework(e,t){this.rockets.push({t:0,p:e.clone(),c:t})}boom(e,t,n=16751168){this.light.position.copy(e),this.light.color.set(n),this.light.intensity=Math.max(this.light.intensity,t)}update(e,t){this.mat.uniforms.h.value=innerHeight;for(let t=0;t<sg;t++){if(this.life[t]<=0){this.s[t]=0;continue}this.life[t]-=e;let n=Math.exp(-this.drag[t]*e),r=t*3;this.v[r]*=n,this.v[r+1]=this.v[r+1]*n+this.grav[t]*e,this.v[r+2]*=n;for(let t=0;t<3;t++)this.p[r+t]+=this.v[r+t]*e;this.p[r+1]<.03&&this.grav[t]<-3&&this.v[r+1]<0&&this.floor(this.p[r],this.p[r+2])>-1&&(this.p[r+1]=.03,this.v[r+1]*=-.35),this.s[t]=this.k0[t]*V(this.life[t]/this.max[t])**.6}for(let e of[`position`,`color`,`size`,`vel`])this.geo.attributes[e].needsUpdate=!0;let n=this.obj;this.shards.begin(),this.bits=this.bits.filter(t=>(t.life-=e)>0);for(let t of this.bits)t.v.y-=14*e,t.p.addScaledVector(t.v,e),t.p.y<.05&&t.v.y<0&&this.floor(t.p.x,t.p.z)>-1&&(t.p.y=.05,t.v.set(t.v.x*.6,-t.v.y*.3,t.v.z*.6),t.w.multiplyScalar(.5)),t.r.x+=t.w.x*e,t.r.y+=t.w.y*e,n.position.copy(t.p),n.rotation.copy(t.r),n.scale.setScalar(t.s*V(t.life*2.5)),n.updateMatrix(),this.shards.add(n.matrix,t.c);this.shards.end();let r=new L(1,1,1);this.scraps.begin(),this.papers=this.papers.filter(t=>(t.life-=e)>0);for(let i of this.papers)i.v.multiplyScalar(Math.exp(-2.6*e)),i.v.y-=2.4*e,i.v.x+=Math.sin(t*5+i.ph)*2.4*e,i.p.addScaledVector(i.v,e),i.r.x+=i.w.x*e*.7,i.r.z+=i.w.z*e*.5,n.position.copy(i.p),n.rotation.copy(i.r),n.scale.setScalar(i.s*V(i.life*2)),n.updateMatrix(),this.scraps.add(n.matrix,r);this.scraps.end();for(let t of this.smoke){if(t.life<=0)continue;t.life-=e;let n=Math.min(1,1-t.life/t.max);t.v.multiplyScalar(Math.exp(-2*e)),t.o.position.addScaledVector(t.v,e),t.o.scale.setScalar(H(t.s0,t.s1,1-(1-n)**2));let r=t.o.material;r.opacity=t.a*(1-n)**1.4*V(n*12),r.rotation+=e*.25,t.life<=0&&(t.o.visible=!1)}rf.t+=e;for(let t of this.rings){if(t.life<=0)continue;t.life-=e;let n=Math.min(1,1-t.life/t.max);t.o.scale.setScalar(t.s*(.2+.8*(1-(1-n)**3))),t.o.material.opacity=.5*(1-n)**2.2,t.life<=0&&(t.o.visible=!1)}for(let t of this.words){t.t+=e;let n=t.o.material,r=t.to();if(t.t<t.dur){let e=t.t/t.dur;t.o.position.lerpVectors(t.from,r,e);let n=H(.09,.5,e)*H(1,Vd.position.distanceTo(r)*.09,e);t.o.scale.set(n*t.asp,n,1)}else{t.done||(t.done=!0,t.from.copy(r),n.color.setRGB(1.25,1.02,.68),t.asp>5&&(n.blending=1,n.color.setRGB(.98,.9,.72)),t.hit());let e=V((t.t-t.dur)/.55),i=Vd.getWorldPosition(K()).distanceTo(t.from)*(.062+.05*(1-(1-e)**3));t.o.position.copy(t.from).add(K(0,e*.35+(t.asp>5?i*1.5*(1-(1-V(e*5))**3):0),0)),t.o.scale.set(i*t.asp,i,1),n.opacity=Math.min(1,(1-e)*1.7)}}this.words=this.words.filter(e=>e.t<e.dur+.55||(e.o.removeFromParent(),e.o.material.map.dispose(),e.o.material.dispose(),!1)),this.trailLife=Math.max(0,this.trailLife-e*8),this.trail.visible=this.trailLife>0,this.trail.material.opacity=this.trailLife,this.light.intensity*=Math.exp(-9*e);for(let t of this.rockets)if(t.t+=e,t.t<.9)Math.random()<e*60&&this.spark(t.p.clone().setY(H(4,t.p.y,1-(1-t.t/.9)**2)),K(J(-.4,.4),-1,0),new L(3,1.8,.8),.8,.5,-1);else if(t.t<9){t.t=99;let e=K(),n=new L(4,3.4,2.4),r=new L(1.5,.75,.25);for(let i=0;i<110;i++){let a=1-2*(i+.5)/110,o=i*2.39996+t.p.x,s=Math.sqrt(1-a*a);e.set(Math.cos(o)*s,a,Math.sin(o)*s).multiplyScalar(44*(.9+.2*Math.random()));for(let a=0;a<3;a++)this.spark(t.p,e.clone().multiplyScalar(.62+a*.19),a===2?i%4?t.c:n:r,[.9,1.1,1.5][a]*(.7+.6*Math.random()),[1.1,1.5,2][a]+Math.random()*.9,-9,1.35)}for(let r=0;r<26;r++)e.randomDirection().multiplyScalar(15),this.spark(t.p,e,n,1.2,1.1+Math.random()*.4,-3,1.4);this.boom(Vd.getWorldPosition(K()).add(K(0,5,-8)),14,t.c.getHex()),this.onBoom?.()}this.rockets=this.rockets.filter(e=>e.t<50)}},lg=Pd(404),ug=()=>lg()*2-1,dg=class{ctx=null;out;sfxBus;musBus;wet;duck;muffle;bank=new Map;last=new Map;zone=`street`;song=0;surf=null;level=0;want=0;step=0;next=0;vol=.8;droneG=null;rate=44100;start(e){if(this.ctx){`resume`in this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume();return}let t=this.ctx=e??new AudioContext({latencyHint:`interactive`});this.rate=t.sampleRate;let n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=9,n.attack.value=.002,n.release.value=.16;let r=t.createGain();r.gain.value=.86,n.connect(r).connect(t.destination),this.out=t.createGain(),this.out.gain.value=this.vol,this.muffle=t.createBiquadFilter(),this.muffle.type=`lowpass`,this.muffle.frequency.value=2e4,this.out.connect(this.muffle).connect(n),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.out),this.duck=t.createGain(),this.duck.connect(this.out),this.musBus=t.createGain(),this.musBus.gain.value=.46,this.musBus.connect(this.duck);let i=Math.floor(this.rate*2.4),a=t.createBuffer(2,i,this.rate);for(let e=0;e<2;e++){let t=a.getChannelData(e),n=0;for(let e=0;e<i;e++){let r=e/this.rate;n+=(ug()-n)*H(.75,.12,V(r/1.6)),t[e]=n*Math.exp(-r*2.6)*(r<.012?0:1)}}let o=t.createConvolver();o.buffer=a,this.wet=t.createGain(),this.wet.gain.value=.5,this.wet.connect(o).connect(this.out),this.render(),this.next=t.currentTime+.1}make(e,t,n,r=1,i=.92){let a=Math.floor(t*this.rate),o=this.ctx.createBuffer(1,a,this.rate),s=o.getChannelData(0),c=1e-6;for(let e=0;e<a;e++)s[e]=Math.tanh(n(e/this.rate,e)*r),c=Math.max(c,Math.abs(s[e]));for(let e=0;e<a;e++)s[e]*=i/c*Math.min(1,(a-e)/(this.rate*.012));this.bank.set(e,o)}nz(e,t){let n=0,r=0,i=1-Math.exp(-W*t/this.rate),a=1-Math.exp(-W*e/this.rate);return()=>(n+=i*(ug()-n),r+=a*(n-r),n-r)}render(){let e=Math.exp,t=(t,n,r)=>{let i=0;return a=>(i+=W*(n+(t-n)*e(-a*r))/this.rate,Math.sin(i))};for(let n=0;n<6;n++){let r=.92+lg()*.16,i=this.nz(1400,15e3),a=this.nz(180,3200),o=this.nz(70,900),s=t(190*r,44*r,21),c=t(95*r,31,9),l=[523,811,1267].map(e=>e*r*(.97+lg()*.06));this.make(`shot`+n,1.25,t=>i()*e(-t*130)*3.4+a()*e(-t*24)*3.1+s(t)*e(-t*7.5)*1.5+c(t)*e(-t*4.2)*.9+o()*e(-t*4.4)*2.2*(1-e(-t*60))+l.reduce((n,r,i)=>n+Math.sin(W*r*t)*e(-t*(15+i*8)),0)*.13,1.9)}for(let t=0;t<5;t++){let n=this.nz(1800,11e3),r=1500+lg()*700,i=260+lg()*60;this.make(`key`+t,.11,t=>n()*e(-t*260)*2.2+Math.sin(W*r*t)*e(-t*120)*.35+Math.sin(W*i*t)*e(-t*62)*.75+(t>.03?n()*e(-(t-.03)*330)*.7:0))}{let t=this.nz(300,2600);this.make(`jam`,.26,n=>t()*e(-n*20)*1.3+Math.sin(W*118*n)*e(-n*15)+Math.sign(Math.sin(W*61*n))*e(-n*24)*.4,1.7)}{let t=this.nz(900,8e3);this.make(`lock`,.16,n=>[0,.045].reduce((r,i,a)=>n>=i?r+t()*e(-(n-i)*190)*1.6+Math.sin(W*(900+a*520)*(n-i))*e(-(n-i)*75)*.8:r,0))}for(let t=0;t<3;t++){let n=this.nz(700,9e3),r=Array.from({length:7},()=>[lg()*.13,900+lg()*2800]);this.make(`crack`+t,.5,t=>n()*e(-t*34)*1.7+r.reduce((n,[r,i])=>t>r?n+Math.sin(W*i*(t-r))*e(-(t-r)*70)*.5:n,0)+Math.sin(W*96*t)*e(-t*20)*.9,1.5)}{let t=[1180,1730,2590,3410],n=this.nz(2e3,12e3);this.make(`clang`,.9,r=>t.reduce((t,n,i)=>t+Math.sin(W*n*r+i)*e(-r*(6+i*3)),0)*.5+n()*e(-r*80)*1.4)}{let t=this.nz(250,5e3);this.make(`burn`,.8,n=>t()*e(-n*5)*(.6+.4*ug())*(1-e(-n*40))+Math.sin(W*70*n)*e(-n*14))}{let e=this.nz(1200,7e3),t=0;this.make(`skitter`,.9,n=>(lg()<.0016&&(t=.6+lg()*.4),t*=.9935,e()*t*Math.sin(Math.PI*n/.9)))}{let e=this.nz(900,5200),t=0;this.make(`hiss`,.75,n=>(t+=W*(150+90*Math.sin(n*9))/this.rate,(e()*1.3+.5*Math.sin(t*5+3*Math.sin(t)))*Math.sin(Math.PI*n/.75)**1.4))}{let t=this.nz(60,700),n=0,r=0;this.make(`roar`,2.5,i=>{let a=62+30*Math.sin(Math.min(1,i*1.2)*2.6)+7*Math.sin(i*31);n+=W*a/this.rate,r+=W*a*1.507/this.rate;let o=Math.min(1,i*7)*e(-Math.max(0,i-1.1)*2.6);return(Math.sin(n+2.6*Math.sin(r))+.6*Math.sin(n*3.01+2*Math.sin(n))+t()*2.4*(.6+.4*Math.sin(i*74)))*o},1.5)}{let n=t(140,38,16),r=this.nz(80,1200);this.make(`hurt`,.7,t=>n(t)*e(-t*6)*1.5+r()*e(-t*13)*1.7,2)}{let t=[880,1108.7,1318.5,1760,2637];this.make(`luck`,1.6,n=>t.reduce((t,r,i)=>n>i*.07?t+(Math.sin(W*r*(n-i*.07))+.4*Math.sin(W*r*2.76*(n-i*.07)))*e(-(n-i*.07)*4):t,0)*.3)}{let t=this.nz(120,5200);this.make(`splash`,1.8,n=>t()*(1-e(-n*26))*e(-n*2.6)*(.7+.3*ug())+Math.sin(W*52*n)*e(-n*6)*.7,1.4)}{let n=t(120,40,14),r=this.nz(100,1400),i=this.nz(2500,9e3),a=0;this.make(`firework`,2.3,t=>(t>.35&&lg()<.0011*e(-(t-.35)*1.4)&&(a=1),a*=.992,n(t)*e(-t*5)*1.2+r()*e(-t*7)*1.4+i()*a*.6),1.4)}{let n=t(118,49,26),r=this.nz(200,2600);this.make(`don`,1.4,t=>n(t)*e(-t*4.6)*1.5+Math.sin(W*79*t)*e(-t*9)*.6+r()*e(-t*70)*1.3,1.7)}{let t=this.nz(500,5200);this.make(`ka`,.14,n=>t()*e(-n*95)*1.4+Math.sin(W*1050*n)*e(-n*70)+Math.sin(W*620*n)*e(-n*60)*.6)}{let n=t(420,300,40),r=this.nz(900,6200);this.make(`shime`,.2,t=>n(t)*e(-t*34)+r()*e(-t*58)*.8)}{let t=this.nz(1200,9e3),n=[340,910,1480];this.make(`snip`,.42,r=>[0,.085].reduce((i,a,o)=>r>a?i+(t()*e(-(r-a)*120)*1.8+n.reduce((t,n,i)=>t+Math.sin(W*n*(1+o*.12)*(r-a))*e(-(r-a)*(26+i*14)),0)*.7)*(.6+o*.4):i,0),1.5)}{let e=Array.from({length:26},()=>[lg()*.8,380+lg()*900,.03+lg()*.05]);this.make(`bubble`,1,t=>e.reduce((e,[n,r,i])=>t>n&&t<n+i*3?e+Math.sin(W*r*(1+(t-n)*5)*(t-n))*Math.sin(Math.PI*Math.min(1,(t-n)/(i*3))):e,0)*.4)}{let t=this.nz(60,520),n=this.nz(700,5200);this.make(`surf`,9,r=>{let i=(t,n)=>{let i=((r/9+t)%1+1)%1;return i<.35?(i/.35)**2:e(-(i-.35)*n)};return t()*(.5+i(0,4)+.7*i(.45,4))+n()*.5*(i(-.02,7)+.7*i(.42,7))})}for(let[t,n]of[[`kane`,7],[`kanec`,34]])this.make(t,.7,t=>[2090,3140,4870,5310].reduce((r,i,a)=>r+Math.sin(W*i*t+a)*e(-t*(n+a*4)),0)*.4)}play(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createGain();i.buffer=e,i.playbackRate.value=n.rate??1,a.gain.value=n.v??1;let o=i;if(n.lp){let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=n.lp,o.connect(e),o=e}o.connect(a);let s=a;if(n.pan){let e=r.createStereoPanner();e.pan.value=V(n.pan,-1,1),a.connect(e),s=e}if(s.connect(t),n.wet){let e=r.createGain();e.gain.value=n.wet,s.connect(e).connect(this.wet)}i.start(n.at??r.currentTime)}sfx(e,t={}){if(!this.ctx)return;let n=[...this.bank.keys()].filter(t=>t===e||t.startsWith(e)&&/^\d$/.test(t.slice(e.length)));if(!n.length)return;let r=Math.floor(Math.random()*n.length);n.length>1&&r===this.last.get(e)&&(r=(r+1)%n.length),this.last.set(e,r);let i=n[r];this.play(this.bank.get(i),this.sfxBus,{...t,at:this.ctx.currentTime+(t.delay??0)})}key(e){this.sfx(`key`,{v:.42,rate:.94+e*.42+Math.random()*.04})}shot(e,t=1){if(!this.ctx)return;this.sfx(`shot`,{v:.88*t,rate:.95+Math.random()*.1,pan:e*.3,wet:{street:.3,bridge:.2,cedar:.55,shrine:.7,sea:.34,hulk:.6}[this.zone]});let n={street:[[.05,.3,3800,-.8],[.083,.22,2600,.8]],bridge:[[.24,.16,1500,.5]],cedar:[[.13,.2,1900,-.7],[.29,.14,1200,.7]],shrine:[[.1,.2,2600,.6],[.33,.16,1300,-.6]],sea:[[.21,.17,1700,-.7],[.46,.12,900,.7]],hulk:[[.09,.2,1500,.7],[.27,.17,1e3,-.7]]}[this.zone];for(let[e,r,i,a]of n)this.sfx(`shot`,{v:r*t,delay:e,lp:i,pan:a,rate:.92});let r=this.ctx.currentTime,i=this.duck.gain;i.cancelScheduledValues(r),i.setValueAtTime(.42,r),i.setTargetAtTime(1,r+.1,.16)}music(e){this.want=e}volume(e){this.vol=e,this.ctx&&this.out.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}muffled(e){this.ctx&&this.muffle.frequency.setTargetAtTime(e?520:2e4,this.ctx.currentTime,e?.05:.12)}pause(e){let t=this.ctx;t&&`suspend`in t&&(e?t.suspend():t.resume())}pluck(e,t,n,r=1.3){let i=`pl`+e;if(!this.bank.has(i)){let t=440*2**((e-69)/12),n=Math.max(2,Math.round(this.rate/t)),r=Array.from({length:n},()=>ug()),a=0,o=0;this.make(i,1.6,e=>{let t=(a+1)%n,i=.4985*(r[a]+r[t]);return r[a]=i,a=t,o+=.2*(i-o),(i*.75+(i-o)*.9)*Math.exp(-e*1.6)},1.3)}this.play(this.bank.get(i),this.musBus,{v:n,at:t,wet:.16})}flute(e,t,n,r){let i=this.ctx,a=440*2**((e-69)/12),o=i.createOscillator(),s=i.createOscillator(),c=i.createGain(),l=i.createGain(),u=i.createOscillator(),d=i.createGain();o.type=`sine`,s.type=`triangle`,o.frequency.setValueAtTime(a*.955,t),o.frequency.exponentialRampToValueAtTime(a,t+.06),s.frequency.value=a*2,l.gain.value=.16,u.frequency.value=5.6,d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(a*.014,t+Math.min(.35,n)),u.connect(d).connect(o.frequency),o.connect(c),s.connect(l).connect(c),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+.045),c.gain.setValueAtTime(r*.85,t+n*.75),c.gain.linearRampToValueAtTime(0,t+n),c.connect(this.musBus);let f=i.createGain();f.gain.value=.7,c.connect(f).connect(this.wet);for(let e of[o,s,u])e.start(t),e.stop(t+n+.02)}tick(e=.22){let t=this.ctx;if(t){for(this.next<t.currentTime-.3&&(this.next=t.currentTime+.05);this.next<t.currentTime+e;){let e=60/[92,126,138,152][this.level]/4;this.step%16==0&&(this.level=this.want,this.musBus.gain.setTargetAtTime([.62,.3,.27,.2][this.level],this.next,.05)),this.beat(this.step,this.next,e),this.next+=e,this.step++}if(!this.droneG){this.droneG=t.createGain(),this.droneG.gain.value=0,this.droneG.connect(this.musBus);let e=t.createBiquadFilter();e.type=`lowpass`,e.frequency.value=240,e.connect(this.droneG);for(let n of[36.7,55.2,73.7]){let r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=n,r.connect(e),r.start()}}if(!this.surf){let e=t.createBufferSource();e.buffer=this.bank.get(`surf`),e.loop=!0,e.loopEnd=e.buffer.duration-.02,this.surf=t.createGain(),this.surf.gain.value=0,e.connect(this.surf).connect(this.duck),e.start()}this.surf.gain.setTargetAtTime(this.zone===`sea`?.17:this.zone===`hulk`?.11:0,t.currentTime,.9),this.droneG.gain.setTargetAtTime([.05,.05,.09,.2][this.level],t.currentTime,.8)}}beat(e,t,n){if(this.song===1)return this.tide(e,t,n);let r=this.level,i=e%16,a=Math.floor(e/16),o=(e,r,a=1,o=0,s=.12)=>this.play(this.bank.get(e),this.musBus,{v:r,at:t+(i%2?n*.12:0),rate:a,pan:o,wet:s});if(r===0){if(i===0&&a%2==0&&o(`don`,.5,.8,0,.5),i===6&&a%4==3&&o(`ka`,.25,.9,.3,.6),(i===0||i===6||i===10)&&lg()<.62&&this.pluck([62,63,67,69,72,74][Math.floor(lg()*6)],t,.3),i===4&&a%4==1){let e=t;for(let[t,r]of[[81,3],[79,1],[75,4],[74,8]])this.flute(t,e,r*n*1.2,.12),e+=r*n*1.2}return}let s=[``,`X..x..X.x..x..X.`,`X..X..x.X.x.X.xx`,`X.xxX.xxX.xxXxXX`][r],c=[``,`x.x.x.xxx.x.x.xx`,`xxoxxxoxxxoxxoxo`,`xoxxoxxoxxoxoxoo`][r],l=[``,`O.ccO.c.O.ccO.cc`,`O.ccOcc.O.ccOccc`,`OcccOcccOcOcOccc`][r];s[i]===`X`?o(`don`,.9,1):s[i]===`x`&&o(`don`,.5,1.28,-.2),c[i]===`x`?o(`shime`,.2+(i%4==0?.13:0),1,.35,.05):c[i]===`o`&&o(`shime`,.36,1.12,.35,.08),l[i]===`O`?o(`kane`,.13,1,-.45,.2):l[i]===`c`&&o(`kanec`,.085,1.02,-.45,.1),a%4==3&&i>=12&&o(`ka`,.4,1+(i-12)*.05,.1);let u=(r===3?[38,0,38,39,0,38,0,43,38,0,38,39,45,0,43,39]:[50,0,0,50,0,0,51,0,55,0,0,50,0,57,55,51])[i];u&&!(r===1&&a%2&&i>7)&&this.pluck(u+(a%8>5?5:0),t,r===3?.62:.46);let d=[[[0,86,3],[3,87,1],[4,86,2],[6,82,2],[8,81,6],[14,79,2]],[[0,81,2],[2,82,2],[4,86,4],[8,87,2],[10,86,1],[11,82,1],[12,81,4]],[[0,79,3],[3,81,1],[4,82,2],[6,81,2],[8,75,4],[12,74,4]],[[0,74,2],[2,75,2],[4,79,2],[6,81,2],[8,82,1],[9,81,1],[10,79,2],[12,81,4]]],f=a%8;if(f>=(r===1?4:2)&&f<(r===3?8:6))for(let[e,a,o]of d[(f+ +(r===3))%4])e===i&&this.flute(a+0,t,o*n*.94,r===3?.17:.15)}tide(e,t,n){let r=this.level,i=e%16,a=Math.floor(e/16),o=(e,r,a=1,o=0,s=.14)=>this.play(this.bank.get(e),this.musBus,{v:r,at:t+(i%2?n*.1:0),rate:a,pan:o,wet:s}),s=(e,r)=>{let i=t;for(let[t,a]of e)t&&this.flute(t,i,a*n*1.05,r),i+=a*n};if(r===0){i===0&&a%2==0&&o(`don`,.42,.66,0,.6),i%2==0&&i<12&&a%2==0&&this.pluck([57,64,65,69,72,76][i/2],t,.24),i===8&&a%2==1&&lg()<.7&&this.pluck([64,65,69][Math.floor(lg()*3)],t,.22),i===0&&a%4==2&&s([[76,6],[77,2],[76,4],[72,4],[71,14]],.11);return}let c=[``,`X.....x.X..x....`,`X..x..X.X..x..x.`,`X.xX.xX.X.xX.xXx`][r],l=[``,`x..x..x.x..x..x.`,`x.ox.ox.x.ox.oxx`,`xoxxoxxoxoxxoxxo`][r],u=[``,`O.......O.....c.`,`O..c..O.O..c..O.`,`O.cO.cO.O.cO.cOc`][r];c[i]===`X`?o(`don`,.9,.86):c[i]===`x`&&o(`don`,.46,1.12,-.25),l[i]===`x`?o(`shime`,.18+(i%8==0?.12:0),.92,.35,.06):l[i]===`o`&&o(`shime`,.3,1.05,.35,.1),u[i]===`O`?o(`kane`,.1,.8,-.45,.3):u[i]===`c`&&o(`kanec`,.07,.86,-.45,.14),a%4==3&&i>=10&&o(`ka`,.32,.9+(i-10)*.05,.1);let d=[45,52,57,58,62,64,65,69],f=a%4,p=r===3?[33,0,33,45,0,34,0,33,45,0,33,46,0,45,41,40][i]:i%2==0||r===2?d[f<2?i%8:7-i%8]+(f===3?-2:0):0;p&&(r!==1||i%4!=2)&&this.pluck(p,t,r===3?.6:.3+(i%8==0?.14:0));let m=[[[81,6],[82,2],[81,4],[77,4]],[[76,6],[77,2],[76,8]],[[74,3],[76,3],[77,2],[81,6],[77,2]],[[76,4],[74,4],[70,2],[69,6]]],h=a%8;i===0&&h>=(r===1?4:r===2?2:0)&&h<(r===3?8:6)&&s(m[h%4].map(([e,t])=>[e+(r===3&&h>3?5:0),t]),r===3?.17:.14)}};function fg(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=Math.random;r.beginPath();let a=[];for(let t=2;t<e-2;t+=7)a.push([t,1+i()*2]);for(let n=2;n<t-2;n+=7)a.push([e-1-i()*2,n]);for(let n=e-2;n>2;n-=7)a.push([n,t-1-i()*2.5]);for(let e=t-2;e>2;e-=7)a.push([1+i()*2,e]);a.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.closePath(),r.clip(),r.fillStyle=`#efe4c8`,r.fillRect(0,0,e,t);for(let n=0;n<260;n++){let n=i()*e,a=i()*t,o=20+i()*90,s=r.createRadialGradient(n,a,0,n,a,o);s.addColorStop(0,i()<.5?`#fff8e40e`:`#b99a620c`),s.addColorStop(1,`#fff0`),r.fillStyle=s,r.fillRect(n-o,a-o,o*2,o*2)}r.lineCap=`round`;for(let n=0;n<420;n++){let n=i()*e,a=i()*t,o=i()*6.3,s=8+i()*38;r.strokeStyle=i()<.6?`rgba(255,250,235,${.2+i()*.3})`:`rgba(130,98,54,${.06+i()*.12})`,r.lineWidth=.4+i()*.8,r.beginPath(),r.moveTo(n,a),r.quadraticCurveTo(n+Math.cos(o)*s*.5+i()*9,a+Math.sin(o)*s*.5+i()*9,n+Math.cos(o)*s,a+Math.sin(o)*s),r.stroke()}let o=r.createLinearGradient(0,0,e,0);return o.addColorStop(0,`#8a683024`),o.addColorStop(.05,`#8a683000`),o.addColorStop(.95,`#8a683000`),o.addColorStop(1,`#8a683024`),r.fillStyle=o,r.fillRect(0,0,e,t),n}var pg=2e3,mg=900,hg=[[150,735],[330,742],[470,690],[585,655],[690,628],[800,600],[905,590],[1010,640],[1120,712],[1250,742],[1390,716],[1520,668],[1640,640]],gg=[6,12],_g=(()=>{let e=[];for(let t=0;t<hg.length-1;t++){let n=hg[Math.max(0,t-1)],r=hg[t],i=hg[t+1],a=hg[Math.min(hg.length-1,t+2)];for(let t=0;t<24;t++){let o=t/24,s=(e,t,n,r)=>.5*(2*t+(n-e)*o+(2*e-5*t+4*n-r)*o*o+(3*t-e-3*n+r)*o*o*o);e.push([s(n[0],r[0],i[0],a[0]),s(n[1],r[1],i[1],a[1])])}}return e.push(hg[hg.length-1]),e})(),vg=`#1d1a1c`,yg=`#a83a22`;function bg(){let e=document.createElement(`canvas`);e.width=220,e.height=220;let t=e.getContext(`2d`);t.translate(110,120),t.lineJoin=t.lineCap=`round`,t.strokeStyle=vg;let n=(e,n,r,i,a,o=4)=>{t.fillStyle=a,t.lineWidth=o,t.beginPath(),t.rect(e,n,r,i),t.fill(),t.stroke()};n(-58,24,116,26,`#5b2417`),n(-46,-30,92,54,`#e9dcb8`),t.fillStyle=yg;for(let e=0;e<4;e++)t.fillRect(-44+e*24,-28,11,50);n(-46,-30,92,54,`#0000`),t.fillStyle=`#22384c`,t.lineWidth=5,t.beginPath(),t.moveTo(-76,-30),t.quadraticCurveTo(-34,-42,0,-80),t.quadraticCurveTo(34,-42,76,-30),t.closePath(),t.fill(),t.stroke(),t.fillStyle=`#c89a3e`,t.beginPath(),t.arc(0,-82,8,0,W),t.fill(),t.lineWidth=3,t.stroke();for(let e of[-1,1]){t.fillStyle=`#2a1a12`,t.lineWidth=5,t.beginPath(),t.arc(e*34,58,24,0,W),t.fill(),t.stroke(),t.strokeStyle=`#b98a45`,t.lineWidth=3;for(let n=0;n<4;n++){let r=n*W/8;t.beginPath(),t.moveTo(e*34-Math.cos(r)*19,58-Math.sin(r)*19),t.lineTo(e*34+Math.cos(r)*19,58+Math.sin(r)*19),t.stroke()}t.strokeStyle=vg;let n=t.createRadialGradient(e*68,-6,2,e*68,-6,20);n.addColorStop(0,`#fff0b8`),n.addColorStop(1,`#e8842c`),t.fillStyle=n,t.lineWidth=3,t.beginPath(),t.ellipse(e*68,-6,13,18,0,0,W),t.fill(),t.stroke()}return e}function xg(){let e=document.createElement(`canvas`);e.width=pg,e.height=mg;let t=e.getContext(`2d`),n=Pd(41);t.drawImage(fg(pg,mg),0,0),t.lineCap=t.lineJoin=`round`;let r=(e,n,r,i,...a)=>{let o=t.createLinearGradient(e,n,r,i);return a.forEach(([e,t])=>o.addColorStop(e,t)),o},i=(e,r,i=vg,a=1)=>{t.save(),t.globalAlpha*=a,t.fillStyle=i;let o=[],s=[],c=e.length-1;e.forEach(([t,i],a)=>{let l=e[Math.max(0,a-1)],u=e[Math.min(c,a+1)],d=Math.hypot(u[0]-l[0],u[1]-l[1])||1,f=a/c,p=r*.5*(.35+.75*Math.sin(Math.PI*V(f*.9+.08)))*(.8+.4*n()),m=-(u[1]-l[1])/d*p,h=(u[0]-l[0])/d*p;o.push([t+m,i+h]),s.push([t-m,i-h])}),t.beginPath(),[...o,...s.reverse()].forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t.fill(),t.restore()},a=(e,t,n=6)=>Array.from({length:n+1},(r,i)=>[H(e[0],t[0],i/n),H(e[1],t[1],i/n)]),o=(e,n)=>{t.fillStyle=n,t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t.fill()};{let e=document.createElement(`canvas`);e.width=pg,e.height=600;let n=e.getContext(`2d`),r=(e,...t)=>{t.forEach(([t,n])=>e.addColorStop(t,n)),n.fillStyle=e,n.fillRect(0,0,pg,600)};r(n.createLinearGradient(0,0,pg,0),[0,`#e7a55c78`],[.3,`#e3b58a60`],[.52,`#8fa9ac70`],[.76,`#3f7090b8`],[1,`#275473d8`]),r(n.createLinearGradient(0,0,0,190),[0,`#173a5ce0`],[.35,`#1f466a90`],[1,`#1f466a00`]),n.globalCompositeOperation=`destination-in`,r(n.createLinearGradient(0,0,0,600),[0,`#000`],[.55,`#000`],[1,`#0000`]),t.globalCompositeOperation=`multiply`,t.drawImage(e,0,0),t.globalCompositeOperation=`source-over`}{let e=1716,n=t.createRadialGradient(e,176,60,e,176,230);n.addColorStop(0,`#fff6da90`),n.addColorStop(1,`#fff6da00`),t.fillStyle=n,t.fillRect(1476,0,480,420),t.fillStyle=`#fbf1d4`,t.beginPath(),t.arc(e,176,74,0,W),t.fill(),t.strokeStyle=`#7d745a50`,t.lineWidth=2,t.stroke()}for(let[e,[n,a,s,c,l]]of[[330,190,.34,-60,1560],[410,150,.5,-60,1400],[478,105,.6,60,1230]].entries()){let u=document.createElement(`canvas`);u.width=pg,u.height=700;let d=t;t=u.getContext(`2d`),t.lineCap=t.lineJoin=`round`;let f=[];for(let t=c;t<=l;t+=8){let r=U(c-1,c+90,t)*U(l,l-380,t);f.push([t,n+60-a*r*(.25+1.05*Ld(t*.0052+e*9,e*3.1,5))])}let p=Math.min(...f.map(e=>e[1]));t.save(),t.globalAlpha=s,o([...f,[l,n+200],[c,n+200]],r(0,p,0,n+120,[0,[`#31566b`,`#2b5058`,`#2a4a44`][e]],[.55,[`#31566b80`,`#2b505880`,`#2a4a4488`][e]],[1,`#31566b00`])),t.restore(),i(f.filter((e,t)=>t%2==0&&e[0]<l-190),3.4,`#1d3240`,s*1.1),t.globalCompositeOperation=`destination-in`;let m=t.createLinearGradient(l-620,0,l-150,0);m.addColorStop(0,`#000`),m.addColorStop(1,`#0000`),t.fillStyle=m,t.fillRect(0,0,pg,700),t=d,t.drawImage(u,0,0)}{let e=[];for(let t=1150;t<=pg;t+=10)e.push([t,505+5*Math.sin(t*.02)]);let a=[[1150,505],[1130,560],[1148,612],[1110,660],[1090,760],[1130,840],[1120,mg]];t.save(),o([...a.slice().reverse(),...e,[pg,mg]],r(1090,0,1560,0,[0,`#4f7a8620`],[.35,`#35617290`],[1,`#234a63d0`])),t.beginPath(),[...a,[pg,mg],[pg,505]].forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.clip();for(let e=0;e<15;e++){let n=522+e*e*.95+e*12,r=26+e*4.2;for(let i=1110+e%2*r;i<pg+r;i+=r*2){let a=.08+.34*Ld(i*.006,e*.6,3)*U(1120,1330,i);t.globalAlpha=a,t.strokeStyle=`#f3ead2`;for(let e=0;e<3;e++)t.lineWidth=2.2-e*.5,t.beginPath(),t.ellipse(i,n+r*.34,r*(1-e*.29),r*.44*(1-e*.29),0,Math.PI*1.06,Math.PI*1.94),t.stroke()}}t.globalAlpha=1;for(let e=0;e<26;e++){let r=512+e*14,i=(12+e*3)*(.5+n());t.globalAlpha=.6-e*.017,t.fillStyle=`#fbf1d4`,t.beginPath(),t.ellipse(1716+(n()-.5)*(30+e*4),r,i,2.6,0,0,W),t.fill()}t.restore(),i(a.map(([e,t],n)=>[e+Math.sin(n*2)*4,t]),4,`#3a4b52`,.5),t.strokeStyle=`#f7efdc`,t.globalAlpha=.8,t.lineWidth=4,t.beginPath(),a.forEach(([e,n],r)=>r?t.lineTo(e+13,n):t.moveTo(e+13,n)),t.stroke(),t.globalAlpha=1}t.save(),t.filter=`blur(26px)`;for(let[e,n,r,i,a]of[[340,720,360,120,`#9a7a4a40`],[860,640,300,110,`#64734a48`],[1060,740,150,120,`#c2a26a50`]])t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,0,0,W),t.fill();t.restore();let s=(e,n,r,s,c,l=!0,u=0)=>{let d=c,f=-c*.42,p=s*.62,m=[e,n],h=[e+r,n],g=[e+r,n-s],_=[e,n-s],v=[e+r/2,n-s-p];if(o([h,[h[0]+d,h[1]+f],[g[0]+d,g[1]+f],g],`#b8976a`),o([m,h,g,v,_],`#d9bf8f`),l){t.fillStyle=`#e8a23a`,t.fillRect(e+r*.2,n-s*.72,r*.6,s*.42),t.strokeStyle=`#4a2c18`,t.lineWidth=2;for(let i=0;i<=5;i++)t.beginPath(),t.moveTo(e+r*(.2+i*.12),n-s*.72),t.lineTo(e+r*(.2+i*.12),n-s*.3),t.stroke();t.fillStyle=`#e8a23acc`;for(let e=0;e<3;e++){let t=.16+e*.27;o([[h[0]+d*t,h[1]+f*t-s*.3],[h[0]+d*(t+.17),h[1]+f*(t+.17)-s*.3],[h[0]+d*(t+.17),h[1]+f*(t+.17)-s*.7],[h[0]+d*t,h[1]+f*t-s*.7]],`#e8a23a`)}}let y=[[`#4d565a`,`#3a4247`],[`#6b5340`,`#524033`],[`#57606a`,`#414a55`]][u%3],b=[[_[0]-9,_[1]+8.1],v,[v[0]+d,v[1]+f],[_[0]-9+d,_[1]+8.1+f]],x=[[g[0]+9,g[1]+8.1],v,[v[0]+d,v[1]+f],[g[0]+9+d,g[1]+8.1+f]];o(b,y[0]),o(x,y[1]),t.strokeStyle=`#e9dfc42e`,t.lineWidth=1.6;for(let e=1;e<11;e++){let n=e/11;t.beginPath(),t.moveTo(v[0]+d*n,v[1]+f*n),t.lineTo(g[0]+9+d*n,g[1]+8.1+f*n),t.stroke()}i(a(v,[v[0]+d,v[1]+f]),6),i(a(v,x[0]),4.4),i(a(v,b[0]),4.4),i(a(x[0],x[3]),4),i(a([v[0]+d,v[1]+f],x[3]),3),i(a(m,h),3),i(a(m,_),3),i(a(h,g),3),i(a(h,[h[0]+d,h[1]+f]),3),i(a([h[0]+d,h[1]+f],[g[0]+d,g[1]+f]),3)},c=(e,n,r,i=!1)=>{let a=t.createRadialGradient(e,n,0,e,n,r*3.4);a.addColorStop(0,`#ffb54a80`),a.addColorStop(1,`#ffb54a00`),t.fillStyle=a,t.fillRect(e-r*3.4,n-r*3.4,r*6.8,r*6.8),t.fillStyle=i?`#c5432a`:`#f0a440`,t.beginPath(),t.ellipse(e,n,r*.72,r,0,0,W),t.fill(),t.strokeStyle=vg,t.lineWidth=1.8,t.stroke()},l=(e,r,o,s=1)=>{t.save(),t.globalAlpha=s,i(a([e,r],[e,r-o]),6,`#3a2a22`);for(let t=0;t<15;t++){let a=t/15,s=r-o*(.16+.84*a),c=o*.235*(1-a)**.8+4;for(let t of[-1,1])i([[e,s-5],[e+t*c*.5,s+1],[e+t*c,s+11+n()*5]],13*(1-a*.55),n()<.5?`#2c4238`:`#39523f`,.86)}t.restore()},u=(e,n,r,s=!1)=>{let c=`#b0412a`;if(s)for(let i of[-1,1])for(let a of[-1,1])t.fillStyle=`#6d2417`,t.fillRect(e+i*.36*r+a*.13*r-.02*r,n-.38*r,.04*r,.38*r);for(let t of[-1,1])o([[e+t*.36*r-.042*r,n],[e+t*.33*r-.036*r,n-.8*r],[e+t*.33*r+.036*r,n-.8*r],[e+t*.36*r+.042*r,n]],c),i(a([e+t*.36*r+t*.042*r,n],[e+t*.33*r+t*.036*r,n-.8*r]),3.4);o([[e-.48*r,n-.6*r],[e+.48*r,n-.6*r],[e+.48*r,n-.665*r],[e-.48*r,n-.665*r]],c);let l=t=>Array.from({length:13},(i,a)=>{let o=a/6-1;return[e+o*.62*r,n-(t+.065*o*o)*r]});o([...l(.8),...l(.88).reverse()],c),o([...l(.87),...l(.94).reverse()],`#2a2322`),i(l(.94),4),i(l(.8),3),i(a([e-.48*r,n-.6*r],[e+.48*r,n-.6*r]),3),t.fillStyle=`#22201f`,t.fillRect(e-.05*r,n-.79*r,.1*r,.13*r),t.strokeStyle=`#cfa24a`,t.lineWidth=2,t.strokeRect(e-.05*r,n-.79*r,.1*r,.13*r)},d=(e,r,a,o)=>{let s=Array.from({length:9},(t,n)=>{let i=n/8;return[e+o*a*i*i+Math.sin(i*7)*a*.05,r-a*i]});i(s,a*.1,`#4a3226`),i([[s[5][0],s[5][1]],[s[5][0]-o*a*.5,s[5][1]-a*.12]],a*.05,`#4a3226`);for(let[e,r,i]of[[s[8][0],s[8][1],.42],[s[6][0]+o*a*.5,s[6][1]+2,.34],[s[5][0]-o*a*.55,s[5][1]-a*.14,.32],[s[7][0]-a*.18,s[7][1]+6,.26]]){for(let o=0;o<7;o++)t.fillStyle=o<4?`#2e4a3a`:`#46654a`,t.globalAlpha=.9,t.beginPath(),t.ellipse(e+(n()-.5)*i*a*1.1,r-o*a*.014+(n()-.5)*5,i*a*(.62-o*.05),a*.075,0,Math.PI,W),t.fill();t.globalAlpha=1,t.strokeStyle=`#16241c`,t.lineWidth=1.6;for(let o=0;o<16;o++){let o=e+(n()-.5)*i*a*1.7,s=-Math.PI/2+(n()-.5)*1.2;t.beginPath(),t.moveTo(o,r-2),t.lineTo(o+Math.cos(s)*a*.075,r+Math.sin(s)*a*.085),t.stroke()}}};for(let e=0;e<17;e++){let t=726+e*22+n()*12;Math.abs(t-905)>44&&l(t,556+n()*14,150+n()*85,.42+.3*n())}for(let[e,t,n]of[[752,598,230],[788,590,262],[1022,590,270],[1058,606,226]])l(e,t,n);for(let e=0;e<5;e++){let t=592-e*9,n=118-e*11;o([[905-n/2,t],[905+n/2,t],[905+n/2-5,t-9],[905-n/2+5,t-9]],e%2?`#b9ae95`:`#cfc4a8`),i(a([905-n/2,t],[905+n/2,t]),2.6)}u(905,548,196);for(let e of[-1,1])c(905+e*88,520,12,!0);let f=(e,n)=>{for(let r=4;r<_g.length-4;r+=5){let[i,a]=_g[r];i<e||i>n||i>566&&i<722||gg.some(e=>Math.hypot(hg[e][0]-i,hg[e][1]-a)<42)||(t.fillStyle=`#8f2517`,t.beginPath(),t.ellipse(i,a+2,5.6,4,0,0,W),t.fill())}};f(0,1185);for(let[e,t,n,r,i,a]of[[96,604,76,46,84,0],[226,588,70,44,92,2],[352,578,78,48,78,1],[480,570,62,42,70,0]])s(e,t,n,r,i,!0,a);for(let[e,t,n,r,i,a]of[[54,690,88,58,96,1],[206,684,92,60,90,0],[372,652,80,54,84,2]])s(e,t,n,r,i,!0,a);{let e=Array.from({length:21},(e,t)=>{let n=t/20;return[60+n*460,622+22*Math.sin(n*Math.PI*3)**2-n*44]});t.strokeStyle=vg,t.lineWidth=1.8,t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.stroke(),e.forEach(([e,t],n)=>n%2&&c(e,t+13,10,n%4==1))}for(let[e,t,n,r,i,a]of[[70,858,96,60,96,2],[262,868,92,58,92,0]])s(e,t,n,r,i,!0,a);{let e=e=>Array.from({length:15},(t,n)=>{let r=n/14;return[642+e*(.5+r*.9)+Math.sin(r*5)*22-r*30,560+r*340]});o([...e(-46),...e(46).reverse()],r(0,560,0,900,[0,`#3b657800`],[.2,`#3b6578a0`],[1,`#2c5168d0`])),i(e(-46),4,`#33464c`,.7),i(e(46),4,`#33464c`,.7),t.strokeStyle=`#f3ead2`;for(let r=0;r<12;r++){let i=e(0)[2+r];t.globalAlpha=.5,t.lineWidth=2.2,t.beginPath(),t.moveTo(i[0]-26+n()*20,i[1]),t.quadraticCurveTo(i[0],i[1]-6,i[0]+24-n()*16,i[1]),t.stroke()}t.globalAlpha=1;let a=e=>Array.from({length:17},(t,n)=>{let r=n/16;return[556+r*172,676-r*46-46*Math.sin(Math.PI*r)+e]});o([...a(6),...a(26).reverse()],`#7c2a1b`),o([...a(-14),...a(8).reverse()],`#c9ab78`),i(a(8),4),i(a(26),4);for(let e of[-34,0]){let n=a(e-6);i(n,8,yg);for(let e=0;e<17;e+=4)t.fillStyle=yg,t.fillRect(n[e][0]-3,n[e][1]-4,6,26),t.fillStyle=`#c89a3e`,t.beginPath(),t.arc(n[e][0],n[e][1]-7,4.6,0,W),t.fill()}}d(1064,832,150,-.42),d(1006,800,116,.36),d(1092,640,104,.3);{let e=_g.filter(e=>e[0]>1190&&e[0]<1640),n=e.map(([e,t])=>[e,t-9]),r=e.map(([e,t])=>[e,t+13]);for(let n=4;n<e.length;n+=9)for(let r of[-6,14])t.fillStyle=`#3a2a22`,t.fillRect(e[n][0]-3,e[n][1]+r,6,34);o([...n,...r.slice().reverse()],`#c2a273`),t.strokeStyle=`#5a402b`,t.lineWidth=1.6;for(let i=0;i<e.length;i+=2)t.beginPath(),t.moveTo(n[i][0],n[i][1]),t.lineTo(r[i][0]-2,r[i][1]),t.stroke();i(n,3),i(r,4),f(1185,pg)}for(let[e,n,r,i,a,o]of[[1176,654,70,48,70,1],[1286,660,66,46,66,0]]){for(let i of[6,r-8])t.fillStyle=`#3a2a22`,t.fillRect(e+i,n,5,26);s(e,n,r,i,a,!0,o)}for(let[e,n,r,i,a,o]of[[1222,834,78,52,74,0],[1356,822,70,48,70,1]]){for(let i of[6,r-8])t.fillStyle=`#3a2a22`,t.fillRect(e+i,n,5,28);s(e,n,r,i,a,!0,o)}for(let[e,n,r,s]of[[1450,552,34,.8],[1898,566,40,.85],[1856,800,74,1],[1496,842,52,1]]){t.save(),t.globalAlpha=s,o([[e-r,n],[e+r*1.1,n-r*.14],[e+r*.7,n+r*.26],[e-r*.7,n+r*.26]],`#5a3a26`),i(a([e-r,n],[e+r*1.1,n-r*.14]),3.6),o([[e-r*.42,n-r*.16],[e+r*.42,n-r*.2],[e+r*.4,n-r*1.32],[e-r*.4,n-r*1.26]],`#efe5cb`),t.strokeStyle=`#8b7a5c`,t.lineWidth=1.4;for(let i=1;i<5;i++)t.beginPath(),t.moveTo(e-r*.42+i*r*.17,n-r*.17),t.lineTo(e-r*.4+i*r*.16,n-r*1.28),t.stroke();i([[e-r*.42,n-r*.16],[e+r*.42,n-r*.2],[e+r*.4,n-r*1.32],[e-r*.4,n-r*1.26],[e-r*.42,n-r*.16]],2.6),t.restore()}u(1716,640,250,!0),t.fillStyle=`#2f5a70`,t.globalAlpha=.72;for(let e of[-1,1])t.beginPath(),t.ellipse(1716+e*88,643,58,9,0,0,W),t.fill();t.globalAlpha=1,t.strokeStyle=`#f3ead2`,t.lineWidth=2.4;for(let e of[-1,1])for(let n of[1,1.4])t.globalAlpha=.7/n,t.beginPath(),t.ellipse(1716+e*88,643,50*n,8*n,0,.2,Math.PI-.2),t.stroke();t.globalAlpha=1;{let e=Array.from({length:46},(e,t)=>{let n=t/45;return[610+n*330,262-96*Math.sin(n*Math.PI*.9)+26*Math.sin(n*11)]});t.save(),t.globalAlpha=.5,i(e,15,`#2a2a30`),t.strokeStyle=`#2a2a30`,t.lineWidth=2.4,e.forEach(([e,n],r)=>{if(r%2)for(let r of[-1,1])t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(e+5,n+r*12,e+13,n+r*19),t.stroke()}),t.restore();for(let e of[-1,1])t.save(),t.translate(1930+e*26,700),t.scale(e,1),t.globalAlpha=.72,i([[0,34],[6,12],[2,-8]],12,`#22323c`),i([[2,-4],[20,-22],[10,-50]],14,`#22323c`),i([[0,-6],[-10,-26],[4,-46]],9,`#22323c`),t.restore();t.strokeStyle=`#f3ead2`,t.globalAlpha=.6,t.lineWidth=2.4,t.beginPath(),t.ellipse(1930,736,62,10,0,.1,Math.PI-.1),t.stroke(),t.globalAlpha=1}let p=(e,n,i,a)=>{let o=(e,n,i,a)=>{t.beginPath(),t.roundRect(e,n,i,a,a/2),t.fillStyle=r(0,n,0,n+a,[0,`#f2e8cff8`],[.7,`#efe4c8e8`],[1,`#efe4c8b0`]),t.fill(),t.strokeStyle=`#5d7f8c70`,t.lineWidth=2,t.stroke()};o(e+i*.16,n-a*.62,i*.62,a*.74),o(e,n,i,a),o(e+i*.3,n+a*.66,i*.52,a*.6),t.save(),t.beginPath(),t.roundRect(e+3,n+3,i-6,a-6,a/2),t.clip(),t.fillStyle=`#efe4c8`,t.fillRect(e+i*.16,n-4,i*.62,a*.24),t.fillRect(e+i*.31,n+a*.62,i*.5,a*.4),t.restore()};p(-90,470,470,34),p(420,452,300,28),p(1090,398,330,30),p(-60,70,420,36),p(560,246,210,24),p(880,226,190,22),p(1010,850,210,26),p(440,838,200,28),p(1500,330,180,20),p(1880,420,220,26);for(let e of[0,874]){t.fillStyle=`#1f3346`,t.fillRect(0,e,pg,26),t.fillStyle=`#c2a05a`,t.fillRect(0,e||24,pg,2.4),t.strokeStyle=`#8fa3a85c`,t.lineWidth=1.6;for(let n=0;n<pg;n+=26)for(let r of[11,7])t.beginPath(),t.arc(n+13,e+19,r,Math.PI,W),t.stroke()}return e}var Sg=class{root=document.querySelector(`#map`);art=null;car;spots=[];at=0;cards=[];mode=``;onPick=null;sel=0;get shown(){return this.mode!==``}build(e){if(this.art)return;let t=this.root.querySelector(`.sheet`);this.art=xg(),t.prepend(this.art),this.car=document.createElement(`div`),this.car.className=`car`,this.car.append(bg()),t.append(this.car);for(let n=0;n<e;n++){let e=document.createElement(`button`),[r,i]=hg[gg[n]];e.style.left=`${r/pg*100}%`,e.style.top=`${i/mg*100}%`,e.onclick=()=>this.pick(n),t.append(e),this.spots.push(e)}}open(e,t,n,r,i){this.build(t.length),this.mode=e,this.cards=t,this.at=this.sel=n,this.root.dataset.mode=e,this.root.querySelector(`h2`).textContent=r,this.root.querySelector(`.note`).innerHTML=i,this.prompt(null),this.root.hidden=!1,this.place(n),this.draw(),e===`pick`&&this.spots[n]?.focus({preventScroll:!0})}close(){this.mode=``,this.root.hidden=!0,document.activeElement?.blur()}spot(e){let[t,n]=_g[e];return`translate(${(t/pg*100).toFixed(3)}cqw,${(n/mg*45).toFixed(3)}cqw)`}place(e){for(let e of this.car.getAnimations())e.cancel();this.car.style.transform=this.spot(gg[e]*24)}move(e,t=2600){let n=gg[this.at]*24,r=gg[e]*24;return this.at=this.sel=e,n===r?Promise.resolve():(this.place(e),this.draw(),this.car.animate(Array.from({length:29},(e,t)=>({transform:this.spot(Math.round(H(n,r,t/28)))+` rotate(${t===28||!t?0:t%2?2.5:-2.5}deg)`})),{duration:t,easing:`cubic-bezier(.45,.05,.4,1)`}).finished.then(()=>{},()=>{}))}stamp(e){this.cards[e].done=!0,this.draw(),this.spots[e].querySelector(`.done`)?.animate([{transform:`scale(2.6) rotate(6deg)`,opacity:0},{transform:`scale(.94) rotate(-7deg)`,opacity:1,offset:.7},{transform:`rotate(-7deg)`,opacity:1}],{duration:260,easing:`ease-in`})}prompt(e){let t=this.root.querySelector(`.go`);t.classList.toggle(`on`,!!e),e&&(t.innerHTML=`<b>${e.text}</b><span>${kh(e)}</span>`)}draw(){this.cards.forEach((e,t)=>{let n=this.spots[t];n.className=`spot${e.open?``:` shut`}${t===this.sel?` on`:``}`,n.disabled=this.mode===`pick`&&!e.open,n.tabIndex=this.mode===`pick`?0:-1,n.innerHTML=`<span class="plate"><b>${e.def.name}</b>${e.done?`<i class="done">祓</i>`:``}${this.mode===`pick`?`${e.open?`<span class="r">STAGE ${t+1}</span>`:``}<small>${e.open?e.def.note:`${this.cards[t-1]?.def.name}を祓うとひらく`}</small>${e.open&&e.best?`<small class="top">最高 ${e.best}</small>`:``}`:``}</span>`})}step(e){if(this.mode===`pick`){for(let t=this.sel+e;t>=0&&t<this.cards.length;t+=e)if(this.cards[t].open){this.sel=t,this.draw(),this.spots[t].focus({preventScroll:!0});return}}}pick(e=this.sel){this.mode===`pick`&&this.cards[e]?.open&&(this.sel=e,this.draw(),this.onPick?.(e))}},Cg=[{name:`やさしい`,en:`EASY`,window:8,kps:1.35,lives:7,shift:-1,max:9,slack:1.35,note:`8秒以内・短い言葉`,mul:.7},{name:`ふつう`,en:`NORMAL`,window:5,kps:2.6,lives:5,shift:0,max:13,slack:1,note:`5秒以内`,mul:1},{name:`むずかしい`,en:`HARD`,window:4,kps:4.4,lives:4,shift:1,max:19,slack:.85,note:`4秒以内・長い言葉`,mul:1.5},{name:`夜通し`,en:`ENDLESS`,window:5,kps:2.6,lives:5,shift:0,max:14,slack:1,note:`終わりなし・続きなし`,mul:1,night:!0}],wg=`https://noguchy.me/games/daken-yakou/`,Tg=e=>document.querySelector(e),Eg=e=>new Promise(t=>setTimeout(t,e)),Dg=class{snd=new dg;fx;rig;hud=new Mh;world;def;mode=`title`;paused=!1;diff=Cg[1];foes=[];lock=null;boss=null;z=4;stop=4;cruise=0;check=`start`;finale=!1;fire=null;invincible=!1;score=0;combo=0;best=0;lives=5;gauge=0;kills=0;hurts=0;misfires=0;keys=0;misses=0;typeTime=0;continues=0;missBy=new Map;rank=``;koku=0;tight=1;demo=!1;snap=null;trip={from:0,base:0,done:[]};map=new Sg;gate=null;travel=async()=>{};v=0;t=0;lockT=0;window=5;swallow=0;script=null;wait=0;trauma=0;slowT=0;slowK=1;lookY=0;lookX=0;kickX=0;over=null;overT=0;bag;fireT=0;skyT=0;paper=null;speed=0;get pace(){let e=this.diff.kps;return V(H(e,this.speed,.7),e*.62,e*2)}clicked=0;lastGap=0;gap=0;hold=0;lamp=new hs(16758390,0,15,1.35);constructor(e,t,n,r){this.def=e,this.world=t,this.fx=n,this.rig=r,n.floor=(e,t)=>this.world.floor(e,t),t.lamps&&Y.add(this.lamp),n.onBoom=()=>this.snd.sfx(`firework`,{v:.5,wet:.4,pan:Math.random()-.5,rate:.85+Math.random()*.3}),this.title()}title(){this.map.close(),this.gate=null,this.reset(),this.mode=`title`,this.z=4,this.stop=4,this.v=0,this.drawMenu();for(let e of[`hud`,`again`,`pause`,`result`])this.hud.show(e,!1);this.hud.show(`title`,!0),this.paused=!1,this.snd.music(0),this.snd.song=this.def.song,this.snd.zone=this.def.air,this.snd.muffled(!1),this.demo=!1,document.body.classList.remove(`demo`),this.hud.show(`demo`,!1),this.world.mood(1,1,1)}reset(){for(let e of this.foes)e.dispose();this.foes=[],this.lock=null,this.boss=null,this.hud.clear(),this.hud.boss(-1),this.hud.hint(``),this.script=null,this.finale=!1,this.fire=null,this.rig.clearBelt(),this.rig.setWord(``,0),tf.dim=tf.hurt=tf.slow=tf.punch=0,this.slowT=0}begin(e,t=`start`){this.diff=e,this.trip={from:rg.indexOf(this.def),base:0,done:[]},Object.assign(this,{score:0,combo:0,best:0,lives:e.lives,gauge:0,kills:0,hurts:0,misfires:0,keys:0,misses:0,typeTime:0,continues:0,koku:0,tight:1}),this.missBy.clear(),this.speed=e.kps,this.enter(t)}enter(e=`start`){let t=this.diff;this.map.close(),this.gate=null,this.reset(),this.mode=`play`,this.trip.base=this.score,this.z=this.stop=4,this.v=0,this.world.mood(1,1,1),this.bag=new If(Math.random,t.shift,t.max,this.def.words),this.snd.song=this.def.song,this.snd.zone=this.def.air,this.bag.prefer=this.store(`weak`,``),this.hud.show(`title`,!1),this.hud.show(`result`,!1),this.hud.show(`hud`,!0),this.hud.setLives(this.lives,t.lives),this.hud.combo(this.combo),this.script=t.night?this.def.night(this):this.def.script(this,e),this.wait=0}show(e){this.begin(Cg[1],e),this.demo=!0,document.body.classList.add(`demo`),Tg(`#demo span`).textContent=document.body.classList.contains(`touch`)?`画面に触れると表紙へ`:`何か押すと表紙へ`,this.hud.show(`demo`,!0),this.hud.act(``,``)}fail(){if(this.diff.night){this.mode=`result`,this.hud.show(`hud`,!1),this.hud.boss(-1),this.snd.music(0);for(let e of this.foes)e.dispose();return this.foes=[],this.boss=null,this.lock=null,this.hud.clear(),this.report(!0)}this.mode=`again`,this.over=new Cf(Mf[0],Mf[1]),this.overT=10,this.lock=null,this.hud.clear(),this.hud.show(`again`,!0),this.snd.muffled(!0),this.snd.music(0),this.drawAgain()}retry(){this.continues++,this.score=this.trip.base+Math.floor((this.score-this.trip.base)/2),this.lives=this.diff.lives,this.hud.setLives(this.lives,this.diff.lives),this.hud.show(`again`,!1),this.snd.muffled(!1),this.snd.music(this.boss?3:2),this.mode=`play`;for(let e of this.foes)e.push();this.rig.beat(),this.snd.sfx(`don`,{v:1,wet:.5})}clear(){if(this.lock=null,this.demo)return this.title();let e=rg.indexOf(this.def);this.trip.done.push(e);let t=this.record(),n=rg[e+1];if(this.reach(e+1),this.hud.show(`hud`,!1),this.hud.combo(0),this.hud.hush(),!n)return this.mode=`result`,this.report(!0);this.mode=`map`,this.fire=null,this.hud.wipe(),this.snd.sfx(`don`,{v:.8,wet:.6}),this.snd.music(1);let r=this.trip;setTimeout(()=>this.trip===r&&this.mode===`map`&&void this.onward(e,t),460)}async onward(e,t){let n=rg[e+1],r=this.trip,i=Math.min(2,this.diff.lives-this.lives),a=()=>this.trip===r&&this.mode===`map`;this.reset(),this.lives+=i;let o=this.cards();if(o[e].done=!1,o[e+1].open=!0,Tg(`#mapback`).innerHTML=`ここでおみくじを引く`,Tg(`#mapback`).hidden=!0,this.map.open(`go`,o,e,`${this.def.name}、祓い清めた`,`この宮で<b>${t.toLocaleString(`ja-JP`)}</b>点${i>0?`　灯が${jh(i)}つ戻った`:``}`),await Eg(650),!a()||(this.map.stamp(e),this.snd.sfx(`don`,{v:.9,wet:.4}),await Eg(700),!a()))return;let s=this.map.move(e+1);await Eg(120),await Promise.all([s,this.travel(n)]),a()&&(this.gate=new Cf(`いざ、${n.name}へ`,`いざ${n.kana}へ`),this.map.prompt(this.gate),Tg(`#mapback`).hidden=!1,this.snd.sfx(`ka`,{v:.6}))}async again(){let e=this.diff,t=this.trip.from;if(rg.indexOf(this.def)===t)return this.begin(e);let n=rg.indexOf(this.def);this.mode=`map`,this.trip={from:t,base:0,done:[]};let r=this.trip;this.hud.show(`result`,!1),Tg(`#mapback`).hidden=!0,this.map.open(`go`,this.cards(),n,`${rg[t].name}へ戻る`,``);let i=this.map.move(t,1500);await Eg(120),await Promise.all([i,this.travel(rg[t])]),this.trip===r&&this.begin(e)}atlas(){if(this.mode!==`title`||this.clicked)return;this.mode=`map`;let e=rg.indexOf(this.def);Tg(`#mapback`).innerHTML=`表紙へ戻る<kbd>Esc</kbd>`,Tg(`#mapback`).hidden=!1,this.hud.show(`title`,!1),this.map.onPick=e=>void this.settle(e),this.map.open(`pick`,this.cards(),e,`面を選ぶ`,`はじめる宮をクリック`)}async settle(e){let t=rg[e];if(this.map.onPick=null,Tg(`#mapback`).hidden=!0,this.rig.fire(1),this.snd.shot(0,.7),t!==this.def){this.map.mode=`go`;let n=this.map.move(e,1300);await Eg(120),await Promise.all([n,this.travel(t)])}this.title()}depart(){if(!this.gate)return;this.gate=null,this.snd.shot(0),this.hud.wipe();let e=this.trip;setTimeout(()=>this.trip===e&&this.mode===`map`&&this.enter(),430)}mapBack(){if(this.map.mode===`pick`)return this.title();this.gate&&(this.gate=null,this.map.close(),this.mode=`result`,this.report(!0))}toggle(e=!this.paused){(this.mode===`play`||this.mode===`again`)&&(this.paused=e,this.hud.show(`pause`,e),this.snd.pause(e),e?Tg(`#resume`).focus():document.activeElement?.blur())}word(e){return this.bag.draw(e,this.foes.filter(e=>!e.dead&&!e.gone&&!e.hidden&&!e.doomed).map(e=>e.ty))}act(e,t,n=!1){this.hud.act(e,t,n)}hint(e){this.hud.hint(e)}toast(e,t=``,n=!1){this.hud.toast(e,t,n)}quake(e){this.trauma=Math.min(1.3,this.trauma+e)}slowmo(e,t){this.slowK=e,this.slowT=t}bossBar(e){this.hud.boss(e,this.boss?.title)}wipe(){this.hud.wipe(),this.snd.sfx(`don`,{v:.8,wet:.6})}bonus(e,t){this.score+=e,this.toast(t,`#ffb84d`),this.snd.sfx(`luck`,{v:.8,wet:.5})}drop(e){e.dispose(),this.foes=this.foes.filter(t=>t!==e),this.releaseIf(e)}heal(){this.lives=Math.min(this.diff.lives,this.lives+1),this.hud.setLives(this.lives,this.diff.lives),this.toast(`福来たる`)}damage(){this.finale||(this.hurts++,this.combo=0,this.hud.combo(0),tf.hurt=1,this.quake(.9),this.snd.sfx(`hurt`,{v:1}),this.fx.burst(Vd.localToWorld(K(0,-.62,-1.7)),34,4,new L(4,1,.4),.05,.5),this.invincible||this.demo||(this.lives--,this.hud.setLives(this.lives,this.diff.lives),this.lives<=0&&this.fail()))}releaseIf(e){this.lock===e&&this.release()}release(){this.lock&&this.lock.ty.reset(),this.lock=null,this.rig.clearBelt(),this.rig.setWord(``,0)}key(e){if(this.paused)return;if(this.demo||this.snd.start(),this.mode===`map`){this.gate&&(this.gate.press(e)?(this.snd.key(this.gate.progress),this.map.prompt(this.gate),this.gate.done&&this.depart()):this.snd.sfx(`jam`,{v:.4}));return}if(this.mode===`title`)return this.menuKey(e);if(this.mode===`again`){this.over.press(e)&&(this.rig.press(e),this.snd.key(this.over.progress),this.over.done&&this.retry()),this.drawAgain();return}if(this.mode===`result`){this.over?.press(e)&&(this.rig.press(e),this.snd.key(this.over.progress),this.drawRe(),this.over.done&&this.again());return}if(this.finale)return;if(!this.lock){if(e===`n`&&this.swallow>0){this.swallow=0;return}let t=this.foes.filter(t=>t.targetable&&t.ty.accepts(e)).sort((e,t)=>e.limit*(1-e.u)-t.limit*(1-t.u))[0];if(!t){this.foes.some(e=>e.targetable)?this.bad(e):(this.rig.miss(e),this.snd.sfx(`key`,{v:.25,rate:.8}));return}this.lock=t,this.lockT=0,this.window=Math.max(this.diff.window,t.ty.length/Math.min(this.pace,this.diff.kps)*(this.diff.slack>1?1.2:1)+(t.name===`boss`?1.6:.4)),this.snd.sfx(`lock`,{v:.4}),this.rig.clearBelt(),this.typeTime+=this.lastGap,this.gap=this.lastGap}let t=this.lock;if(!t.ty.press(e))return this.bad(e);this.keys++,this.rig.press(e),this.rig.setWord(t.ty.text,t.ty.progress),this.snd.key(t.ty.progress),t.flinch(),t.ty.done&&this.shootAt(t)}bad(e){this.misses++;let t=this.lock?.ty.remain[0];t&&this.missBy.set(t,(this.missBy.get(t)??0)+1),this.rig.miss(e),this.snd.sfx(`jam`,{v:.5}),this.combo&&(this.combo=0,this.hud.combo(0)),this.lock&&this.hud.shake(this.lock)}shootAt(e){let t=1-this.lockT/this.window,n=e.ty.misses===0,r=e.ty.text,i=e.ty.length,a=this.rig.muzzle(),o=e.name===`boss`;e.doomed=!0,this.lock=null,this.swallow=e.ty.kana.endsWith(`ん`)?.3:0,this.speed=H(this.speed,V((i+1)/Math.max(.2,this.lockT+Math.min(.9,this.gap)),.5,12),.22),this.combo++,this.best=Math.max(this.best,this.combo),this.hud.combo(this.combo);let s=1+Math.min(3,Math.floor(this.combo/5)*.5),c=t>.62;this.gauge=Math.min(1,this.gauge+.045+i*.004+(c?.03:0)),this.score+=Math.round((e.score+i*20+(c?120:0)+(n?60:0))*s*this.diff.mul),(o||c&&i>=7)&&this.toast(o?`命中`:`早撃ち`,`#ffb84d`),this.rig.setWord(r,1),this.rig.fire(o?1.35:1),this.world.shock(a,o?1.5:1),tf.flash=Math.max(tf.flash,.42),this.kickX+=.02,this.quake(o?.4:.2);let l=Vd.getWorldDirection(K());for(let e=0;e<4;e++)this.fx.puff(a,l.clone().multiplyScalar(2+e*1.6).add(K(0,.4,0)),.14,.9+e*.25,.7+e*.12,.5);for(let e=0;e<16;e++)this.fx.spark(a,l.clone().multiplyScalar(9+Math.random()*10).add(K().randomDirection().multiplyScalar(3.5)),new L(5,2.6,.9),.035,.35,-4);this.fx.boom(a,o?80:60,16754768),this.snd.shot(e.aim(K()).project(Vd).x,o?1:.9),this.fx.shoot(r,a,()=>e.aim(K()),.085,()=>{e.gone||(e.struck()?(this.kills++,this.hold=.035):(e.doomed=!1,this.hold=o?.09:.05),this.world.shock(e.aim(K()),.6))})}drum(){if(this.mode!==`play`||this.paused||this.finale)return;if(this.gauge<1){this.snd.sfx(`ka`,{v:.3});return}this.gauge=0,this.rig.beat(),this.snd.sfx(`don`,{v:1,wet:.6}),this.snd.sfx(`don`,{v:.6,wet:.6,rate:.7,delay:.09}),this.quake(.55),tf.flash=.5;let e=Vd.getWorldPosition(K()).add(Vd.getWorldDirection(K()).multiplyScalar(6));this.fx.ring(e,15,.7),this.fx.ring(e,9,.45),this.world.shock(e,2),this.toast(`響け`);for(let e of this.foes)e.harmless||e.push()}backspace(){this.lock&&(this.release(),this.snd.sfx(`key`,{v:.3,rate:.7}))}menuKey(e){this.rig.press(e),this.snd.key(.3)}choose(e){this.mode!==`title`||this.clicked||(this.snd.start(),this.clicked=1,this.rig.setWord(Cg[e].name,1),this.rig.fire(1.2),this.world.shock(this.rig.muzzle(),1.4),tf.flash=.8,this.quake(.5),this.snd.shot(0),this.fireT=.55,this.diff=Cg[e])}drawMenu(){let e=this.bests(),t=this.def===rg[0]?this.store(`story`,{}):{};Tg(`#pick`).innerHTML=`面を選ぶ<span>STAGE SELECT</span><small>いまは${this.def.name}から</small>`,Tg(`#menu`).innerHTML=Cg.map((n,r)=>{let i=t[n.name],a=i??e[n.name];return`<button data-i="${r}"><b>${n.name}</b><span class="r">${n.en}</span><small>${n.note}</small>${a?`<small class="top">${i?`通し`:`最高`} ${a.score.toLocaleString(`ja-JP`)}</small>`:``}</button>`}).join(``)}drawAgain(){Tg(`#againword`).innerHTML=`<b>${this.over.text}</b><span>${kh(this.over)}</span>`}drawRe(){let e=document.querySelector(`#result .re span`);e&&(e.innerHTML=kh(this.over))}store(e,t){try{return JSON.parse(localStorage.getItem(`uteba-hibiku-`+e)??`null`)??t}catch{return t}}keep(e,t){try{localStorage.setItem(`uteba-hibiku-`+e,JSON.stringify(t))}catch{}}get shelf(){return this.def===rg[0]?`bests`:`bests-`+this.def.id}bests(){let e=this.store(this.shelf,{}),t=this.def===rg[0]?this.store(`best`,null):null;return t&&!e[t.diff]&&(e[t.diff]={score:t.score,rank:t.rank}),e}fresh=!1;record(){let e=this.score-this.trip.base,t=this.diff.name,n=(e,n,r)=>r<=(n[t]?.score??0)?!1:(n[t]={score:r,rank:``},this.keep(e,n),!0),r=n(this.shelf,this.bests(),e);return this.fresh=this.trip.done.length===rg.length?n(`story`,this.store(`story`,{}),this.score):r,e}reach(e){e>this.reached&&this.keep(`reach`,e)}get reached(){let e=Number(this.store(`reach`,0))||0,t=this.store(`best`,null),n=this.store(`bests`,{});return Math.max(e,t||Cg.some(e=>!e.night&&n[e.name])?1:0)}cards(){let e=this.reached,t=rg.indexOf(this.def);return rg.map((n,r)=>{let i=this.store(r?`bests-`+n.id:`bests`,{}),a=Math.max(0,...Cg.filter(e=>!e.night).map(e=>i[e.name]?.score??0));return{def:n,open:r<=Math.max(e,t),best:a?a.toLocaleString(`ja-JP`):``,done:this.mode===`map`&&this.trip.done.includes(r)?!0:a>0}})}report(e){let t=Math.max(1,this.trip.done.length+(e||this.diff.night?0:1)),n=this.trip.done.length?this.trip.done.map(e=>rg[e].name):[this.def.name],r=this.trip.done.length===rg.length&&rg.length>1,i=this.keys+this.misses,a=i?this.keys/i:0,o=this.typeTime>1?Math.round(this.keys/this.typeTime*60):0,s=V((a-.72)/.26)*34+V(o/(this.diff.kps*60*1.55))*34+V(1-this.hurts/(6*t))*22+V(this.best/28)*10-this.continues*14-this.misfires*1.5/t,c=this.diff.night,l=this.def.hours,u=`${this.koku>=l.length?jh(Math.floor(this.koku/l.length)+1)+`夜目の`:``}${l[this.koku%l.length]}`,d=this.rank=c?[`凶`,`末吉`,`吉`,`小吉`,`中吉`,`中吉`][this.koku]??`大吉`:e?s>=86?`大吉`:s>=72?`中吉`:s>=57?`小吉`:s>=42?`吉`:`末吉`:`凶`,f=[...this.missBy].sort((e,t)=>t[1]-e[1])[0],p=c?(this.trip.base=0,this.record(),this.fresh):e&&this.fresh;this.keep(`weak`,f&&f[1]>1?f[0]:``);let m=c?`${u}に力尽きる。${this.koku>5?`二度の夜を知る指なり。`:this.def.dawn}`:e?a<.88?`速さより確かさ。指を置き直せば運開く。`:this.misfires>2?`迷わず打て。五秒は思うより長し。`:o<this.diff.kps*66?`指は温まった。次はもう一段速く。`:`打てば響く。言うことなし。`:`急いては仕損じる。まず正しく打つべし。`,h=e=>`<span class="${String(e).length<4?`tcy`:``}">${e}</span>`;this.over=new Cf(Mf[0],Mf[1]),Tg(`#result`).innerHTML=`<div class="slip"><div class="luck"><h3>第${jh(1+this.score%99)}番</h3><h2>${d}</h2><p>${m}</p></div><div class="seals">${n.map(e=>`<u class="seal">${e}</u>`).join(``)}</div><dl><div><dt>打鍵</dt><dd>一分に${h(o)}打</dd></div><div><dt>正しさ</dt><dd>${h(Math.round(a*100))}分の百</dd></div><div><dt>連撃</dt><dd>最大${h(this.best)}</dd></div><div><dt>祓い</dt><dd>${h(this.kills)}体</dd></div><div><dt>不発</dt><dd>${h(this.misfires)}回</dd></div><div><dt>痛手</dt><dd>${h(this.hurts)}回</dd></div><div><dt>苦手な鍵</dt><dd>${f?h(f[0].toUpperCase()):`なし`}</dd></div></dl></div><div class="sum"><small>${this.diff.name}${r?`・通し`:``}${c?`・${u}まで`:``}${this.continues?`・再開${this.continues}回`:``}</small><span class="num">${this.score.toLocaleString(`ja-JP`)}</span><em>${p?`最高得点`:``}</em>${f&&f[1]>1?`<p class="next">次は ${f[0].toUpperCase()} の入る言葉を多めに出す</p>`:``}<div class="re"><b>もう一丁</b><span>${kh(this.over)}</span></div><div class="row"><button id="post">Xに投稿</button><button id="save">画像を保存</button><button id="home">表紙へ戻る</button></div></div>`.replace(/(\d+)<\/span>分の百/,`$1</span>％`);for(let e of document.querySelectorAll(`#result dt`))e.insertAdjacentHTML(`afterend`,`<s></s>`);this.paper??=`url(${fg(480,1e3).toDataURL()})`,Tg(`#result .slip`).style.backgroundImage=this.paper,this.hud.show(`result`,!0),Tg(`#home`).onclick=()=>this.title();let g={rank:d,word:m,kpm:o,acc:Math.round(a*100),hour:c?u:``,names:n};Tg(`#post`).onclick=()=>window.open(`https://x.com/intent/post?text=${encodeURIComponent(`打鍵夜行「${n.join(`・`)}」のおみくじは「${d}」。\n${this.score.toLocaleString(`ja-JP`)}点（${this.diff.name}${r?`・通し`:``}${c?`・${u}まで`:``}、一分に${o}打）\n\n`)}&url=${encodeURIComponent(wg)}`,`_blank`,`noopener`),Tg(`#save`).onclick=()=>this.saveCard(g)}portrait(){if(!this.snap)return null;let e={z:this.z,stop:this.stop,foes:this.foes,fire:this.fire,boss:this.boss},t=this.world.hue(),{z:n,boss:r}=this.def.portrait;this.z=this.stop=n,this.foes=[],this.fire=null,this.world.mood(1,1,1),this.rig.root.visible=!1;let i=r(this);this.boss=i,this.foes=[i];for(let e=0;e<80;e++)tf.dim=tf.hurt=tf.flash=0,i.pose(!e),this.update(1/30),i.pose(!1);tf.dim=0;let a=this.snap(),o=document.createElement(`canvas`);return o.width=a.width,o.height=a.height,o.getContext(`2d`).drawImage(a,0,0),i.dispose(),Object.assign(this,e),this.rig.root.visible=!0,this.world.mood(...t),this.update(1/60),o}saveCard(e){let t=document.createElement(`canvas`),n=t.width=1600,r=t.height=900,i=t.getContext(`2d`),a=this.portrait(),o=`"Shippori Mincho B1"`;if(i.fillStyle=`#0a1014`,i.fillRect(0,0,n,r),a){let e=Math.max(n/a.width,r/a.height)*1.3;i.drawImage(a,1110-a.width*e*.5,285-a.height*e*.36,a.width*e,a.height*e)}for(let[e,t,a,o,s]of[[0,380,0,640,[`#0a0d0f00`,`#0a0d0fe6`]],[700,0,200,0,[`#0a0d0f00`,`#0a0d0fc0`]]]){let c=i.createLinearGradient(e,t,a,o);s.forEach((e,t)=>c.addColorStop(t,e)),i.fillStyle=c,i.fillRect(0,0,n,r)}i.save(),i.shadowColor=`#000c`,i.shadowBlur=50,i.shadowOffsetY=18,i.drawImage(fg(430,720),130,90),i.restore(),i.fillStyle=`#a3261a`,i.fillRect(130,86,430,20),i.textAlign=`center`,i.textBaseline=`middle`;let s=(e,t,n,r,a,s)=>{i.fillStyle=s,i.font=`${a} ${r}px ${o}`,[...e].forEach((e,a)=>i.fillText(e,t+(/[。、]/.test(e)?r*.55:0),n+a*r*1.14-(/[。、]/.test(e)?r*.5:0)))};s(e.rank,384,e.rank.length>1?300:430,220,800,`#a3261a`),e.word.split(/(?<=。)/).forEach((e,t)=>s(e,226-t*46,176,32,600,`#17100c`)),s(`第${jh(1+this.score%99)}番`,518,176,28,600,`#17100c`),e.names.forEach((e,t)=>{let n=494-t*82;i.save(),i.translate(n,742),i.rotate(-.03),i.globalAlpha=.88,i.fillStyle=`#b3200f`,i.beginPath(),i.roundRect(-34,-44,68,88,5),i.fill(),i.restore(),s(e,n,722,36,800,`#f3e6c8`)}),i.textAlign=`left`,i.shadowColor=`#000a`,i.shadowBlur=14,i.fillStyle=`#f6efe0`,i.font=`800 92px ${o}`,i.fillText(`打鍵夜行`,640,548),i.font=`600 32px ${o}`,i.fillStyle=`#ffb84d`,i.fillText(`${this.diff.name}${e.hour?`・${e.hour}まで`:``}`,1040,566),i.fillStyle=`#f6efe0`,i.font=`600 124px "Spline Sans Mono"`,i.fillText(this.score.toLocaleString(`en-US`),636,668),i.font=`700 34px "Zen Kaku Gothic New"`,i.fillText(`一分に ${e.kpm} 打　正しさ ${e.acc}％　最大 ${this.best} 連撃`,644,768),i.fillStyle=`#f6efe0c8`,i.font=`600 27px "Spline Sans Mono"`,i.fillText(wg.replace(`https://`,``),644,828),t.toBlob(t=>{if(!t)return;let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`打鍵夜行-${e.rank}-${this.score}.png`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3)})}update(e){if(this.paused||(this.snd.tick(),this.mode===`map`))return;let t=e;this.slowT=Math.max(0,this.slowT-e),this.hold=Math.max(0,this.hold-e);let n=this.slowT>0;n&&(t*=this.slowK),this.hold>0&&(t*=.06),this.mode===`again`&&(t*=.12),tf.slow=Nd(tf.slow,n||this.mode===`again`?1:0,6,e),this.t+=t;let r=this.t;if(this.fireT>0&&(this.fireT-=e)<=0&&(this.clicked=0,this.begin(this.diff)),this.mode===`again`){let t=Math.ceil(this.overT);this.overT-=e;let n=Math.ceil(this.overT);if(t!==n&&(Tg(`#count`).textContent=String(Math.max(0,n-1)),this.snd.sfx(`ka`,{v:.6})),this.overT<=0){this.mode=`result`,this.hud.show(`again`,!1),this.hud.show(`hud`,!1),this.snd.muffled(!1);for(let e of this.foes)e.dispose();this.foes=[],this.report(!1)}}if(this.mode===`play`&&this.script)for(let e=0;e<20;e++){if(typeof this.wait==`number`){if(this.wait>0){this.wait-=t;break}}else if(!this.wait())break;let e=this.script.next();if(e.done){this.script=null;break}this.wait=e.value}this.mode===`result`&&this.rank!==`凶`&&this.fire&&(this.skyT-=e,this.skyT<0&&(this.skyT=.8+Math.random()*.7,this.fire())),this.swallow=Math.max(0,this.swallow-e);let i=this.mode===`play`&&(this.lock||this.foes.some(e=>e.targetable));if(this.lastGap=i&&!this.lock?Math.min(1.2,this.lastGap+t):0,this.lock&&this.mode===`play`){if(this.lockT+=t,this.typeTime+=t,this.lockT>this.window&&this.lock.harmless)this.release();else if(this.lockT>this.window){let e=this.lock;this.misfires++,this.speed*=.86,this.release(),this.combo=0,this.hud.combo(0),this.toast(`不発`,`#ff8a66`),this.snd.sfx(`jam`,{v:.8,rate:.7}),this.rig.miss(` `),this.hud.shake(e)}}let a=this.z-this.stop,o=this.mode===`play`||this.finale?Math.min(this.cruise,Math.max(0,a*1.4)):0;this.v=Nd(this.v,o,o>this.v?1.5:2.6,t),this.z-=this.v*t;let s=this.v*.16;this.trauma=Math.max(0,this.trauma-e*1.7),this.kickX=Nd(this.kickX,0,11,e);let c=this.trauma**2,l=Id(r*23,3)-.5,u=Id(r*23,9)-.5,d=Id(r*21,15)-.5;hf(.05*s*Math.sin(r*3.1),mf(this.z)+2.9+.035*s*Math.sin(r*6.2)+.012*Math.sin(r*1.1)+u*c*.22,this.z,Vd.position),Vd.position.x+=l*c*.22;let f=0,p=0,m=this.lock??this.boss;if(m){let e=m.aim(K()).sub(Vd.position),t=Math.atan2(-e.x,-e.z)-pf(this.z),n=Math.atan2(e.y,Math.hypot(e.x,e.z))-.057;f=V(t*.3,-.16,.16),p=V(n*.3,-.06,.1)}this.finale&&(p=this.z<-214?.17:.03),this.lamp.color.set(this.boss?16770767:16758390),this.mode===`title`&&(f=.035*Math.sin(r*.22),p=.012*Math.sin(r*.31)),this.lookY=Nd(this.lookY,f,3.2,t),this.lookX=Nd(this.lookX,p,3.2,t);let h=(mf(this.z-2)-mf(this.z+2))/4;Vd.rotation.set(.057+this.lookX+this.kickX+h*.35+u*c*.05,pf(this.z-3)+this.lookY+l*c*.05,.004*s*Math.sin(r*3.1)+d*c*.09,`YXZ`),this.rig.root.rotation.set(-this.lookX*.45-h*.2,-this.lookY*.55,0),this.rig.root.position.y=.004*s*Math.sin(r*6.2+1),Vd.updateMatrixWorld(!0),Op();for(let e of this.foes)e.update(t,r),!e.dead&&!e.gone&&e.draw(t,r);kp();for(let e of this.foes)(e.dead||e.gone)&&e.dispose();this.foes=this.foes.filter(e=>!e.dead&&!e.gone);let g=this.lock;this.rig.update(t,r,{target:g?g.aim(K()):null,progress:g?g.ty.progress:0,elapsed:g?this.lockT/this.window:0,gauge:this.gauge,urgent:!!g&&this.lockT/this.window>.72}),this.fx.update(t,r),this.world.update(t,r,this.z);{let e=g??this.boss;if(e){let t=e.aim(K()),n=Vd.position.clone().sub(t),r=n.length();this.lamp.position.copy(t).addScaledVector(n.normalize(),Math.min(2.6,r*.45)).add(K(-.9,1.3,0))}this.lamp.intensity=Nd(this.lamp.intensity,e?e.name===`boss`?10:7:0,8,t)}let _=g??this.boss??this.foes[0];tf.focus=Nd(tf.focus,_?V(_.aim(K()).distanceTo(Vd.position),4,30):13,6,t),tf.hurt=Nd(tf.hurt,0,2.6,e),tf.flash=Nd(tf.flash,0,10,e),tf.punch=Nd(tf.punch,0,5,e),tf.dim=Nd(tf.dim,this.mode===`result`?.25:0,3,e),this.mode===`play`&&(this.hud.update(this.foes,g,1-this.lockT/this.window,e),this.hud.score(this.score,e))}},Og=class{acc=0;g;kps;err;think=0;constructor(e,t,n){this.g=e,this.kps=t,this.err=n}update(e){let t=this.g;if(t.mode===`result`||t.mode===`title`)return;if(this.think>0){this.think-=e;return}if(this.acc+=e*this.kps,this.acc<1)return;if(this.acc=0,t.mode===`map`){let e=t.gate;e&&t.key(e.remain[0]);return}if(t.mode===`again`){let e=t.over;t.key(e.remain[0]);return}if(t.gauge>=1&&t.foes.some(e=>e.targetable&&!e.harmless&&e.u>.6)){t.drum();return}let n=t.lock??t.foes.filter(e=>e.targetable).sort((e,t)=>e.limit*(1-e.u)-t.limit*(1-t.u))[0];n&&(t.lock||(this.think=.35+Math.random()*.45),t.key(Math.random()<this.err?`q`:n.ty.remain[0]))}},kg=new URLSearchParams(location.search),Ag=e=>document.querySelector(e);async function jg(){await Promise.all([`600 20px "Shippori Mincho B1"`,`800 20px "Shippori Mincho B1"`,`700 20px "Zen Kaku Gothic New"`,`600 20px "Spline Sans Mono"`].map(e=>document.fonts.load(e,`御祭響封言A`))),await new Promise(e=>requestAnimationFrame(e));let e=new lf(Ag(`#view`)),t=rg.find(e=>e.id===kg.get(`stage`))??rg[0];df(t.route);let n=t.build();Cp(),jm();let r=new cg,i=new og;await n.captureEnv(e.renderer,[i.root]);let a=new Dg(t,n,r,i);try{e.set(Number(localStorage.getItem(`uteba-hibiku-level`)??0)-1)}catch{}e.onLevel=e=>{try{localStorage.setItem(`uteba-hibiku-level`,String(e))}catch{}};{let t=new Gp(4,.3,Mp.curve([K(0,2,-6),K(0,2,-4)],[K(0,1,0),K(0,1,0)]));t.s=2;let n=[new Wm(.2,!0),new Km,new qm,new Jm];n.forEach((e,t)=>e.g.position.set(t-1.5,2,-5));let i=[new Kp,new qp,new Yp];i.forEach((e,t)=>e.g.position.set(t-1,3,-4)),r.burst(K(0,2,-5),5,1,new L(1,1,1)),r.shell(K(0,2,-5),2,0,.1),r.paper(K(0,2,-5),2,0),r.puff(K(0,2,-5),K(),.1,.1,.1,.1),r.update(.001,0),a.update(.001),Op(),t.draw(.016,0),i[0]instanceof Kp&&i[0].draw(.016,0,8),i[1].draw(.016,0),i[2].draw(.016,0),n.forEach(e=>e.draw(.016,0)),kp(),await e.renderer.compileAsync(Y,Vd),e.warm(),t.dispose(),[...i,...n].forEach(e=>e.dispose())}let o=async t=>{a.world.dispose(),a.def=t,df(t.route),a.world=t.build(),a.z=a.stop=4,await a.world.captureEnv(e.renderer,[i.root]),await e.renderer.compileAsync(Y,Vd),e.warm()};a.travel=o;let s=0,c=null,l=0,u=0,d=()=>{a.show(a.def.demo[u++%a.def.demo.length]),a.snd.volume(0),c=new Og(a,4.2,.02),l=0},f=()=>{c=null,l=0,a.title(),h()},p=e=>{a.mode===`title`?(l+=e,l>24&&u<3&&!document.body.classList.contains(`touch`)&&d()):a.demo?(l+=e,c?.update(e),(l>42||a.mode!==`play`)&&f()):l=0};matchMedia(`(hover:none) and (pointer:coarse)`).matches&&document.body.classList.add(`touch`),a.snap=()=>(e.draw(s),e.renderer.domElement),Ag(`#watch`).onclick=e=>{e.stopPropagation(),d()},Ag(`#copy`).onclick=async()=>{try{await navigator.clipboard.writeText(location.href),Ag(`#copy`).textContent=`コピーしました`}catch{Ag(`#copy`).textContent=`コピーできませんでした`}},addEventListener(`keydown`,e=>{l=0,u=0,document.body.classList.remove(`touch`),a.demo&&(e.preventDefault(),e.stopImmediatePropagation(),f())},!0),addEventListener(`pointerdown`,e=>{l=0,a.demo&&(e.preventDefault(),f())},!0),addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(a.map.mode===`pick`){let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(t)return e.preventDefault(),a.map.step(t)}let t=document.activeElement;if(t instanceof HTMLButtonElement&&(e.key===`Enter`||e.code===`Space`))return;if(a.mode===`title`&&/^Arrow/.test(e.key)){e.preventDefault();let n=[...document.querySelectorAll(`#menu button, #pick`)],r=n.indexOf(t),i=e.key===`ArrowRight`||e.key===`ArrowDown`?1:-1;n[r<0?1:(r+i+n.length)%n.length].focus();return}if(e.key===`Escape`){e.preventDefault(),a.mode===`map`?a.map.mode===`pick`&&a.mapBack():a.mode===`result`?a.title():a.toggle();return}if(a.paused)return;if(e.code===`Space`){e.preventDefault(),e.repeat||a.drum();return}if(e.key===`Backspace`){e.preventDefault(),a.backspace();return}if(e.repeat)return;let n=e.key.length===1?e.key.toLowerCase():``;(e.isComposing||e.key===`Process`||!/^[a-z,.\-]$/.test(n))&&(n=/^Key[A-Z]$/.test(e.code)?e.code[3].toLowerCase():e.code===`Minus`?`-`:``),n&&(e.preventDefault(),a.key(n))}),addEventListener(`pointerdown`,()=>a.snd.start()),Ag(`#menu`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&a.choose(Number(t.dataset.i))}),Ag(`#pick`).onclick=()=>a.atlas(),Ag(`#mapback`).onclick=()=>a.mapBack(),Ag(`#map .go`).onclick=()=>a.depart(),Ag(`#resume`).onclick=()=>a.toggle(!1),Ag(`#quit`).onclick=()=>{a.snd.pause(!1),a.title()};let m=Ag(`#vol`);try{m.value=localStorage.getItem(`uteba-hibiku-vol`)??`80`}catch{}let h=()=>{a.snd.volume(Number(m.value)/100);try{localStorage.setItem(`uteba-hibiku-vol`,m.value)}catch{}};m.oninput=h,h();let g=()=>{if(a.demo)return f();kg.has(`bot`)||kg.has(`hand`)||a.paused||a.mode!==`play`||a.toggle(!0)};addEventListener(`blur`,g),document.addEventListener(`visibilitychange`,()=>document.hidden&&g());let _=kg.has(`bot`)?new Og(a,Number(kg.get(`kps`)??5),Number(kg.get(`err`)??.03)):null;kg.has(`invincible`)&&(a.invincible=!0);let v=kg.get(`from`);(v||_)&&a.begin(Cg[Number(kg.get(`diff`)??1)],v??`start`);let y=performance.now(),b=e=>{p(e),_?.update(e),a.update(e),s+=e};if(!kg.has(`hand`)){let t=0,n=0,r=i=>{requestAnimationFrame(r);let o=i-y,c=a.mode===`title`?33.3:16.67;i<n-3||(n=Math.max(n+c,i),a.mode===`map`?(y=i,b(Math.min(.05,o/1e3))):a.paused?(y=i,t++<2&&e.draw(s)):(t=0,y=i,b(Math.min(.05,o/1e3)),e.draw(s),a.mode!==`title`&&e.pace(o)))};requestAnimationFrame(r)}Object.assign(window,{g:a,lens:e,lensCam:Vd,travel:async e=>{await o(e),a.title()},STAGES:rg,ready:!0,run:e=>{for(let t=0;t<e*60;t++)b(1/60)},shot:()=>e.draw(s)}),kg.has(`hand`)&&e.draw(0),Ag(`#load`).classList.add(`done`)}jg().catch(e=>{console.error(e),Ag(`#load`).textContent=`起動できませんでした。WebGL 2 に対応したブラウザで開いてください。`});